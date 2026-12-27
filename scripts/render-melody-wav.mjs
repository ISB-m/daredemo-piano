#!/usr/bin/env node
// 採譜確認用ピアノ WAV 生成:
//   node scripts/render-melody-wav.mjs <songId> [--oct=4] [--bpm=140] [--out=tmp_previews/<songId>.wav]
//   node scripts/render-melody-wav.mjs --offsets="4,7,12" [--oct=4] [--bpm=140] [--out=...]
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import {
  ROOT, baseC, ensureDir, legacyOffsets, loadSongs, midiName, pianoSamples,
} from "./lib/project.mjs";

const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};

let values, positionals;
try {
  ({ values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      offsets: { type: "string" },
      oct: { type: "string", default: "4" },
      bpm: { type: "string", default: "140" },
      out: { type: "string" },
    },
  }));
} catch (e) {
  fail(e.message);
}

const oct = Number(values.oct);
const bpm = Number(values.bpm);
if (!Number.isInteger(oct)) fail("--oct は整数で指定してください");
if (!(bpm > 0)) fail("--bpm は正の数で指定してください");

const songId = positionals[0];
let offsets;
if (values.offsets !== undefined) {
  const parts = values.offsets.split(",").map((s) => s.trim()).filter(Boolean);
  offsets = parts.map(Number);
  if (!parts.length || !offsets.every(Number.isInteger)) fail("--offsets は整数のカンマ区切りで指定してください");
} else if (songId) {
  const { songs, errors } = loadSongs();
  offsets = songs.find((s) => s.song?.id === songId)?.song.offsets;
  if (!offsets) {
    const legacy = legacyOffsets();
    offsets = legacy[songId] ?? (/^pom/.test(songId) ? legacy.pompom : undefined);
    if (!offsets) {
      const known = [...songs.map((s) => s.song?.id), ...Object.keys(legacy)];
      fail([...errors, `曲 "${songId}" が見つかりません。指定できる曲: ${[...new Set(known)].join(", ") || "なし"}`].join("\n"));
    }
  }
  if (!offsets.length || !offsets.every(Number.isInteger)) fail(`曲 "${songId}" の offsets が不正です`);
} else {
  fail("使い方: node scripts/render-melody-wav.mjs <songId> | --offsets=\"0,4,7\" [--oct=4] [--bpm=140] [--out=path.wav]");
}

const samples = pianoSamples();
if (!samples.size) fail("samples_bright/ に MP3 がありません");

const out = values.out
  ? resolve(values.out)
  : join(ROOT, "tmp_previews", `${songId ?? "melody"}.wav`);
ensureDir(dirname(out));

const RATE = 44100;
const beat = 60 / bpm;
const ring = Math.min(2.0, beat + 0.6); // 次の音に少し重ねて余韻を残す
const fade = Math.min(0.4, ring / 2);
const midis = offsets.map((o) => baseC(oct) + o);
const unique = [...new Set(midis)];

const inputs = [];
const filters = [];
const interpolated = [];
unique.forEach((midi, i) => {
  const src = [...samples.keys()].reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a));
  inputs.push("-i", samples.get(src));
  let chain = `[${i}:a]aresample=${RATE}`;
  if (src !== midi) {
    interpolated.push(`${midiName(midi)}←${midiName(src)}`);
    chain += `,asetrate=${Math.round(RATE * 2 ** ((midi - src) / 12))},aresample=${RATE}`;
  }
  chain += `,atrim=0:${ring},apad=whole_dur=${ring},afade=t=out:st=${ring - fade}:d=${fade}`;
  const count = midis.filter((m) => m === midi).length;
  filters.push(`${chain},asplit=${count}${Array.from({ length: count }, (_, k) => `[u${i}_${k}]`).join("")}`);
});

const used = new Map();
midis.forEach((midi, n) => {
  const i = unique.indexOf(midi);
  const k = used.get(i) ?? 0;
  used.set(i, k + 1);
  filters.push(`[u${i}_${k}]adelay=delays=${Math.round(n * beat * RATE)}S:all=1[n${n}]`);
});
const labels = midis.map((_, n) => `[n${n}]`).join("");
const mix = midis.length > 1 ? `amix=inputs=${midis.length}:duration=longest:normalize=0,` : "";
filters.push(`${labels}${mix}anull[out]`);

const ffmpeg = (args) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-y", ...args], { encoding: "utf8" });
  if (r.error) throw new Error(`ffmpeg を実行できません: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`ffmpeg が失敗しました:\n${r.stderr}`);
  return r.stderr;
};

// サンプルは音量が小さいので、一度ミックスしてからピークを -3dB に揃える
const work = mkdtempSync(join(tmpdir(), "piano-wav-"));
try {
  const mixed = join(work, "mix.wav");
  ffmpeg([...inputs, "-filter_complex", filters.join(";"), "-map", "[out]", "-c:a", "pcm_f32le", mixed]);
  const peak = Number(ffmpeg(["-i", mixed, "-af", "volumedetect", "-f", "null", "-"]).match(/max_volume: (-?[\d.]+) dB/)?.[1]);
  const gain = Number.isFinite(peak) ? -3 - peak : 0;
  ffmpeg(["-i", mixed, "-af", `volume=${gain.toFixed(1)}dB`, "-c:a", "pcm_s16le", out]);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  rmSync(work, { recursive: true, force: true });
}
if (process.exitCode) process.exit();

console.log(`生成: ${out}`);
console.log(`  ${midis.length} 音 / オクターブ${oct} / ${bpm} BPM / 約 ${((midis.length - 1) * beat + ring).toFixed(1)} 秒`);
console.log(`  音名: ${midis.map(midiName).join(" ")}`);
if (interpolated.length) console.log(`  ピッチ補間: ${interpolated.join(", ")}`);
