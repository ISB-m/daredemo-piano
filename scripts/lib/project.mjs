// scripts/ 共通処理（曲データの読み込み・音名・サンプル一覧）
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

const NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

// C4 = MIDI 60
export const midiName = (midi) => `${NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;
export const baseC = (oct) => (oct + 1) * 12;

export const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

export function listFiles(dir, ext) {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs).filter((f) => f.endsWith(ext)).sort().map((f) => `${dir}/${f}`);
}

export const songFiles = () => listFiles("songs", ".js").filter((f) => f !== "songs/registry.js");

/** samples_bright/ に実在する MP3 の Map(midi -> 絶対パス) */
export function pianoSamples() {
  const map = new Map();
  for (const rel of listFiles("samples_bright", ".mp3")) {
    const m = rel.match(/\/([A-G]b?)(-?\d)\.mp3$/);
    if (m && NAMES.includes(m[1])) map.set(baseC(Number(m[2])) + NAMES.indexOf(m[1]), join(ROOT, rel));
  }
  return map;
}

// 何を呼んでも何もしないダミー（曲ファイルがトップレベルで DOM に触れても落ちないように）
function stub() {
  const proxy = new Proxy(function () {}, {
    get: (_, key) => (key === Symbol.toPrimitive ? () => "" : key === "then" ? undefined : proxy),
    apply: () => proxy,
    construct: () => proxy,
    set: () => true,
  });
  return proxy;
}

/**
 * songs/*.js を vm で評価して registerPianoSong に渡された定義を集める。
 * 戻り値: { songs: [{ file, song }], errors: [文字列] }
 */
export function loadSongs() {
  const songs = [];
  const errors = [];
  let current = "";
  const register = (song) => songs.push({ file: current, song });

  const sandbox = {
    console, document: stub(), navigator: stub(), localStorage: stub(), location: stub(),
    Audio: stub(), Image: stub(),
    setTimeout: () => 0, setInterval: () => 0, clearTimeout() {}, clearInterval() {},
    requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    performance: { now: () => 0 },
  };
  sandbox.window = sandbox.self = sandbox;
  sandbox.registerPianoSong = register;
  const context = vm.createContext(sandbox);

  const run = (rel) => {
    current = rel;
    try {
      vm.runInContext(read(rel), context, { filename: rel, timeout: 2000 });
    } catch (e) {
      errors.push(`${rel}: 評価に失敗しました（${e.message}）`);
    }
  };

  // 曲が共通ヘルパーを使えるように registry.js を先に読み、登録関数だけ差し替える
  if (existsSync(join(ROOT, "songs/registry.js"))) run("songs/registry.js");
  sandbox.registerPianoSong = register;

  for (const rel of songFiles()) {
    const before = songs.length;
    const errorsBefore = errors.length;
    run(rel);
    if (songs.length === before && errors.length === errorsBefore) {
      errors.push(`${rel}: registerPianoSong が呼ばれていません`);
    }
  }
  return { songs, errors };
}

/** 分割前の app.js にある `const XXX_OFFSETS = [...]` を { xxx: [...] } で返す */
export function legacyOffsets() {
  const out = {};
  if (!existsSync(join(ROOT, "app.js"))) return out;
  for (const m of read("app.js").matchAll(/const\s+([A-Z0-9]+)_OFFSETS\s*=\s*(\[[\s\S]*?\])\s*;/g)) {
    out[m[1].toLowerCase()] = [...vm.runInNewContext(m[2], {}, { timeout: 1000 })];
  }
  return out;
}

/** 出力先を作る。tmp_previews/ は中身が git に混ざらないようにする */
export function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
  if (dir === join(ROOT, "tmp_previews") && !existsSync(join(dir, ".gitignore"))) {
    writeFileSync(join(dir, ".gitignore"), "*\n");
  }
}
