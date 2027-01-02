// 曲モジュール⑧：オクラホマミキサー（原曲：わらの中の七面鳥 / Turkey in the Straw）
// 曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約
(() => {
  "use strict";

  // ==================== 曲データ⑧：オクラホマミキサー（ト長調 G major・A+B 全88音・B3〜G5） ====================
  // oct=4（デフォルト「ひくめ」）で明るく軽快な原調 G major（B3〜G5）が鳴る設計
  // B3=-1, C4=0, D4=2, E4=4, F#4=6, G4=7, A4=9, B4=11, C5=12, D5=14, E5=16, F#5=18, G5=19
  const OFFSETS = [
    // --- Aパート（前半 8小節・50音）---
    // アウフタクト (2): シ・ラ（移動ド: ミ・レ）
    11, 9,
    // 1小節目 (5+2): ソ・ファ#・ソ・ラ・ソ ＋ シ・ド
    7, 6, 7, 9, 7, -1, 0,
    // 2小節目 (5+2): レ・ミ・レ・シ・レ ＋ ソ・ラ
    2, 4, 2, -1, 2, 7, 9,
    // 3小節目 (6): シ・シ・シ・ラ・ソ・ラ
    11, 11, 11, 9, 7, 9,
    // 4小節目 (3+2): シ・ラ・ラ ＋ シ・ラ
    11, 9, 9, 11, 9,
    // 5小節目 (5+2): ソ・ファ#・ソ・ラ・ソ ＋ シ・ド
    7, 6, 7, 9, 7, -1, 0,
    // 6小節目 (5+2): レ・ミ・レ・シ・レ ＋ ソ・ラ
    2, 4, 2, -1, 2, 7, 9,
    // 7小節目 (6): シ・レ・レ・シ・ソ・ラ
    11, 14, 14, 11, 7, 9,
    // 8小節目 (3): シ・ラ・ソ
    11, 9, 7,

    // --- Bパート（後半サビ 8小節・38音）---
    // 9小節目 (5): シ・レ・シ・レ・レ（ミ・ソ・ミ・ソ・ソ）
    11, 14, 11, 14, 14,
    // 10小節目 (4): シ・レ・シ・レ（ミ・ソ・ミ・ソ〜）
    11, 14, 11, 14,
    // 11小節目 (5): ド・ミ・ド・ミ・ミ（ファ・ラ・ファ・ラ・ラ）
    12, 16, 12, 16, 16,
    // 12小節目 (5): ド・ミ・ド・ミ・ファ#（ファ・ラ・ファ・ラ・シ）
    12, 16, 12, 16, 18,
    // 13小節目 (4): ソ・ソ・レ・レ（高いド・ド・ソ・ソ）
    19, 19, 14, 14,
    // 14小節目 (6): シ・レ・シ・ラ・ソ・ラ（ミ・ソ・ミ・レ・ド・レ）
    11, 14, 11, 9, 7, 9,
    // 15小節目 (6): シ・レ・レ・シ・ソ・ラ（ミ・ソ・ソ・ミ・ド・レ）
    11, 14, 14, 11, 7, 9,
    // 16小節目 (3): シ・ラ・ソ（ミ・レ・ド）
    11, 9, 7
  ];

  // ==================== ホーム画面のカード絵（夕焼けカントリー牧場＆フォークダンス） ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="okCardSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff7a59"/>
      <stop offset="52%" stop-color="#ffb15e"/>
      <stop offset="100%" stop-color="#ffe599"/>
    </linearGradient>
    <linearGradient id="okCardGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b85830"/>
      <stop offset="100%" stop-color="#87381b"/>
    </linearGradient>
  </defs>
  <rect width="320" height="144" fill="url(#okCardSky)"/>
  <!-- 夕日 -->
  <circle cx="272" cy="46" r="24" fill="#fff099" opacity="0.65"/>
  <circle cx="272" cy="46" r="16" fill="#fff7c2"/>
  <!-- 遠くの赤い牧場納屋 -->
  <g transform="translate(22, 58) scale(0.62)">
    <polygon points="0,34 32,4 64,34 64,74 0,74" fill="#d43f2b" stroke="#7d1f14" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="-6,36 32,2 70,36" fill="none" stroke="#fff5e6" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="20" y="42" width="24" height="32" fill="#99281a" stroke="#fff5e6" stroke-width="2.6"/>
    <line x1="20" y1="42" x2="44" y2="74" stroke="#fff5e6" stroke-width="2.2"/>
    <line x1="44" y1="42" x2="20" y2="74" stroke="#fff5e6" stroke-width="2.2"/>
  </g>
  <!-- ガーランド旗 -->
  <path d="M0,18 Q160,44 320,16" fill="none" stroke="#7a3b1e" stroke-width="1.8"/>
  <polygon points="24,22 36,24 29,36" fill="#ff4757"/>
  <polygon points="58,27 70,28 63,40" fill="#ffd43b"/>
  <polygon points="250,27 262,25 257,38" fill="#4cd964"/>
  <polygon points="284,22 296,20 291,33" fill="#38b6ff"/>
  <!-- 草原の丘＆ウッドフロア -->
  <path d="M0,104 Q90,90 180,102 T320,98 L320,144 L0,144 Z" fill="#82a832"/>
  <rect x="0" y="110" width="320" height="34" fill="url(#okCardGround)"/>
  <line x1="0" y1="110" x2="320" y2="110" stroke="#d47b4e" stroke-width="2.5"/>
  <!-- 左：カウボーイくまちゃん -->
  <g transform="translate(94, 96) scale(0.76)">
    <circle cx="-18" cy="-24" r="9" fill="#c77b3e" stroke="#6b3a16" stroke-width="2.5"/>
    <circle cx="18" cy="-24" r="9" fill="#c77b3e" stroke="#6b3a16" stroke-width="2.5"/>
    <ellipse cx="-22" cy="14" rx="9" ry="6" transform="rotate(-24 -22 14)" fill="#c77b3e" stroke="#6b3a16" stroke-width="2.2"/>
    <ellipse cx="22" cy="14" rx="9" ry="6" transform="rotate(24 22 14)" fill="#c77b3e" stroke="#6b3a16" stroke-width="2.2"/>
    <ellipse cx="0" cy="18" rx="20" ry="22" fill="#c77b3e" stroke="#6b3a16" stroke-width="2.6"/>
    <path d="M-16,18 C-16,32 16,32 16,18 L13,36 L-13,36 Z" fill="#3a86ff" stroke="#1d4e99" stroke-width="2"/>
    <path d="M-15,5 L0,19 L15,5 Z" fill="#ff4242" stroke="#991a1a" stroke-width="2"/>
    <circle cx="0" cy="-6" r="21" fill="#d4894a" stroke="#6b3a16" stroke-width="2.6"/>
    <ellipse cx="0" cy="1" rx="9" ry="7" fill="#ffe4c4"/>
    <ellipse cx="0" cy="-1.5" rx="3.4" ry="2.4" fill="#3d200d"/>
    <circle cx="-8" cy="-8" r="2.6" fill="#2b1709"/><circle cx="8" cy="-8" r="2.6" fill="#2b1709"/>
    <path d="M-4,4 Q0,8 4,4" fill="none" stroke="#3d200d" stroke-width="2" stroke-linecap="round"/>
    <!-- テンガロンハット -->
    <g transform="translate(0, -25) rotate(-6)">
      <ellipse cx="0" cy="3" rx="27" ry="6" fill="#e6a83e" stroke="#7d4a14" stroke-width="2.2"/>
      <path d="M-14,2 C-14,-14 14,-14 14,2 Z" fill="#e6a83e" stroke="#7d4a14" stroke-width="2.2"/>
      <rect x="-13" y="-3" width="26" height="4" rx="2" fill="#d93829"/>
    </g>
  </g>
  <!-- 中央奥：わら山のターキーくん -->
  <g transform="translate(160, 92) scale(0.68)">
    <g stroke="#5c2810" stroke-width="2">
      <ellipse cx="0" cy="-14" rx="8" ry="22" transform="rotate(-48)" fill="#ff6b35"/>
      <ellipse cx="0" cy="-14" rx="8" ry="22" transform="rotate(-24)" fill="#ffd43b"/>
      <ellipse cx="0" cy="-14" rx="8" ry="22" fill="#ff4757"/>
      <ellipse cx="0" cy="-14" rx="8" ry="22" transform="rotate(24)" fill="#ffd43b"/>
      <ellipse cx="0" cy="-14" rx="8" ry="22" transform="rotate(48)" fill="#ff6b35"/>
    </g>
    <circle cx="0" cy="6" r="18" fill="#8c4a27" stroke="#4a220d" stroke-width="2.6"/>
    <circle cx="-6" cy="2" r="2.6" fill="#1a0d05"/><circle cx="6" cy="2" r="2.6" fill="#1a0d05"/>
    <polygon points="0,4 -5,11 5,11" fill="#ffb703" stroke="#7a4c00" stroke-width="1.6"/>
    <ellipse cx="4" cy="13" rx="3" ry="4.5" fill="#e63946"/>
    <path d="M-32,26 Q-22,12 -6,16 Q8,10 20,16 Q32,12 36,26 Z" fill="#ffd43b" stroke="#9e6b12" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
  <!-- 右：カントリーうさぎちゃん -->
  <g transform="translate(226, 98) scale(0.76)">
    <ellipse cx="-10" cy="-34" rx="6.5" ry="18" transform="rotate(-10 -10 -34)" fill="#fff5eb" stroke="#7a4e3b" stroke-width="2.4"/>
    <ellipse cx="10" cy="-34" rx="6.5" ry="18" transform="rotate(10 10 -34)" fill="#fff5eb" stroke="#7a4e3b" stroke-width="2.4"/>
    <ellipse cx="-10" cy="-33" rx="3" ry="11" transform="rotate(-10 -10 -33)" fill="#ffb8c6"/>
    <ellipse cx="10" cy="-33" rx="3" ry="11" transform="rotate(10 10 -33)" fill="#ffb8c6"/>
    <path d="M-16,6 L16,6 L24,34 L-24,34 Z" fill="#ff6b9d" stroke="#8f2950" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="-6" r="19" fill="#fff5eb" stroke="#7a4e3b" stroke-width="2.4"/>
    <circle cx="-7" cy="-8" r="2.5" fill="#2b1709"/><circle cx="7" cy="-8" r="2.5" fill="#2b1709"/>
    <ellipse cx="-11" cy="-2" rx="3.8" ry="2.2" fill="#ff9eb5" opacity="0.7"/>
    <ellipse cx="11" cy="-2" rx="3.8" ry="2.2" fill="#ff9eb5" opacity="0.7"/>
    <path d="M-3,-2 Q0,2 3,-2" fill="none" stroke="#6b3a2e" stroke-width="2" stroke-linecap="round"/>
    <!-- 赤いリボン -->
    <g transform="translate(12, -22) rotate(18)">
      <polygon points="0,0 -9,-5 -9,5" fill="#ff4757" stroke="#991a26" stroke-width="1.6"/>
      <polygon points="0,0 9,-5 9,5" fill="#ff4757" stroke="#991a26" stroke-width="1.6"/>
      <circle cx="0" cy="0" r="3" fill="#ffd43b"/>
    </g>
  </g>
</svg>`;

  // ==================== ステージ絵（引き構図 1280×260・牧場ウッドフロアが鍵盤枠 #a64b2a へシームレス接続） ====================
  const STAGE_SVG = `<svg id="scene-oklahoma" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="okSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff7452"/>
      <stop offset="48%" stop-color="#ffae5c"/>
      <stop offset="100%" stop-color="#ffe7a3"/>
    </linearGradient>
    <linearGradient id="okHillFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a5bf45"/>
      <stop offset="100%" stop-color="#7c9c2c"/>
    </linearGradient>
    <linearGradient id="okFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c46237"/>
      <stop offset="48%" stop-color="#b2522d"/>
      <stop offset="100%" stop-color="#a64b2a"/>
    </linearGradient>
    <radialGradient id="okSunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff8bf" stop-opacity="0.9"/>
      <stop offset="60%" stop-color="#ffd166" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#ffd166" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="okStraw" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe066"/>
      <stop offset="100%" stop-color="#dba025"/>
    </linearGradient>
  </defs>

  <!-- 夕焼けカントリーの空 -->
  <rect x="-120" y="0" width="1520" height="196" fill="url(#okSky)"/>

  <!-- ふわふわ夕焼け雲 -->
  <g fill="#fff5d9" opacity="0.72">
    <g transform="translate(260, 62)"><circle cx="0" cy="0" r="22"/><circle cx="24" cy="-8" r="28"/><circle cx="52" cy="0" r="20"/></g>
    <g transform="translate(610, 48)"><circle cx="0" cy="0" r="18"/><circle cx="22" cy="-6" r="24"/><circle cx="46" cy="2" r="17"/></g>
    <g transform="translate(940, 66)"><circle cx="0" cy="0" r="20"/><circle cx="22" cy="-6" r="26"/><circle cx="48" cy="0" r="19"/></g>
  </g>

  <!-- ニコニコ夕日（右奥・タップ可能） -->
  <g id="ok-sun-root" transform="translate(1156, 68)">
    <circle cx="0" cy="0" r="66" fill="url(#okSunGlow)"/>
    <g id="ok-sun-motion">
      <circle cx="0" cy="0" r="30" fill="#fff3b0" stroke="#ffb703" stroke-width="3.2"/>
      <circle cx="-9" cy="-3" r="2.6" fill="#8f4a00"/>
      <circle cx="9" cy="-3" r="2.6" fill="#8f4a00"/>
      <ellipse cx="-15" cy="3" rx="4" ry="2.2" fill="#ff8a75" opacity="0.6"/>
      <ellipse cx="15" cy="3" rx="4" ry="2.2" fill="#ff8a75" opacity="0.6"/>
      <path d="M-6,5 Q0,11 6,5" fill="none" stroke="#8f4a00" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </g>

  <!-- カントリー牧場の丘＆遠くの赤い納屋＆風車 -->
  <path d="M-120,174 Q140,136 420,162 T960,154 T1400,170 L1400,206 L-120,206 Z" fill="url(#okHillFar)"/>

  <!-- 左奥：赤い納屋（バーン） -->
  <g transform="translate(132, 92)">
    <polygon points="0,38 38,4 76,38 76,84 0,84" fill="#d93b2b" stroke="#7d1e14" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="-7,40 38,2 83,40" fill="none" stroke="#fff4e0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="26" y="18" width="24" height="16" rx="2" fill="#6b1a12" stroke="#fff4e0" stroke-width="2.4"/>
    <rect x="22" y="46" width="32" height="38" fill="#a8281c" stroke="#fff4e0" stroke-width="2.8"/>
    <line x1="22" y1="46" x2="54" y2="84" stroke="#fff4e0" stroke-width="2.5"/>
    <line x1="54" y1="46" x2="22" y2="84" stroke="#fff4e0" stroke-width="2.5"/>
  </g>

  <!-- 右奥：カントリー風車（くるくる回る！） -->
  <g transform="translate(1062, 118)">
    <polygon points="-14,56 -6,0 6,0 14,56" fill="#d4a373" stroke="#7f4f24" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="-10" y1="22" x2="10" y2="22" stroke="#7f4f24" stroke-width="2.4"/>
    <line x1="-12" y1="40" x2="12" y2="40" stroke="#7f4f24" stroke-width="2.4"/>
    <g id="ok-windmill-blades" transform="translate(0, 0)">
      <g fill="#fff8e8" stroke="#7f4f24" stroke-width="2">
        <rect x="-4" y="-34" width="8" height="30" rx="2"/>
        <rect x="-4" y="4" width="8" height="30" rx="2"/>
        <rect x="-34" y="-4" width="30" height="8" rx="2"/>
        <rect x="4" y="-4" width="30" height="8" rx="2"/>
      </g>
      <circle cx="0" cy="0" r="6" fill="#d93b2b" stroke="#7f4f24" stroke-width="2"/>
    </g>
  </g>

  <!-- 牧場の白い木の柵（奥） -->
  <g stroke="#fff2d6" stroke-width="4" stroke-linecap="round" opacity="0.9">
    <line x1="226" y1="166" x2="1038" y2="166"/>
    <line x1="226" y1="178" x2="1038" y2="178"/>
    <g stroke-width="5">
      <line x1="246" y1="158" x2="246" y2="188"/>
      <line x1="346" y1="158" x2="346" y2="188"/>
      <line x1="446" y1="158" x2="446" y2="188"/>
      <line x1="546" y1="158" x2="546" y2="188"/>
      <line x1="646" y1="158" x2="646" y2="188"/>
      <line x1="746" y1="158" x2="746" y2="188"/>
      <line x1="846" y1="158" x2="846" y2="188"/>
      <line x1="946" y1="158" x2="946" y2="188"/>
      <line x1="1026" y1="158" x2="1026" y2="188"/>
    </g>
  </g>

  <!-- カラフル三角フラッグガーランド（上部左右を繋ぐ） -->
  <g id="ok-garland">
    <path d="M90,14 Q360,52 640,26 Q920,52 1190,14" fill="none" stroke="#6b3416" stroke-width="2.6"/>
    <polygon points="150,22 174,26 160,46" fill="#ff4757" stroke="#fff" stroke-width="1.4"/>
    <polygon points="220,30 244,33 230,54" fill="#ffd43b" stroke="#fff" stroke-width="1.4"/>
    <polygon points="292,36 316,38 303,59" fill="#4cd964" stroke="#fff" stroke-width="1.4"/>
    <polygon points="366,39 390,39 378,61" fill="#38b6ff" stroke="#fff" stroke-width="1.4"/>
    <polygon points="440,37 464,36 453,58" fill="#ff6b9d" stroke="#fff" stroke-width="1.4"/>
    <polygon points="514,33 538,31 527,53" fill="#ffd43b" stroke="#fff" stroke-width="1.4"/>
    <polygon points="586,28 610,27 599,48" fill="#ff4757" stroke="#fff" stroke-width="1.4"/>
    <polygon points="670,27 694,28 681,48" fill="#38b6ff" stroke="#fff" stroke-width="1.4"/>
    <polygon points="742,31 766,33 753,53" fill="#4cd964" stroke="#fff" stroke-width="1.4"/>
    <polygon points="816,36 840,37 827,58" fill="#ff4757" stroke="#fff" stroke-width="1.4"/>
    <polygon points="890,39 914,39 902,61" fill="#ffd43b" stroke="#fff" stroke-width="1.4"/>
    <polygon points="964,38 988,36 977,59" fill="#ff6b9d" stroke="#fff" stroke-width="1.4"/>
    <polygon points="1036,33 1060,30 1050,54" fill="#38b6ff" stroke="#fff" stroke-width="1.4"/>
    <polygon points="1106,26 1130,22 1120,46" fill="#4cd964" stroke="#fff" stroke-width="1.4"/>
  </g>

  <!-- ウッドダンスフロア（下端 y=260 が鍵盤枠 #a64b2a へ完全シームレス接続！） -->
  <rect x="-120" y="186" width="1520" height="78" fill="url(#okFloor)"/>
  <line x1="-120" y1="187" x2="1400" y2="187" stroke="#e08452" stroke-width="3.5"/>
  <!-- ウッドデッキの板目ライン（下端はフェードさせ鍵盤枠と自然に接続） -->
  <g stroke="#8c3b1d" stroke-width="2" opacity="0.34">
    <line x1="-120" y1="208" x2="1400" y2="208"/>
    <line x1="-120" y1="230" x2="1400" y2="230" opacity="0.6"/>
    <line x1="180" y1="187" x2="170" y2="230"/>
    <line x1="380" y1="187" x2="372" y2="230"/>
    <line x1="580" y1="187" x2="577" y2="230"/>
    <line x1="780" y1="187" x2="785" y2="230"/>
    <line x1="980" y1="187" x2="990" y2="230"/>
    <line x1="1180" y1="187" x2="1194" y2="230"/>
  </g>

  <!-- ===== キャラ①：わら山のニコニコ七面鳥（ターキー）くん（左寄り・原題 Turkey in the Straw・タップ可能） ===== -->
  <g id="ok-turkey-root" transform="translate(268, 168)">
    <ellipse id="ok-turkey-shadow" cx="0" cy="48" rx="54" ry="10" fill="#6e2a12" opacity="0.32"/>
    <g id="ok-turkey-motion">
      <!-- カラフルな扇形尾羽（サビで大きく広がる！） -->
      <g id="ok-turkey-tail" stroke="#5c2810" stroke-width="2.6">
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(-54)" fill="#ff595e"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(-36)" fill="#ff924c"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(-18)" fill="#ffca3a"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" fill="#ff4757"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(18)" fill="#ffca3a"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(36)" fill="#ff924c"/>
        <ellipse cx="0" cy="-24" rx="11" ry="30" transform="rotate(54)" fill="#ff595e"/>
      </g>
      <!-- 丸い茶色の体＆羽 -->
      <ellipse cx="0" cy="8" rx="28" ry="26" fill="#8f4a24" stroke="#4d220d" stroke-width="3"/>
      <ellipse cx="-24" cy="10" rx="10" ry="15" transform="rotate(20 -24 10)" fill="#733919" stroke="#4d220d" stroke-width="2.5"/>
      <ellipse cx="24" cy="10" rx="10" ry="15" transform="rotate(-20 24 10)" fill="#733919" stroke="#4d220d" stroke-width="2.5"/>
      <!-- 顔（通常＆ニッコリ） -->
      <g id="ok-turkey-face-normal">
        <circle cx="-9" cy="-4" r="4.5" fill="#ffffff"/>
        <circle cx="-8.5" cy="-4" r="2.4" fill="#1a0d05"/>
        <circle cx="9" cy="-4" r="4.5" fill="#ffffff"/>
        <circle cx="8.5" cy="-4" r="2.4" fill="#1a0d05"/>
      </g>
      <g id="ok-turkey-face-happy" style="display:none;">
        <path d="M-13,-4 Q-9,-10 -5,-4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <path d="M5,-4 Q9,-10 13,-4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      </g>
      <ellipse cx="-15" cy="4" rx="4.5" ry="2.6" fill="#ff8f9c" opacity="0.72"/>
      <ellipse cx="15" cy="4" rx="4.5" ry="2.6" fill="#ff8f9c" opacity="0.72"/>
      <!-- くちばし＆赤い肉垂 -->
      <polygon points="0,0 -7,10 7,10" fill="#ffb703" stroke="#7a4c00" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="5" cy="13" rx="3.8" ry="5.5" fill="#e63946" stroke="#8c1620" stroke-width="1.6"/>
    </g>
    <!-- 手前の黄金のわら山（ターキーがわらの中からひょっこり！） -->
    <g transform="translate(0, 36)">
      <path d="M-54,12 Q-42,-12 -12,-7 Q6,-15 26,-6 Q48,-11 56,12 Z" fill="url(#okStraw)" stroke="#a36f14" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M-36,4 L-20,-3 M-8,6 L6,-3 M18,4 L34,-1 M-22,10 L-4,4 M10,10 L28,6" stroke="#b87d14" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </g>

  <!-- ===== 主役②：カウボーイくまちゃん（フォークダンス・左⇔右へパートナー交換！・タップ可能） ===== -->
  <g id="ok-bear-root" transform="translate(530, 178)">
    <ellipse id="ok-bear-shadow" cx="0" cy="42" rx="36" ry="9" fill="#6e2a12" opacity="0.34"/>
    <g id="ok-bear-motion">
      <!-- 足（ブーツ） -->
      <ellipse cx="-14" cy="34" rx="11" ry="8" fill="#6b3416" stroke="#3d1b09" stroke-width="2.6"/>
      <ellipse cx="14" cy="34" rx="11" ry="8" fill="#6b3416" stroke="#3d1b09" stroke-width="2.6"/>
      <!-- 胴体＆デニムオーバーオール風 -->
      <ellipse cx="0" cy="12" rx="25" ry="26" fill="#c97d3e" stroke="#663512" stroke-width="3"/>
      <path d="M-21,12 C-21,30 21,30 21,12 L16,34 L-16,34 Z" fill="#3a86ff" stroke="#1d4e99" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- バンザイおてて -->
      <ellipse cx="-28" cy="4" rx="11" ry="7.5" transform="rotate(-26 -28 4)" fill="#c97d3e" stroke="#663512" stroke-width="2.6"/>
      <ellipse cx="28" cy="4" rx="11" ry="7.5" transform="rotate(26 28 4)" fill="#c97d3e" stroke="#663512" stroke-width="2.6"/>
      <!-- 赤いカントリーバンダナ -->
      <path d="M-19,-2 L0,16 L19,-2 Z" fill="#ff3b47" stroke="#991620" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="0" cy="5" r="2.2" fill="#ffffff" opacity="0.85"/>
      <!-- 耳＆頭 -->
      <circle cx="-22" cy="-34" r="10.5" fill="#c97d3e" stroke="#663512" stroke-width="2.8"/>
      <circle cx="-22" cy="-34" r="5" fill="#ffcca8"/>
      <circle cx="22" cy="-34" r="10.5" fill="#c97d3e" stroke="#663512" stroke-width="2.8"/>
      <circle cx="22" cy="-34" r="5" fill="#ffcca8"/>
      <circle cx="0" cy="-16" r="25" fill="#d98e4c" stroke="#663512" stroke-width="3"/>
      <!-- マズル -->
      <ellipse cx="0" cy="-8" rx="11" ry="8.5" fill="#ffe6c7"/>
      <ellipse cx="0" cy="-11" rx="4.2" ry="3" fill="#3b1e0a"/>
      <!-- 顔① 通常 -->
      <g id="ok-bear-face-normal">
        <circle cx="-9.5" cy="-18" r="3.4" fill="#291407"/>
        <circle cx="-8.5" cy="-19.2" r="1.1" fill="#ffffff"/>
        <circle cx="9.5" cy="-18" r="3.4" fill="#291407"/>
        <circle cx="10.5" cy="-19.2" r="1.1" fill="#ffffff"/>
        <ellipse cx="-16" cy="-11" rx="4.5" ry="2.6" fill="#ff8f8f" opacity="0.65"/>
        <ellipse cx="16" cy="-11" rx="4.5" ry="2.6" fill="#ff8f8f" opacity="0.65"/>
        <path d="M-5,-5 Q0,0 5,-5" fill="none" stroke="#3b1e0a" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <!-- 顔② 満開ニッコリ笑顔 -->
      <g id="ok-bear-face-happy" style="display:none;">
        <path d="M-13.5,-18 Q-9.5,-24 -5.5,-18" fill="none" stroke="#291407" stroke-width="3" stroke-linecap="round"/>
        <path d="M5.5,-18 Q9.5,-24 13.5,-18" fill="none" stroke="#291407" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="-16" cy="-11" rx="5.2" ry="3" fill="#ff7888" opacity="0.82"/>
        <ellipse cx="16" cy="-11" rx="5.2" ry="3" fill="#ff7888" opacity="0.82"/>
        <path d="M-6,-6 Q0,3 6,-6 Z" fill="#ff6666" stroke="#3b1e0a" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <!-- テンガロンハット -->
      <g transform="translate(0, -39) rotate(-5)">
        <ellipse cx="0" cy="4" rx="34" ry="7.5" fill="#eba93f" stroke="#7d4a14" stroke-width="2.6"/>
        <path d="M-18,3 C-18,-18 -6,-15 0,-12 C6,-15 18,-18 18,3 Z" fill="#eba93f" stroke="#7d4a14" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="-17" y="-3" width="34" height="5" rx="2" fill="#e63946"/>
        <circle cx="0" cy="-0.5" r="2.6" fill="#ffd43b"/>
      </g>
    </g>
  </g>

  <!-- ===== 主役③：カントリーうさぎちゃん（フォークダンス・右⇔左へパートナー交換！・タップ可能） ===== -->
  <g id="ok-rabbit-root" transform="translate(750, 178)">
    <ellipse id="ok-rabbit-shadow" cx="0" cy="42" rx="36" ry="9" fill="#6e2a12" opacity="0.34"/>
    <g id="ok-rabbit-motion">
      <!-- 足（赤いダンスシューズ） -->
      <ellipse cx="-12" cy="34" rx="10" ry="7.5" fill="#e63946" stroke="#8c1620" stroke-width="2.4"/>
      <ellipse cx="12" cy="34" rx="10" ry="7.5" fill="#e63946" stroke="#8c1620" stroke-width="2.4"/>
      <!-- ふわふわ水玉カントリースカート -->
      <path d="M-17,-2 L17,-2 L29,32 L-29,32 Z" fill="#ff5d9e" stroke="#992054" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="#ffffff" opacity="0.88">
        <circle cx="-12" cy="14" r="3.2"/><circle cx="2" cy="10" r="3.2"/>
        <circle cx="15" cy="17" r="3.2"/><circle cx="-4" cy="24" r="3.2"/>
        <circle cx="11" cy="26" r="2.8"/><circle cx="-18" cy="25" r="2.8"/>
      </g>
      <!-- 白いエプロン襟 -->
      <path d="M-12,-2 Q0,8 12,-2" fill="#ffffff" stroke="#992054" stroke-width="2"/>
      <!-- おてて -->
      <ellipse cx="-25" cy="4" rx="10" ry="7" transform="rotate(-24 -25 4)" fill="#fff6ed" stroke="#7a4c3a" stroke-width="2.6"/>
      <ellipse cx="25" cy="4" rx="10" ry="7" transform="rotate(24 25 4)" fill="#fff6ed" stroke="#7a4c3a" stroke-width="2.6"/>
      <!-- 長い耳 -->
      <ellipse cx="-12" cy="-48" rx="8" ry="22" transform="rotate(-10 -12 -48)" fill="#fff6ed" stroke="#7a4c3a" stroke-width="2.8"/>
      <ellipse cx="-12" cy="-47" rx="3.8" ry="14" transform="rotate(-10 -12 -47)" fill="#ffb8c8"/>
      <ellipse cx="12" cy="-48" rx="8" ry="22" transform="rotate(10 12 -48)" fill="#fff6ed" stroke="#7a4c3a" stroke-width="2.8"/>
      <ellipse cx="12" cy="-47" rx="3.8" ry="14" transform="rotate(10 12 -47)" fill="#ffb8c8"/>
      <!-- 顔 -->
      <circle cx="0" cy="-16" r="23" fill="#fff6ed" stroke="#7a4c3a" stroke-width="2.8"/>
      <!-- 顔① 通常 -->
      <g id="ok-rabbit-face-normal">
        <circle cx="-8.5" cy="-18" r="3.4" fill="#2b1709"/>
        <circle cx="-7.5" cy="-19.2" r="1.1" fill="#ffffff"/>
        <circle cx="8.5" cy="-18" r="3.4" fill="#2b1709"/>
        <circle cx="9.5" cy="-19.2" r="1.1" fill="#ffffff"/>
        <ellipse cx="-14.5" cy="-11" rx="4.6" ry="2.6" fill="#ff9eb5" opacity="0.72"/>
        <ellipse cx="14.5" cy="-11" rx="4.6" ry="2.6" fill="#ff9eb5" opacity="0.72"/>
        <polygon points="0,-13 -2.6,-10 2.6,-10" fill="#ff7aa2"/>
        <path d="M-4,-8 Q0,-4 4,-8" fill="none" stroke="#6b3a2e" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <!-- 顔② 満開ニッコリ笑顔 -->
      <g id="ok-rabbit-face-happy" style="display:none;">
        <path d="M-12.5,-18 Q-8.5,-24 -4.5,-18" fill="none" stroke="#2b1709" stroke-width="3" stroke-linecap="round"/>
        <path d="M4.5,-18 Q8.5,-24 12.5,-18" fill="none" stroke="#2b1709" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="-14.5" cy="-11" rx="5.2" ry="3" fill="#ff7fa0" opacity="0.88"/>
        <ellipse cx="14.5" cy="-11" rx="5.2" ry="3" fill="#ff7fa0" opacity="0.88"/>
        <path d="M-5.5,-9 Q0,0 5.5,-9 Z" fill="#ff6b8b" stroke="#6b3a2e" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
      <!-- 赤いリボン -->
      <g transform="translate(15, -34) rotate(20)">
        <polygon points="0,0 -11,-6 -11,6" fill="#ff4757" stroke="#991a26" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="0,0 11,-6 11,6" fill="#ff4757" stroke="#991a26" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="3.8" fill="#ffd43b" stroke="#991a26" stroke-width="1.6"/>
      </g>
    </g>
  </g>

  <!-- ===== ギミック④：フォークダンスのキャンプファイヤー（右・タップ可能） ===== -->
  <g id="ok-fire-root" transform="translate(1038, 194)">
    <ellipse cx="0" cy="26" rx="44" ry="10" fill="#5e210b" opacity="0.34"/>
    <!-- 薪（まき） -->
    <g stroke="#4a200a" stroke-width="2.6" stroke-linejoin="round">
      <rect x="-32" y="10" width="64" height="12" rx="6" transform="rotate(-14 0 16)" fill="#8c4a27"/>
      <rect x="-32" y="10" width="64" height="12" rx="6" transform="rotate(14 0 16)" fill="#733919"/>
    </g>
    <!-- ゆらゆら炎 -->
    <g id="ok-fire-motion">
      <path d="M0,-44 C18,-24 28,-4 22,14 C16,24 -16,24 -22,14 C-28,-4 -18,-24 0,-44 Z" fill="#ff591c" stroke="#c92a00" stroke-width="2.4"/>
      <path d="M0,-28 C12,-14 17,0 13,12 C9,18 -9,18 -13,12 C-17,0 -12,-14 0,-28 Z" fill="#ffb703"/>
      <path d="M0,-12 C6,-4 8,4 5,11 C3,14 -3,14 -5,11 C-8,4 -6,-4 0,-12 Z" fill="#fff59d"/>
    </g>
  </g>

  <!-- 音に合わせてピョコンと跳ねる音符（中央上空） -->
  <g id="ok-notes" opacity="0.9">
    <g id="ok-note-1" transform="translate(465, 92)">
      <path d="M0,14 L0,-14 L18,-18 L18,10" fill="none" stroke="#fff9d6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-5" cy="14" rx="7" ry="5" transform="rotate(-18 -5 14)" fill="#ff4757" stroke="#fff" stroke-width="1.6"/>
      <ellipse cx="13" cy="10" rx="7" ry="5" transform="rotate(-18 13 10)" fill="#ff4757" stroke="#fff" stroke-width="1.6"/>
    </g>
    <g id="ok-note-2" transform="translate(812, 86)">
      <path d="M0,14 L0,-16 L14,-12" fill="none" stroke="#fff9d6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-5" cy="14" rx="7" ry="5" transform="rotate(-18 -5 14)" fill="#38b6ff" stroke="#fff" stroke-width="1.6"/>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照 ====================
  let ctx = null;
  let bearRoot, bearMotion, bearShadow, bearFaceNormal, bearFaceHappy,
    rabbitRoot, rabbitMotion, rabbitShadow, rabbitFaceNormal, rabbitFaceHappy,
    turkeyRoot, turkeyMotion, turkeyShadow, turkeyTail, turkeyFaceNormal, turkeyFaceHappy,
    fireRoot, fireMotion,
    sunRoot, sunMotion,
    windmillBlades, note1, note2;

  let bearTapTimer = null;
  let rabbitTapTimer = null;
  let turkeyTapTimer = null;

  // ==================== 60fps 物理アニメーション状態 ====================
  const anim = {
    // くまちゃん＆うさぎちゃん（左右のパートナー交換ダンス！）
    bearX: 520, targetBearX: 520, bearJ: 0, bearV: 0, bearRot: 0, targetBearRot: 0, bearSq: 0, bearSqv: 0,
    rabX: 760, targetRabX: 760, rabJ: 0, rabV: 0, rabRot: 0, targetRabRot: 0, rabSq: 0, rabSqv: 0,
    // ターキーくん（わら山からひょっこり＆サビで尾羽オープン！）
    turkJ: 0, turkV: 0, turkRot: 0, targetTurkRot: 0, tailScale: 1, targetTailScale: 1,
    // キャンプファイヤー・太陽・風車・音符
    fireScale: 1, fireScaleV: 0,
    sunScale: 1, sunScaleV: 0,
    windAngle: 0,
    notePop: 0,
    happy: false,
    phase: 0
  };

  function setHappy(isHappy) {
    anim.happy = isHappy;
    bearFaceNormal.style.display = isHappy ? "none" : "inline";
    bearFaceHappy.style.display = isHappy ? "inline" : "none";
    rabbitFaceNormal.style.display = isHappy ? "none" : "inline";
    rabbitFaceHappy.style.display = isHappy ? "inline" : "none";
    turkeyFaceNormal.style.display = isHappy ? "none" : "inline";
    turkeyFaceHappy.style.display = isHappy ? "inline" : "none";
  }

  function snapAnim() {
    anim.bearX = anim.targetBearX;
    anim.rabX = anim.targetRabX;
    anim.bearRot = anim.targetBearRot;
    anim.rabRot = anim.targetRabRot;
    anim.turkRot = anim.targetTurkRot;
    anim.tailScale = anim.targetTailScale;
    anim.bearJ = 0; anim.bearV = 0; anim.bearSq = 0; anim.bearSqv = 0;
    anim.rabJ = 0; anim.rabV = 0; anim.rabSq = 0; anim.rabSqv = 0;
    anim.turkJ = 0; anim.turkV = 0;
    anim.fireScale = 1; anim.fireScaleV = 0;
    anim.sunScale = 1; anim.sunScaleV = 0;
    anim.notePop = 0;
    applyTransform();
  }

  function applyTransform() {
    const ph = anim.phase;
    const fin = ctx.isInFinale();

    // 風車＆夕日
    windmillBlades.setAttribute("transform", `rotate(${(anim.windAngle % 360).toFixed(1)})`);
    const sSc = ctx.clamp(anim.sunScale + Math.sin(ph * 2.2) * 0.03, 0.88, 1.22);
    sunMotion.setAttribute("transform", `scale(${sSc.toFixed(3)})`);

    // 音符（ステップ＆フィナーレでふわっと弾む）
    const n1y = 92 + Math.sin(ph * 3.4) * 5 - anim.notePop * 14;
    const n2y = 86 + Math.cos(ph * 3.2) * 5 - anim.notePop * 14;
    note1.setAttribute("transform", `translate(465, ${n1y.toFixed(1)}) rotate(${(Math.sin(ph * 2.8) * 10).toFixed(1)})`);
    note2.setAttribute("transform", `translate(812, ${n2y.toFixed(1)}) rotate(${(-Math.sin(ph * 2.8) * 10).toFixed(1)})`);

    // くまちゃん（座標クランプ＋天井ガード）
    const bx = ctx.clamp(anim.bearX, 410, 870);
    const bIdle = fin ? -Math.abs(Math.sin(ph * 5.6)) * 16 : Math.sin(ph * 2.6) * 2;
    const bj = ctx.clamp(anim.bearJ + bIdle, -56, 6);
    const bSx = ctx.clamp(1 - anim.bearSq * 0.11, 0.86, 1.15);
    const bSy = ctx.clamp(1 + anim.bearSq * 0.13, 0.86, 1.15);
    bearRoot.setAttribute("transform", `translate(${bx.toFixed(1)}, 178)`);
    bearMotion.setAttribute("transform", `translate(0, ${bj.toFixed(1)}) rotate(${anim.bearRot.toFixed(1)}) scale(${bSx.toFixed(3)}, ${bSy.toFixed(3)})`);
    bearShadow.style.opacity = (0.34 * Math.max(0.32, 1 - Math.max(0, -bj) / 110)).toFixed(2);

    // うさぎちゃん（座標クランプ＋天井ガード）
    const rx = ctx.clamp(anim.rabX, 410, 870);
    const rIdle = fin ? -Math.abs(Math.sin(ph * 5.6 + 0.7)) * 16 : Math.sin(ph * 2.6 + 0.9) * 2;
    const rj = ctx.clamp(anim.rabJ + rIdle, -56, 6);
    const rSx = ctx.clamp(1 - anim.rabSq * 0.11, 0.86, 1.15);
    const rSy = ctx.clamp(1 + anim.rabSq * 0.13, 0.86, 1.15);
    rabbitRoot.setAttribute("transform", `translate(${rx.toFixed(1)}, 178)`);
    rabbitMotion.setAttribute("transform", `translate(0, ${rj.toFixed(1)}) rotate(${anim.rabRot.toFixed(1)}) scale(${rSx.toFixed(3)}, ${rSy.toFixed(3)})`);
    rabbitShadow.style.opacity = (0.34 * Math.max(0.32, 1 - Math.max(0, -rj) / 110)).toFixed(2);

    // ターキーくん（わら山からひょっこり跳ねる＆尾羽の開閉）
    const tIdle = fin ? -Math.abs(Math.sin(ph * 6.0 + 0.3)) * 14 : Math.sin(ph * 3.0) * 1.8;
    const tj = ctx.clamp(anim.turkJ + tIdle, -48, 4);
    turkeyMotion.setAttribute("transform", `translate(0, ${tj.toFixed(1)}) rotate(${anim.turkRot.toFixed(1)})`);
    const tSc = ctx.clamp(anim.tailScale + Math.sin(ph * 6.5) * (anim.happy ? 0.05 : 0.015), 0.85, 1.24);
    turkeyTail.setAttribute("transform", `scale(${tSc.toFixed(3)})`);
    turkeyShadow.style.opacity = (0.32 * Math.max(0.35, 1 - Math.max(0, -tj) / 100)).toFixed(2);

    // キャンプファイヤー（ゆらゆら脈動）
    const fScX = ctx.clamp(anim.fireScale + Math.sin(ph * 8.5) * 0.04, 0.86, 1.25);
    const fScY = ctx.clamp(anim.fireScale + Math.cos(ph * 9.2) * 0.06, 0.86, 1.32);
    const fSkew = Math.sin(ph * 6.4) * 4;
    fireMotion.setAttribute("transform", `translate(0, 14) skewX(${fSkew.toFixed(1)}) scale(${fScX.toFixed(3)}, ${fScY.toFixed(3)}) translate(0, -14)`);
  }

  // ==================== ステップごとのフォークダンス進行演出 ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      anim.targetBearX = 520;
      anim.targetRabX = 760;
      anim.targetBearRot = 0;
      anim.targetRabRot = 0;
      anim.targetTurkRot = 0;
      anim.targetTailScale = 0.96;
      setHappy(false);
      if (immediate) snapAnim();
      return;
    }

    if (step < OFFSETS.length) {
      const inChorus = step >= 50; // Bパート（ミ・ソ・ミ・ソ・ソ〜）からサビ全開！

      // フォークダンスのパートナー交換（ミキサー！）フォーメーション
      if (step < 25) {
        // A前半：2匹がスキップしながら中央へ接近
        const p = step / 25;
        anim.targetBearX = 520 + p * 80;
        anim.targetRabX = 760 - p * 80;
      } else if (step < 50) {
        // A後半：くるっとすれ違って左右入れ替え！
        const p = (step - 25) / 25;
        anim.targetBearX = 600 + p * 170;
        anim.targetRabX = 680 - p * 170;
      } else if (step < 70) {
        // B前半（ミソミソソ・ファラファララ）：入れ替わった位置で元気ステップ→中央へ再集合
        const p = (step - 50) / 20;
        anim.targetBearX = 770 - p * 90;
        anim.targetRabX = 510 + p * 90;
      } else {
        // B後半（ドドソソ〜ラスト）：元のホームポジションへ戻って大フィナーレ！
        const p = (step - 70) / (OFFSETS.length - 70);
        anim.targetBearX = 680 - p * 130;
        anim.targetRabX = 600 + p * 130;
      }

      // カントリーリズムの左右スイング
      const sway = step % 2 === 0 ? 11 : -11;
      anim.targetBearRot = sway;
      anim.targetRabRot = -sway;
      anim.targetTurkRot = sway * 0.85;
      anim.targetTailScale = inChorus ? 1.18 : 1.02;
      setHappy(inChorus);

      if (!immediate) {
        // 1音ごとにくま＆うさぎがリズミカルにスキップ＆サビで大ジャンプ！
        const bearJump = inChorus ? -290 : (step % 2 === 0 ? -220 : -150);
        const rabJump = inChorus ? -290 : (step % 2 === 1 ? -220 : -150);
        if (anim.bearJ > -36) anim.bearV = Math.min(anim.bearV, bearJump);
        if (anim.rabJ > -36) anim.rabV = Math.min(anim.rabV, rabJump);
        anim.bearSqv = inChorus ? 3.0 : 2.2;
        anim.rabSqv = inChorus ? 3.0 : 2.2;

        // ターキーくんも1音ごとにぴょこん、サビは大きくジャンプ！
        if (anim.turkJ > -32) anim.turkV = Math.min(anim.turkV, inChorus ? -280 : -180);

        // キャンプファイヤー・音符・太陽がビートに合わせてポヨン
        anim.fireScaleV = inChorus ? 2.2 : 1.3;
        anim.sunScaleV = inChorus ? 1.4 : 0.7;
        anim.notePop = 1.0;
      }
    } else {
      // フィナーレ：中央ベストポジションで全員ジャンプ＆満開笑顔！
      anim.targetBearX = 550;
      anim.targetRabX = 730;
      anim.targetBearRot = 0;
      anim.targetRabRot = 0;
      anim.targetTurkRot = 0;
      anim.targetTailScale = 1.22;
      setHappy(true);
      if (!immediate) {
        anim.bearV = -340;
        anim.rabV = -340;
        anim.turkV = -310;
        anim.fireScaleV = 2.6;
        anim.sunScaleV = 2.0;
        anim.notePop = 1.0;
      }
    }

    if (immediate) snapAnim();
  }

  // ==================== 60fps 物理更新 ====================
  function tick(dt) {
    anim.phase += dt;
    anim.windAngle += dt * (anim.happy || ctx.isInFinale() ? 75 : 32);

    const ease = 1 - Math.exp(-8.5 * dt);
    anim.bearX += (anim.targetBearX - anim.bearX) * ease;
    anim.rabX += (anim.targetRabX - anim.rabX) * ease;
    anim.bearRot += (anim.targetBearRot - anim.bearRot) * ease;
    anim.rabRot += (anim.targetRabRot - anim.rabRot) * ease;
    anim.turkRot += (anim.targetTurkRot - anim.turkRot) * ease;
    anim.tailScale += (anim.targetTailScale - anim.tailScale) * ease;
    anim.notePop = Math.max(0, anim.notePop - dt * 3.8);

    // 重力バウンド＆天井ガード（連打しても画面外に消えない）
    [
      ["bearJ", "bearV", "bearSqv", -54, 1460],
      ["rabJ", "rabV", "rabSqv", -54, 1460],
      ["turkJ", "turkV", null, -46, 1420]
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

    // ぷにゅ弾性＆バネ脈動
    anim.bearSqv += (-165 * anim.bearSq - 15 * anim.bearSqv) * dt;
    anim.bearSq += anim.bearSqv * dt;
    anim.rabSqv += (-165 * anim.rabSq - 15 * anim.rabSqv) * dt;
    anim.rabSq += anim.rabSqv * dt;

    anim.fireScaleV += (-130 * (anim.fireScale - 1) - 12 * anim.fireScaleV) * dt;
    anim.fireScale += anim.fireScaleV * dt;

    anim.sunScaleV += (-120 * (anim.sunScale - 1) - 12 * anim.sunScaleV) * dt;
    anim.sunScale += anim.sunScaleV * dt;

    applyTransform();
  }

  // ==================== 直接タップギミック ====================
  function bindTapGimmicks() {
    bearRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      anim.bearV = -320;
      anim.bearSqv = 3.2;
      const wasHappy = anim.happy;
      bearFaceNormal.style.display = "none";
      bearFaceHappy.style.display = "inline";
      if (bearTapTimer) clearTimeout(bearTapTimer);
      bearTapTimer = setTimeout(() => {
        bearTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          bearFaceNormal.style.display = "inline";
          bearFaceHappy.style.display = "none";
        }
      }, 420);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
    });

    rabbitRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      anim.rabV = -320;
      anim.rabSqv = 3.2;
      const wasHappy = anim.happy;
      rabbitFaceNormal.style.display = "none";
      rabbitFaceHappy.style.display = "inline";
      if (rabbitTapTimer) clearTimeout(rabbitTapTimer);
      rabbitTapTimer = setTimeout(() => {
        rabbitTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          rabbitFaceNormal.style.display = "inline";
          rabbitFaceHappy.style.display = "none";
        }
      }, 420);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff6b9d");
    });

    turkeyRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      anim.turkV = -310;
      anim.tailScale = 1.24;
      const wasHappy = anim.happy;
      turkeyFaceNormal.style.display = "none";
      turkeyFaceHappy.style.display = "inline";
      if (turkeyTapTimer) clearTimeout(turkeyTapTimer);
      turkeyTapTimer = setTimeout(() => {
        turkeyTapTimer = null;
        if (!ctx.isInFinale() && !wasHappy) {
          turkeyFaceNormal.style.display = "inline";
          turkeyFaceHappy.style.display = "none";
        }
      }, 420);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff924c");
    });

    fireRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playRustle();
      anim.fireScaleV = 3.0;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffb703");
    });

    sunRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playRustle();
      anim.sunScaleV = 2.6;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#fff3b0");
    });
  }

  // ==================== フィナーレ演出（テンガロンハット・カラフル音符・黄金スター） ====================
  function createOklahomaFinaleSVG(kind) {
    if (kind === "hat") {
      return `<svg viewBox="0 0 120 84" width="112" height="78" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(60, 52)">
          <ellipse cx="0" cy="4" rx="52" ry="13" fill="#eba93f" stroke="#7d4a14" stroke-width="3.2"/>
          <path d="M-28,2 C-28,-32 -10,-28 0,-22 C10,-28 28,-32 28,2 Z" fill="#eba93f" stroke="#7d4a14" stroke-width="3.2" stroke-linejoin="round"/>
          <rect x="-26" y="-6" width="52" height="8" rx="3" fill="#e63946"/>
          <circle cx="0" cy="-2" r="4.5" fill="#ffd43b"/>
        </g>
      </svg>`;
    }
    if (kind === "note") {
      return `<svg viewBox="0 0 100 100" width="96" height="96" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(46, 54)">
          <path d="M-16,18 L-16,-28 L22,-36 L22,12" fill="none" stroke="#fff3b0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-16,18 L-16,-28 L22,-36 L22,12" fill="none" stroke="#ff4757" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="-24" cy="18" rx="13" ry="9.5" transform="rotate(-18 -24 18)" fill="#ff4757" stroke="#991620" stroke-width="2.6"/>
          <ellipse cx="14" cy="12" rx="13" ry="9.5" transform="rotate(-18 14 12)" fill="#ff4757" stroke="#991620" stroke-width="2.6"/>
        </g>
      </svg>`;
    }
    // 黄金のシェリフスター
    return `<svg viewBox="0 0 104 104" width="98" height="98" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(52, 52)">
        <polygon points="0,-40 11,-14 39,-12 17,6 24,34 0,18 -24,34 -17,6 -39,-12 -11,-14" fill="#ffd43b" stroke="#c97d00" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="0" cy="-40" r="4" fill="#ffe985" stroke="#c97d00" stroke-width="1.8"/>
        <circle cx="39" cy="-12" r="4" fill="#ffe985" stroke="#c97d00" stroke-width="1.8"/>
        <circle cx="24" cy="34" r="4" fill="#ffe985" stroke="#c97d00" stroke-width="1.8"/>
        <circle cx="-24" cy="34" r="4" fill="#ffe985" stroke="#c97d00" stroke-width="1.8"/>
        <circle cx="-39" cy="-12" r="4" fill="#ffe985" stroke="#c97d00" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="9" fill="#fff5b8"/>
      </g>
    </svg>`;
  }

  function spawnFinaleItem(engineCtx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["hat", "note", "star", "note", "star"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createOklahomaFinaleSVG(kind);

    const { width: vw, height: vh } = engineCtx.getViewportSize
      ? engineCtx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.76, Math.min(1.22, (vh * 0.24) / 100));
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
      const cols = ["#ffd43b", "#ff595e", "#ff924c", "#4cd964"];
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
    bearRoot = document.getElementById("ok-bear-root");
    bearMotion = document.getElementById("ok-bear-motion");
    bearShadow = document.getElementById("ok-bear-shadow");
    bearFaceNormal = document.getElementById("ok-bear-face-normal");
    bearFaceHappy = document.getElementById("ok-bear-face-happy");
    rabbitRoot = document.getElementById("ok-rabbit-root");
    rabbitMotion = document.getElementById("ok-rabbit-motion");
    rabbitShadow = document.getElementById("ok-rabbit-shadow");
    rabbitFaceNormal = document.getElementById("ok-rabbit-face-normal");
    rabbitFaceHappy = document.getElementById("ok-rabbit-face-happy");
    turkeyRoot = document.getElementById("ok-turkey-root");
    turkeyMotion = document.getElementById("ok-turkey-motion");
    turkeyShadow = document.getElementById("ok-turkey-shadow");
    turkeyTail = document.getElementById("ok-turkey-tail");
    turkeyFaceNormal = document.getElementById("ok-turkey-face-normal");
    turkeyFaceHappy = document.getElementById("ok-turkey-face-happy");
    fireRoot = document.getElementById("ok-fire-root");
    fireMotion = document.getElementById("ok-fire-motion");
    sunRoot = document.getElementById("ok-sun-root");
    sunMotion = document.getElementById("ok-sun-motion");
    windmillBlades = document.getElementById("ok-windmill-blades");
    note1 = document.getElementById("ok-note-1");
    note2 = document.getElementById("ok-note-2");
    bindTapGimmicks();
  }

  function clearTapTimers() {
    if (bearTapTimer) { clearTimeout(bearTapTimer); bearTapTimer = null; }
    if (rabbitTapTimer) { clearTimeout(rabbitTapTimer); rabbitTapTimer = null; }
    if (turkeyTapTimer) { clearTimeout(turkeyTapTimer); turkeyTapTimer = null; }
  }

  window.registerPianoSong({
    id: "oklahoma",
    title: "オクラホマミキサー",
    ariaLabel: "オクラホマミキサー（わらの中の七面鳥）",
    modeClass: "mode-oklahoma",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      oklahoma: { step: 56, litKey: "w1" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
