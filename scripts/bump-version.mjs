#!/usr/bin/env node
// キャッシュバージョン一括同期:  node scripts/bump-version.mjs [番号] [--dry-run]
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, read } from "./lib/project.mjs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const rest = args.filter((a) => a !== "--dry-run");
if (rest.length > 1 || (rest.length === 1 && !/^[1-9]\d*$/.test(rest[0]))) {
  console.error("使い方: node scripts/bump-version.mjs [番号] [--dry-run]");
  process.exit(1);
}

const targets = [
  // index.html はローカル参照の src / href だけ（外部 URL は触らない）
  { file: "index.html", patterns: [/(\b(?:src|href)\s*=\s*["'](?![a-z]+:|\/\/)[^"'?]+\?v=)(\d+)/gi] },
  { file: "sw.js", patterns: [/(daredemo-piano-v)(\d+)/g, /(\?v=)(\d+)/g] },
].map((t) => ({ ...t, text: read(t.file) }));

const current = [];
for (const t of targets) {
  for (const p of t.patterns) {
    const hits = [...t.text.matchAll(p)].map((m) => Number(m[2]));
    if (!hits.length) {
      console.error(`${t.file} にバージョン表記が見つかりません（${p.source}）。何も変更していません。`);
      process.exit(1);
    }
    current.push(...hits);
  }
}

const next = rest.length ? Number(rest[0]) : Math.max(...current) + 1;
console.log(`現在: ${[...new Set(current)].map((v) => `v${v}`).join(", ")} → v${next}${dryRun ? "（dry-run: 書き込みません）" : ""}`);

for (const t of targets) {
  let text = t.text;
  for (const p of t.patterns) text = text.replace(p, (_, head) => `${head}${next}`);
  const before = t.text.split("\n");
  text.split("\n").forEach((line, i) => {
    if (line !== before[i]) console.log(`  ${t.file}:${i + 1}: ${before[i].trim()} → ${line.trim()}`);
  });
  if (!dryRun && text !== t.text) writeFileSync(join(ROOT, t.file), text);
}
