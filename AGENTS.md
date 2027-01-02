# だれでもピアノ：プロジェクトルール

## 1. 概要と公開前提
- 家族（ユーザーとお子さん）向けの、広告ゼロ・iPhone 横画面 PWA。
- 公開先：GitHub Pages。Public リポジトリ `ISB-m/daredemo-piano` / <https://isb-m.github.io/daredemo-piano/>。`git push` すると全世界に公開される。
- **著作権・公開ルール**
  - 公式画像の直貼り・転載は禁止。必ず SVG を自作し、公式のバランスに忠実に再現する。
  - 音源は MIT / CC0 / PD / CC BY など利用を許諾されたものだけを使い、`README.md` にクレジットを明記する。
  - 本家の画面録画やスクショなどの検証ファイルは `tmp_uploads/` か `tmp_previews/`（`.gitignore` 対象）に置き、**絶対にコミットしない**。

## 2. ディレクトリ・モジュール構造
| パス | 役割 |
|---|---|
| `index.html` | 極薄シェル（ホーム枠・`scene-free`・鍵盤・スクリプト読込のみ） |
| `app.js` | 共通演奏エンジン、60fps ループ、鍵盤入力、フィナーレ制御、`?preview=` 制御 |
| `audio.js` | FluidR3_GM Bright Acoustic Piano（`E3 / MIDI 52`〜`E7 / MIDI 100` の全49鍵）＋実録音 SE |
| `songs/registry.js`、`songs/<id>.js` | 曲の登録。1曲＝1モジュール |
| `style.css` | 画面と曲モードごとの見た目 |
| `sw.js` | PWA オフラインキャッシュ |
| `scripts/` | `check.mjs`、`bump-version.mjs`、`render-melody-wav.mjs`、`capture-previews.mjs` |
| `tools/upload_server.py` | iPhone から動画・画像を一時受信（AirDrop の代替、`tmp_uploads/` に保存） |

曲モジュールが持つ項目：`id`, `title`, `ariaLabel`, `modeClass`, `offsets`, `cardSvg`, `stageSvg`, `previewPresets`, `init`, `updateStage`, `tick`, `spawnFinaleItem`, `clearTapTimers`

## 3. デザイン・演出・操作性の鉄則
- **イラスト**：自己流のデフォルメアレンジはしない。公式映像・参考フレームで構図とパーツ比率を実測してから SVG を描く。
- **引き構図**：ステージ SVG は `viewBox="0 0 1280 260"` が基準（iPhone 横 `844×390` でアップになりすぎず、見切れない）。
- **鍵盤と背景**：曲ごとに `#play-screen.mode-<id>` の背景色・グラデーションをステージの地面色に合わせ、鍵盤枠を浮かせない。
- **鍵の点灯**：固定の虹色で、押している間だけ点灯。最終音だけはフィナーレ終了まで維持。
- **子どもの連打・同時押し対策（必須）**
  - アニメーションは 60fps の `requestAnimationFrame` による物理補間。iOS Safari では SVG の `transform` に CSS `transition` を使わない。
  - 全キャラにジャンプの天井ガードと上下左右の座標クランプを入れる（連打しても画面外に消えない）。
  - キャラ直接タップの表情タイマーは `clearTapTimers()` で一元管理し、競合で顔が崩れないようにする。
  - 曲モードの鍵盤入力は、50ms の同時押しガードと、白鍵間の 2px 隙間をまたぐときの前鍵保持を維持する。
- **音質**：電子合成音は使わない（実録音ピアノと実録音 SE のみ）。

## 4. 新曲追加の標準ワークフロー
1曲追加＝1スレッドを目安に、小さく進める（長大スレッド化を防ぐ）。

### 採譜ゲート（最重要・実装前に通す）
1. 記憶だけで書かない。まず YouTube の「ドレミ付き簡単ピアノ／光る鍵盤」動画や公開 MIDI・ABC記譜を探し、`yt-dlp`＋動画フレーム（目）＋ピアノ単音（耳）のダブルチェックで一次ソースを押さえる（動画側の誤採譜に備え原曲ともクロスチェックする。bot 確認が出た場合は回避せずユーザーへ共有を依頼する）。
2. 音数と音程を歌詞単位で照合する。
3. `node scripts/render-melody-wav.mjs <id>`（または `--offsets=...`）で実音 WAV を作り、通して聴いて確認してから実装に進む。

### サブエージェント（Gemini Carbon など）に音声解析を頼むとき
- 依頼範囲は「音数と音程の確定」と「誤りの指摘」だけに限定する。
- 数秒刻みのフォルマント解析などの過剰な音響深掘りは**明示的に禁止**する（過去に50分停滞した）。

### チェックリスト
1. `songs/<id>.js` を作成して登録する。
2. `index.html` の `<script>`、`style.css` の `#play-screen.mode-<id>`、`sw.js` の `ASSETS` に追加する。
3. `node scripts/bump-version.mjs` でキャッシュバージョンを一括同期する。
4. `node scripts/check.mjs` で構文・音域・キャッシュ整合を確認する。
5. `node scripts/capture-previews.mjs` で iPhone 横 `844×390` の見た目を実測確認する。
6. `README.md` の収録曲一覧を更新して `git push` する。GitHub Pages に反映されたら、iPhone はホーム画面アプリを一度スワイプ終了して再起動する。

## 5. iPhone PWA の注意点
- 消音スイッチが ON だと Web Audio は無音になる。
- OS の横画面強制ロックはできないため、縦画面ビューポート時は自動で90°回転して常に横画面と同じ表示を維持する（OS側で横向きになったときは回転を外して同じ見た目を保つ）。
- この環境は AirDrop が不安定なので、iPhone から Mac への素材共有は `python3 tools/upload_server.py` を使う。
