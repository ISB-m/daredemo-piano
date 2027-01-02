// 曲モジュール⑦：Summer（久石譲『菊次郎の夏』・曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ⑦：Summer（ハ長調・メインテーマ全61音・原曲音域 G4〜G5） ====================
  // oct=4（デフォルト「ひくめ」）で原曲そのままの明るく爽やかな G4〜G5 が鳴る設計
  // G4=7, A4=9, C5=12, D5=14, E5=16, F5=17, G5=19
  const OFFSETS = [
    // A1 (7): ソ・ド・レ・ミ・レ・ド・ド
    7, 12, 14, 16, 14, 12, 12,
    // A2 (9): ソ・ド・レ・ミ・レ・ド・レ・ミ・ミ
    7, 12, 14, 16, 14, 12, 14, 16, 16,
    // A3 (7): ソ・ド・レ・ミ・レ・ド・ド
    7, 12, 14, 16, 14, 12, 12,
    // A4 (9): ソ・ド・レ・ミ・レ・ド・レ・ソ・ミ
    7, 12, 14, 16, 14, 12, 14, 19, 16,
    // B1 (9): ミ・ファ・ソ・ソ・ソ・ソ・ソ・ミ・ド
    16, 17, 19, 19, 19, 19, 19, 16, 12,
    // B2 (9): ミ・ファ・ソ・ソ・ソ・ソ・ソ・ミ・ド
    16, 17, 19, 19, 19, 19, 19, 16, 12,
    // B3 解決 (11): ド・レ・ミ・ミ・ミ・ミ・ミ・レ・ド・ラ・ド
    12, 14, 16, 16, 16, 16, 16, 14, 12, 9, 12
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="smrCardSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1996ff"/>
      <stop offset="58%" stop-color="#76d3ff"/>
      <stop offset="100%" stop-color="#ccf2ff"/>
    </linearGradient>
    <linearGradient id="smrCardSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2bb0f5"/>
      <stop offset="100%" stop-color="#127ac9"/>
    </linearGradient>
  </defs>
  <rect width="320" height="144" fill="url(#smrCardSky)"/>
  <!-- 入道雲 -->
  <g fill="#ffffff" opacity="0.95">
    <circle cx="48" cy="54" r="18"/><circle cx="70" cy="44" r="24"/><circle cx="94" cy="54" r="17"/>
    <circle cx="246" cy="56" r="16"/><circle cx="268" cy="46" r="22"/><circle cx="290" cy="58" r="15"/>
  </g>
  <!-- 太陽 -->
  <g transform="translate(274, 30)">
    <g stroke="#ffe047" stroke-width="3" stroke-linecap="round">
      <line x1="0" y1="-22" x2="0" y2="-16"/><line x1="0" y1="16" x2="0" y2="22"/>
      <line x1="-22" y1="0" x2="-16" y2="0"/><line x1="16" y1="0" x2="22" y2="0"/>
      <line x1="-15" y1="-15" x2="-11" y2="-11"/><line x1="11" y1="11" x2="15" y2="15"/>
      <line x1="15" y1="-15" x2="11" y2="-11"/><line x1="-11" y1="11" x2="-15" y2="15"/>
    </g>
    <circle cx="0" cy="0" r="13" fill="#ffcf33" stroke="#ff9d1a" stroke-width="2"/>
  </g>
  <!-- 青い海 -->
  <rect x="0" y="96" width="320" height="48" fill="url(#smrCardSea)"/>
  <path d="M0,104 Q40,98 80,104 T160,104 T240,104 T320,104" fill="none" stroke="#8ae0ff" stroke-width="2.5" opacity="0.7"/>
  <path d="M20,124 Q65,118 110,124 T200,124 T290,124" fill="none" stroke="#8ae0ff" stroke-width="2" opacity="0.55"/>
  <!-- 左の緑の岬 -->
  <path d="M0,96 Q48,84 96,108 Q64,122 0,126 Z" fill="#5cc242"/>
  <!-- ひまわりちゃん -->
  <g transform="translate(68, 86) scale(0.76)">
    <path d="M0,20 Q-3,36 0,52" stroke="#39942a" stroke-width="7" stroke-linecap="round" fill="none"/>
    <ellipse cx="-14" cy="36" rx="13" ry="6" transform="rotate(-24 -14 36)" fill="#52b83b" stroke="#2c7320" stroke-width="2"/>
    <ellipse cx="14" cy="38" rx="13" ry="6" transform="rotate(24 14 38)" fill="#52b83b" stroke="#2c7320" stroke-width="2"/>
    <g fill="#ffd426" stroke="#e09400" stroke-width="1.8">
      <ellipse cx="0" cy="-24" rx="7" ry="13"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(36)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(72)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(108)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(144)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(180)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(216)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(252)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(288)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="13" transform="rotate(324)"/>
    </g>
    <circle cx="0" cy="0" r="18" fill="#82491f" stroke="#592f10" stroke-width="2.2"/>
    <circle cx="-6" cy="-2" r="2.6" fill="#fff"/>
    <circle cx="-6" cy="-2" r="1.4" fill="#1d140d"/>
    <circle cx="6" cy="-2" r="2.6" fill="#fff"/>
    <circle cx="6" cy="-2" r="1.4" fill="#1d140d"/>
    <path d="M-5,5 Q0,10 5,5" fill="none" stroke="#ffd8b0" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  <!-- 白いヨット -->
  <g transform="translate(174, 102) scale(0.84)">
    <line x1="0" y1="6" x2="0" y2="-48" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M2,-46 L26,-10 L2,-10 Z" fill="#ffffff" stroke="#c8dce8" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-2,-42 L-22,-10 L-2,-10 Z" fill="#fff5d6" stroke="#d9caa0" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M0,-48 L14,-43 L0,-38 Z" fill="#ff4d5a"/>
    <path d="M-28,0 L28,0 L20,14 L-20,14 Z" fill="#ff5c5c" stroke="#b52828" stroke-width="2" stroke-linejoin="round"/>
    <rect x="-24" y="2" width="48" height="4" fill="#ffffff"/>
  </g>
  <!-- ジャンプするちびイルカ -->
  <g transform="translate(248, 106) rotate(-14) scale(0.75)">
    <path d="M-26,8 C-16,-18 14,-22 30,-4 C22,0 16,6 8,10 C-4,14 -14,14 -24,20 L-32,26 L-24,12 L-34,12 Z" fill="#4aa8ff" stroke="#1d65b5" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-8,6 C4,-2 16,-4 24,-2 C16,4 8,8 -8,6 Z" fill="#d9f2ff"/>
    <circle cx="14" cy="-6" r="2.2" fill="#132c4d"/>
  </g>
</svg>`;

  // ==================== ステージ絵（引き構図 1280×260・海が鍵盤枠へシームレスに繋がる） ====================
  const STAGE_SVG = `<svg id="scene-summer" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="smrSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1490ff"/>
      <stop offset="56%" stop-color="#72d2ff"/>
      <stop offset="100%" stop-color="#d4f4ff"/>
    </linearGradient>
    <linearGradient id="smrSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#35b7f7"/>
      <stop offset="48%" stop-color="#229de8"/>
      <stop offset="100%" stop-color="#188ad6"/>
    </linearGradient>
    <linearGradient id="smrIsland" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#72cf4e"/>
      <stop offset="100%" stop-color="#489e30"/>
    </linearGradient>
    <linearGradient id="smrSand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe7a6"/>
      <stop offset="100%" stop-color="#f2c972"/>
    </linearGradient>
    <radialGradient id="smrSunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff59d" stop-opacity="0.72"/>
      <stop offset="65%" stop-color="#ffe047" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#ffe047" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 真夏のコバルトブルーの空 -->
  <rect x="-120" y="0" width="1520" height="190" fill="url(#smrSky)"/>

  <!-- 遠くの雄大な入道雲（左・中央・右） -->
  <g id="smr-clouds" fill="#ffffff">
    <!-- 左の巨大入道雲 -->
    <g opacity="0.96">
      <circle cx="190" cy="128" r="46"/><circle cx="242" cy="96" r="56"/>
      <circle cx="304" cy="108" r="50"/><circle cx="354" cy="132" r="38"/>
      <circle cx="272" cy="64" r="38"/><rect x="150" y="128" width="236" height="44"/>
    </g>
    <!-- 中央奥の白い雲 -->
    <g opacity="0.88">
      <circle cx="620" cy="118" r="32"/><circle cx="662" cy="102" r="40"/>
      <circle cx="708" cy="114" r="34"/><circle cx="744" cy="128" r="24"/>
    </g>
    <!-- 右の入道雲 -->
    <g opacity="0.94">
      <circle cx="940" cy="124" r="38"/><circle cx="988" cy="96" r="48"/>
      <circle cx="1040" cy="110" r="40"/><circle cx="1082" cy="130" r="30"/>
    </g>
  </g>

  <!-- ニコニコ真夏の太陽（タップ可能） -->
  <g id="smr-sun-root" transform="translate(1152, 62)">
    <circle cx="0" cy="0" r="64" fill="url(#smrSunGlow)"/>
    <g id="smr-sun-motion">
      <g id="smr-sun-rays" stroke="#ffe047" stroke-width="5.5" stroke-linecap="round">
        <line x1="0" y1="-44" x2="0" y2="-34"/><line x1="0" y1="34" x2="0" y2="44"/>
        <line x1="-44" y1="0" x2="-34" y2="0"/><line x1="34" y1="0" x2="44" y2="0"/>
        <line x1="-31" y1="-31" x2="-24" y2="-24"/><line x1="24" y1="24" x2="31" y2="31"/>
        <line x1="31" y1="-31" x2="24" y2="-24"/><line x1="-24" y1="24" x2="-31" y2="31"/>
      </g>
      <circle cx="0" cy="0" r="27" fill="#ffd43b" stroke="#ff9d1a" stroke-width="3.2"/>
      <!-- 通常太陽顔 -->
      <g id="smr-sun-face-normal">
        <circle cx="-8.5" cy="-3" r="2.8" fill="#7a3e00"/>
        <circle cx="8.5" cy="-3" r="2.8" fill="#7a3e00"/>
        <ellipse cx="-14" cy="3" rx="4" ry="2.2" fill="#ff8f6b" opacity="0.65"/>
        <ellipse cx="14" cy="3" rx="4" ry="2.2" fill="#ff8f6b" opacity="0.65"/>
        <path d="M-6,5 Q0,11 6,5" fill="none" stroke="#7a3e00" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <!-- 大笑顔太陽 -->
      <g id="smr-sun-face-happy" style="display:none;">
        <path d="M-12,-3 Q-8.5,-8 -5,-3" fill="none" stroke="#7a3e00" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M5,-3 Q8.5,-8 12,-3" fill="none" stroke="#7a3e00" stroke-width="2.8" stroke-linecap="round"/>
        <ellipse cx="-14" cy="3" rx="4.5" ry="2.5" fill="#ff745c" opacity="0.78"/>
        <ellipse cx="14" cy="3" rx="4.5" ry="2.5" fill="#ff745c" opacity="0.78"/>
        <path d="M-8,4 Q0,14 8,4 Z" fill="#ff6b4a" stroke="#7a3e00" stroke-width="2" stroke-linejoin="round"/>
      </g>
    </g>
  </g>

  <!-- 空を舞うカモメ2羽 -->
  <g id="smr-gull-1" transform="translate(460, 56)">
    <path d="M-16,4 Q-8,-8 0,0 Q8,-8 16,4" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g id="smr-gull-2" transform="translate(790, 44)">
    <path d="M-12,3 Q-6,-6 0,0 Q6,-6 12,3" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <!-- 水平線＆キラキラ青い海（下端 y=260 が鍵盤枠 #188ad6 に完全接続！） -->
  <rect x="-120" y="168" width="1520" height="96" fill="url(#smrSea)"/>
  <!-- 遠くの緑の島シルエット -->
  <path d="M370,168 Q430,146 490,168 Z" fill="#63b56c" opacity="0.55"/>
  <path d="M845,168 Q905,148 965,168 Z" fill="#63b56c" opacity="0.5"/>
  <!-- 水平線のキラキラ光帯 -->
  <line x1="-120" y1="169" x2="1400" y2="169" stroke="#aef0ff" stroke-width="2.5" opacity="0.8"/>
  <!-- 揺れる波ライン -->
  <g id="smr-waves" fill="none" stroke="#96e6ff" stroke-linecap="round">
    <path d="M180,192 Q220,185 260,192 T340,192" stroke-width="3" opacity="0.72"/>
    <path d="M510,188 Q555,181 600,188 T690,188" stroke-width="3" opacity="0.68"/>
    <path d="M860,194 Q900,187 940,194 T1020,194" stroke-width="3" opacity="0.72"/>
    <path d="M310,222 Q360,214 410,222 T510,222" stroke-width="3.2" opacity="0.55"/>
    <path d="M710,226 Q760,218 810,226 T910,226" stroke-width="3.2" opacity="0.55"/>
  </g>

  <!-- 左手前のひまわり岬（砂浜＋緑の芝＋ミニひまわり2本＋すいか） -->
  <g>
    <path d="M-120,166 Q65,152 248,186 Q296,204 260,224 Q140,242 -120,236 Z" fill="url(#smrSand)"/>
    <path d="M-120,162 Q58,144 218,178 Q242,192 212,204 Q100,216 -120,210 Z" fill="url(#smrIsland)"/>
    <!-- 奥のミニひまわり（左） -->
    <g transform="translate(82, 146) scale(0.56)">
      <path d="M0,18 L0,62" stroke="#368c28" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="-14" cy="40" rx="14" ry="7" transform="rotate(-24 -14 40)" fill="#52b83b"/>
      <g fill="#ffda38" stroke="#de8f00" stroke-width="2">
        <ellipse cx="0" cy="-24" rx="7.5" ry="14"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(45)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(90)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(135)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(180)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(225)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(270)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(315)"/>
      </g>
      <circle cx="0" cy="0" r="17" fill="#7d441b"/>
    </g>
  </g>

  <!-- 右手前の砂浜岬（スイカ＋ひまわり） -->
  <g>
    <path d="M1400,170 Q1220,156 1044,190 Q1006,208 1036,226 Q1160,242 1400,236 Z" fill="url(#smrSand)"/>
    <path d="M1400,166 Q1230,150 1076,184 Q1058,196 1084,206 Q1190,218 1400,212 Z" fill="url(#smrIsland)"/>
    <!-- 右のミニひまわり -->
    <g transform="translate(1196, 146) scale(0.62)">
      <path d="M0,18 L0,62" stroke="#368c28" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="14" cy="40" rx="14" ry="7" transform="rotate(24 14 40)" fill="#52b83b"/>
      <g fill="#ffda38" stroke="#de8f00" stroke-width="2">
        <ellipse cx="0" cy="-24" rx="7.5" ry="14"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(45)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(90)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(135)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(180)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(225)"/>
        <ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(270)"/><ellipse cx="0" cy="-24" rx="7.5" ry="14" transform="rotate(315)"/>
      </g>
      <circle cx="0" cy="0" r="17" fill="#7d441b"/>
    </g>
  </g>

  <!-- ===== 主役①：麦わら帽子のニコニコひまわりちゃん（左岬・タップ可能） ===== -->
  <g id="smr-flower-root" transform="translate(172, 134)">
    <ellipse id="smr-flower-shadow" cx="0" cy="68" rx="34" ry="9" fill="#2c6b1c" opacity="0.32"/>
    <g id="smr-flower-motion">
      <!-- 茎と葉っぱのおてて -->
      <path d="M0,18 Q-4,42 0,66" stroke="#348c26" stroke-width="10" stroke-linecap="round" fill="none"/>
      <ellipse cx="-22" cy="44" rx="18" ry="8.5" transform="rotate(-24 -22 44)" fill="#56c23e" stroke="#2a6e1e" stroke-width="2.6"/>
      <ellipse cx="22" cy="46" rx="18" ry="8.5" transform="rotate(24 22 46)" fill="#56c23e" stroke="#2a6e1e" stroke-width="2.6"/>
      <!-- 大きなひまわり花びら（12枚） -->
      <g fill="#ffd426" stroke="#de8c00" stroke-width="2.4" stroke-linejoin="round">
        <ellipse cx="0" cy="-32" rx="9" ry="17"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(30)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(60)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(90)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(120)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(150)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(180)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(210)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(240)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(270)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(300)"/>
        <ellipse cx="0" cy="-32" rx="9" ry="17" transform="rotate(330)"/>
      </g>
      <!-- 花の中心（顔） -->
      <circle cx="0" cy="0" r="24" fill="#82491f" stroke="#542b0d" stroke-width="3"/>
      <!-- 顔① 通常 -->
      <g id="smr-flower-face-normal">
        <circle cx="-8.5" cy="-3" r="4.2" fill="#ffffff"/>
        <circle cx="-8" cy="-3" r="2.2" fill="#1c1108"/>
        <circle cx="8.5" cy="-3" r="4.2" fill="#ffffff"/>
        <circle cx="8" cy="-3" r="2.2" fill="#1c1108"/>
        <ellipse cx="-14" cy="4" rx="4.5" ry="2.6" fill="#ff9494" opacity="0.62"/>
        <ellipse cx="14" cy="4" rx="4.5" ry="2.6" fill="#ff9494" opacity="0.62"/>
        <path d="M-7,6 Q0,13 7,6" fill="none" stroke="#ffe1b8" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <!-- 顔② 満開ニッコリ笑顔 -->
      <g id="smr-flower-face-happy" style="display:none;">
        <path d="M-13,-3 Q-8.5,-9 -4,-3" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M4,-3 Q8.5,-9 13,-3" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="-14" cy="4" rx="5" ry="2.8" fill="#ff8599" opacity="0.82"/>
        <ellipse cx="14" cy="4" rx="5" ry="2.8" fill="#ff8599" opacity="0.82"/>
        <path d="M-9,5 Q0,16 9,5 Z" fill="#ff7878" stroke="#ffe1b8" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <!-- ちょこんと麦わら帽子 -->
      <g transform="translate(8, -32) rotate(14)">
        <ellipse cx="0" cy="4" rx="26" ry="6.5" fill="#f7d674" stroke="#b58324" stroke-width="2.4"/>
        <path d="M-14,3 C-14,-13 14,-13 14,3 Z" fill="#f7d674" stroke="#b58324" stroke-width="2.4"/>
        <path d="M-13,0 Q0,3 13,0" fill="none" stroke="#ff4d5a" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>
  </g>

  <!-- ===== 主役②：白い帆のヨット（海をスイスイ航行・タップ可能） ===== -->
  <g id="smr-yacht-root" transform="translate(460, 186)">
    <!-- 海面の白い航跡＆影 -->
    <ellipse id="smr-yacht-shadow" cx="0" cy="24" rx="54" ry="8" fill="#0d66ad" opacity="0.34"/>
    <g id="smr-yacht-motion">
      <!-- マスト -->
      <line x1="0" y1="8" x2="0" y2="-76" stroke="#754a24" stroke-width="5" stroke-linecap="round"/>
      <!-- 大きな白いメインセール -->
      <path d="M3,-72 Q34,-42 44,-10 L3,-10 Z" fill="#ffffff" stroke="#bdd6e8" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- クリーム色の前セール -->
      <path d="M-3,-66 Q-26,-38 -36,-10 L-3,-10 Z" fill="#fff6d6" stroke="#d9c698" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- 赤い三角フラッグ -->
      <path d="M0,-76 L24,-68 L0,-60 Z" fill="#ff4d5a" stroke="#c92a36" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- 船体（赤×白マリンカラー） -->
      <path d="M-46,0 L46,0 L34,22 L-34,22 Z" fill="#ff5757" stroke="#b82525" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-42,4 L42,4 L39,11 L-39,11 Z" fill="#ffffff"/>
      <!-- 丸窓 -->
      <circle cx="-16" cy="15" r="3.4" fill="#ffe66d" stroke="#b82525" stroke-width="1.5"/>
      <circle cx="0" cy="15" r="3.4" fill="#ffe66d" stroke="#b82525" stroke-width="1.5"/>
      <circle cx="16" cy="15" r="3.4" fill="#ffe66d" stroke="#b82525" stroke-width="1.5"/>
      <!-- 船首の白い波しぶき -->
      <path d="M36,20 Q46,12 54,20 Q60,15 66,22" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.88"/>
    </g>
  </g>

  <!-- ===== 主役③：青い海のちびイルカちゃん（サビで大ジャンプ！・タップ可能） ===== -->
  <g id="smr-dolphin-root" transform="translate(760, 190)">
    <ellipse id="smr-dolphin-shadow" cx="0" cy="20" rx="38" ry="7" fill="#0d66ad" opacity="0.32"/>
    <g id="smr-dolphin-motion">
      <g transform="scale(0.95)">
        <!-- イルカの体 -->
        <path d="M-44,8 C-28,-28 18,-36 46,-10 C52,-4 58,-4 60,-1 C54,4 44,5 34,8 C16,14 -8,14 -26,22 L-42,32 L-34,14 L-52,14 Z" fill="#4aaeff" stroke="#1860b0" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- 背びれ -->
        <path d="M-4,-22 C-8,-36 4,-40 12,-24 Z" fill="#3a9cf0" stroke="#1860b0" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- 白いおなか -->
        <path d="M-18,8 C2,-2 24,-5 42,-1 C28,8 8,12 -18,8 Z" fill="#e3f6ff"/>
        <!-- 胸びれ -->
        <path d="M6,6 C2,18 -6,22 -10,14 C-6,10 -2,6 6,6 Z" fill="#3a9cf0" stroke="#1860b0" stroke-width="2.2"/>
        <!-- 顔（通常＆ニッコリ） -->
        <g id="smr-dolphin-face-normal">
          <circle cx="24" cy="-10" r="4.2" fill="#ffffff"/>
          <circle cx="25" cy="-10" r="2.2" fill="#102542"/>
          <ellipse cx="18" cy="-4" rx="4" ry="2.2" fill="#ff9eb8" opacity="0.65"/>
        </g>
        <g id="smr-dolphin-face-happy" style="display:none;">
          <path d="M20,-10 Q24,-15 28,-10" fill="none" stroke="#102542" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="18" cy="-4" rx="4.6" ry="2.5" fill="#ff85a8" opacity="0.8"/>
        </g>
        <!-- キラッと水しぶき（サビ＆ジャンプ時に光る） -->
        <g id="smr-dolphin-splash" fill="#ffffff" opacity="0">
          <circle cx="0" cy="-44" r="4.5"/><circle cx="-14" cy="-38" r="3.5"/><circle cx="14" cy="-38" r="3.5"/>
        </g>
      </g>
    </g>
  </g>

  <!-- 右岬の赤いカットすいか（タップ可能！） -->
  <g id="smr-watermelon-root" transform="translate(1118, 186)">
    <ellipse cx="0" cy="22" rx="30" ry="7" fill="#3b7d26" opacity="0.28"/>
    <g id="smr-watermelon-motion">
      <path d="M-32,0 A32,32 0 0,0 32,0 Z" fill="#2e9e42" stroke="#1b6928" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M-27,0 A27,27 0 0,0 27,0 Z" fill="#e6ffd9"/>
      <path d="M-24,0 A24,24 0 0,0 24,0 Z" fill="#ff4757"/>
      <g fill="#2b1b17">
        <ellipse cx="-11" cy="8" rx="1.8" ry="3.2" transform="rotate(18 -11 8)"/>
        <ellipse cx="0" cy="11" rx="1.8" ry="3.2"/>
        <ellipse cx="11" cy="8" rx="1.8" ry="3.2" transform="rotate(-18 11 8)"/>
        <ellipse cx="-5" cy="16" rx="1.5" ry="2.6" transform="rotate(10 -5 16)"/>
        <ellipse cx="6" cy="16" rx="1.5" ry="2.6" transform="rotate(-10 6 16)"/>
      </g>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照 ====================
  let ctx = null;
  let sunRoot, sunMotion, sunRays, sunFaceNormal, sunFaceHappy,
    flowerRoot, flowerMotion, flowerShadow, flowerFaceNormal, flowerFaceHappy,
    yachtRoot, yachtMotion, yachtShadow,
    dolphinRoot, dolphinMotion, dolphinShadow, dolphinFaceNormal, dolphinFaceHappy, dolphinSplash,
    melonRoot, melonMotion,
    gull1, gull2;

  let sunTapTimer = null;
  let flowerTapTimer = null;
  let dolphinTapTimer = null;

  // ==================== 60fps 物理アニメーション状態 ====================
  const anim = {
    // ヨット（左→右へクルーズ→サビで中央ベストポジションへ）
    yachtX: 430, targetYachtX: 430, yachtJ: 0, yachtV: 0, yachtRot: 0, targetYachtRot: 0,
    // イルカ（波間並走＆サビで大ジャンプ！）
    dolX: 730, targetDolX: 730, dolJ: 0, dolV: 0, dolRot: -8, targetDolRot: -8, splashAlpha: 0,
    // ひまわりちゃん
    flwJ: 0, flwV: 0, flwRot: 0, targetFlwRot: 0, flwSq: 0, flwSqv: 0,
    // 太陽＆スイカ
    sunScale: 1, sunScaleV: 0, sunAngle: 0,
    melonJ: 0, melonV: 0, melonRot: 0,
    // 笑顔フラグ
    happy: false,
    phase: 0
  };

  function setHappy(isHappy) {
    anim.happy = isHappy;
    sunFaceNormal.style.display = isHappy ? "none" : "inline";
    sunFaceHappy.style.display = isHappy ? "inline" : "none";
    flowerFaceNormal.style.display = isHappy ? "none" : "inline";
    flowerFaceHappy.style.display = isHappy ? "inline" : "none";
    dolphinFaceNormal.style.display = isHappy ? "none" : "inline";
    dolphinFaceHappy.style.display = isHappy ? "inline" : "none";
  }

  function snapAnim() {
    anim.yachtX = anim.targetYachtX;
    anim.yachtRot = anim.targetYachtRot;
    anim.yachtJ = 0; anim.yachtV = 0;
    anim.dolX = anim.targetDolX;
    anim.dolRot = anim.targetDolRot;
    anim.dolJ = 0; anim.dolV = 0;
    anim.flwRot = anim.targetFlwRot;
    anim.flwJ = 0; anim.flwV = 0; anim.flwSq = 0; anim.flwSqv = 0;
    anim.sunScale = 1; anim.sunScaleV = 0;
    anim.melonJ = 0; anim.melonV = 0; anim.melonRot = 0;
    anim.splashAlpha = anim.happy ? 0.9 : 0;
    applyTransform();
  }

  function applyTransform() {
    const ph = anim.phase;
    const fin = ctx.isInFinale();

    // 太陽：ゆっくり回転＋1音ごとにポヨン脈動
    const sSc = ctx.clamp(anim.sunScale + Math.sin(ph * 2.6) * 0.03, 0.88, 1.22);
    sunMotion.setAttribute("transform", `scale(${sSc.toFixed(3)})`);
    sunRays.setAttribute("transform", `rotate(${(anim.sunAngle % 360).toFixed(1)})`);

    // カモメ：青空を優雅に上下飛行
    const g1x = 420 + Math.sin(ph * 0.55) * 65;
    const g1y = 54 + Math.sin(ph * 2.1) * 7;
    const g2x = 810 + Math.cos(ph * 0.48) * 70;
    const g2y = 44 + Math.cos(ph * 1.9) * 6;
    gull1.setAttribute("transform", `translate(${g1x.toFixed(1)}, ${g1y.toFixed(1)})`);
    gull2.setAttribute("transform", `translate(${g2x.toFixed(1)}, ${g2y.toFixed(1)})`);

    // ひまわりちゃん（天井ガード・クランプ）
    const flwIdle = fin ? -Math.abs(Math.sin(ph * 5.0)) * 12 : Math.sin(ph * 2.4) * 2;
    const fj = ctx.clamp(anim.flwJ + flwIdle, -46, 6);
    const fSx = ctx.clamp(1 - anim.flwSq * 0.11, 0.86, 1.15);
    const fSy = ctx.clamp(1 + anim.flwSq * 0.13, 0.86, 1.15);
    flowerMotion.setAttribute("transform", `translate(0, ${fj.toFixed(1)}) rotate(${anim.flwRot.toFixed(1)}) scale(${fSx.toFixed(3)}, ${fSy.toFixed(3)})`);
    flowerShadow.style.opacity = (0.32 * Math.max(0.35, 1 - Math.max(0, -fj) / 110)).toFixed(2);

    // 白いヨット（海面の上下ゆらぎ＋航行）
    const yx = ctx.clamp(anim.yachtX, 340, 880);
    const yWave = Math.sin(ph * 2.8) * 3.5 + (fin ? -Math.abs(Math.sin(ph * 4.5)) * 8 : 0);
    const yj = ctx.clamp(anim.yachtJ + yWave, -44, 8);
    const yRot = ctx.clamp(anim.yachtRot + Math.sin(ph * 2.2) * 3, -18, 18);
    yachtRoot.setAttribute("transform", `translate(${yx.toFixed(1)}, 186)`);
    yachtMotion.setAttribute("transform", `translate(0, ${yj.toFixed(1)}) rotate(${yRot.toFixed(1)})`);
    yachtShadow.style.opacity = (0.34 * Math.max(0.35, 1 - Math.max(0, -yj) / 100)).toFixed(2);

    // ちびイルカちゃん（波間並走＆サビ大ジャンプ）
    const dx = ctx.clamp(anim.dolX, 390, 960);
    const dWave = Math.sin(ph * 3.2 + 1.0) * 3.5 + (fin ? -Math.abs(Math.sin(ph * 5.2 + 0.6)) * 16 : 0);
    const dj = ctx.clamp(anim.dolJ + dWave, -68, 8);
    // ジャンプ中は上昇で上向き、下降で海へダイブ向きに傾く
    const pitchFromVel = anim.dolJ < -2 ? ctx.clamp(anim.dolV * 0.06, -24, 24) : 0;
    const dRot = ctx.clamp(anim.dolRot + pitchFromVel, -34, 28);
    dolphinRoot.setAttribute("transform", `translate(${dx.toFixed(1)}, 190)`);
    dolphinMotion.setAttribute("transform", `translate(0, ${dj.toFixed(1)}) rotate(${dRot.toFixed(1)})`);
    dolphinShadow.style.opacity = (0.32 * Math.max(0.28, 1 - Math.max(0, -dj) / 110)).toFixed(2);
    dolphinSplash.style.opacity = ctx.clamp(anim.splashAlpha, 0, 1).toFixed(2);

    // スイカ
    const mj = ctx.clamp(anim.melonJ, -48, 4);
    melonMotion.setAttribute("transform", `translate(0, ${mj.toFixed(1)}) rotate(${anim.melonRot.toFixed(1)})`);
  }

  // ==================== ステップごとの夏のストーリー演出 ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      anim.targetYachtX = 430;
      anim.targetDolX = 720;
      anim.targetYachtRot = 0;
      anim.targetDolRot = -6;
      anim.targetFlwRot = 0;
      setHappy(false);
      if (immediate) snapAnim();
      return;
    }

    if (step < OFFSETS.length) {
      const p = step / OFFSETS.length;
      const inChorus = step >= 32; // B1「ミ・ファ・ソソソソソ〜」からサビ全開！

      // Aメロ（前半）：ヨットが左→右へ爽やかにクルーズ、サビ（後半）：中央のベストポジションでイルカと競演！
      if (p < 0.54) {
        const p1 = p / 0.54;
        anim.targetYachtX = 410 + p1 * 320;
        anim.targetDolX = 680 + p1 * 210;
      } else {
        const p2 = (p - 0.54) / 0.46;
        anim.targetYachtX = 730 - p2 * 210;
        anim.targetDolX = 890 - p2 * 130;
      }

      // リズムに合わせてスイング
      const sway = step % 2 === 0 ? 9 : -9;
      anim.targetFlwRot = sway;
      anim.targetYachtRot = -sway * 0.65;
      anim.targetDolRot = inChorus ? -14 : -6;
      setHappy(inChorus);

      if (!immediate) {
        // ひまわりと太陽が1音ごとにリズミカルに弾む
        if (anim.flwJ > -30) anim.flwV = Math.min(anim.flwV, inChorus ? -240 : -190);
        anim.flwSqv = inChorus ? 2.8 : 2.1;
        anim.sunScaleV = inChorus ? 1.8 : 1.1;

        // ヨットが波を軽快に越える
        if (anim.yachtJ > -26) anim.yachtV = Math.min(anim.yachtV, inChorus ? -190 : -140);

        // イルカ：サビの「ソソソソソ」「ミミミミミ」で大ジャンプ＆水しぶき！
        const bigJump = inChorus || step === 14 || step === 30;
        if (anim.dolJ > -48) {
          anim.dolV = Math.min(anim.dolV, bigJump ? -330 : -210);
        }
        if (bigJump) anim.splashAlpha = 1.0;
      }
    } else {
      // フィナーレ：中央に集合して全員ニッコリ！
      anim.targetYachtX = 520;
      anim.targetDolX = 760;
      anim.targetYachtRot = 0;
      anim.targetDolRot = -14;
      anim.targetFlwRot = 0;
      setHappy(true);
      if (!immediate) {
        anim.flwV = -270;
        anim.yachtV = -210;
        anim.dolV = -360;
        anim.melonV = -240;
        anim.sunScaleV = 2.2;
        anim.splashAlpha = 1.0;
      }
    }

    if (immediate) snapAnim();
  }

  // ==================== 60fps 物理更新 ====================
  function tick(dt) {
    anim.phase += dt;
    anim.sunAngle += dt * (anim.happy || ctx.isInFinale() ? 42 : 18);

    const ease = 1 - Math.exp(-8.0 * dt);
    anim.yachtX += (anim.targetYachtX - anim.yachtX) * ease;
    anim.dolX += (anim.targetDolX - anim.dolX) * ease;
    anim.yachtRot += (anim.targetYachtRot - anim.yachtRot) * ease;
    anim.dolRot += (anim.targetDolRot - anim.dolRot) * ease;
    anim.flwRot += (anim.targetFlwRot - anim.flwRot) * ease;
    anim.melonRot *= Math.exp(-6.0 * dt);
    anim.splashAlpha = Math.max(0, anim.splashAlpha - dt * 1.6);

    // 重力バウンド＆天井ガード（連打しても画面外に消えない）
    [
      ["flwJ", "flwV", "flwSqv", -44, 1380],
      ["yachtJ", "yachtV", null, -42, 1280],
      ["dolJ", "dolV", null, -66, 1420],
      ["melonJ", "melonV", null, -46, 1400]
    ].forEach(([jk, vk, sqvk, cap, grav]) => {
      if (anim[jk] < 0 || anim[vk] < 0) {
        anim[vk] += grav * dt;
        anim[jk] += anim[vk] * dt;
        if (anim[jk] < cap) {
          anim[jk] = cap;
          if (anim[vk] < 0) anim[vk] = 0;
        }
        if (anim[jk] >= 0) {
          anim[jk] = 0;
          anim[vk] = 0;
          if (sqvk) anim[sqvk] = -2.6;
        }
      }
    });

    // ひまわりのぷにゅ弾性＆太陽のバネ脈動
    anim.flwSqv += (-160 * anim.flwSq - 15 * anim.flwSqv) * dt;
    anim.flwSq += anim.flwSqv * dt;

    anim.sunScaleV += (-120 * (anim.sunScale - 1) - 12 * anim.sunScaleV) * dt;
    anim.sunScale += anim.sunScaleV * dt;

    applyTransform();
  }

  // ==================== 直接タップギミック ====================
  function bindTapGimmicks() {
    flowerRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      anim.flwV = -290;
      anim.flwSqv = 3.2;
      const wasHappy = anim.happy;
      flowerFaceNormal.style.display = "none";
      flowerFaceHappy.style.display = "inline";
      if (flowerTapTimer) clearTimeout(flowerTapTimer);
      flowerTapTimer = setTimeout(() => {
        flowerTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          flowerFaceNormal.style.display = "inline";
          flowerFaceHappy.style.display = "none";
        }
      }, 400);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
    });

    yachtRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      anim.yachtV = -240;
      anim.yachtRot = -12;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#8ae0ff");
    });

    dolphinRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      anim.dolV = -380;
      anim.splashAlpha = 1.0;
      const wasHappy = anim.happy;
      dolphinFaceNormal.style.display = "none";
      dolphinFaceHappy.style.display = "inline";
      if (dolphinTapTimer) clearTimeout(dolphinTapTimer);
      dolphinTapTimer = setTimeout(() => {
        dolphinTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          dolphinFaceNormal.style.display = "inline";
          dolphinFaceHappy.style.display = "none";
        }
      }, 420);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#b8f2ff");
    });

    sunRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playRustle();
      anim.sunScaleV = 2.6;
      const wasHappy = anim.happy;
      sunFaceNormal.style.display = "none";
      sunFaceHappy.style.display = "inline";
      if (sunTapTimer) clearTimeout(sunTapTimer);
      sunTapTimer = setTimeout(() => {
        sunTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          sunFaceNormal.style.display = "inline";
          sunFaceHappy.style.display = "none";
        }
      }, 420);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffe047");
    });

    melonRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      anim.melonV = -270;
      anim.melonRot = (Math.random() > 0.5 ? 1 : -1) * 18;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff5c6c");
    });
  }

  // ==================== フィナーレ演出（ひまわり・すいか・麦わら帽子） ====================
  function createSummerFinaleSVG(kind) {
    if (kind === "sunflower") {
      return `<svg viewBox="0 0 110 110" width="104" height="104" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(55, 55)">
          <g fill="#ffd426" stroke="#de8c00" stroke-width="2.5">
            <ellipse cx="0" cy="-32" rx="9" ry="18"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(36)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(72)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(108)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(144)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(180)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(216)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(252)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(288)"/>
            <ellipse cx="0" cy="-32" rx="9" ry="18" transform="rotate(324)"/>
          </g>
          <circle cx="0" cy="0" r="22" fill="#82491f" stroke="#542b0d" stroke-width="3"/>
          <circle cx="-7" cy="-3" r="3" fill="#fff"/><circle cx="7" cy="-3" r="3" fill="#fff"/>
          <path d="M-7,6 Q0,13 7,6" fill="none" stroke="#ffe1b8" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </svg>`;
    }
    if (kind === "watermelon") {
      return `<svg viewBox="0 0 110 80" width="106" height="78" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(55, 20)">
          <path d="M-46,0 A46,46 0 0,0 46,0 Z" fill="#2e9e42" stroke="#1b6928" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-39,0 A39,39 0 0,0 39,0 Z" fill="#e6ffd9"/>
          <path d="M-34,0 A34,34 0 0,0 34,0 Z" fill="#ff4757"/>
          <g fill="#2b1b17">
            <ellipse cx="-16" cy="11" rx="2.4" ry="4.5" transform="rotate(18 -16 11)"/>
            <ellipse cx="0" cy="15" rx="2.4" ry="4.5"/>
            <ellipse cx="16" cy="11" rx="2.4" ry="4.5" transform="rotate(-18 16 11)"/>
            <ellipse cx="-8" cy="23" rx="2" ry="3.6"/>
            <ellipse cx="8" cy="23" rx="2" ry="3.6"/>
          </g>
        </g>
      </svg>`;
    }
    // 麦わら帽子
    return `<svg viewBox="0 0 120 84" width="112" height="78" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(60, 54)">
        <ellipse cx="0" cy="4" rx="52" ry="14" fill="#f7d674" stroke="#b58324" stroke-width="3.2"/>
        <path d="M-28,2 C-28,-32 28,-32 28,2 Z" fill="#f7d674" stroke="#b58324" stroke-width="3.2"/>
        <path d="M-26,-2 Q0,4 26,-2" fill="none" stroke="#ff4d5a" stroke-width="7" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  function spawnFinaleItem(engineCtx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["sunflower", "watermelon", "hat", "sunflower", "watermelon"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createSummerFinaleSVG(kind);

    const { width: vw, height: vh } = engineCtx.getViewportSize
      ? engineCtx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.76, Math.min(1.22, (vh * 0.24) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -130;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 32;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    engineCtx.fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      engineCtx.audio.playLeafChime(engineCtx.nextChimeIndex());
      el.remove();
      const cols = ["#ffd43b", "#4aaeff", "#ff5c6c", "#51cf66"];
      for (let i = 0; i < 8; i++) engineCtx.spawnMiniLeaf(cx, cy, cols[i % cols.length]);
    });

    if (forceStatic) return;
    const duration = 3100 + Math.random() * 900;
    const swayAmp = 44 + Math.random() * 40;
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
      const rot = rotBase + dir * Math.cos(phase) * 28;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  function init(engineCtx) {
    ctx = engineCtx;
    sunRoot = document.getElementById("smr-sun-root");
    sunMotion = document.getElementById("smr-sun-motion");
    sunRays = document.getElementById("smr-sun-rays");
    sunFaceNormal = document.getElementById("smr-sun-face-normal");
    sunFaceHappy = document.getElementById("smr-sun-face-happy");
    flowerRoot = document.getElementById("smr-flower-root");
    flowerMotion = document.getElementById("smr-flower-motion");
    flowerShadow = document.getElementById("smr-flower-shadow");
    flowerFaceNormal = document.getElementById("smr-flower-face-normal");
    flowerFaceHappy = document.getElementById("smr-flower-face-happy");
    yachtRoot = document.getElementById("smr-yacht-root");
    yachtMotion = document.getElementById("smr-yacht-motion");
    yachtShadow = document.getElementById("smr-yacht-shadow");
    dolphinRoot = document.getElementById("smr-dolphin-root");
    dolphinMotion = document.getElementById("smr-dolphin-motion");
    dolphinShadow = document.getElementById("smr-dolphin-shadow");
    dolphinFaceNormal = document.getElementById("smr-dolphin-face-normal");
    dolphinFaceHappy = document.getElementById("smr-dolphin-face-happy");
    dolphinSplash = document.getElementById("smr-dolphin-splash");
    melonRoot = document.getElementById("smr-watermelon-root");
    melonMotion = document.getElementById("smr-watermelon-motion");
    gull1 = document.getElementById("smr-gull-1");
    gull2 = document.getElementById("smr-gull-2");
    bindTapGimmicks();
  }

  function clearTapTimers() {
    if (sunTapTimer) { clearTimeout(sunTapTimer); sunTapTimer = null; }
    if (flowerTapTimer) { clearTimeout(flowerTapTimer); flowerTapTimer = null; }
    if (dolphinTapTimer) { clearTimeout(dolphinTapTimer); dolphinTapTimer = null; }
  }

  window.registerPianoSong({
    id: "summer",
    title: "Summer",
    ariaLabel: "久石譲 Summer",
    modeClass: "mode-summer",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      summer: { step: 38, litKey: "w4" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
