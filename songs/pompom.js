// 曲モジュール②：ポムポムビート☆（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ②：プリンとマフィンのポムポムビート☆ フルサビ（原曲キー Eメジャー・全86音） ====================
  // 基準Cからの半音オフセット：B↓=-1, C#=1, E=4, F#=6, G#=8, A=9, B=11, E↑=16
  const OFFSETS = [
    // チャームポイントはー (8)
    4, 6, 8, 9, 11, 9, 8, 6,
    // おしりのしるしー (7)
    8, 4, 4, 1, -1, 8, 8,
    // みぎにひだりに いっしょに bounce! ポムポムしよ？ ワン・ツー・スリー！ (16)
    4, 6, 8, 9, 11, 9, 8, 8, 8, 4, 16, 4, 16, 8, 8, 8,
    // ① ポッ・ポッ・ポ ポムポム (7)
    4, 4, 4, 6, 8, 6, 8,
    // ② ポッ・ポッ・ポ ポムポム (7)
    4, 4, 4, 1, -1, 1, -1,
    // ③ ポッ・ポッ・ポ ポムポム (7)
    4, 4, 4, 6, 8, 6, 8,
    // ④ ポッ・ポポ・ポポ ポムポム (9)
    4, 4, 4, 4, 4, 1, -1, 1, -1,
    // ⑤ ポッ・ポッ・ポ ポムポム (7)
    4, 4, 4, 6, 8, 6, 8,
    // ⑥ ポッ・ポッ・ポ ポムポム (7)
    4, 4, 4, 1, -1, 1, -1,
    // ⑦ ポッ・ポポ・ポポ ポムポム！(9) + 決め「ぼくプリン！」(2)
    4, 4, 4, 4, 4, 6, 8, 6, 8, 8, 16
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="144" fill="#f9be26"/>
  <g fill="#ffe47a" opacity="0.72">
    <circle cx="38" cy="36" r="7"/>
    <polygon points="274,26 286,44 264,46"/>
    <rect x="26" y="102" width="16" height="6" rx="3" transform="rotate(-22 34 105)"/>
    <g transform="translate(278,104) rotate(24) scale(0.7)">
      <rect x="-10" y="-4" width="20" height="8" rx="3"/>
      <circle cx="-11" cy="-4" r="4.5"/><circle cx="-11" cy="4" r="4.5"/>
      <circle cx="11" cy="-4" r="4.5"/><circle cx="11" cy="4" r="4.5"/>
    </g>
    <circle cx="164" cy="122" r="5"/>
  </g>
  <!-- プリンくん（洋ナシ下ぶくれ型・大きく垂れた耳・離れ目・一体ω口） -->
  <g transform="translate(128, 92) scale(0.56)" stroke="#5b2c12" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-46,-48 C-78,-44 -100,-12 -92,10 C-86,24 -64,22 -52,4" fill="#fff4a3"/>
    <path d="M46,-48 C78,-44 100,-12 92,10 C86,24 64,22 52,4" fill="#fff4a3"/>
    <path d="M-48,-46 C-42,-78 42,-78 48,-46 C56,-14 70,12 64,46 C60,64 48,74 34,74 C34,84 18,86 14,76 C5,78 -5,78 -14,76 C-18,86 -34,84 -34,74 C-48,74 -60,64 -64,46 C-70,12 -56,-14 -48,-46 Z" fill="#fff4a3"/>
    <path d="M-48,-42 C-52,-20 -55,-2 -54,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
    <path d="M48,-42 C52,-20 55,-2 54,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
    <path d="M-32,-68 C-34,-86 34,-86 32,-68 C32,-56 -32,-56 -32,-68 Z" fill="#6b3415"/>
    <path d="M0,-82 L0,-92" stroke="#5b2c12" stroke-width="6"/>
    <path d="M-44,10 C-24,6 -20,28 -40,30" fill="#fff4a3"/>
    <path d="M44,10 C24,6 20,28 40,30" fill="#fff4a3"/>
    <circle cx="-25" cy="-28" r="4.6" fill="#5b2c12" stroke="none"/>
    <circle cx="25" cy="-28" r="4.6" fill="#5b2c12" stroke="none"/>
    <path d="M-4.5,-24 C-4.5,-27 4.5,-27 4.5,-24 C4.5,-21 1.5,-19 0,-19 C-1.5,-19 -4.5,-21 -4.5,-24 Z" fill="#5b2c12" stroke="none"/>
    <path d="M-12,-14 C-10,-8 -2,-8 0,-18 C2,-8 10,-8 12,-14" fill="none" stroke-width="4.2"/>
  </g>
  <!-- マフィンくん -->
  <g transform="translate(216, 112) scale(0.68)" stroke="#5b2c12" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="-22" cy="-32" r="10.5" fill="#ffffff"/>
    <circle cx="22" cy="-32" r="10.5" fill="#b47b4e"/>
    <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="#ffffff"/>
    <path d="M1,-34 C18,-35 28,-24 27,-8 C29,-2 24,2 18,-1 C12,-4 6,-15 1,-34 Z" fill="#b47b4e" stroke="none"/>
    <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="none"/>
    <path d="M-20,6 C-11,4 -9,16 -18,17" fill="#ffffff"/>
    <path d="M20,6 C11,4 9,16 18,17" fill="#ffffff"/>
    <circle cx="-13" cy="-10" r="3.4" fill="#5b2c12" stroke="none"/>
    <circle cx="13" cy="-10" r="3.4" fill="#5b2c12" stroke="none"/>
    <path d="M-6,-4 C-4,1 -1,1 0,-5 C1,1 4,1 6,-4" fill="none" stroke-width="3.2"/>
  </g>
</svg>`;

  // ==================== ステージ絵 ====================
  const STAGE_SVG = `<svg id="scene-pompom" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pomBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8b91e"/>
      <stop offset="100%" stop-color="#ffd24c"/>
    </linearGradient>
    <linearGradient id="caramelFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8a4b24"/>
      <stop offset="100%" stop-color="#703b1d"/>
    </linearGradient>
    <g id="pomBone">
      <rect x="-12" y="-4.5" width="24" height="9" rx="3.5"/>
      <circle cx="-13" cy="-4.5" r="5"/><circle cx="-13" cy="4.5" r="5"/>
      <circle cx="13" cy="-4.5" r="5"/><circle cx="13" cy="4.5" r="5"/>
    </g>
  </defs>

  <!-- ポムポムイエロー背景 -->
  <rect x="-120" y="0" width="1520" height="260" fill="url(#pomBg)"/>

  <!-- MV風のほね・まる・さんかく・紙吹雪（ふんわり浮遊） -->
  <g fill="#ffe885" opacity="0.78">
    <g class="pom-confetti" style="--dur:3.4s; --delay:-0.5s;"><use href="#pomBone" transform="translate(150,74) rotate(-24) scale(1.05)"/></g>
    <g class="pom-confetti" style="--dur:4.1s; --delay:-1.7s;"><circle cx="290" cy="48" r="10"/></g>
    <g class="pom-confetti" style="--dur:3.8s; --delay:-2.3s;"><polygon points="420,92 436,116 406,118"/></g>
    <g class="pom-confetti" style="--dur:3.2s; --delay:-0.9s;"><rect x="520" y="34" width="22" height="9" rx="4" transform="rotate(20 531 38)"/></g>
    <g class="pom-confetti" style="--dur:4.3s; --delay:-1.1s;"><use href="#pomBone" transform="translate(765,52) rotate(18) scale(0.95)"/></g>
    <g class="pom-confetti" style="--dur:3.6s; --delay:-2.8s;"><circle cx="940" cy="84" r="11"/></g>
    <g class="pom-confetti" style="--dur:3.9s; --delay:-0.3s;"><polygon points="1090,42 1108,68 1074,68"/></g>
    <g class="pom-confetti" style="--dur:3.5s; --delay:-1.9s;"><use href="#pomBone" transform="translate(1165,126) rotate(-18) scale(0.95)"/></g>
    <g class="pom-confetti" style="--dur:4.0s; --delay:-2.1s;"><rect x="215" y="138" width="20" height="8" rx="4" transform="rotate(-16 225 142)"/></g>
  </g>

  <!-- リズムに合わせて弾けるビート波紋レイヤー -->
  <g id="pom-beat-rings"></g>

  <!-- 下辺のカラメル色ステージ床（下の鍵盤フレームとシームレスに繋がる！） -->
  <path d="M-120,214 Q320,204 640,212 Q960,220 1400,208 L1400,270 L-120,270 Z" fill="url(#caramelFloor)"/>
  <path d="M-120,214 Q320,204 640,212 Q960,220 1400,208" fill="none" stroke="#ffea94" stroke-width="5" opacity="0.65"/>

  <!-- ===== プリンくん（本物バランスに極限まで似せた造形・60fpsダンス＆3ポーズ！） ===== -->
  <g id="purin-root" transform="translate(555, 162)">
    <ellipse id="purin-shadow" cx="0" cy="54" rx="54" ry="11" fill="#592c12" opacity="0.32"/>
    <g id="purin-motion">
      <g transform="scale(0.68)">
      <!-- ポーズ① 正面（front） -->
      <g id="purin-pose-front" stroke="#5b2c12" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-46,-48 C-78,-44 -100,-12 -92,10 C-86,24 -64,22 -52,4" fill="#fff4a3"/>
        <path d="M46,-48 C78,-44 100,-12 92,10 C86,24 64,22 52,4" fill="#fff4a3"/>
        <path d="M-48,-46 C-42,-78 42,-78 48,-46 C56,-14 70,12 64,46 C60,64 48,74 34,74 C34,84 18,86 14,76 C5,78 -5,78 -14,76 C-18,86 -34,84 -34,74 C-48,74 -60,64 -64,46 C-70,12 -56,-14 -48,-46 Z" fill="#fff4a3"/>
        <path d="M-48,-42 C-52,-20 -55,-2 -54,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M48,-42 C52,-20 55,-2 54,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M-32,-68 C-34,-86 34,-86 32,-68 C32,-56 -32,-56 -32,-68 Z" fill="#6b3415"/>
        <path d="M0,-82 L0,-92" stroke="#5b2c12" stroke-width="6"/>
        <path d="M-44,10 C-24,6 -20,28 -40,30" fill="#fff4a3"/>
        <path d="M44,10 C24,6 20,28 40,30" fill="#fff4a3"/>
        <circle cx="-25" cy="-28" r="4.6" fill="#5b2c12" stroke="none"/>
        <circle cx="25" cy="-28" r="4.6" fill="#5b2c12" stroke="none"/>
        <path d="M-4.5,-24 C-4.5,-27 4.5,-27 4.5,-24 C4.5,-21 1.5,-19 0,-19 C-1.5,-19 -4.5,-21 -4.5,-24 Z" fill="#5b2c12" stroke="none"/>
        <path d="M-12,-14 C-10,-8 -2,-8 0,-18 C2,-8 10,-8 12,-14" fill="none" stroke-width="4.2"/>
      </g>

      <!-- ポーズ② おしりフリフリ（butt：振り返りウィンク＆丸しっぽ＆チャームポイント「＊」！） -->
      <g id="purin-pose-butt" style="display:none;" stroke="#5b2c12" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-40,-48 C-70,-46 -88,-16 -80,8 C-74,20 -56,18 -46,2" fill="#fff4a3"/>
        <path d="M46,-46 C78,-40 98,-10 90,12 C84,26 62,22 50,4" fill="#fff4a3"/>
        <path d="M-46,-46 C-38,-78 44,-78 50,-46 C58,-14 66,14 60,46 C56,64 44,74 30,74 C30,84 14,86 10,76 C2,78 -8,78 -16,76 C-20,86 -36,84 -36,74 C-52,74 -66,62 -68,42 C-72,12 -54,-14 -46,-46 Z" fill="#fff4a3"/>
        <path d="M-44,-40 C-48,-18 -50,-2 -50,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M48,-40 C52,-18 54,-2 54,10" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M-26,-68 C-28,-86 38,-86 36,-68 C36,-56 -26,-56 -26,-68 Z" fill="#6b3415"/>
        <path d="M6,-82 L6,-92" stroke="#5b2c12" stroke-width="6"/>
        <path d="M-6,-28 Q3,-36 11,-28" fill="none" stroke-width="4.2"/>
        <circle cx="38" cy="-28" r="4.4" fill="#5b2c12" stroke="none"/>
        <path d="M13,-24 C13,-27 21,-27 21,-24 C21,-21 18,-19 17,-19 C16,-19 13,-21 13,-24 Z" fill="#5b2c12" stroke="none"/>
        <path d="M7,-14 C9,-8 15,-8 17,-18 C19,-8 25,-8 27,-14" fill="none" stroke-width="3.8"/>
        <path d="M-38,14 C-22,12 -20,38 -36,38 C-48,38 -48,16 -38,14 Z" fill="#fff4a3"/>
        <g transform="translate(-32, 52)" stroke="#5b2c12" stroke-width="3.4">
          <line x1="0" y1="-7" x2="0" y2="7"/>
          <line x1="-6" y1="-3.5" x2="6" y2="3.5"/>
          <line x1="-6" y1="3.5" x2="6" y2="-3.5"/>
        </g>
      </g>

      <!-- ポーズ③ ニコニコ笑顔＆ほっぺ手添え（happy） -->
      <g id="purin-pose-happy" style="display:none;" stroke="#5b2c12" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-46,-50 C-82,-60 -104,-34 -90,-12 C-80,2 -58,-4 -50,-16" fill="#fff4a3"/>
        <path d="M46,-50 C82,-60 104,-34 90,-12 C80,2 58,-4 50,-16" fill="#fff4a3"/>
        <path d="M-48,-46 C-42,-78 42,-78 48,-46 C56,-14 70,12 64,46 C60,64 48,74 34,74 C34,84 18,86 14,76 C5,78 -5,78 -14,76 C-18,86 -34,84 -34,74 C-48,74 -60,64 -64,46 C-70,12 -56,-14 -48,-46 Z" fill="#fff4a3"/>
        <path d="M-48,-42 C-52,-26 -54,-14 -52,-4" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M48,-42 C52,-26 54,-14 52,-4" fill="none" stroke="#fff4a3" stroke-width="6"/>
        <path d="M-32,-68 C-34,-86 34,-86 32,-68 C32,-56 -32,-56 -32,-68 Z" fill="#6b3415"/>
        <path d="M0,-82 L0,-92" stroke="#5b2c12" stroke-width="6"/>
        <path d="M-50,4 C-62,-16 -44,-30 -34,-12" fill="#fff4a3"/>
        <path d="M50,4 C62,-16 44,-30 34,-12" fill="#fff4a3"/>
        <path d="M-34,-26 Q-25,-37 -16,-26" fill="none" stroke-width="4.4"/>
        <path d="M16,-26 Q25,-37 34,-26" fill="none" stroke-width="4.4"/>
        <g stroke="#ff8fa3" stroke-width="2.6">
          <line x1="-38" y1="-15" x2="-42" y2="-9"/>
          <line x1="-32" y1="-15" x2="-36" y2="-9"/>
          <line x1="36" y1="-15" x2="32" y2="-9"/>
          <line x1="42" y1="-15" x2="38" y2="-9"/>
        </g>
        <path d="M-4.5,-24 C-4.5,-27 4.5,-27 4.5,-24 C4.5,-21 1.5,-19 0,-19 C-1.5,-19 -4.5,-21 -4.5,-24 Z" fill="#5b2c12" stroke="none"/>
        <path d="M-12,-14 C-10,-8 -2,-8 0,-18 C2,-8 10,-8 12,-14" fill="none" stroke-width="4.2"/>
      </g>
      </g>
    </g>
  </g>

  <!-- ===== マフィンくん（本物バランスのおもち型＆ココアブチ！） ===== -->
  <g id="muffin-root" transform="translate(745, 184)">
    <ellipse id="muffin-shadow" cx="0" cy="34" rx="28" ry="7" fill="#592c12" opacity="0.3"/>
    <g id="muffin-motion">
      <g transform="scale(0.84)">
      <!-- マフィン正面 -->
      <g id="muffin-pose-front" stroke="#5b2c12" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="-22" cy="-32" r="10.5" fill="#ffffff"/>
        <circle cx="22" cy="-32" r="10.5" fill="#b47b4e"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="#ffffff"/>
        <path d="M1,-34 C18,-35 28,-24 27,-8 C29,-2 24,2 18,-1 C12,-4 6,-15 1,-34 Z" fill="#b47b4e" stroke="none"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="none"/>
        <path d="M-20,6 C-11,4 -9,16 -18,17" fill="#ffffff"/>
        <path d="M20,6 C11,4 9,16 18,17" fill="#ffffff"/>
        <circle cx="-13" cy="-10" r="3.4" fill="#5b2c12" stroke="none"/>
        <circle cx="13" cy="-10" r="3.4" fill="#5b2c12" stroke="none"/>
        <path d="M-6,-4 C-4,1 -1,1 0,-5 C1,1 4,1 6,-4" fill="none" stroke-width="3.2"/>
      </g>

      <!-- マフィンおしりフリフリ -->
      <g id="muffin-pose-butt" style="display:none;" stroke="#5b2c12" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="-22" cy="-32" r="10.5" fill="#b47b4e"/>
        <circle cx="22" cy="-32" r="10.5" fill="#ffffff"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="#ffffff"/>
        <path d="M-28,-16 C-29,-34 -12,-38 4,-35 C-2,-16 -8,4 -27,10 C-32,-2 -29,-10 -28,-16 Z" fill="#b47b4e" stroke="none"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="none"/>
        <circle cx="-4" cy="18" r="8" fill="#ffffff"/>
        <g transform="translate(-4, 30)" stroke="#5b2c12" stroke-width="2.2">
          <line x1="0" y1="-3.5" x2="0" y2="3.5"/>
          <line x1="-3" y1="-1.8" x2="3" y2="1.8"/>
          <line x1="-3" y1="1.8" x2="3" y2="-1.8"/>
        </g>
      </g>

      <!-- マフィン笑顔 -->
      <g id="muffin-pose-happy" style="display:none;" stroke="#5b2c12" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="-22" cy="-32" r="10.5" fill="#ffffff"/>
        <circle cx="22" cy="-32" r="10.5" fill="#b47b4e"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="#ffffff"/>
        <path d="M1,-34 C18,-35 28,-24 27,-8 C29,-2 24,2 18,-1 C12,-4 6,-15 1,-34 Z" fill="#b47b4e" stroke="none"/>
        <path d="M-28,-16 C-30,-42 30,-42 28,-16 C35,4 32,26 18,34 C16,42 7,42 5,36 C2,37 -2,37 -5,36 C-7,42 -16,42 -18,34 C-32,26 -35,4 -28,-16 Z" fill="none"/>
        <path d="M-24,0 C-32,-12 -22,-20 -14,-8" fill="#ffffff"/>
        <path d="M24,0 C32,-12 22,-20 14,-8" fill="#ffffff"/>
        <path d="M-18,-10 Q-13,-17 -8,-10" fill="none" stroke-width="3.2"/>
        <path d="M8,-10 Q13,-17 18,-10" fill="none" stroke-width="3.2"/>
        <circle cx="-18" cy="-2" r="4" fill="#ff8fa3" stroke="none" opacity="0.8"/>
        <circle cx="18" cy="-2" r="4" fill="#ff8fa3" stroke="none" opacity="0.8"/>
        <path d="M-6,-4 Q0,6 6,-4 Z" fill="#ff6b8b" stroke-width="2.6"/>
      </g>
      </g>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let pomBeatRings, purinRoot, purinMotion, purinShadow,
    muffinRoot, muffinMotion, muffinShadow, purinPoses,
    muffinPoses;

  // 直接タップ時の表情タイマー
  let purinTapTimer = null;
  let muffinTapTimer = null;
  let savedPurinPose = "front";
  let savedMuffinPose = "front";

  // ==================== 60fps ダンス物理状態 ====================
  const pomAnim = {
    px: 560, targetPx: 560,
    py: 162, jumpP: 0, velP: 0,
    rotP: 0, targetRotP: 0,
    sqP: 0, sqVelP: 0,
    mx: 750, targetMx: 750,
    my: 184, jumpM: 0, velM: 0,
    rotM: 0, targetRotM: 0,
    sqM: 0, sqVelM: 0,
    purinPose: "front",
    muffinPose: "front",
    phase: 0
  };

  function setPurinPose(pose) {
    const safePose = purinPoses[pose] ? pose : "front";
    if (purinTapTimer && safePose !== "happy") {
      savedPurinPose = safePose;
      return;
    }
    pomAnim.purinPose = safePose;
    for (const k of Object.keys(purinPoses)) {
      purinPoses[k].style.display = k === safePose ? "inline" : "none";
    }
  }

  function setMuffinPose(pose) {
    const safePose = muffinPoses[pose] ? pose : "front";
    if (muffinTapTimer && safePose !== "happy") {
      savedMuffinPose = safePose;
      return;
    }
    pomAnim.muffinPose = safePose;
    for (const k of Object.keys(muffinPoses)) {
      muffinPoses[k].style.display = k === safePose ? "inline" : "none";
    }
  }

  function snapPomAnim() {
    pomAnim.px = pomAnim.targetPx;
    pomAnim.mx = pomAnim.targetMx;
    pomAnim.rotP = pomAnim.targetRotP;
    pomAnim.rotM = pomAnim.targetRotM;
    pomAnim.jumpP = 0; pomAnim.velP = 0;
    pomAnim.jumpM = 0; pomAnim.velM = 0;
    pomAnim.sqP = 0; pomAnim.sqVelP = 0;
    pomAnim.sqM = 0; pomAnim.sqVelM = 0;
    applyPomTransform();
  }

  function applyPomTransform() {
    const idleP = ctx.isInFinale() ? -Math.abs(Math.sin(pomAnim.phase * 5.2)) * 12 : Math.sin(pomAnim.phase * 3.0) * 2.5;
    const idleM = ctx.isInFinale() ? -Math.abs(Math.sin(pomAnim.phase * 5.2 + 0.5)) * 10 : Math.sin(pomAnim.phase * 3.4 + 0.8) * 2.5;
    const wP = pomAnim.purinPose === "butt" ? Math.sin(pomAnim.phase * 11) * 9 : Math.sin(pomAnim.phase * 2.6) * 2;
    const wM = pomAnim.muffinPose === "butt" ? Math.sin(pomAnim.phase * 11 + 0.6) * 10 : Math.sin(pomAnim.phase * 2.8 + 0.5) * 2.5;

    const sxP = ctx.clamp(1 - pomAnim.sqP * 0.12, 0.84, 1.18);
    const syP = ctx.clamp(1 + pomAnim.sqP * 0.14, 0.84, 1.18);
    const sxM = ctx.clamp(1 - pomAnim.sqM * 0.12, 0.84, 1.18);
    const syM = ctx.clamp(1 + pomAnim.sqM * 0.14, 0.84, 1.18);

    // 絶対に画面上端・左右端から消えないように厳密クランプ！
    const safePx = ctx.clamp(pomAnim.px, 220, 1060);
    const safeMx = ctx.clamp(pomAnim.mx, 220, 1060);
    const safeJumpP = ctx.clamp(pomAnim.jumpP + idleP, -68, 8);
    const safeJumpM = ctx.clamp(pomAnim.jumpM + idleM, -72, 8);

    const airP = Math.max(0, -safeJumpP);
    const airM = Math.max(0, -safeJumpM);

    purinRoot.setAttribute("transform", `translate(${safePx.toFixed(1)}, ${pomAnim.py})`);
    purinMotion.setAttribute(
      "transform",
      `translate(0, ${safeJumpP.toFixed(1)}) rotate(${(pomAnim.rotP + wP).toFixed(1)}) scale(${sxP.toFixed(3)}, ${syP.toFixed(3)})`
    );
    purinShadow.style.opacity = (0.32 * Math.max(0.35, 1 - airP / 120)).toFixed(2);

    muffinRoot.setAttribute("transform", `translate(${safeMx.toFixed(1)}, ${pomAnim.my})`);
    muffinMotion.setAttribute(
      "transform",
      `translate(0, ${safeJumpM.toFixed(1)}) rotate(${(pomAnim.rotM + wM).toFixed(1)}) scale(${sxM.toFixed(3)}, ${syM.toFixed(3)})`
    );
    muffinShadow.style.opacity = (0.3 * Math.max(0.35, 1 - airM / 110)).toFixed(2);
  }

  function bouncePom(vp, vm) {
    // 天井付近なら上向き加算を抑え、連打でも画面外へ飛ばず可愛くポヨンポヨン弾む
    if (pomAnim.jumpP > -38) pomAnim.velP = Math.max(-340, Math.min(pomAnim.velP, vp));
    if (pomAnim.jumpM > -42) pomAnim.velM = Math.max(-360, Math.min(pomAnim.velM, vm));
  }

  function spawnBeatRing(cx, cy, color = "#fff6b8") {
    if (!pomBeatRings) return;
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", "42");
    c.setAttribute("fill", "none");
    c.setAttribute("stroke", color);
    c.setAttribute("stroke-width", "6");
    c.setAttribute("class", "beat-ring-pop");
    pomBeatRings.appendChild(c);
    setTimeout(() => c.remove(), 480);
  }

  // ==================== ステップごとの振り付け ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      pomAnim.targetPx = 560;
      pomAnim.targetMx = 755;
      pomAnim.targetRotP = 0;
      pomAnim.targetRotM = 0;
      setPurinPose("front");
      setMuffinPose("front");
      if (immediate) snapPomAnim();
      return;
    }

    if (step <= 8) {
      // 「チャームポイントはー」：元気よく交互にぷよん弾み！
      pomAnim.targetPx = 560 + (step % 2 === 0 ? 18 : -18);
      pomAnim.targetMx = 755 + (step % 2 === 0 ? -16 : 16);
      pomAnim.targetRotP = step % 2 === 0 ? 8 : -8;
      pomAnim.targetRotM = step % 2 === 0 ? -10 : 10;
      setPurinPose("front");
      setMuffinPose("front");
      if (!immediate) {
        bouncePom(-220, -250);
        pomAnim.sqVelP = 2.2;
        pomAnim.sqVelM = 2.4;
      }
    } else if (step <= 15) {
      // 「おしりのしるしー！」：2匹そろってクルッとおしりフリフリ（＊マーク見せ）！
      const sub = step - 8;
      pomAnim.targetPx = 550 + (sub % 2 === 0 ? 28 : -28);
      pomAnim.targetMx = 760 + (sub % 2 === 0 ? 24 : -24);
      pomAnim.targetRotP = sub % 2 === 0 ? 14 : -14;
      pomAnim.targetRotM = sub % 2 === 0 ? 16 : -16;
      setPurinPose("butt");
      setMuffinPose("butt");
      if (!immediate) {
        bouncePom(-240, -270);
        pomAnim.sqVelP = 2.6;
        pomAnim.sqVelM = 2.6;
        spawnBeatRing(pomAnim.px, 150, "#fff8cc");
      }
    } else if (step <= 31) {
      // 「みぎに ひだりに いっしょに bounce! ポムポムしよ？ ワン・ツー・スリー！」
      const sub = step - 15; // 1..16
      if (sub <= 4) {
        // 右へ大きくステップ！
        pomAnim.targetPx = 660;
        pomAnim.targetMx = 845;
        pomAnim.targetRotP = 14;
        pomAnim.targetRotM = 16;
        setPurinPose("front");
        setMuffinPose("front");
      } else if (sub <= 7) {
        // 左へ大きくステップ！
        pomAnim.targetPx = 450;
        pomAnim.targetMx = 640;
        pomAnim.targetRotP = -14;
        pomAnim.targetRotM = -16;
        setPurinPose("front");
        setMuffinPose("front");
      } else if (sub <= 13) {
        // いっしょに bounce! ポムポムしよ？ → 中央で大きくハイジャンプ＆満面スマイル！
        pomAnim.targetPx = 575;
        pomAnim.targetMx = 730;
        pomAnim.targetRotP = sub % 2 === 0 ? 6 : -6;
        pomAnim.targetRotM = sub % 2 === 0 ? -6 : 6;
        setPurinPose("happy");
        setMuffinPose("happy");
      } else {
        // ワン・ツー・スリー！ → 後半ビートに向けて左右にステップ＆ハイテンション！
        const countStep = sub - 14; // 0, 1, 2
        pomAnim.targetPx = 560 + (countStep === 1 ? 36 : -36);
        pomAnim.targetMx = 755 + (countStep === 1 ? -32 : 32);
        pomAnim.targetRotP = countStep === 1 ? 14 : -14;
        pomAnim.targetRotM = countStep === 1 ? -14 : 14;
        setPurinPose("happy");
        setMuffinPose("happy");
      }
      if (!immediate) {
        const big = sub === 11 || sub === 13 || sub >= 14;
        bouncePom(big ? -330 : -230, big ? -350 : -260);
        pomAnim.sqVelP = big ? 3.2 : 2.2;
        pomAnim.sqVelM = big ? 3.2 : 2.4;
        if (big) spawnBeatRing(640, 145, sub >= 14 ? "#fff4a3" : "#ffffff");
      }
    } else if (step < OFFSETS.length) {
      // 後半「ポッポッポ ポムポム」原曲フル7フレーズ＋「ぼく」：前半はステップ＆おしり、後半は左右クロス＆大盛り上がり！
      const sub = step - 32; // 0..53
      const secondHalf = sub >= 30; // ⑤〜⑦フレーズ目はさらにハイテンション！
      const bar = Math.floor(sub / 7);
      const beat = sub % 7;
      const dir = bar % 2 === 0 ? 1 : -1;

      if (!secondHalf) {
        if (beat < 3) {
          pomAnim.targetPx = 560 + dir * (beat * 48 - 40);
          pomAnim.targetMx = 755 + dir * (beat * 44 - 35);
          pomAnim.targetRotP = beat % 2 === 0 ? 12 : -12;
          pomAnim.targetRotM = beat % 2 === 0 ? -14 : 14;
          setPurinPose(bar % 2 === 1 && beat === 2 ? "butt" : "front");
          setMuffinPose(bar % 2 === 1 && beat === 2 ? "butt" : "front");
        } else {
          pomAnim.targetPx = 560 + (beat % 2 === 0 ? 55 : -55);
          pomAnim.targetMx = 755 + (beat % 2 === 0 ? 50 : -50);
          pomAnim.targetRotP = beat % 2 === 0 ? 16 : -16;
          pomAnim.targetRotM = beat % 2 === 0 ? 18 : -18;
          setPurinPose(beat % 2 === 0 ? "happy" : "butt");
          setMuffinPose(beat % 2 === 0 ? "happy" : "butt");
        }
      } else {
        // 後半盛り上がり：プリンとマフィンが左右に大きく入れ替わりながら大バウンス＆笑顔！
        const swap = Math.floor((sub - 30) / 7) % 2 === 1;
        const baseP = swap ? 720 : 520;
        const baseM = swap ? 510 : 755;
        pomAnim.targetPx = baseP + (beat % 2 === 0 ? 45 : -45);
        pomAnim.targetMx = baseM + (beat % 2 === 0 ? -40 : 40);
        pomAnim.targetRotP = beat % 2 === 0 ? 18 : -18;
        pomAnim.targetRotM = beat % 2 === 0 ? -20 : 20;
        setPurinPose(beat === 2 || beat === 5 ? "butt" : "happy");
        setMuffinPose(beat === 2 || beat === 5 ? "butt" : "happy");
      }

      if (!immediate) {
        const boost = secondHalf ? 1.1 : 1.0;
        bouncePom((beat >= 3 ? -290 : -230) * boost, (beat >= 3 ? -310 : -250) * boost);
        pomAnim.sqVelP = 2.8;
        pomAnim.sqVelM = 3.0;
        if (beat === 0 || beat === 3 || beat === 5) {
          const ringColors = ["#ffffff", "#fff4a3", "#ffaad4", "#a5f3fc"];
          spawnBeatRing(pomAnim.px, 148, ringColors[sub % ringColors.length]);
        }
      }
    } else {
      // フィナーレ：2匹そろって中央で万歳ニコニコ！
      pomAnim.targetPx = 570;
      pomAnim.targetMx = 740;
      pomAnim.targetRotP = 0;
      pomAnim.targetRotM = 0;
      setPurinPose("happy");
      setMuffinPose("happy");
      if (!immediate) {
        pomAnim.velP = -440;
        pomAnim.velM = -460;
        spawnBeatRing(640, 145, "#ffffff");
      }
    }

    if (immediate) snapPomAnim();
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt) {
    pomAnim.phase += dt;
    const ease = 1 - Math.exp(-11.5 * dt);
    pomAnim.px += (pomAnim.targetPx - pomAnim.px) * ease;
    pomAnim.mx += (pomAnim.targetMx - pomAnim.mx) * ease;
    pomAnim.rotP += (pomAnim.targetRotP - pomAnim.rotP) * ease;
    pomAnim.rotM += (pomAnim.targetRotM - pomAnim.rotM) * ease;

    if (pomAnim.jumpP < 0 || pomAnim.velP < 0) {
      pomAnim.velP += 1550 * dt;
      pomAnim.jumpP += pomAnim.velP * dt;
      // 天井ガード（連打しても絶対に画面外に消えない！）
      if (pomAnim.jumpP < -64) {
        pomAnim.jumpP = -64;
        if (pomAnim.velP < 0) pomAnim.velP = 0;
      }
      if (pomAnim.jumpP >= 0) {
        pomAnim.jumpP = 0; pomAnim.velP = 0;
        pomAnim.sqVelP = -3.2;
      }
    }
    if (pomAnim.jumpM < 0 || pomAnim.velM < 0) {
      pomAnim.velM += 1650 * dt;
      pomAnim.jumpM += pomAnim.velM * dt;
      if (pomAnim.jumpM < -68) {
        pomAnim.jumpM = -68;
        if (pomAnim.velM < 0) pomAnim.velM = 0;
      }
      if (pomAnim.jumpM >= 0) {
        pomAnim.jumpM = 0; pomAnim.velM = 0;
        pomAnim.sqVelM = -3.2;
      }
    }

    pomAnim.sqVelP += (-170 * pomAnim.sqP - 16 * pomAnim.sqVelP) * dt;
    pomAnim.sqP += pomAnim.sqVelP * dt;
    pomAnim.sqVelM += (-170 * pomAnim.sqM - 16 * pomAnim.sqVelM) * dt;
    pomAnim.sqM += pomAnim.sqVelM * dt;

    applyPomTransform();
  }

  // ==================== プリン・マフィンの直接タップギミック ====================
  function bindTapGimmicks() {
    // プリン・マフィン直接タップギミック（タイマー競合＆回転暴走防止済み）
    purinRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      pomAnim.velP = -320;
      pomAnim.sqVelP = 3.2;
      if (!purinTapTimer) {
        savedPurinPose = pomAnim.purinPose;
      } else {
        clearTimeout(purinTapTimer);
      }
      pomAnim.purinPose = "happy";
      for (const k of Object.keys(purinPoses)) {
        purinPoses[k].style.display = k === "happy" ? "inline" : "none";
      }
      purinTapTimer = setTimeout(() => {
        purinTapTimer = null;
        if (!ctx.isInFinale()) setPurinPose(savedPurinPose);
      }, 340);
      spawnBeatRing(pomAnim.px, 148, "#ffffff");
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#fff176");
    });

    muffinRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      pomAnim.velM = -340;
      pomAnim.sqVelM = 3.2;
      if (!muffinTapTimer) {
        savedMuffinPose = pomAnim.muffinPose;
      } else {
        clearTimeout(muffinTapTimer);
      }
      pomAnim.muffinPose = "happy";
      for (const k of Object.keys(muffinPoses)) {
        muffinPoses[k].style.display = k === "happy" ? "inline" : "none";
      }
      muffinTapTimer = setTimeout(() => {
        muffinTapTimer = null;
        if (!ctx.isInFinale()) setMuffinPose(savedMuffinPose);
      }, 360);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff9ec4");
    });
  }

  // ==================== フィナーレ：プリン・スター・ほねクッキーが舞い降りる ====================
  function createPomFinaleItemSVG(kind) {
    if (kind === "pudding") {
      // ぷるぷるカスタードプリン！
      return `<svg viewBox="0 0 120 120" width="116" height="116" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="96" rx="50" ry="14" fill="#ffffff" stroke="#d49e6a" stroke-width="3"/>
        <path d="M26,90 L35,34 C37,24 83,24 85,34 L94,90 C94,98 26,98 26,90 Z" fill="#ffe066" stroke="#5c2e14" stroke-width="3.5"/>
        <path d="M34,42 C35,24 85,24 86,42 C82,48 74,43 68,48 C62,53 54,44 48,49 C42,52 36,47 34,42 Z" fill="#7c3a16" stroke="#5c2e14" stroke-width="3"/>
        <circle cx="60" cy="22" r="9" fill="#ff4d6d" stroke="#5c2e14" stroke-width="2.5"/>
        <path d="M60,13 Q66,4 74,7" stroke="#4c9a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`;
    }
    if (kind === "star") {
      return `<svg viewBox="0 0 110 110" width="104" height="104" xmlns="http://www.w3.org/2000/svg">
        <path d="M55,8 L68,38 L100,42 L75,64 L82,96 L55,80 L28,96 L35,64 L10,42 L42,38 Z" fill="#ffe047" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="45" cy="54" r="3.5" fill="#5c2e14"/><circle cx="65" cy="54" r="3.5" fill="#5c2e14"/>
        <path d="M50,62 Q55,68 60,62" stroke="#5c2e14" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      </svg>`;
    }
    // ほねクッキー
    return `<svg viewBox="0 0 120 80" width="110" height="74" xmlns="http://www.w3.org/2000/svg">
      <g fill="#f7c873" stroke="#7c471b" stroke-width="3.5">
        <circle cx="26" cy="26" r="14"/><circle cx="26" cy="54" r="14"/>
        <circle cx="94" cy="26" r="14"/><circle cx="94" cy="54" r="14"/>
        <rect x="26" y="26" width="68" height="28" rx="6" stroke="none"/>
        <line x1="34" y1="26" x2="86" y2="26"/><line x1="34" y1="54" x2="86" y2="54"/>
      </g>
    </svg>`;
  }

  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["pudding", "star", "pudding", "bone", "star"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createPomFinaleItemSVG(kind);

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.25, (vh * 0.25) / 115));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -140;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 30;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    ctx.fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      ctx.audio.playLeafChime(ctx.nextChimeIndex());
      el.remove();
      const cols = ["#ffe047", "#ff8fab", "#72efdd", "#ffb703", "#ffffff"];
      for (let i = 0; i < 8; i++) {
        ctx.spawnMiniSparkles(cx + (Math.random() - 0.5) * 30, cy + (Math.random() - 0.5) * 30, cols[i % cols.length]);
      }
    });

    if (forceStatic) return;

    const duration = 3100 + Math.random() * 900;
    const swayAmp = 44 + Math.random() * 44;
    const swayCycles = 2.0 + Math.random() * 1.0;
    const dir = Math.random() > 0.5 ? 1 : -1;
    const t0 = performance.now();

    function stepAnim(now) {
      if (popped || !el.isConnected) return;
      const p = (now - t0) / duration;
      if (p >= 1) { el.remove(); return; }
      const phase = p * Math.PI * swayCycles;
      const x = startX + dir * Math.sin(phase) * swayAmp;
      const y = startY + (vh + 280) * p;
      const rot = rotBase + dir * Math.cos(phase) * 28;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    pomBeatRings = document.getElementById("pom-beat-rings");
    purinRoot = document.getElementById("purin-root");
    purinMotion = document.getElementById("purin-motion");
    purinShadow = document.getElementById("purin-shadow");
    muffinRoot = document.getElementById("muffin-root");
    muffinMotion = document.getElementById("muffin-motion");
    muffinShadow = document.getElementById("muffin-shadow");
    purinPoses = {
      front: document.getElementById("purin-pose-front"),
      butt: document.getElementById("purin-pose-butt"),
      happy: document.getElementById("purin-pose-happy")
    };
    muffinPoses = {
      front: document.getElementById("muffin-pose-front"),
      butt: document.getElementById("muffin-pose-butt"),
      happy: document.getElementById("muffin-pose-happy")
    };
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    if (purinTapTimer) {
      clearTimeout(purinTapTimer);
      purinTapTimer = null;
    }
    if (muffinTapTimer) {
      clearTimeout(muffinTapTimer);
      muffinTapTimer = null;
    }
  }

  window.registerPianoSong({
    id: "pompom",
    title: "ポムポムビート☆",
    ariaLabel: "ポムポムビート",
    modeClass: "mode-pompom",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      pom1: { step: 0 },
      pom2: { step: 12, litKey: "w2" },
      pompom: { step: 12, litKey: "w2" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
