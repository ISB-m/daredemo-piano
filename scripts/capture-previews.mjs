#!/usr/bin/env node
// iPhone 横画面 (844×390) のスクショ一括撮影:  node scripts/capture-previews.mjs [--out=tmp_previews]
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

const { values } = parseArgs({ options: { out: { type: "string" } } });
const out = values.out ? resolve(values.out) : join(ROOT, "tmp_previews");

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
  { name: "home", path: "/" },
  { name: "free", path: "/?preview=free" },
  ...ids.map((id) => ({ name: id, path: `/?preview=${id}` })),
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

// 注: --screenshot 時の表示領域は window-size どおり（--dump-dom 時の innerHeight は小さく出る）
function shoot(url, png) {
  profile = mkdtempSync(join(tmpdir(), "piano-chrome-"));
  return new Promise((done) => {
    child = spawn(CHROME, [
      "--headless=new", "--disable-gpu", "--window-size=844,390", "--virtual-time-budget=2500",
      "--hide-scrollbars", "--force-device-scale-factor=1", "--no-first-run",
      "--no-default-browser-check", `--user-data-dir=${profile}`, `--screenshot=${png}`, url,
    ], { stdio: "ignore" });
    // 撮影後に Chrome が終了しないことがあるので打ち切る
    const timer = setTimeout(() => child.kill("SIGKILL"), 30000);
    const finish = () => {
      clearTimeout(timer);
      child = null;
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      done(existsSync(png) && statSync(png).size > 0);
    };
    child.once("exit", finish);
    child.once("error", finish);
  });
}

const failed = [];
try {
  ensureDir(out);
  await new Promise((ok, ng) => server.once("error", ng).listen(0, "127.0.0.1", ok));
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const shot of shots) {
    const png = join(out, `${shot.name}.png`);
    rmSync(png, { force: true }); // 前回の画像を成功と取り違えないように
    const ok = await shoot(origin + shot.path, png);
    console.log(`${ok ? "✅" : "❌"} ${shot.name}  ${shot.path}`);
    if (!ok) failed.push(shot.name);
  }
  const cards = shots.map((s) => `<figure><figcaption>${s.name} <code>${s.path}</code></figcaption>${
    failed.includes(s.name) ? "<p>撮影失敗</p>" : `<a href="${s.name}.png"><img src="${s.name}.png" width="844" height="390" alt="${s.name}"></a>`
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
  cleanup();
}
process.exitCode = failed.length ? 1 : 0;
