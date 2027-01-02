#!/usr/bin/env node
// iPhone 横/縦画面のスクショ一括撮影:  node scripts/capture-previews.mjs [--out=tmp_previews] [--size=844,390] [--query=rotate=1]
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { ROOT, ensureDir, loadSongs, songFiles } from "./lib/project.mjs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png",
  ".svg": "image/svg+xml", ".mp3": "audio/mpeg",
};

const { values } = parseArgs({
  options: {
    out: { type: "string" },
    size: { type: "string" },
    query: { type: "string" },
  },
});
const out = values.out ? resolve(values.out) : join(ROOT, "tmp_previews");
const winSize = values.size || "844,390";
const [winW, winH] = winSize.split(",").map(Number);
const extraQuery = values.query || "";
const withQuery = (p) => {
  if (!extraQuery) return p;
  return p.includes("?") ? `${p}&${extraQuery}` : `${p}?${extraQuery}`;
};

if (!existsSync(CHROME)) {
  console.error(`Chrome が見つかりません: ${CHROME}`);
  process.exit(1);
}

let ids = ["donguri", "pom1", "pom2", "sanpo", "birthday", "pipipao"];
if (songFiles().length) {
  const { songs, errors } = loadSongs();
  errors.forEach((e) => console.warn(`⚠️  ${e}`));
  // ポムポム系はプレビュー名が pom1 / pom2
  const found = songs.map((s) => s.song?.id).filter((id) => /^[\w-]+$/.test(id ?? ""))
    .flatMap((id) => (/^pom(pom)?$/.test(id) ? ["pom1", "pom2"] : [id]));
  if (found.length) ids = [...new Set(found)];
}
const shots = [
  { name: "home", path: withQuery("/") },
  { name: "free", path: withQuery("/?preview=free") },
  ...ids.map((id) => ({ name: id, path: withQuery(`/?preview=${id}`) })),
];

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = join(ROOT, path === "/" ? "index.html" : path);
    if (!file.startsWith(ROOT + sep)) throw new Error("outside root");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" });
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
});

let child = null;
let profile = null;
const cleanup = () => {
  child?.kill("SIGKILL");
  server.closeAllConnections();
  server.close();
  if (profile) rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
};
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    cleanup();
    process.exit(1);
  });
}

// 注: macOS の Chrome はウィンドウ最小幅 500px 制約があるため、CDP の Emulation.setDeviceMetricsOverride で正確なモバイル解像度を撮る
async function openCdpSession() {
  profile = mkdtempSync(join(tmpdir(), "piano-chrome-"));
  const port = await new Promise((ok, ng) => {
    const s = createServer();
    s.once("error", ng).listen(0, "127.0.0.1", () => {
      const p = s.address().port;
      s.close(() => ok(p));
    });
  });
  child = spawn(CHROME, [
    "--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`,
    "--no-first-run", "--no-default-browser-check", `--user-data-dir=${profile}`,
    "about:blank",
  ], { stdio: "ignore" });

  let wsUrl = null;
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) { wsUrl = page.webSocketDebuggerUrl; break; }
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!wsUrl) throw new Error("Chrome CDP に接続できませんでした");

  const ws = new WebSocket(wsUrl);
  await new Promise((ok, ng) => { ws.onopen = ok; ws.onerror = ng; });
  let nextId = 1;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve: res, reject: rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { resolve: res, reject: rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: winW,
    height: winH,
    deviceScaleFactor: 1,
    mobile: true,
    screenOrientation: winH >= winW
      ? { type: "portraitPrimary", angle: 0 }
      : { type: "landscapePrimary", angle: 90 },
  });
  return { send, close: () => ws.close() };
}

const failed = [];
let cdp = null;
try {
  ensureDir(out);
  await new Promise((ok, ng) => server.once("error", ng).listen(0, "127.0.0.1", ok));
  const origin = `http://127.0.0.1:${server.address().port}`;
  cdp = await openCdpSession();
  for (const shot of shots) {
    const png = join(out, `${shot.name}.png`);
    rmSync(png, { force: true }); // 前回の画像を成功と取り違えないように
    let ok = false;
    try {
      await cdp.send("Page.navigate", { url: origin + shot.path });
      await new Promise((r) => setTimeout(r, 350));
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      writeFileSync(png, Buffer.from(data, "base64"));
      ok = existsSync(png) && statSync(png).size > 0;
    } catch (err) {
      console.error(`  エラー (${shot.name}): ${err.message}`);
    }
    console.log(`${ok ? "✅" : "❌"} ${shot.name}  ${shot.path}`);
    if (!ok) failed.push(shot.name);
  }
  const cards = shots.map((s) => `<figure><figcaption>${s.name} <code>${s.path}</code></figcaption>${
    failed.includes(s.name) ? "<p>撮影失敗</p>" : `<a href="${s.name}.png"><img src="${s.name}.png" width="${winW}" height="${winH}" alt="${s.name}"></a>`
  }</figure>`).join("\n");
  writeFileSync(join(out, "index.html"), `<!DOCTYPE html>
<html lang="ja"><meta charset="utf-8"><title>プレビュー一覧</title>
<style>body{font-family:sans-serif;background:#222;color:#eee;display:flex;flex-wrap:wrap;gap:16px;margin:16px}
figure{margin:0;max-width:100%}img{max-width:100%;height:auto;border:1px solid #666}</style>
${cards}
</html>
`);
  console.log(`一覧: ${join(out, "index.html")}`);
} finally {
  cdp?.close();
  cleanup();
}
process.exitCode = failed.length ? 1 : 0;
