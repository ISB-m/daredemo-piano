#!/usr/bin/env node
// 一括静的・整合性チェック:  node scripts/check.mjs
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import {
  ROOT, baseC, listFiles, loadSongs, midiName, pianoSamples, read, songFiles,
} from "./lib/project.mjs";

const errors = [];
const warnings = [];
const section = (title) => console.log(`\n■ ${title}`);

// ---------- 構文 ----------
section("構文チェック（node --check）");
const jsFiles = ["audio.js", "app.js", "sw.js", ...listFiles("songs", ".js")];
for (const rel of jsFiles) {
  if (!existsSync(join(ROOT, rel))) {
    errors.push(`${rel} が見つかりません`);
    continue;
  }
  const r = spawnSync(process.execPath, ["--check", join(ROOT, rel)], { encoding: "utf8" });
  if (r.status !== 0) errors.push(`${rel}: 構文エラー\n${r.stderr.trim()}`);
}
console.log(`  ${jsFiles.length} ファイルを確認`);

// ---------- index.html / sw.js ----------
const isLocal = (url) => !/^([a-z]+:|\/\/|#)/i.test(url);
const norm = (url) => url.replace(/^\.\//, "");
const versionOf = (url) => url.match(/\?v=(\d+)/)?.[1];

const html = read("index.html").replace(/<!--[\s\S]*?-->/g, "");
const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)]
  .map((m) => m[1])
  .filter(isLocal);

let sw = null;
try {
  const context = vm.createContext({ console });
  context.self = { addEventListener() {}, skipWaiting() {}, clients: {} };
  context.importScripts = (...paths) =>
    paths.forEach((p) => vm.runInContext(read(norm(p.split("?")[0])), context));
  sw = vm.runInContext(`${read("sw.js")}\n;({ CACHE_NAME, ASSETS: [...ASSETS] })`, context, { timeout: 2000 });
} catch (e) {
  errors.push(`sw.js から CACHE_NAME / ASSETS を読めません（${e.message}）`);
}

section("キャッシュバージョン");
if (sw) {
  const found = [];
  for (const url of refs) if (versionOf(url)) found.push([`index.html ${url}`, versionOf(url)]);
  const cache = sw.CACHE_NAME.match(/^daredemo-piano-v(\d+)$/)?.[1];
  if (cache) found.push(["sw.js CACHE_NAME", cache]);
  else errors.push(`sw.js の CACHE_NAME が daredemo-piano-vN の形式ではありません: ${sw.CACHE_NAME}`);
  for (const url of sw.ASSETS) if (versionOf(url)) found.push([`sw.js ASSETS ${url}`, versionOf(url)]);

  for (const url of refs.filter((u) => /\.(js|css)(\?|$)/.test(u) && !versionOf(u))) {
    errors.push(`index.html の ${url} に ?v=N がありません`);
  }
  const versions = [...new Set(found.map(([, v]) => v))];
  if (versions.length > 1) {
    const detail = found.map(([where, v]) => `      v${v}  ${where}`).join("\n");
    errors.push(`バージョン番号が揃っていません（node scripts/bump-version.mjs で同期できます）\n${detail}`);
  } else {
    console.log(`  v${versions[0] ?? "?"}（${found.length} か所）`);
  }
}

section("Service Worker の ASSETS 登録漏れ");
if (sw) {
  const assets = new Set(sw.ASSETS.map(norm));
  for (const url of refs) {
    if (!assets.has(norm(url))) errors.push(`sw.js の ASSETS に ${url} がありません（index.html で読み込み中）`);
  }
  for (const rel of [...listFiles("sfx", ".mp3"), ...listFiles("samples_bright", ".mp3")]) {
    if (!assets.has(rel)) errors.push(`sw.js の ASSETS に ./${rel} がありません`);
  }
  for (const url of sw.ASSETS) {
    const path = norm(url).split("?")[0];
    // 1つでも欠けると cache.addAll 全体が失敗する
    if (path && !existsSync(join(ROOT, path))) errors.push(`sw.js の ASSETS の ${url} が実在しません`);
  }
  console.log(`  ASSETS ${sw.ASSETS.length} 件を確認`);
}
for (const url of refs) {
  if (!existsSync(join(ROOT, url.split("?")[0]))) errors.push(`index.html の ${url} が実在しません`);
}

// ---------- 曲データ ----------
section("曲データ（songs/*.js）");
if (songFiles().length === 0) {
  console.log("  songs/*.js が無いためスキップ");
} else {
  const loaded = new Set(refs.map((u) => norm(u.split("?")[0])));
  for (const rel of listFiles("songs", ".js")) {
    if (!loaded.has(rel)) errors.push(`index.html で ${rel} が読み込まれていません`);
  }

  const { songs, errors: loadErrors } = loadSongs();
  errors.push(...loadErrors);
  const samples = pianoSamples();
  const ids = new Set();
  const isText = (v) => (typeof v === "string" && v.trim() !== "") || typeof v === "function";
  const isFn = (v) => typeof v === "function";
  const rules = {
    id: (v) => typeof v === "string" && v !== "",
    title: (v) => typeof v === "string" && v !== "",
    offsets: (v) => Array.isArray(v) && v.length > 0 && v.every(Number.isInteger),
    cardSvg: isText,
    stageSvg: isText,
    init: isFn,
    updateStage: isFn,
    tick: isFn,
    spawnFinaleItem: isFn,
    clearTapTimers: isFn,
  };

  for (const { file, song } of songs) {
    const label = `${song?.title ?? song?.id ?? "?"}（${file}）`;
    for (const [key, ok] of Object.entries(rules)) {
      if (song?.[key] === undefined) errors.push(`${label}: 必須プロパティ ${key} がありません`);
      else if (!ok(song[key])) errors.push(`${label}: プロパティ ${key} の型か中身が不正です`);
    }
    if (ids.has(song?.id)) errors.push(`${label}: id "${song.id}" が重複しています`);
    ids.add(song?.id);
    if (!rules.offsets(song?.offsets)) continue;

    for (const oct of [4, 5, 6]) {
      const missing = [...new Set(song.offsets.map((o) => baseC(oct) + o))]
        .filter((m) => !samples.has(m))
        .sort((a, b) => a - b);
      if (missing.length) {
        warnings.push(`${label}: オクターブ${oct} で個別サンプルが無い音 → ${missing.map(midiName).join(", ")}（補間再生になります）`);
      }
    }
    console.log(`  ${label}: ${song.offsets.length} 音`);
  }
}

// ---------- まとめ ----------
console.log("\n==================== 結果 ====================");
for (const w of warnings) console.log(`⚠️  ${w}`);
for (const e of errors) console.log(`❌ ${e}`);
console.log(errors.length
  ? `NG: エラー ${errors.length} 件 / 警告 ${warnings.length} 件`
  : `✅ OK: エラーなし / 警告 ${warnings.length} 件`);
process.exitCode = errors.length ? 1 : 0;
