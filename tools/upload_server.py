#!/usr/bin/env python3
"""スマホから動画・画像をMacへ一時的に送るための受信サーバー。

使い方: python3 tools/upload_server.py [--port 8765] [--out DIR]
認証は無いので、信頼できるネットワークで使い、受け取ったら Ctrl+C で止める。
"""
import argparse
import http.server
import json
import re
import shutil
import socket
import subprocess
import urllib.parse
from datetime import datetime
from pathlib import Path

DEFAULT_PORT = 8765
DEFAULT_OUT = Path(__file__).resolve().parent.parent / "tmp_uploads"

HTML = """<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Macへファイル送信</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; padding: 24px 16px; background: #f5f5f7; color: #1d1d1f; }
  .card { max-width: 480px; margin: 0 auto; background: #fff; border-radius: 18px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
  h1 { font-size: 20px; margin: 0 0 8px; }
  p { font-size: 14px; color: #6e6e73; margin: 0 0 20px; line-height: 1.5; }
  .btn { display: block; width: 100%; box-sizing: border-box; text-align: center; padding: 16px; border-radius: 12px; font-size: 17px; font-weight: 600; border: none; cursor: pointer; }
  .btn-pick { background: #0071e3; color: #fff; }
  input[type=file] { display: none; }
  #status { margin-top: 16px; font-size: 15px; line-height: 1.6; }
  progress { width: 100%; height: 14px; margin-top: 10px; display: none; }
  .ok { color: #16803c; font-weight: 600; }
  .err { color: #c62828; font-weight: 600; }
  ul { padding-left: 18px; font-size: 14px; color: #333; }
</style>
</head>
<body>
<div class="card">
  <h1>Macへ動画・画像を送信</h1>
  <p>下のボタンから画面収録の動画（またはスクショ）を選ぶと、そのままMacに保存されます。</p>
  <label class="btn btn-pick" for="fileInput">動画・画像を選んで送信</label>
  <input id="fileInput" type="file" accept="video/*,image/*" multiple>
  <progress id="bar" value="0" max="100"></progress>
  <div id="status"></div>
  <ul id="list"></ul>
</div>
<script>
const input = document.getElementById('fileInput');
const bar = document.getElementById('bar');
const statusEl = document.getElementById('status');
const listEl = document.getElementById('list');

async function uploadOne(file, idx, total) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/upload?name=' + encodeURIComponent(file.name));
    xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        bar.style.display = 'block';
        bar.value = pct;
        statusEl.textContent = `送信中 (${idx + 1}/${total}): ${file.name} (${pct}%)`;
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(new Error('HTTP ' + xhr.status));
      }
    };
    xhr.onerror = () => reject(new Error('通信エラー'));
    xhr.send(file);
  });
}

input.addEventListener('change', async () => {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  statusEl.className = '';
  try {
    for (let i = 0; i < files.length; i++) {
      const res = await uploadOne(files[i], i, files.length);
      const li = document.createElement('li');
      li.textContent = `${res.saved_as} (${(res.bytes / 1024 / 1024).toFixed(2)} MB)`;
      listEl.appendChild(li);
    }
    bar.style.display = 'none';
    statusEl.className = 'ok';
    statusEl.textContent = '送信完了しました！Mac側のチャットに戻って「送った」と伝えてください。';
  } catch (err) {
    bar.style.display = 'none';
    statusEl.className = 'err';
    statusEl.textContent = '失敗しました: ' + err.message;
  }
  input.value = '';
});
</script>
</body>
</html>
"""


class UploadServer(http.server.ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, out_dir):
        self.out_dir = out_dir
        super().__init__(address, UploadHandler)


class UploadHandler(http.server.BaseHTTPRequestHandler):
    def _reply(self, status, body=b"", content_type="text/plain; charset=utf-8"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/":
            self._reply(200, HTML.encode("utf-8"), "text/html; charset=utf-8")
        elif path == "/health":
            self._reply(200, b"ok")
        else:
            self._reply(404)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/upload":
            self._reply(404)
            return

        raw_name = urllib.parse.parse_qs(parsed.query).get("name", ["upload.bin"])[0]
        safe = re.sub(r"[^A-Za-z0-9._-]", "_", Path(raw_name).name)[-100:] or "upload.bin"
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        out_path = self.server.out_dir / f"{stamp}_{safe}"

        try:
            length = int(self.headers.get("Content-Length", ""))
        except ValueError:
            self._reply(411)
            return

        remaining = length
        with open(out_path, "xb") as f:
            while remaining > 0:
                chunk = self.rfile.read(min(65536, remaining))
                if not chunk:
                    break
                f.write(chunk)
                remaining -= len(chunk)

        if remaining:
            out_path.unlink()
            print(f"INCOMPLETE: {safe} ({length - remaining}/{length} bytes)", flush=True)
            self._reply(400)
            return

        resp = {"ok": True, "saved_as": out_path.name, "bytes": length}
        self._reply(200, json.dumps(resp).encode("utf-8"), "application/json")
        print(f"SAVED: {out_path} ({length} bytes)", flush=True)


def lan_ip():
    """既定の経路で使うローカルIP。UDPのconnectはパケットを送らない。"""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.0.2.1", 80))
            return s.getsockname()[0]
    except OSError:
        return None


def tailscale_ip():
    exe = shutil.which("tailscale") or "/Applications/Tailscale.app/Contents/MacOS/Tailscale"
    try:
        out = subprocess.run([exe, "ip", "-4"], capture_output=True, text=True, timeout=5)
    except (OSError, subprocess.TimeoutExpired):
        return None
    lines = out.stdout.split()
    return lines[0] if out.returncode == 0 and lines else None


def main():
    parser = argparse.ArgumentParser(description="スマホから動画・画像を受け取る一時サーバー")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="待ち受けポート (既定: %(default)s)")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT, help="保存先 (既定: %(default)s)")
    args = parser.parse_args()

    out_dir = args.out.expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    server = UploadServer(("0.0.0.0", args.port), out_dir)
    port = server.server_address[1]

    print(f"保存先: {out_dir}")
    print("スマホのブラウザで次のURLを開いてください:")
    lan, ts = lan_ip(), tailscale_ip()
    if lan and lan != ts:
        print(f"  同じWi-Fi:  http://{lan}:{port}/")
    if ts:
        print(f"  Tailscale:  http://{ts}:{port}/")
    if not (lan or ts):
        print(f"  IPを取得できませんでした。このMacのIPで http://<IP>:{port}/ を開いてください。")
    print("終了は Ctrl+C", flush=True)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n停止しました")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
