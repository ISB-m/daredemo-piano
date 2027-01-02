// 曲モジュール①：どんぐりころころ（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ：どんぐりころころ（C基準の半音オフセット・全41音） ====================
  // 0=C, 2=D, 4=E, 5=F, 7=G, 9=A, 11=B, 12=高C
  const OFFSETS = [
    // どんぐりころころ (7)
    7, 4, 4, 5, 4, 2, 0,
    // どんぶりこ (4)
    7, 4, 4, 2,
    // おいけにはまって (7)
    4, 7, 7, 9, 9, 9, 12,
    // さあたいへん (3)
    4, 4, 7,
    // どじょうがでてきて (7)
    7, 4, 4, 5, 4, 2, 0,
    // こんにちは (4)
    7, 4, 4, 2,
    // ぼっちゃんいっしょに (4)
    7, 4, 7, 7,
    // あそびましょう (5)
    9, 9, 11, 11, 12
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9ad8ff"/>
      <stop offset="100%" stop-color="#e9f7ff"/>
    </linearGradient>
  </defs>
  <rect width="320" height="144" fill="url(#cSky)"/>
  <!-- 遠景シルエット木 -->
  <g fill="#bfe3fa" opacity="0.9">
    <rect x="30" y="20" width="12" height="80"/>
    <circle cx="36" cy="20" r="24"/>
    <rect x="255" y="18" width="14" height="82"/>
    <circle cx="262" cy="18" r="26"/>
  </g>
  <!-- 左の紅葉木 -->
  <path d="M44,106 Q50,74 44,44 L60,44 Q57,74 68,106 Z" fill="#522c20"/>
  <path d="M12,48 Q30,22 60,26 Q92,24 98,50 Q80,62 56,56 Q28,62 12,48 Z" fill="#d93818"/>
  <path d="M22,42 Q40,24 64,28 Q84,30 86,46 Q64,54 22,42 Z" fill="#ff6a1a"/>
  <!-- 茶色い地面 -->
  <path d="M0,104 Q160,96 320,104 L320,144 L0,144 Z" fill="#9c633c"/>
  <!-- 池 -->
  <ellipse cx="90" cy="120" rx="68" ry="16" fill="#3bb6e8"/>
  <!-- どじょう -->
  <g transform="translate(88, 108)">
    <path d="M-16,14 C-16,-6 16,-6 16,14 Z" fill="#6d7e90"/>
    <circle cx="-5" cy="4" r="2.2" fill="#181c22"/>
    <circle cx="-5.6" cy="3.4" r="0.8" fill="#fff"/>
    <circle cx="5" cy="4" r="2.2" fill="#181c22"/>
    <circle cx="4.4" cy="3.4" r="0.8" fill="#fff"/>
    <circle cx="-9" cy="8" r="2.4" fill="#ff738a"/>
    <circle cx="9" cy="8" r="2.4" fill="#ff738a"/>
  </g>
  <!-- どんぐりくん -->
  <g transform="translate(222, 92)">
    <path d="M-24,-2 C-25,22 -11,32 0,34 C11,32 25,22 24,-2 Z" fill="#7c3c16"/>
    <path d="M18,2 Q19,16 14,24" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.65"/>
    <path d="M-26,-2 C-25,-26 25,-26 26,-2 C26,3 -26,3 -26,-2 Z" fill="#bd9a62"/>
    <path d="M-24,-6 Q0,-2 24,-6 M-22,-12 Q0,-8 22,-12 M-17,-18 Q0,-15 17,-18" stroke="#856537" stroke-width="2" fill="none"/>
    <path d="M-2,-23 L-1,-30 L2,-30 L3,-23 Z" fill="#856537"/>
    <circle cx="-9" cy="10" r="3" fill="#1b110a"/>
    <circle cx="-10" cy="9" r="1" fill="#fff"/>
    <circle cx="9" cy="10" r="3" fill="#1b110a"/>
    <circle cx="8" cy="9" r="1" fill="#fff"/>
    <circle cx="-13" cy="16" r="3.2" fill="#ff5d78"/>
    <circle cx="13" cy="16" r="3.2" fill="#ff5d78"/>
    <path d="M-4,16 Q0,21 4,16" stroke="#1b110a" stroke-width="2" stroke-linecap="round" fill="none"/>
  </g>
</svg>`;

  // ==================== ステージ絵 ====================
  const STAGE_SVG = `<svg id="scene-donguri" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- 本家そっくりの爽やかな水色〜白の秋空 -->
    <linearGradient id="bgSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87ceff"/>
      <stop offset="52%" stop-color="#c4e9ff"/>
      <stop offset="100%" stop-color="#eff9ff"/>
    </linearGradient>
    <linearGradient id="sunBeam" x1="0.8" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b57a4e"/>
      <stop offset="30%" stop-color="#a1673e"/>
      <stop offset="100%" stop-color="#965d37"/>
    </linearGradient>
    <linearGradient id="pondGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#56caf2"/>
      <stop offset="55%" stop-color="#2fb3e5"/>
      <stop offset="100%" stop-color="#1e99cf"/>
    </linearGradient>
    <linearGradient id="trunkDark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3c2119"/>
      <stop offset="48%" stop-color="#613728"/>
      <stop offset="100%" stop-color="#3d2018"/>
    </linearGradient>
    <radialGradient id="acornNut" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#9c4e20"/>
      <stop offset="58%" stop-color="#763512"/>
      <stop offset="100%" stop-color="#4e1f08"/>
    </radialGradient>
    <linearGradient id="acornHat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cfb07a"/>
      <stop offset="65%" stop-color="#b49057"/>
      <stop offset="100%" stop-color="#98743f"/>
    </linearGradient>
    <linearGradient id="dojoSkin" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5d6e7f"/>
      <stop offset="45%" stop-color="#7c8fa1"/>
      <stop offset="100%" stop-color="#627385"/>
    </linearGradient>
    <!-- 池の水面クリッピング（どじょう＆池ポチャン水没用） -->
    <clipPath id="dojoClip">
      <rect x="115" y="-40" width="320" height="262"/>
    </clipPath>
    <clipPath id="acornPondClip">
      <rect x="0" y="-120" width="1500" height="338"/>
    </clipPath>
  </defs>

  <!-- 固定の空レイヤー（1280ワイド対応） -->
  <rect x="-120" y="0" width="1520" height="260" fill="url(#bgSky)"/>
  <!-- やわらかな横雲ライン -->
  <g fill="#ffffff" opacity="0.52">
    <path d="M360,72 Q540,54 740,76 Q920,90 1160,64 Q980,104 730,90 Q510,74 360,72 Z"/>
    <path d="M620,114 Q820,96 1040,116 Q840,128 620,114 Z"/>
  </g>
  <!-- 斜めに差し込む柔らかな木漏れ日 -->
  <polygon points="600,0 710,0 500,225 360,225" fill="url(#sunBeam)"/>
  <polygon points="780,0 850,0 660,225 570,225" fill="url(#sunBeam)" opacity="0.7"/>
  <polygon points="990,0 1075,0 885,225 785,225" fill="url(#sunBeam)" opacity="0.55"/>

  <!-- 横スクロールするワイドワールド（camX = -155〜0 で引きのまま自然に移動） -->
  <g id="donguri-camera" transform="translate(-155, 0)">
    <!-- 遠景の淡い水色シルエット森（広々とした引き構図！） -->
    <g fill="#a9d7f5" opacity="0.72">
      <path d="M-120,190 Q140,140 380,172 Q650,132 920,168 Q1190,134 1560,178 L1560,225 L-120,225 Z"/>
      <path d="M90,172 L95,88 L80,54 L94,74 L98,36 L106,74 L122,50 L110,90 L118,172 Z"/>
      <path d="M290,168 L295,74 L273,42 L291,64 L299,20 L307,62 L327,40 L311,78 L319,168 Z"/>
      <path d="M640,174 L648,86 L628,48 L648,74 L656,26 L666,72 L688,46 L668,88 L678,174 Z"/>
      <path d="M790,168 L797,66 L775,34 L795,58 L803,14 L813,60 L833,36 L815,72 L827,168 Z"/>
      <path d="M1040,170 L1047,78 L1023,40 L1045,68 L1055,18 L1065,68 L1087,38 L1067,82 L1077,170 Z"/>
      <path d="M1230,172 L1236,74 L1212,40 L1234,64 L1242,22 L1252,66 L1274,42 L1255,80 L1264,172 Z"/>
      <ellipse cx="102" cy="30" rx="44" ry="22"/>
      <ellipse cx="301" cy="18" rx="52" ry="24"/>
      <ellipse cx="658" cy="22" rx="54" ry="24"/>
      <ellipse cx="1057" cy="18" rx="58" ry="26"/>
      <ellipse cx="1244" cy="20" rx="52" ry="24"/>
      <path d="M905,166 L914,140 L920,160 L928,134 L934,160 L944,144 L942,170 Z"/>
    </g>

    <!-- ===== 地面（茶色の土道：幅いっぱいにシームレス） ===== -->
    <path d="M-120,180 Q160,166 390,184 Q650,170 920,182 Q1190,162 1560,178 L1560,270 L-120,270 Z" fill="url(#soilGrad)"/>
    <!-- 地面の明るめ土模様 -->
    <g fill="#c48a5b" opacity="0.62">
      <ellipse cx="620" cy="204" rx="22" ry="7.5"/>
      <ellipse cx="662" cy="218" rx="14" ry="5"/>
      <ellipse cx="755" cy="226" rx="28" ry="9"/>
      <ellipse cx="802" cy="212" rx="18" ry="6.5"/>
      <ellipse cx="910" cy="230" rx="24" ry="8"/>
      <ellipse cx="945" cy="216" rx="16" ry="5.5"/>
      <ellipse cx="1050" cy="232" rx="30" ry="9.5"/>
      <ellipse cx="1102" cy="216" rx="18" ry="6"/>
      <ellipse cx="1210" cy="230" rx="26" ry="8.5"/>
    </g>

    <!-- ===== 左の木（池の左奥：パン後に画面左端に収まる） ===== -->
    <g class="tree-hit" data-tree="left" transform="translate(70, -14)">
      <ellipse cx="45" cy="202" rx="68" ry="15" fill="#e67e12"/>
      <ellipse cx="40" cy="198" rx="56" ry="11" fill="#ffa31a"/>
      <path d="M14,204 C32,176 32,128 18,76 L58,76 C50,128 56,174 82,204 Z" fill="url(#trunkDark)"/>
      <path d="M22,120 Q-16,94 -34,74" stroke="#4a281e" stroke-width="13" stroke-linecap="round" fill="none"/>
      <path d="M52,114 Q92,88 110,68" stroke="#4a281e" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M36,190 Q42,150 34,106 M50,188 Q46,154 50,120" stroke="#7c4b37" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.6"/>
      <path d="M-64,82 C-74,48 -44,10 10,12 C46,-6 108,2 130,36 C158,50 152,86 124,96 C96,110 58,104 36,94 C4,110 -54,104 -64,82 Z" fill="#b82410"/>
      <path d="M-50,72 C-56,42 -24,12 18,14 C52,-2 100,6 116,38 C140,50 134,80 110,88 C84,98 52,92 36,84 C8,98 -40,92 -50,72 Z" fill="#e64212"/>
      <path d="M-28,60 C-30,36 -4,16 28,20 C56,6 92,14 100,42 C116,52 110,72 88,76 C68,82 44,78 32,70 C10,80 -22,76 -28,60 Z" fill="#ff7314"/>
      <g fill="#f25711">
        <path d="M-12,202 L-18,170 L-4,190 L2,164 L10,200 Z"/>
        <path d="M84,202 L78,180 L92,192 L100,172 L106,202 Z"/>
      </g>
      <g fill="#ff961c">
        <path d="M-6,204 L-10,180 L2,194 L8,178 L14,204 Z"/>
        <path d="M92,204 L90,188 L100,196 L108,184 L112,204 Z"/>
      </g>
    </g>

    <!-- ===== 池（左寄りに広がる水色の池） ===== -->
    <g id="pond-group" transform="translate(22, -50)">
      <ellipse cx="288" cy="264" rx="196" ry="38" fill="#7c4c2a"/>
      <ellipse cx="288" cy="268" rx="190" ry="34" fill="url(#pondGrad)"/>
      <g stroke="#9ce8ff" stroke-width="2.5" stroke-linecap="round" opacity="0.65">
        <line x1="158" y1="258" x2="230" y2="258"/>
        <line x1="315" y1="264" x2="405" y2="264"/>
        <line x1="205" y1="278" x2="295" y2="278"/>
        <line x1="335" y1="282" x2="415" y2="282"/>
      </g>
      <ellipse cx="92" cy="252" rx="92" ry="22" fill="#e67e12"/>
      <ellipse cx="92" cy="248" rx="82" ry="17" fill="#ffa31a"/>
      <path d="M22,248 L16,218 L32,238 L38,210 L46,248 Z" fill="#f25711"/>
      <path d="M50,248 L46,226 L58,240 L66,222 L72,248 Z" fill="#ff7314"/>
      <path d="M180,296 Q198,284 220,296 Q200,302 180,296 Z" fill="#ff7a14"/>
      <path d="M372,290 Q388,278 406,290 Q388,295 372,290 Z" fill="#ff941c"/>
    </g>

    <!-- ===== どじょうちゃん（引き構図に合うちょうどいいサイズ scale 0.88） ===== -->
    <g clip-path="url(#dojoClip)">
      <g id="dojo-root" transform="translate(285, 224)">
        <g transform="scale(0.88)">
        <path d="M-32,120 C-34,42 -36,4 -32,-16 C-28,-38 28,-38 32,-16 C36,4 32,42 32,120 Z" fill="url(#dojoSkin)"/>
        <g fill="#4b5a69" opacity="0.65">
          <ellipse cx="-14" cy="-24" rx="5" ry="3.2"/>
          <ellipse cx="4" cy="-28" rx="6" ry="3.4"/>
          <ellipse cx="18" cy="-22" rx="4.5" ry="3"/>
          <ellipse cx="-22" cy="-6" rx="4.5" ry="3.2"/>
          <ellipse cx="-20" cy="18" rx="5.5" ry="3.8"/>
          <ellipse cx="-16" cy="40" rx="5" ry="3.5"/>
          <ellipse cx="-22" cy="64" rx="4.5" ry="3.2"/>
          <ellipse cx="-12" cy="86" rx="5.5" ry="3.5"/>
          <ellipse cx="18" cy="22" rx="4.8" ry="3.2"/>
          <ellipse cx="14" cy="48" rx="5" ry="3.5"/>
        </g>
        <g>
          <path d="M-24,4 C-42,-4 -48,14 -34,26 C-26,30 -20,24 -22,16 Z" fill="#eef4fa" stroke="#b9c9d9" stroke-width="1.5"/>
          <path d="M-26,10 L-38,8 M-26,15 L-38,16 M-26,20 L-35,22" stroke="#b9c9d9" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M24,4 C42,-4 48,14 34,26 C26,30 20,24 22,16 Z" fill="#eef4fa" stroke="#b9c9d9" stroke-width="1.5"/>
          <path d="M26,10 L38,8 M26,15 L38,16 M26,20 L35,22" stroke="#b9c9d9" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g id="dojo-face-normal">
          <circle cx="-11" cy="-9" r="4.2" fill="#171b21"/>
          <circle cx="-12.3" cy="-10.3" r="1.4" fill="#ffffff"/>
          <circle cx="11" cy="-9" r="4.2" fill="#171b21"/>
          <circle cx="9.7" cy="-10.3" r="1.4" fill="#ffffff"/>
          <circle cx="-19" cy="-1" r="4.5" fill="#ff768f" opacity="0.88"/>
          <circle cx="19" cy="-1" r="4.5" fill="#ff768f" opacity="0.88"/>
          <path d="M-7,-1 Q0,11 7,-1 Z" fill="#e84a5f" stroke="#171b21" stroke-width="1.4" stroke-linejoin="round"/>
        </g>
        <g id="dojo-face-happy" style="display:none;">
          <path d="M-16,-9 Q-11,-16 -6,-9" stroke="#171b21" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M6,-9 Q11,-16 16,-9" stroke="#171b21" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <circle cx="-19" cy="-1" r="4.5" fill="#ff768f" opacity="0.88"/>
          <circle cx="19" cy="-1" r="4.5" fill="#ff768f" opacity="0.88"/>
          <path d="M-7,-1 Q0,11 7,-1 Z" fill="#e84a5f" stroke="#171b21" stroke-width="1.4" stroke-linejoin="round"/>
        </g>
        </g>
      </g>
    </g>
    <path d="M225,222 Q285,228 345,222" stroke="#7fe0ff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>

    <!-- ===== 中央の紅葉木（池の右岸：初期は画面左寄り・パン後は中央） ===== -->
    <g class="tree-hit" data-tree="mid" transform="translate(565, -16)">
      <ellipse cx="42" cy="202" rx="76" ry="15" fill="#e67e12"/>
      <ellipse cx="38" cy="198" rx="64" ry="11" fill="#ffa31a"/>
      <path d="M18,202 C36,174 34,128 18,74 L60,74 C52,128 60,172 88,202 Z" fill="url(#trunkDark)"/>
      <path d="M24,118 Q-18,90 -36,70" stroke="#4a281e" stroke-width="13" stroke-linecap="round" fill="none"/>
      <path d="M52,112 Q96,84 114,64" stroke="#4a281e" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M38,188 Q44,148 36,104 M54,186 Q48,152 52,118" stroke="#7c4b37" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.6"/>
      <path d="M-66,80 C-74,44 -42,8 12,10 C50,-8 112,2 132,36 C160,50 154,86 126,96 C96,110 58,104 36,94 C4,110 -56,104 -66,80 Z" fill="#b82410"/>
      <path d="M-50,70 C-56,40 -24,12 20,14 C56,-2 104,6 120,38 C144,50 136,80 112,88 C84,98 52,92 36,84 C6,98 -42,92 -50,70 Z" fill="#e64212"/>
      <path d="M-28,58 C-30,34 -4,16 30,20 C60,6 96,14 104,42 C120,52 112,72 90,76 C68,82 44,78 32,70 C8,80 -22,76 -28,58 Z" fill="#ff7314"/>
      <g fill="#f25711">
        <path d="M-26,202 L-34,164 L-18,188 L-12,156 L-2,200 Z"/>
        <path d="M12,202 L8,182 L18,194 L26,178 L32,202 Z"/>
      </g>
      <g fill="#ff961c">
        <path d="M-18,204 L-24,176 L-12,192 L-6,172 L2,204 Z"/>
      </g>
    </g>

    <!-- ===== 右の紅葉木（スタート地点の右奥：画面右端にバランスよく収まる） ===== -->
    <g class="tree-hit" data-tree="right" transform="translate(1215, -18)">
      <ellipse cx="32" cy="202" rx="82" ry="15" fill="#e67e12"/>
      <ellipse cx="28" cy="198" rx="68" ry="11" fill="#ffa31a"/>
      <path d="M6,202 C26,172 28,126 14,72 L58,72 C50,126 56,170 84,202 Z" fill="url(#trunkDark)"/>
      <path d="M18,114 Q-24,86 -42,64" stroke="#4a281e" stroke-width="13" stroke-linecap="round" fill="none"/>
      <path d="M50,110 Q92,82 112,62" stroke="#4a281e" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M32,190 Q38,146 32,102 M48,186 Q44,150 48,116" stroke="#7c4b37" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.6"/>
      <path d="M-68,78 C-76,42 -42,6 12,8 C52,-10 114,0 134,34 C162,48 156,84 128,94 C98,108 60,102 36,92 C4,108 -58,102 -68,78 Z" fill="#b82410"/>
      <path d="M-52,68 C-58,38 -24,10 20,12 C56,-4 104,4 120,36 C144,48 136,78 112,86 C86,96 52,90 36,82 C6,96 -44,90 -52,68 Z" fill="#e64212"/>
      <path d="M-30,56 C-32,32 -4,14 30,18 C62,4 98,12 106,40 C122,50 114,70 92,74 C70,80 44,76 32,68 C8,78 -24,74 -30,56 Z" fill="#ff7314"/>
      <ellipse cx="42" cy="246" rx="74" ry="13" fill="#e67e12"/>
      <ellipse cx="40" cy="243" rx="64" ry="9" fill="#ffa31a"/>
      <g fill="#f25711">
        <path d="M84,246 L76,210 L94,232 L104,202 L112,246 Z"/>
        <path d="M108,202 L104,164 L120,190 L132,156 L140,202 Z"/>
      </g>
      <g fill="#ff961c">
        <path d="M90,248 L86,220 L98,236 L106,216 L114,248 Z"/>
      </g>
    </g>

    <!-- 背景を常時ふわっと舞い流れる小さな落ち葉 -->
    <g fill="#b85a18">
      <g class="ambient-leaf" style="--dur: 6.8s; --delay: -1.2s;"><path d="M520,12 Q532,4 538,16 Q528,20 520,12 Z"/></g>
      <g class="ambient-leaf" style="--dur: 8.2s; --delay: -4.1s;"><path d="M860,6 Q872,-2 878,10 Q868,14 860,6 Z" fill="#e6731a"/></g>
      <g class="ambient-leaf" style="--dur: 7.4s; --delay: -2.6s;"><path d="M1140,18 Q1150,10 1157,22 Q1147,25 1140,18 Z" fill="#d44519"/></g>
      <g class="ambient-leaf" style="--dur: 9.0s; --delay: -5.8s;"><path d="M1350,8 Q1362,0 1368,12 Q1358,16 1350,8 Z" fill="#f0941d"/></g>
      <g class="ambient-leaf" style="--dur: 7.8s; --delay: -0.4s;"><path d="M700,-4 Q710,-12 717,0 Q707,3 700,-4 Z" fill="#c94b16"/></g>
    </g>

    <!-- ===== どんぐりくん（引き構図にジャストフィットする scale 0.84！） ===== -->
    <g id="acorn-clip-wrap">
    <g id="acorn-root" transform="translate(1110, 186)">
      <g id="acorn-bounce">
        <g transform="scale(0.84)">
        <!-- 足元の丸い影 -->
        <ellipse id="acorn-shadow" cx="0" cy="54" rx="34" ry="8" fill="#593218" opacity="0.35"/>
        <g id="acorn-spin" transform="rotate(0)">
          <!-- ぽてっと縦長のどんぐり本体（下端にちょこんと尖り） -->
          <path d="M-40,-8 C-44,30 -20,52 0,55 C20,52 44,30 40,-8 Z" fill="url(#acornNut)"/>
          <!-- おしりの小さな突起 -->
          <path d="M-4,53 L0,60 L4,53 Z" fill="#5a260c"/>
          <!-- 右側面の白い縦長ツヤハイライト（本家の超象徴的ディテール！） -->
          <path d="M31,4 C33,22 29,34 21,42" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.7"/>

          <!-- 横縞ドーム型の帽子（本家そのまま！） -->
          <path d="M-43,-8 C-42,-52 42,-52 43,-8 C43,2 -43,2 -43,-8 Z" fill="url(#acornHat)"/>
          <!-- 帽子のカーブ横縞ライン -->
          <g stroke="#856333" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.72">
            <path d="M-41,-12 Q0,-4 41,-12"/>
            <path d="M-38,-22 Q0,-14 38,-22"/>
            <path d="M-32,-31 Q0,-24 32,-31"/>
            <path d="M-21,-39 Q0,-34 21,-39"/>
          </g>
          <!-- てっぺんの短いヘタ -->
          <path d="M-3,-44 L-2,-56 Q0,-59 2,-56 L3,-44 Z" fill="#8b6533"/>

          <!-- 表情① 通常（本家 \`donguri_1.png\`：素朴で超かわいい丸目＋赤ほっぺ＋U字口） -->
          <g id="acorn-face-normal">
            <circle cx="-17" cy="15" r="5.5" fill="#180d07"/>
            <circle cx="-18.6" cy="13.2" r="1.8" fill="#ffffff"/>
            <circle cx="17" cy="15" r="5.5" fill="#180d07"/>
            <circle cx="15.4" cy="13.2" r="1.8" fill="#ffffff"/>
            <circle cx="-23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <circle cx="23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <path d="M-6,25 Q0,33 6,25" stroke="#180d07" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          </g>

          <!-- 表情② 池にハマってぐるぐる目（本家 \`donguri_2.png\` 完全再現！） -->
          <g id="acorn-face-dizzy" style="display:none;">
            <!-- 左ぐるぐる -->
            <path d="M-17,15 C-17,13 -14,13 -14,15 C-14,18 -20,18 -20,14 C-20,9 -11,9 -11,15 C-11,21 -23,21 -23,14" stroke="#180d07" stroke-width="2.1" stroke-linecap="round" fill="none"/>
            <!-- 右ぐるぐる -->
            <path d="M17,15 C17,13 20,13 20,15 C20,18 14,18 14,14 C14,9 23,9 23,15 C23,21 11,21 11,14" stroke="#180d07" stroke-width="2.1" stroke-linecap="round" fill="none"/>
            <circle cx="-23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <circle cx="23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <!-- ぽかん口 -->
            <ellipse cx="0" cy="29" rx="6.5" ry="7.2" fill="#e84558" stroke="#180d07" stroke-width="1.8"/>
          </g>

          <!-- 表情③ フィナーレ笑顔（本家 \`donguri_end.png\`：^ ^ ニコニコ！） -->
          <g id="acorn-face-happy" style="display:none;">
            <path d="M-23,16 Q-17,8 -11,16" stroke="#180d07" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <path d="M11,16 Q17,8 23,16" stroke="#180d07" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <circle cx="-23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <circle cx="23" cy="27" r="5.4" fill="#ff5470" opacity="0.9"/>
            <path d="M-9,24 Q0,37 9,24 Z" fill="#e84558" stroke="#180d07" stroke-width="1.8" stroke-linejoin="round"/>
          </g>

          <!-- 表情④ タップ時の照れ顔（本家仕様：全体赤面＋＞ ＜目！） -->
          <g id="acorn-face-shy" style="display:none;">
            <path d="M-23,10 L-12,16 L-23,22" stroke="#180d07" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="M23,10 L12,16 L23,22" stroke="#180d07" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <circle cx="-24" cy="28" r="6" fill="#ff3b5c" opacity="0.95"/>
            <circle cx="24" cy="28" r="6" fill="#ff3b5c" opacity="0.95"/>
            <path d="M-6,26 Q0,32 6,26" stroke="#180d07" stroke-width="3" stroke-linecap="round" fill="none"/>
          </g>

          <!-- タップ時の真っ赤オーバーレイ -->
          <path id="acorn-red-tint" d="M-43,-8 C-42,-52 42,-52 43,-8 C44,30 20,52 0,55 C-20,52 -44,30 -43,-8 Z" fill="#ff2a4b"/>
        </g>
        </g>
      </g>
    </g>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let donguriCamera, acornClipWrap, acornRoot, acornBounce,
    acornSpin, acornShadow, dojoRoot, pondGroup,
    acornFaces, dojoFaces;

  // 直接タップ時の表情タイマー
  let shyTimer = null;
  let savedFaceBeforeShy = "normal";

  // ==================== 60fps 物理＆放物線アニメーション状態（1280ワイド引き構図対応） ====================
  const anim = {
    targetCamX: -155,
    targetAx: 1110,
    targetAy: 186,
    targetARot: 0,
    targetDy: 222,

    camX: -155,
    ax: 1110,
    ay: 186,
    aRot: 0,
    dy: 222,

    // 単発ホップ＆スクワッシュ物理
    jumpOffset: 0,
    jumpVel: 0,
    squash: 0,
    squashVel: 0,
    dojoPopOffset: 0,
    dojoPopVel: 0,

    // 放物線アーク移動（池への逆さまダイブ・どじょうリフティング・右岸への大トス）
    arcActive: false,
    arcStartT: 0,
    arcDur: 420,
    arcFromX: 0,
    arcFromY: 0,
    arcToX: 0,
    arcToY: 0,
    arcPeakH: 80,

    acornFace: "normal",
    dojoFace: "normal",
    showShadow: true,
    pondClipped: false,
    idlePhase: 0
  };

  function setAcornFace(mode) {
    const safeMode = acornFaces[mode] ? mode : "normal";
    if (shyTimer && safeMode !== "shy") {
      savedFaceBeforeShy = safeMode;
      return;
    }
    anim.acornFace = safeMode;
    for (const k of Object.keys(acornFaces)) {
      acornFaces[k].style.display = k === safeMode ? "inline" : "none";
    }
  }

  function setDojoFace(mode) {
    const safeMode = dojoFaces[mode] ? mode : "normal";
    anim.dojoFace = safeMode;
    for (const k of Object.keys(dojoFaces)) {
      dojoFaces[k].style.display = k === safeMode ? "inline" : "none";
    }
  }

  function setPondClip(enabled) {
    if (anim.pondClipped === enabled) return;
    anim.pondClipped = enabled;
    if (enabled) {
      acornClipWrap.setAttribute("clip-path", "url(#acornPondClip)");
    } else {
      acornClipWrap.removeAttribute("clip-path");
    }
  }

  function snapAnimToTarget() {
    anim.arcActive = false;
    anim.camX = anim.targetCamX;
    anim.ax = anim.targetAx;
    anim.ay = anim.targetAy;
    anim.aRot = anim.targetARot;
    anim.dy = anim.targetDy;
    anim.jumpOffset = 0;
    anim.jumpVel = 0;
    anim.squash = 0;
    anim.squashVel = 0;
    anim.dojoPopOffset = 0;
    anim.dojoPopVel = 0;
    applyStageTransform();
  }

  function startArcJump(toX, toY, peakH, durationMs, targetRot) {
    anim.arcActive = true;
    anim.arcStartT = performance.now();
    anim.arcDur = durationMs;
    anim.arcFromX = anim.ax;
    anim.arcFromY = anim.ay;
    anim.arcToX = toX;
    anim.arcToY = toY;
    anim.arcPeakH = peakH;
    anim.targetAx = toX;
    anim.targetAy = toY;
    anim.targetARot = targetRot;
    anim.jumpOffset = 0;
    anim.jumpVel = 0;
    anim.squashVel = 2.8;
  }

  function applyStageTransform() {
    // 途中停止中・待機中でも自然に息づくアイドリング（本家の滑らかさ）
    let idleWobble = Math.sin(anim.idlePhase * 2.2) * 1.6;
    let idleBob = 0;

    if (anim.acornFace === "dizzy" && anim.pondClipped) {
      idleWobble = Math.sin(anim.idlePhase * 4.8) * 6.5;
      idleBob = Math.sin(anim.idlePhase * 4.0) * 3.8;
    } else if (ctx.getNoteStep() >= 22 && ctx.getNoteStep() <= 27 && !anim.arcActive) {
      // どじょう頭上の空中でふわふわ待機
      idleBob = Math.sin(anim.idlePhase * 3.6) * 5.0;
      idleWobble = Math.sin(anim.idlePhase * 3.0) * 4.0;
    } else if (ctx.isInFinale()) {
      idleBob = -Math.abs(Math.sin(anim.idlePhase * 4.2)) * 5.5;
      idleWobble = Math.sin(anim.idlePhase * 4.2) * 3.5;
    }

    const dojoIdle =
      anim.dojoFace === "happy"
        ? Math.sin(anim.idlePhase * 4.2 + 0.5) * 4.0
        : Math.sin(anim.idlePhase * 2.1) * 2.0;

    const sx = ctx.clamp(1 - anim.squash * 0.12, 0.84, 1.18);
    const sy = ctx.clamp(1 + anim.squash * 0.14, 0.84, 1.18);

    // 絶対に画面外（上下・左右）へ消えないように安全クランプ！
    const safeCamX = ctx.clamp(anim.camX, -155, 0);
    const safeAx = ctx.clamp(anim.ax, -safeCamX + 70, -safeCamX + 1210);
    const safeAy = ctx.clamp(anim.ay + anim.jumpOffset + idleBob, 82, 194);
    const safeDy = ctx.clamp(anim.dy + anim.dojoPopOffset + dojoIdle, 142, 226);

    donguriCamera.setAttribute("transform", `translate(${safeCamX.toFixed(2)}, 0)`);
    acornRoot.setAttribute(
      "transform",
      `translate(${safeAx.toFixed(2)}, ${safeAy.toFixed(2)})`
    );
    acornBounce.setAttribute("transform", `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);
    acornSpin.setAttribute("transform", `rotate(${(anim.aRot + idleWobble).toFixed(2)})`);

    const airHeight = Math.max(0, 186 - safeAy);
    const shadowScale = Math.max(0.35, 1 - airHeight / 140);
    acornShadow.style.opacity = anim.showShadow ? (0.35 * shadowScale).toFixed(2) : "0";

    dojoRoot.setAttribute(
      "transform",
      `translate(285, ${safeDy.toFixed(2)})`
    );
  }

  // ==================== 本家完全振り付け（1280ワイド引き構図版） ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      // 待機：右の森でニコニコ＆どじょうは左端の池から半顔ひょっこり
      anim.targetCamX = -155;
      anim.targetAx = 1110;
      anim.targetAy = 186;
      anim.targetARot = 0;
      anim.targetDy = 222;
      anim.showShadow = true;
      setPondClip(false);
      setAcornFace("normal");
      setDojoFace("normal");
      if (immediate) snapAnimToTarget();
      return;
    }

    if (step <= 9) {
      // 「どんぐりころころ」：動き出しからグルグル目(@@)+おちょぼ口、小ホップ＆反時計回り30°ずつ転がり！
      const p = step / 9;
      anim.targetCamX = -155 * Math.min(1, p * 1.08);
      anim.targetAx = 1110 - (1110 - 510) * p;
      anim.targetAy = 186;
      anim.targetARot = -step * 32;
      anim.targetDy = 222;
      anim.showShadow = true;
      setPondClip(false);
      setAcornFace("dizzy");
      setDojoFace("normal");
      if (!immediate) {
        anim.jumpVel = -245;
        anim.squashVel = 2.0;
      }
    } else if (step === 10 || step === 11) {
      // 「どんぶりこ！」：放物線ジャンプして池へボチャン！（顔が切れたり逆さまにならない本家スタイル）
      anim.targetCamX = 0;
      anim.targetDy = 216;
      anim.showShadow = false;
      setPondClip(false);
      setAcornFace("dizzy");
      setDojoFace("normal");
      if (step === 10) {
        if (immediate) {
          anim.targetAx = 415;
          anim.targetAy = 116;
          anim.targetARot = -340;
          snapAnimToTarget();
        } else {
          startArcJump(415, 116, 46, 280, -340);
        }
      } else {
        if (immediate) {
          anim.targetAx = 315;
          anim.targetAy = 160;
          anim.targetARot = -384;
          snapAnimToTarget();
        } else {
          startArcJump(315, 160, 36, 300, -384);
        }
      }
    } else if (step <= 21) {
      // 「おいけにはまって さあたいへん」：池の上でぐるぐる目のままぷかぷか揺れてどじょうの隣へ（顔くっきり！）
      const sub = step - 11;
      const p = sub / 10;
      anim.targetCamX = 0;
      anim.targetAx = 315 - (315 - 295) * p;
      anim.targetAy = 162 + (sub % 2 === 0 ? 6 : -6);
      anim.targetARot = -360 + (sub % 2 === 0 ? -22 : 22);
      anim.targetDy = 214 - p * 10;
      anim.showShadow = false;
      setPondClip(false);
      setAcornFace("dizzy");
      setDojoFace("normal");
      if (!immediate) {
        anim.jumpVel = -100;
      }
    } else if (step <= 28) {
      // 「どじょうがでてきて こんにちは」：どじょうが伸びて頭上でポンポン持ち上げ（画面上端から絶対はみ出ない高さ！）
      const sub = step - 21;
      const lift = Math.min(sub / 3.2, 1);
      anim.targetCamX = 0;
      anim.showShadow = false;
      setPondClip(false);
      setAcornFace(sub >= 4 ? "normal" : "dizzy");
      setDojoFace("normal");

      anim.targetDy = 204 - 52 * lift + (sub % 2 === 0 ? -5 : 4);
      anim.targetAx = 290 + Math.sin(sub * 1.1) * 10;
      anim.targetAy = Math.max(92, anim.targetDy - 62 - (sub % 2 === 0 ? 12 : 0));
      anim.targetARot = -360 + Math.sin(sub * 1.3) * 12;
      if (!immediate) {
        anim.jumpVel = -180;
        anim.dojoPopVel = -150;
        anim.squashVel = 2.2;
      }
    } else if (step <= 32) {
      // 「ぼっちゃんいっしょに」：クッション受け → 右岸へトス着地（画面内に綺麗に収まる弧！）
      const sub = step - 28;
      anim.targetCamX = 0;
      setPondClip(false);
      setAcornFace("normal");
      setDojoFace("normal");
      if (sub <= 2) {
        anim.showShadow = false;
        anim.targetDy = 198;
        anim.targetAx = 292;
        anim.targetAy = 136;
        anim.targetARot = -360;
        if (!immediate) {
          anim.squashVel = -3.0;
          anim.dojoPopVel = 100;
        }
      } else if (sub === 3) {
        anim.showShadow = true;
        anim.targetDy = 156;
        if (immediate) {
          anim.targetAx = 505;
          anim.targetAy = 186;
          anim.targetARot = 0;
          snapAnimToTarget();
        } else {
          anim.dojoPopVel = -190;
          startArcJump(505, 186, 76, 440, 0);
        }
      } else {
        anim.showShadow = true;
        anim.targetDy = 158;
        anim.targetAx = 528;
        anim.targetAy = 186;
        anim.targetARot = 0;
        if (!immediate) {
          anim.jumpVel = -180;
          anim.squashVel = -2.4;
        }
      }
    } else if (step < OFFSETS.length) {
      // 「あそびましょう」：陸地のどんぐりと池のどじょうが並んで1音ごとに一緒にピョン！ピョン！
      const sub = step - 32;
      anim.targetCamX = 0;
      anim.targetDy = 156;
      anim.targetAx = 538;
      anim.targetAy = 186;
      anim.targetARot = sub % 2 === 0 ? -10 : 10;
      anim.showShadow = true;
      setPondClip(false);
      setAcornFace("normal");
      setDojoFace("normal");
      if (!immediate) {
        anim.jumpVel = -290;
        anim.dojoPopVel = -220;
        anim.squashVel = 2.5;
      }
    } else {
      // フィナーレ：2匹とも「＾ ＾」幸せ閉じ目！
      anim.targetCamX = 0;
      anim.targetDy = 158;
      anim.targetAx = 538;
      anim.targetAy = 186;
      anim.targetARot = 0;
      anim.showShadow = true;
      setPondClip(false);
      setAcornFace("happy");
      setDojoFace("happy");
    }

    if (immediate) snapAnimToTarget();
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt, now) {
    anim.idlePhase += dt;

    // 高速連打でも追従が途切れず常に現在値から滑らかに補間（60/120fps対応）
    const camEase = 1 - Math.exp(-5.8 * dt);
    const posEase = 1 - Math.exp(-11.0 * dt);
    const rotEase = 1 - Math.exp(-10.5 * dt);
    const dojoEase = 1 - Math.exp(-10.0 * dt);

    anim.camX += (anim.targetCamX - anim.camX) * camEase;
    anim.dy += (anim.targetDy - anim.dy) * dojoEase;
    anim.aRot += (anim.targetARot - anim.aRot) * rotEase;

    if (anim.arcActive) {
      const p = Math.min((now - anim.arcStartT) / anim.arcDur, 1);
      const easeX = 1 - Math.pow(1 - p, 2);
      anim.ax = anim.arcFromX + (anim.arcToX - anim.arcFromX) * easeX;
      const baseY = anim.arcFromY + (anim.arcToY - anim.arcFromY) * p;
      anim.ay = baseY - Math.sin(p * Math.PI) * anim.arcPeakH;
      if (p >= 1) {
        anim.arcActive = false;
        anim.ax = anim.arcToX;
        anim.ay = anim.arcToY;
        anim.squashVel = -3.6;
      }
    } else {
      anim.ax += (anim.targetAx - anim.ax) * posEase;
      anim.ay += (anim.targetAy - anim.ay) * posEase;
    }

    if (anim.jumpOffset < 0 || anim.jumpVel < 0) {
      anim.jumpVel += 1250 * dt;
      anim.jumpOffset += anim.jumpVel * dt;
      // 天井ガード（連打しても上に飛び出さない！）
      if (anim.jumpOffset < -58) {
        anim.jumpOffset = -58;
        if (anim.jumpVel < 0) anim.jumpVel = 0;
      }
      if (anim.jumpOffset >= 0) {
        anim.jumpOffset = 0;
        anim.jumpVel = 0;
        anim.squashVel = -3.0;
      }
    }

    const dSpring = -135 * anim.dojoPopOffset - 15 * anim.dojoPopVel;
    anim.dojoPopVel += dSpring * dt;
    anim.dojoPopOffset += anim.dojoPopVel * dt;

    const sSpring = -160 * anim.squash - 16 * anim.squashVel;
    anim.squashVel += sSpring * dt;
    anim.squash += anim.squashVel * dt;

    applyStageTransform();
  }

  // ==================== キャラ・池・木の直接タップギミック（本家完全仕様） ====================
  function bindTapGimmicks() {
    // どんぐりタップ：0.18秒真っ赤＋＞＜照れ顔＋ぷるん伸縮＋「ポヨンッ！」
    acornRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      anim.jumpVel = -270;
      anim.squashVel = 3.2;

      if (!shyTimer) {
        savedFaceBeforeShy = anim.acornFace;
      } else {
        clearTimeout(shyTimer);
      }
      acornRoot.classList.add("is-shy");
      anim.acornFace = "shy";
      for (const k of Object.keys(acornFaces)) {
        acornFaces[k].style.display = k === "shy" ? "inline" : "none";
      }
      shyTimer = setTimeout(() => {
        shyTimer = null;
        acornRoot.classList.remove("is-shy");
        const back = savedFaceBeforeShy;
        anim.acornFace = "";
        setAcornFace(back);
      }, 220);

      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffcf40");
    });

    // 池／どじょうタップ：水中でキュッと小さくボビング＋「ポチャッ・ピチョン♪」
    const onDojoOrPondTap = (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      anim.dojoPopVel = -300;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#6ce0ff");
    };
    dojoRoot.addEventListener("pointerdown", onDojoOrPondTap);
    pondGroup.addEventListener("pointerdown", onDojoOrPondTap);

    document.querySelectorAll(".tree-hit").forEach((tree) => {
      tree.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        ctx.audio.playRustle();
        for (let i = 0; i < 5; i++) {
          ctx.spawnMiniLeaf(e.clientX + (Math.random() - 0.5) * 65, e.clientY + (Math.random() - 0.5) * 35);
        }
      });
    });
  }

  // ==================== フィナーレ：超特大の紅葉リーフがひらひら舞い落ちる ====================
  function createBigLeafSVG(colorSet, withNotch = true) {
    // 葉脈と可愛い丸い虫食い欠け付きの超特大紅葉リーフ
    const outline = withNotch
      ? "M58,6 C88,30 104,64 90,94 C82,92 78,99 84,106 C76,120 67,132 58,144 L50,134 C12,86 20,34 58,6 Z"
      : "M58,6 C92,36 106,82 64,136 L56,148 L48,136 C8,82 22,36 58,6 Z";
    return `<svg viewBox="0 0 116 156" width="112" height="150" xmlns="http://www.w3.org/2000/svg">
      <path d="${outline}" fill="${colorSet.main}" stroke="${colorSet.edge}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M58,14 C78,40 88,78 60,128 L56,135 Z" fill="${colorSet.hi}" opacity="0.45"/>
      <path d="M58,14 Q55,80 56,146" stroke="${colorSet.vein}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M57,44 L78,28 M56,70 L86,54 M56,96 L80,84 M57,50 L36,34 M56,76 L28,60 M56,102 L32,88" stroke="${colorSet.vein}" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
    </svg>`;
  }

  const BIG_LEAF_PALETTES = [
    { main: "#ffb82e", hi: "#ffe680", edge: "#d97706", vein: "#d97706" },
    { main: "#f25a29", hi: "#ff9e61", edge: "#b82d0d", vein: "#b82d0d" },
    { main: "#d93226", hi: "#ff725e", edge: "#8f1912", vein: "#8f1912" },
    { main: "#ff9624", hi: "#ffd46b", edge: "#c45b08", vein: "#c45b08" }
  ];

  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const pal = BIG_LEAF_PALETTES[Math.floor(Math.random() * BIG_LEAF_PALETTES.length)];
    el.innerHTML = createBigLeafSVG(pal, Math.random() < 0.7);

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    // 画面高さの約24〜30%サイズの超特大リーフ
    const targetH = vh * (0.24 + Math.random() * 0.08);
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.35, targetH / 140));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.78);
    const startY = preset ? preset.y : -150;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 35;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    ctx.fxLayer.appendChild(el);

    let popped = false;
    const popLeaf = (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      ctx.audio.playLeafChime(ctx.nextChimeIndex());
      el.remove();
      // 9枚のカラフル極小ミニ落ち葉が放射状に弾ける！
      for (let i = 0; i < 9; i++) {
        ctx.spawnMiniLeaf(cx, cy, null);
      }
    };
    el.addEventListener("pointerdown", popLeaf);

    if (forceStatic) return;

    const duration = 3100 + Math.random() * 900;
    const swayAmp = 48 + Math.random() * 48;
    const swayCycles = 2.0 + Math.random() * 1.1;
    const dir = Math.random() > 0.5 ? 1 : -1;
    const t0 = performance.now();

    function stepAnim(now) {
      if (popped || !el.isConnected) return;
      const p = (now - t0) / duration;
      if (p >= 1) {
        el.remove();
        return;
      }
      // 振り子のように ±35° ゆったりスイングしながら優雅に落下
      const phase = p * Math.PI * swayCycles;
      const x = startX + dir * Math.sin(phase) * swayAmp - p * 45;
      const y = startY + (vh + 300) * p;
      const rot = rotBase + dir * Math.cos(phase) * 36;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    donguriCamera = document.getElementById("donguri-camera");
    acornClipWrap = document.getElementById("acorn-clip-wrap");
    acornRoot = document.getElementById("acorn-root");
    acornBounce = document.getElementById("acorn-bounce");
    acornSpin = document.getElementById("acorn-spin");
    acornShadow = document.getElementById("acorn-shadow");
    dojoRoot = document.getElementById("dojo-root");
    pondGroup = document.getElementById("pond-group");
    acornFaces = {
      normal: document.getElementById("acorn-face-normal"),
      dizzy: document.getElementById("acorn-face-dizzy"),
      happy: document.getElementById("acorn-face-happy"),
      shy: document.getElementById("acorn-face-shy")
    };
    dojoFaces = {
      normal: document.getElementById("dojo-face-normal"),
      happy: document.getElementById("dojo-face-happy")
    };
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    if (shyTimer) {
      clearTimeout(shyTimer);
      shyTimer = null;
      acornRoot.classList.remove("is-shy");
    }
  }

  window.registerPianoSong({
    id: "donguri",
    title: "どんぐりころころ",
    ariaLabel: "どんぐりころころ",
    modeClass: null,
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      donguri: { step: 14, litKey: "w1" },
      "1": { step: 0 },
      "2": { step: 14, litKey: "w1" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
