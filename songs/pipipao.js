// 曲モジュール⑤：ぴ〜ぴ〜ぱお！（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ⑤：ぴ〜ぴ〜ぱお！（はなかっぱOP・原曲キーAbメジャー・TVサイズ全95音） ====================
  // C4=0 基準：Ab3=-4, Bb3=-2, C4=0, Eb4=3, F4=5, G4=7, Ab4=8, Bb4=10, C5=12
  const OFFSETS = [
    // ハナハナランド (7)：ハ・ナ・ハ・ナ・ラ・ン・ド
    8, 8, 8, 8, 8, 5, 3,
    // ハナランド (5)：ハ・ナ・ラ・ン・ド
    8, 8, 8, 5, 3,
    // ハナランドー (5)：ハ・ナ・ラ・ン・ドー
    3, 5, 7, 3, 12,
    // 少しくらいトゲがあっても (12)：す・こ・し・く・ら・い・と・げ・が・あっ・て・も
    0, 3, 0, -2, -4, -4, -2, 0, 3, 0, -2, -4,
    // じゃんけんほいじゃらHEのかっぱ (12)：じゃ・ん・け・ん・ほ・い・じゃ・ら・ヘ・の・かっ・ぱ
    0, 3, 5, 7, 5, 3, 3, 5, 3, 0, 3, 3,
    // 心のワクワクがあふれだす (14)：こ・こ・ろ・の・わ・く・わ・く・が・あ・ふ・れ・だ・す
    0, 3, 0, -2, -4, -4, -2, 0, 3, 0, -2, -4, -2, 0,
    // サビ①：ぴ〜ぴ〜ぱお！ ぴ〜ぴ〜ぱお！ (4 + 4)
    8, 5, 0, 3,
    8, 5, 0, 3,
    // あやややん あやややん ぴ〜ぴ〜ぱお！ (4 + 4 + 4)
    3, 3, 3, 3,
    3, 3, 5, 8,
    10, 12, 10, 8,
    // サビ②：ぴ〜ぴ〜ぱお！ ぴ〜ぴ〜ぱお！ (4 + 4)
    8, 5, 0, 3,
    8, 5, 0, 3,
    // あやややん あやややん ぴ〜ぴ〜ぱお！ (4 + 4 + 4)
    3, 3, 3, 3,
    3, 3, 5, 8,
    10, 12, 10, 8
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hpCardSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#69d2ff"/>
      <stop offset="100%" stop-color="#e3f9ff"/>
    </linearGradient>
  </defs>
  <rect width="320" height="144" fill="url(#hpCardSky)"/>
  <!-- 虹 -->
  <path d="M20,104 A140,105 0 0,1 300,104" fill="none" stroke="#ff7aa2" stroke-width="6" opacity="0.55"/>
  <path d="M26,104 A134,99 0 0,1 294,104" fill="none" stroke="#ffd43b" stroke-width="6" opacity="0.55"/>
  <path d="M32,104 A128,93 0 0,1 288,104" fill="none" stroke="#69db7c" stroke-width="6" opacity="0.55"/>
  <!-- 緑の丘＆キノコ屋根のおうち -->
  <path d="M0,98 Q100,76 200,92 T320,86 L320,144 L0,144 Z" fill="#6fd056"/>
  <g transform="translate(52, 86)">
    <rect x="-20" y="-12" width="40" height="26" rx="6" fill="#fff3d1" stroke="#7c471b" stroke-width="2.2"/>
    <path d="M-28,-8 C-28,-34 28,-34 28,-8 Z" fill="#ff5c5c" stroke="#7c471b" stroke-width="2.2"/>
    <circle cx="-11" cy="-20" r="4" fill="#fff"/><circle cx="10" cy="-18" r="4.5" fill="#fff"/>
    <rect x="-6" y="0" width="12" height="14" rx="5" fill="#8b5a2b"/>
  </g>
  <!-- はなかっぱ -->
  <g transform="translate(152, 92) scale(0.62)" stroke="#4e2e18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- 甲羅 -->
    <ellipse cx="32" cy="30" rx="18" ry="26" fill="#9c6b3b"/>
    <!-- 体＆水色パンツ -->
    <path d="M-24,18 C-28,50 28,50 24,18 Z" fill="#ffd9b3"/>
    <path d="M-25,36 C-26,56 26,56 25,36 Z" fill="#4cc9f0"/>
    <!-- まんまる顔 -->
    <circle cx="0" cy="-12" r="42" fill="#ffd9b3"/>
    <!-- 頭の緑の皿 -->
    <ellipse cx="0" cy="-48" rx="22" ry="8" fill="#52b74a"/>
    <!-- とりあえずの花（ピンク） -->
    <g transform="translate(0, -64)">
      <circle cx="0" cy="-10" r="10" fill="#ff6b9d"/><circle cx="11" cy="-3" r="10" fill="#ff6b9d"/>
      <circle cx="7" cy="9" r="10" fill="#ff6b9d"/><circle cx="-7" cy="9" r="10" fill="#ff6b9d"/>
      <circle cx="-11" cy="-3" r="10" fill="#ff6b9d"/><circle cx="0" cy="0" r="7" fill="#ffe066"/>
    </g>
    <!-- 目・ほっぺ・黄色いくちばし -->
    <circle cx="-15" cy="-20" r="4.2" fill="#2c1810" stroke="none"/>
    <circle cx="15" cy="-20" r="4.2" fill="#2c1810" stroke="none"/>
    <circle cx="-24" cy="-8" r="6" fill="#ff8fa3" stroke="none" opacity="0.65"/>
    <circle cx="24" cy="-8" r="6" fill="#ff8fa3" stroke="none" opacity="0.65"/>
    <ellipse cx="0" cy="-4" rx="19" ry="13" fill="#ffd43b"/>
    <path d="M-11,-3 Q0,6 11,-3" fill="none" stroke="#4e2e18" stroke-width="3.2"/>
  </g>
  <!-- ももかっぱちゃん -->
  <g transform="translate(232, 98) scale(0.56)" stroke="#4e2e18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-24,18 L-32,54 L32,54 L24,18 Z" fill="#ff5964"/>
    <circle cx="0" cy="-14" r="38" fill="#ffd9b3"/>
    <!-- おかっぱボブ -->
    <path d="M-40,-10 C-44,-54 44,-54 40,-10 C42,6 34,12 28,6 L28,-22 L-28,-22 L-28,6 C-34,12 -42,6 -40,-10 Z" fill="#6b3e26"/>
    <!-- 頭のお花 -->
    <g transform="translate(0, -56) scale(0.8)">
      <circle cx="0" cy="-9" r="9" fill="#ff85b3"/><circle cx="10" cy="-2" r="9" fill="#ff85b3"/>
      <circle cx="6" cy="8" r="9" fill="#ff85b3"/><circle cx="-6" cy="8" r="9" fill="#ff85b3"/>
      <circle cx="-10" cy="-2" r="9" fill="#ff85b3"/><circle cx="0" cy="0" r="6" fill="#fff066"/>
    </g>
    <circle cx="-13" cy="-16" r="3.8" fill="#2c1810" stroke="none"/>
    <circle cx="13" cy="-16" r="3.8" fill="#2c1810" stroke="none"/>
    <ellipse cx="0" cy="-3" rx="14" ry="10" fill="#ffd43b"/>
  </g>
</svg>`;

  // ==================== ステージ絵 ====================
  const STAGE_SVG = `<svg id="scene-pipipao" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hpSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#61ccff"/>
      <stop offset="68%" stop-color="#cbf0ff"/>
      <stop offset="100%" stop-color="#e8fbff"/>
    </linearGradient>
    <linearGradient id="hpHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#80dc5e"/>
      <stop offset="100%" stop-color="#4ba83c"/>
    </linearGradient>
  </defs>
  <rect x="-120" y="0" width="1520" height="260" fill="url(#hpSky)"/>

  <!-- 大きなカラフル虹 -->
  <g fill="none" opacity="0.58">
    <path d="M180,210 A480,240 0 0,1 1100,210" stroke="#ff6b9d" stroke-width="12"/>
    <path d="M192,210 A468,228 0 0,1 1088,210" stroke="#ffa94d" stroke-width="12"/>
    <path d="M204,210 A456,216 0 0,1 1076,210" stroke="#ffe066" stroke-width="12"/>
    <path d="M216,210 A444,204 0 0,1 1064,210" stroke="#69db7c" stroke-width="12"/>
    <path d="M228,210 A432,192 0 0,1 1052,210" stroke="#4dabf7" stroke-width="12"/>
  </g>

  <!-- ふわふわ白い雲 -->
  <g fill="#ffffff" opacity="0.93">
    <g transform="translate(150, 56)"><circle cx="0" cy="0" r="24"/><circle cx="24" cy="-8" r="28"/><circle cx="52" cy="0" r="22"/></g>
    <g transform="translate(620, 42)"><circle cx="0" cy="0" r="20"/><circle cx="22" cy="-7" r="25"/><circle cx="46" cy="0" r="19"/></g>
    <g transform="translate(1040, 58)"><circle cx="0" cy="0" r="24"/><circle cx="26" cy="-8" r="30"/><circle cx="54" cy="0" r="22"/></g>
  </g>

  <!-- 遠景の緑の山＆やまびこ村の丘 -->
  <path d="M-120,180 Q140,126 390,164 T900,152 T1400,168 L1400,260 L-120,260 Z" fill="#9ae072"/>
  <path d="M-120,196 Q320,166 640,186 T1400,180 L1400,260 L-120,260 Z" fill="url(#hpHill)"/>

  <!-- 左側：池のほとりの赤いキノコ屋根のはなかっぱのおうち -->
  <g transform="translate(220, 174)">
    <ellipse cx="0" cy="24" rx="115" ry="22" fill="#5fd0ff" stroke="#3aa8dc" stroke-width="3"/>
    <ellipse cx="-55" cy="22" rx="14" ry="6" fill="#46a83a"/>
    <ellipse cx="64" cy="25" rx="12" ry="5" fill="#46a83a"/>
    <rect x="-46" y="-26" width="92" height="52" rx="12" fill="#fff4d6" stroke="#7c471b" stroke-width="3.5"/>
    <path d="M-66,-18 C-66,-76 66,-76 66,-18 C66,-10 -66,-10 -66,-18 Z" fill="#ff5454" stroke="#7c471b" stroke-width="3.5"/>
    <circle cx="-26" cy="-42" r="9" fill="#ffffff"/>
    <circle cx="22" cy="-46" r="11" fill="#ffffff"/>
    <circle cx="4" cy="-26" r="7" fill="#ffffff"/>
    <rect x="-14" y="-2" width="28" height="28" rx="12" fill="#8b5a2b" stroke="#5c3614" stroke-width="2.5"/>
    <circle cx="-28" cy="-4" r="9" fill="#9ce6ff" stroke="#7c471b" stroke-width="2.5"/>
    <circle cx="28" cy="-4" r="9" fill="#9ce6ff" stroke="#7c471b" stroke-width="2.5"/>
  </g>

  <!-- 右側：やまびこ村の元気な大木＆カラフルお花畑 -->
  <g transform="translate(1070, 178)">
    <rect x="-16" y="-58" width="32" height="72" rx="8" fill="#8c542c"/>
    <circle cx="0" cy="-76" r="46" fill="#52b842"/>
    <circle cx="-36" cy="-58" r="34" fill="#63cc52"/>
    <circle cx="36" cy="-58" r="34" fill="#63cc52"/>
  </g>
  <!-- お花畑（前景左右） -->
  <g>
    <g transform="translate(88, 224)"><circle cx="0" cy="-7" r="6" fill="#ff6b9d"/><circle cx="7" cy="0" r="6" fill="#ff6b9d"/><circle cx="0" cy="7" r="6" fill="#ff6b9d"/><circle cx="-7" cy="0" r="6" fill="#ff6b9d"/><circle cx="0" cy="0" r="4.5" fill="#ffe066"/></g>
    <g transform="translate(362, 230)"><circle cx="0" cy="-7" r="6" fill="#ffe066"/><circle cx="7" cy="0" r="6" fill="#ffe066"/><circle cx="0" cy="7" r="6" fill="#ffe066"/><circle cx="-7" cy="0" r="6" fill="#ffe066"/><circle cx="0" cy="0" r="4.5" fill="#ff8533"/></g>
    <g transform="translate(920, 228)"><circle cx="0" cy="-7" r="6" fill="#ff85b3"/><circle cx="7" cy="0" r="6" fill="#ff85b3"/><circle cx="0" cy="7" r="6" fill="#ff85b3"/><circle cx="-7" cy="0" r="6" fill="#ff85b3"/><circle cx="0" cy="0" r="4.5" fill="#ffffff"/></g>
    <g transform="translate(1158, 222)"><circle cx="0" cy="-7" r="6" fill="#b197fc"/><circle cx="7" cy="0" r="6" fill="#b197fc"/><circle cx="0" cy="7" r="6" fill="#b197fc"/><circle cx="-7" cy="0" r="6" fill="#b197fc"/><circle cx="0" cy="0" r="4.5" fill="#ffe066"/></g>
  </g>

  <!-- ===== 主役①：はなかっぱ（演奏＆タップで頭のお花が3段階に咲く！） ===== -->
  <g id="hana-root" transform="translate(560, 174)">
    <ellipse id="hana-shadow" cx="0" cy="56" rx="48" ry="12" fill="#2c6b22" opacity="0.34"/>
    <g id="hana-motion" stroke="#4e2e18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <!-- 亀の甲羅 -->
      <ellipse cx="32" cy="22" rx="18" ry="26" fill="#9c6b3b"/>
      <path d="M22,10 L42,10 M20,24 L46,24 M32,2 L32,42" stroke="#6e441e" stroke-width="2.4" fill="none"/>
      <!-- あんよ -->
      <ellipse cx="-14" cy="48" rx="10" ry="7" fill="#ffd9b3"/>
      <ellipse cx="14" cy="48" rx="10" ry="7" fill="#ffd9b3"/>
      <!-- 体＆水色パンツ -->
      <path d="M-24,10 C-28,44 28,44 24,10 Z" fill="#ffd9b3"/>
      <path d="M-25,28 C-26,48 26,48 25,28 Z" fill="#4cc9f0"/>
      <!-- 元気に振る両手 -->
      <path d="M-24,18 C-44,6 -44,-8 -32,-12 C-24,-14 -18,-2 -20,12" fill="#ffd9b3"/>
      <path d="M24,18 C44,6 44,-8 32,-12 C24,-14 18,-2 20,12" fill="#ffd9b3"/>
      <!-- まんまる頭＆耳 -->
      <circle cx="-40" cy="-16" r="8" fill="#ffd9b3"/>
      <circle cx="40" cy="-16" r="8" fill="#ffd9b3"/>
      <circle cx="0" cy="-18" r="42" fill="#ffd9b3"/>
      <!-- 頭の緑の皿 -->
      <ellipse cx="0" cy="-54" rx="24" ry="8.5" fill="#52b74a"/>

      <!-- お花①：とりあえずの花（ピンク） -->
      <g id="hana-flower-pink" transform="translate(0, -72)">
        <path d="M0,18 L0,2" stroke="#3d9936" stroke-width="5"/>
        <circle cx="0" cy="-11" r="11" fill="#ff6b9d"/>
        <circle cx="12" cy="-3" r="11" fill="#ff6b9d"/>
        <circle cx="8" cy="10" r="11" fill="#ff6b9d"/>
        <circle cx="-8" cy="10" r="11" fill="#ff6b9d"/>
        <circle cx="-12" cy="-3" r="11" fill="#ff6b9d"/>
        <circle cx="0" cy="0" r="8" fill="#ffe066"/>
      </g>

      <!-- お花②：ひまわり（中盤で開花！） -->
      <g id="hana-flower-sun" style="display:none;" transform="translate(0, -76)">
        <path d="M0,22 L0,2" stroke="#3d9936" stroke-width="5"/>
        <g fill="#ffd43b" stroke="#c47f00" stroke-width="2.6">
          <ellipse cx="0" cy="-18" rx="6" ry="12"/><ellipse cx="0" cy="18" rx="6" ry="12"/>
          <ellipse cx="-18" cy="0" rx="12" ry="6"/><ellipse cx="18" cy="0" rx="12" ry="6"/>
          <ellipse cx="-13" cy="-13" rx="6" ry="11" transform="rotate(-45 -13 -13)"/>
          <ellipse cx="13" cy="-13" rx="6" ry="11" transform="rotate(45 13 -13)"/>
          <ellipse cx="-13" cy="13" rx="6" ry="11" transform="rotate(45 -13 13)"/>
          <ellipse cx="13" cy="13" rx="6" ry="11" transform="rotate(-45 13 13)"/>
        </g>
        <circle cx="0" cy="0" r="12" fill="#8b4513"/>
      </g>

      <!-- お花③：キラキラ伝説のわか蘭（サビ「ぴ〜ぴ〜ぱお！」で満開！） -->
      <g id="hana-flower-waka" style="display:none;" transform="translate(0, -80)">
        <path d="M0,26 L0,4" stroke="#3d9936" stroke-width="5"/>
        <circle cx="0" cy="-2" r="28" fill="#fff3a1" stroke="none" opacity="0.55"/>
        <path d="M0,-24 C14,-24 18,-6 0,0 C-18,-6 -14,-24 0,-24 Z" fill="#ff5c9e"/>
        <path d="M24,-6 C26,8 10,14 0,0 C8,-14 22,-18 24,-6 Z" fill="#ffd43b"/>
        <path d="M-24,-6 C-26,8 -10,14 0,0 C-8,-14 -22,-18 -24,-6 Z" fill="#72efdd"/>
        <path d="M16,18 C4,24 -6,14 0,0 C12,2 22,10 16,18 Z" fill="#b197fc"/>
        <path d="M-16,18 C-4,24 6,14 0,0 C-12,2 -22,10 -16,18 Z" fill="#ff922b"/>
        <circle cx="0" cy="0" r="9" fill="#ffffff"/>
        <circle cx="0" cy="0" r="5" fill="#ffd43b" stroke="none"/>
        <!-- キラキラ星 -->
        <text x="-30" y="-18" font-size="16" fill="#ffd43b" stroke="none">✦</text>
        <text x="20" y="-20" font-size="16" fill="#ff6b9d" stroke="none">✦</text>
      </g>

      <!-- 通常顔 -->
      <g id="hana-face-normal">
        <circle cx="-15" cy="-26" r="4.2" fill="#2c1810" stroke="none"/>
        <circle cx="15" cy="-26" r="4.2" fill="#2c1810" stroke="none"/>
        <circle cx="-25" cy="-14" r="6.5" fill="#ff8fa3" stroke="none" opacity="0.65"/>
        <circle cx="25" cy="-14" r="6.5" fill="#ff8fa3" stroke="none" opacity="0.65"/>
        <ellipse cx="0" cy="-9" rx="19" ry="13" fill="#ffd43b"/>
        <path d="M-12,-9 Q0,-1 12,-9" fill="none" stroke="#4e2e18" stroke-width="3.2"/>
      </g>

      <!-- サビ＆タップ時のノリノリ大笑顔（ハート舌！） -->
      <g id="hana-face-happy" style="display:none;">
        <path d="M-21,-26 Q-15,-34 -9,-26" fill="none" stroke="#2c1810" stroke-width="3.6"/>
        <path d="M9,-26 Q15,-34 21,-26" fill="none" stroke="#2c1810" stroke-width="3.6"/>
        <circle cx="-26" cy="-14" r="7" fill="#ff6b8b" stroke="none" opacity="0.72"/>
        <circle cx="26" cy="-14" r="7" fill="#ff6b8b" stroke="none" opacity="0.72"/>
        <ellipse cx="0" cy="-7" rx="20" ry="15" fill="#ffd43b"/>
        <path d="M-12,-9 Q0,9 12,-9 Z" fill="#ff5c77" stroke="#4e2e18" stroke-width="2.6"/>
      </g>
    </g>
  </g>

  <!-- ===== 主役②：ももかっぱちゃん（隣で一緒にピョンピョンダンス！） ===== -->
  <g id="momo-root" transform="translate(730, 178)">
    <ellipse id="momo-shadow" cx="0" cy="52" rx="42" ry="11" fill="#2c6b22" opacity="0.32"/>
    <g id="momo-motion" stroke="#4e2e18" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="-12" cy="46" rx="9" ry="6.5" fill="#ffd9b3"/>
      <ellipse cx="12" cy="46" rx="9" ry="6.5" fill="#ffd9b3"/>
      <!-- 赤いワンピース -->
      <path d="M-20,10 L-30,44 L30,44 L20,10 Z" fill="#ff5964"/>
      <circle cx="0" cy="24" r="5" fill="#fff066" stroke="none"/>
      <!-- 両手 -->
      <path d="M-20,16 C-36,8 -38,-4 -28,-8" fill="#ffd9b3"/>
      <path d="M20,16 C36,8 38,-4 28,-8" fill="#ffd9b3"/>
      <!-- 顔＆茶色おかっぱボブ -->
      <circle cx="0" cy="-18" r="36" fill="#ffd9b3"/>
      <path d="M-38,-14 C-42,-58 42,-58 38,-14 C40,2 32,8 26,2 L26,-26 L-26,-26 L-26,2 C-32,8 -40,2 -38,-14 Z" fill="#6b3e26"/>
      <!-- 頭のピンク花 -->
      <g transform="translate(0, -60) scale(0.84)">
        <circle cx="0" cy="-10" r="10" fill="#ff85b3"/>
        <circle cx="11" cy="-3" r="10" fill="#ff85b3"/>
        <circle cx="7" cy="9" r="10" fill="#ff85b3"/>
        <circle cx="-7" cy="9" r="10" fill="#ff85b3"/>
        <circle cx="-11" cy="-3" r="10" fill="#ff85b3"/>
        <circle cx="0" cy="0" r="7" fill="#fff066"/>
      </g>
      <!-- 目・ほっぺ・黄色くちばし -->
      <circle cx="-12" cy="-20" r="3.8" fill="#2c1810" stroke="none"/>
      <circle cx="12" cy="-20" r="3.8" fill="#2c1810" stroke="none"/>
      <circle cx="-21" cy="-11" r="5.5" fill="#ff8fa3" stroke="none" opacity="0.7"/>
      <circle cx="21" cy="-11" r="5.5" fill="#ff8fa3" stroke="none" opacity="0.7"/>
      <ellipse cx="0" cy="-6" rx="14" ry="10" fill="#ffd43b"/>
      <path d="M-8,-6 Q0,0 8,-6" fill="none" stroke="#4e2e18" stroke-width="2.8"/>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let hanaRoot, hanaMotion, hanaShadow, hanaFaceNormal,
    hanaFaceHappy, hanaFlowers, momoRoot, momoMotion,
    momoShadow;

  // 直接タップ時の表情タイマー
  let hanaTapTimer = null;

  // ==================== はなかっぱ＆ももかっぱちゃんの60fps物理状態 ====================
  const hanaAnim = {
    hx: 560, targetHx: 560, jH: 0, vH: 0, rotH: 0, targetRotH: 0, sqH: 0, sqvH: 0,
    mx: 730, targetMx: 730, jM: 0, vM: 0, rotM: 0, targetRotM: 0, sqM: 0, sqvM: 0,
    flowerIdx: 0,
    happy: false,
    phase: 0
  };

  function setHanaFlower(idx) {
    hanaAnim.flowerIdx = ((idx % 3) + 3) % 3;
    hanaFlowers.forEach((f, i) => {
      if (f) f.style.display = i === hanaAnim.flowerIdx ? "inline" : "none";
    });
  }

  function setHanaHappy(isHappy) {
    hanaAnim.happy = isHappy;
    hanaFaceNormal.style.display = isHappy ? "none" : "inline";
    hanaFaceHappy.style.display = isHappy ? "inline" : "none";
  }

  function snapHanaAnim() {
    hanaAnim.hx = hanaAnim.targetHx;
    hanaAnim.mx = hanaAnim.targetMx;
    hanaAnim.rotH = hanaAnim.targetRotH;
    hanaAnim.rotM = hanaAnim.targetRotM;
    hanaAnim.jH = 0; hanaAnim.vH = 0; hanaAnim.sqH = 0; hanaAnim.sqvH = 0;
    hanaAnim.jM = 0; hanaAnim.vM = 0; hanaAnim.sqM = 0; hanaAnim.sqvM = 0;
    applyHanaTransform();
  }

  function applyHanaTransform() {
    const ph = hanaAnim.phase;
    const idleH = ctx.isInFinale() ? -Math.abs(Math.sin(ph * 5.4)) * 12 : Math.sin(ph * 3.0) * 2.5;
    const idleM = ctx.isInFinale() ? -Math.abs(Math.sin(ph * 5.4 + 0.7)) * 12 : Math.sin(ph * 3.2 + 0.8) * 2.5;

    const hx = ctx.clamp(hanaAnim.hx, 380, 740);
    const mx = ctx.clamp(hanaAnim.mx, 540, 900);
    const jH = ctx.clamp(hanaAnim.jH + idleH, -52, 6);
    const jM = ctx.clamp(hanaAnim.jM + idleM, -54, 6);

    const hSx = ctx.clamp(1 - hanaAnim.sqH * 0.11, 0.86, 1.15);
    const hSy = ctx.clamp(1 + hanaAnim.sqH * 0.13, 0.86, 1.15);
    const mSx = ctx.clamp(1 - hanaAnim.sqM * 0.11, 0.86, 1.15);
    const mSy = ctx.clamp(1 + hanaAnim.sqM * 0.13, 0.86, 1.15);

    hanaRoot.setAttribute("transform", `translate(${hx.toFixed(1)}, 174)`);
    hanaMotion.setAttribute("transform", `translate(0, ${jH.toFixed(1)}) rotate(${hanaAnim.rotH.toFixed(1)}) scale(${hSx.toFixed(3)}, ${hSy.toFixed(3)})`);
    hanaShadow.style.opacity = (0.34 * Math.max(0.35, 1 - Math.max(0, -jH) / 110)).toFixed(2);

    momoRoot.setAttribute("transform", `translate(${mx.toFixed(1)}, 178)`);
    momoMotion.setAttribute("transform", `translate(0, ${jM.toFixed(1)}) rotate(${hanaAnim.rotM.toFixed(1)}) scale(${mSx.toFixed(3)}, ${mSy.toFixed(3)})`);
    momoShadow.style.opacity = (0.32 * Math.max(0.35, 1 - Math.max(0, -jM) / 110)).toFixed(2);
  }

  // ==================== ステップごとの開花＆ダンス演出 ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      hanaAnim.targetHx = 560;
      hanaAnim.targetMx = 730;
      hanaAnim.targetRotH = 0;
      hanaAnim.targetRotM = 0;
      setHanaFlower(0);
      setHanaHappy(false);
      if (immediate) snapHanaAnim();
      return;
    }

    if (step < OFFSETS.length) {
      // Aメロ(1..17): ピンク花 / Bメロ(18..55): ひまわり / サビ(56..95): キラキラわか蘭＆大笑顔！
      const inChorus = step >= 55;
      if (inChorus) {
        setHanaFlower(2);
        setHanaHappy(true);
      } else if (step >= 17) {
        setHanaFlower(1);
        setHanaHappy(step >= 29 && step <= 40); // 「じゃんけんほいじゃらHEのかっぱ」も笑顔！
      } else {
        setHanaFlower(0);
        setHanaHappy(false);
      }

      // ノリノリの左右ダンス移動
      const swing = Math.sin(step * 0.55) * (inChorus ? 70 : 42);
      hanaAnim.targetHx = 560 + swing;
      hanaAnim.targetMx = 730 + swing * 0.9;
      const tilt = step % 2 === 0 ? (inChorus ? 12 : 8) : (inChorus ? -12 : -8);
      hanaAnim.targetRotH = tilt;
      hanaAnim.targetRotM = -tilt;

      if (!immediate) {
        if (hanaAnim.jH > -36) hanaAnim.vH = Math.min(hanaAnim.vH, inChorus ? -280 : -220);
        if (hanaAnim.jM > -38) hanaAnim.vM = Math.min(hanaAnim.vM, inChorus ? -295 : -235);
        hanaAnim.sqvH = 2.4;
        hanaAnim.sqvM = 2.5;
      }
    } else {
      // フィナーレ：わか蘭満開＆中央で仲良く大ジャンプ！
      hanaAnim.targetHx = 560;
      hanaAnim.targetMx = 730;
      hanaAnim.targetRotH = 0;
      hanaAnim.targetRotM = 0;
      setHanaFlower(2);
      setHanaHappy(true);
      if (!immediate) {
        hanaAnim.vH = -310;
        hanaAnim.vM = -320;
      }
    }

    if (immediate) snapHanaAnim();
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt) {
    hanaAnim.phase += dt;
    const ease = 1 - Math.exp(-10.5 * dt);
    hanaAnim.hx += (hanaAnim.targetHx - hanaAnim.hx) * ease;
    hanaAnim.mx += (hanaAnim.targetMx - hanaAnim.mx) * ease;
    hanaAnim.rotH += (hanaAnim.targetRotH - hanaAnim.rotH) * ease;
    hanaAnim.rotM += (hanaAnim.targetRotM - hanaAnim.rotM) * ease;

    [
      ["jH", "vH", "sqvH", -50, 1450],
      ["jM", "vM", "sqvM", -52, 1500]
    ].forEach(([jk, vk, sqvk, cap, grav]) => {
      if (hanaAnim[jk] < 0 || hanaAnim[vk] < 0) {
        hanaAnim[vk] += grav * dt;
        hanaAnim[jk] += hanaAnim[vk] * dt;
        if (hanaAnim[jk] < cap) { hanaAnim[jk] = cap; if (hanaAnim[vk] < 0) hanaAnim[vk] = 0; }
        if (hanaAnim[jk] >= 0) { hanaAnim[jk] = 0; hanaAnim[vk] = 0; hanaAnim[sqvk] = -3.0; }
      }
    });

    hanaAnim.sqvH += (-165 * hanaAnim.sqH - 15 * hanaAnim.sqvH) * dt;
    hanaAnim.sqH += hanaAnim.sqvH * dt;
    hanaAnim.sqvM += (-165 * hanaAnim.sqM - 15 * hanaAnim.sqvM) * dt;
    hanaAnim.sqM += hanaAnim.sqvM * dt;
    applyHanaTransform();
  }

  // ==================== はなかっぱ＆ももかっぱちゃんの直接タップギミック ====================
  function bindTapGimmicks() {
    // はなかっぱ＆ももかっぱちゃん直接タップギミック（タップでお花がポンッと咲いて変わる！）
    hanaRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      hanaAnim.vH = -310;
      hanaAnim.sqvH = 3.4;
      setHanaFlower(hanaAnim.flowerIdx + 1);
      const wasHappy = hanaAnim.happy;
      setHanaHappy(true);
      if (hanaTapTimer) clearTimeout(hanaTapTimer);
      hanaTapTimer = setTimeout(() => {
        hanaTapTimer = null;
        if (!ctx.isInFinale()) setHanaHappy(wasHappy);
      }, 380);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff6b9d");
    });
    momoRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      hanaAnim.vM = -320;
      hanaAnim.sqvM = 3.4;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
    });
  }

  // ==================== フィナーレ演出 ====================
  // ぴ〜ぴ〜ぱお！フィナーレ：色とりどりの大きなお花（ピンク・ひまわり・わか蘭）が舞い降りる！
  function createPipipaoFinaleSVG(kind) {
    if (kind === "sun") {
      return `<svg viewBox="0 0 110 110" width="104" height="104" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(55,55)" fill="#ffd43b" stroke="#c47f00" stroke-width="3">
          <ellipse cx="0" cy="-26" rx="9" ry="18"/><ellipse cx="0" cy="26" rx="9" ry="18"/>
          <ellipse cx="-26" cy="0" rx="18" ry="9"/><ellipse cx="26" cy="0" rx="18" ry="9"/>
          <ellipse cx="-19" cy="-19" rx="9" ry="17" transform="rotate(-45 -19 -19)"/>
          <ellipse cx="19" cy="-19" rx="9" ry="17" transform="rotate(45 19 -19)"/>
          <ellipse cx="-19" cy="19" rx="9" ry="17" transform="rotate(45 -19 19)"/>
          <ellipse cx="19" cy="19" rx="9" ry="17" transform="rotate(-45 19 19)"/>
          <circle cx="0" cy="0" r="18" fill="#8b4513" stroke="#5c2e0c"/>
        </g>
      </svg>`;
    }
    if (kind === "waka") {
      return `<svg viewBox="0 0 110 110" width="106" height="106" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(55,55)" stroke="#5c2e14" stroke-width="3">
          <circle cx="0" cy="0" r="44" fill="#fff3a1" stroke="none" opacity="0.5"/>
          <circle cx="0" cy="-22" r="16" fill="#ff5c9e"/>
          <circle cx="21" cy="-7" r="16" fill="#ffd43b"/>
          <circle cx="13" cy="18" r="16" fill="#b197fc"/>
          <circle cx="-13" cy="18" r="16" fill="#ff922b"/>
          <circle cx="-21" cy="-7" r="16" fill="#72efdd"/>
          <circle cx="0" cy="0" r="12" fill="#ffffff"/>
        </g>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 110" width="102" height="102" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(55,55)" stroke="#9e2a55" stroke-width="3">
        <circle cx="0" cy="-20" r="17" fill="#ff6b9d"/>
        <circle cx="20" cy="-6" r="17" fill="#ff6b9d"/>
        <circle cx="12" cy="17" r="17" fill="#ff6b9d"/>
        <circle cx="-12" cy="17" r="17" fill="#ff6b9d"/>
        <circle cx="-20" cy="-6" r="17" fill="#ff6b9d"/>
        <circle cx="0" cy="0" r="13" fill="#ffe066"/>
      </g>
    </svg>`;
  }

  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["pink", "sun", "waka", "pink", "sun"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createPipipaoFinaleSVG(kind);

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.22, (vh * 0.25) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -130;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 35;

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
      const cols = ["#ff6b9d", "#ffd43b", "#72efdd", "#b197fc", "#ff922b"];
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
      const y = startY + (vh + 260) * p;
      const rot = rotBase + dir * p * 160;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    hanaRoot = document.getElementById("hana-root");
    hanaMotion = document.getElementById("hana-motion");
    hanaShadow = document.getElementById("hana-shadow");
    hanaFaceNormal = document.getElementById("hana-face-normal");
    hanaFaceHappy = document.getElementById("hana-face-happy");
    hanaFlowers = [
      document.getElementById("hana-flower-pink"),
      document.getElementById("hana-flower-sun"),
      document.getElementById("hana-flower-waka")
    ];
    momoRoot = document.getElementById("momo-root");
    momoMotion = document.getElementById("momo-motion");
    momoShadow = document.getElementById("momo-shadow");
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    if (hanaTapTimer) {
      clearTimeout(hanaTapTimer);
      hanaTapTimer = null;
    }
  }

  window.registerPianoSong({
    id: "pipipao",
    title: "ぴ〜ぴ〜ぱお！",
    ariaLabel: "はなかっぱ ぴ〜ぴ〜ぱお！",
    modeClass: "mode-pipipao",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      pipipao: { step: 60, litKey: "w4" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
