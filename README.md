# だれでもピアノ（広告なしPWA）

何歳でも楽しく弾ける、広告ゼロの子ども向けWebピアノアプリ（PWA）です。
Safariの共有ボタン →「ホーム画面に追加」から起動すると、全画面＆オフラインで遊べます。
スマホを縦固定にしたままでも、そのまま縦持ちレイアウトで弾けるほか、ボタン1つで90°回転した横向きピアノにも切り替えられます。

公開URL：<https://isb-m.github.io/daredemo-piano/>

## 収録コンテンツ
- どんぐりころころ
- ポムポムビート☆（フルサビ）
- さんぽ（となりのトトロ：大・中・小トトロ）
- ハッピーバースデー
- ぴ〜ぴ〜ぱお！（はなかっぱOP：はなかっぱ＆ももかっぱ）
- それもいいね（Wakeys / こっちのけんと）
- Summer（久石譲『菊次郎の夏』）
- オクラホマミキサー（わらの中の七面鳥）
- ふつうのピアノ

全8曲＋ふつうのピアノ。

## iPhoneで更新を反映する
GitHub Pagesへの反映後、ホーム画面アプリを一度スワイプして終了し、再起動します。

## 開発用コマンド
リポジトリ直下で実行します。開発ルールは [AGENTS.md](AGENTS.md) を参照してください。

| 用途 | コマンド |
|---|---|
| ローカル起動（<http://localhost:8766/>） | `python3 -m http.server 8766` |
| 構文・音域・キャッシュ整合チェック | `node scripts/check.mjs` |
| キャッシュバージョン一括同期 | `node scripts/bump-version.mjs` |
| メロディの実音WAV生成 | `node scripts/render-melody-wav.mjs <id>`（または `--offsets=...`） |
| iPhone横（844×390）の見た目確認 | `node scripts/capture-previews.mjs` |
| iPhoneから動画・画像を受信（`tmp_uploads/`） | `python3 tools/upload_server.py` |

## 音源クレジット
- Piano & Glockenspiel samples: FluidR3_GM via `gleitz/midi-js-soundfonts` (MIT)
- Applause: `Sound Effects - Applause after a concert.ogg` (Wikimedia Commons, CC0)
- Wind chime: `Windchime.ogg` (Wikimedia Commons, Public Domain)
- Boing SFX: `Boing_raw.ogg` (Wikimedia Commons, CC BY 4.0)
- Water drop SFX: `Water_drops_dripping.ogg` (Wikimedia Commons, CC BY-SA 3.0)
