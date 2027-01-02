// 曲モジュール③：さんぽ（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ③：さんぽ（となりのトトロ・ハ長調・1番フル全65音） ====================
  // C=0, D=2, E=4, F=5, G=7, G#=8, A=9, B=11, C↑=12, D↑=14
  const OFFSETS = [
    // あるこう あるこう (6)：あ・る・こう・あ・る・こう
    4, 7, 12, 7, 9, 7,
    // わたしは げんき (7)：わ・た・し・は・げ・ん・き
    0, 4, 7, 12, 11, 9, 7,
    // あるくの だいすき (8)：あ・る・く・の・だ・い・す・き
    9, 9, 9, 9, 12, 11, 9, 7,
    // どんどん ゆこう (7)：ど・ん・ど・ん・ゆ・こ・う
    9, 7, 9, 7, 2, 4, 0,
    // さかみち (4)：さ・か・み・ち
    8, 8, 8, 8,
    // とんねる (3)：とん・ね・る
    7, 7, 7,
    // くさっぱら (5)：く・さっ・ぱ・ら（レ→ミ）
    5, 5, 5, 2, 4,
    // いっぽんばしに (5)：いっ・ぽん・ば・し・に
    0, 12, 11, 7, 9,
    // でこぼこじゃりみち (8)：で・こ・ぼ・こ・じゃ・り・み・ち
    9, 11, 12, 14, 12, 11, 9, 7,
    // くものすくぐって (7)：く・も・の・す・く・ぐっ・て
    12, 11, 12, 7, 4, 12, 11,
    // くだりみち (5)：く・だ・り・み・ち
    7, 7, 9, 11, 12
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="spCardSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#69c8ff"/>
      <stop offset="100%" stop-color="#d4f3ff"/>
    </linearGradient>
  </defs>
  <rect width="320" height="144" fill="url(#spCardSky)"/>
  <!-- 入道雲 -->
  <g fill="#ffffff" opacity="0.92">
    <circle cx="62" cy="40" r="18"/><circle cx="82" cy="34" r="22"/><circle cx="104" cy="42" r="16"/>
    <circle cx="246" cy="36" r="16"/><circle cx="266" cy="32" r="20"/><circle cx="284" cy="40" r="14"/>
  </g>
  <!-- 緑の丘＆森の小道 -->
  <path d="M0,96 Q90,74 190,92 T320,86 L320,144 L0,144 Z" fill="#5fb447"/>
  <path d="M0,114 Q160,104 320,116 L320,144 L0,144 Z" fill="#d9b47c"/>
  <!-- 大トトロ -->
  <g transform="translate(116, 94) scale(0.54)" stroke="#3b3f44" stroke-width="4" stroke-linejoin="round">
    <polygon points="-32,-54 -22,-92 -10,-58" fill="#7c8288"/>
    <polygon points="32,-54 22,-92 10,-58" fill="#7c8288"/>
    <path d="M-54,18 C-58,-46 -32,-68 0,-68 C32,-68 58,-46 54,18 C52,58 34,74 0,74 C-34,74 -52,58 -54,18 Z" fill="#7c8288"/>
    <ellipse cx="0" cy="24" rx="42" ry="44" fill="#efe6cf" stroke="none"/>
    <g fill="none" stroke="#6f757b" stroke-width="4.5" stroke-linecap="round">
      <path d="M-24,4 Q-16,-6 -8,4 M-6,2 Q2,-8 10,2 M12,4 Q20,-6 28,4"/>
      <path d="M-28,24 Q-20,14 -12,24 M-8,22 Q0,12 8,22 M12,24 Q20,14 28,24"/>
    </g>
    <!-- 葉っぱの傘 -->
    <path d="M-38,-68 Q0,-92 38,-68 Q0,-60 -38,-68 Z" fill="#4aa83a" stroke="#2d6e22" stroke-width="3.2"/>
    <circle cx="-20" cy="-34" r="8" fill="#ffffff" stroke="#3b3f44" stroke-width="2.5"/>
    <circle cx="-19" cy="-34" r="3.6" fill="#1e2226" stroke="none"/>
    <circle cx="20" cy="-34" r="8" fill="#ffffff" stroke="#3b3f44" stroke-width="2.5"/>
    <circle cx="19" cy="-34" r="3.6" fill="#1e2226" stroke="none"/>
    <ellipse cx="0" cy="-26" rx="6" ry="3.5" fill="#3b3f44" stroke="none"/>
  </g>
  <!-- 中トトロ（青） -->
  <g transform="translate(194, 108) scale(0.48)" stroke="#2c4e70" stroke-width="4" stroke-linejoin="round">
    <polygon points="-24,-42 -18,-74 -8,-46" fill="#5698d4"/>
    <polygon points="24,-42 18,-74 8,-46" fill="#5698d4"/>
    <path d="M-40,14 C-44,-34 -24,-52 0,-52 C24,-52 44,-34 40,14 C38,44 24,56 0,56 C-24,56 -38,44 -40,14 Z" fill="#5698d4"/>
    <ellipse cx="0" cy="18" rx="30" ry="32" fill="#f5f8fc" stroke="none"/>
    <path d="M-16,10 Q-10,2 -4,10 M4,10 Q10,2 16,10" fill="none" stroke="#5698d4" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-14" cy="-24" r="6.8" fill="#ffffff" stroke="#2c4e70" stroke-width="2.2"/>
    <circle cx="-13" cy="-24" r="3.2" fill="#1e2226" stroke="none"/>
    <circle cx="14" cy="-24" r="6.8" fill="#ffffff" stroke="#2c4e70" stroke-width="2.2"/>
    <circle cx="13" cy="-24" r="3.2" fill="#1e2226" stroke="none"/>
  </g>
  <!-- 小トトロ（白） -->
  <g transform="translate(248, 118) scale(0.45)" stroke="#5b6670" stroke-width="4" stroke-linejoin="round">
    <polygon points="-18,-30 -14,-58 -4,-34" fill="#ffffff"/>
    <polygon points="18,-30 14,-58 4,-34" fill="#ffffff"/>
    <path d="M-30,10 C-32,-26 -18,-38 0,-38 C18,-38 32,-26 30,10 C28,32 18,40 0,40 C-18,40 -28,32 -30,10 Z" fill="#ffffff"/>
    <circle cx="-10" cy="-14" r="4.5" fill="#1e2226" stroke="none"/>
    <circle cx="10" cy="-14" r="4.5" fill="#1e2226" stroke="none"/>
  </g>
</svg>`;

  // ==================== ステージ絵 ====================
  const STAGE_SVG = `<svg id="scene-sanpo" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sanpoSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5cc4ff"/>
      <stop offset="62%" stop-color="#b8ebff"/>
      <stop offset="100%" stop-color="#eaf9ff"/>
    </linearGradient>
    <linearGradient id="sanpoHillFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8cd468"/>
      <stop offset="100%" stop-color="#5da844"/>
    </linearGradient>
    <linearGradient id="sanpoHillNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#68b849"/>
      <stop offset="100%" stop-color="#488c34"/>
    </linearGradient>
    <linearGradient id="sanpoPath" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e3c28d"/>
      <stop offset="100%" stop-color="#c49a5e"/>
    </linearGradient>
  </defs>

  <!-- 爽やかな夏の青空 -->
  <rect x="-120" y="0" width="1520" height="260" fill="url(#sanpoSky)"/>
  <!-- 大きなジブリ風入道雲 -->
  <g fill="#ffffff" opacity="0.94">
    <circle cx="210" cy="68" r="36"/><circle cx="252" cy="54" r="46"/><circle cx="298" cy="64" r="38"/><circle cx="334" cy="78" r="28"/>
    <circle cx="880" cy="64" r="34"/><circle cx="924" cy="48" r="48"/><circle cx="972" cy="60" r="40"/><circle cx="1012" cy="76" r="28"/>
  </g>

  <!-- 遠くの森と丘 -->
  <path d="M-120,175 Q180,108 460,154 Q760,102 1080,148 Q1260,122 1420,164 L1420,260 L-120,260 Z" fill="url(#sanpoHillFar)"/>
  <!-- 遠景のこんもりクスノキ林 -->
  <g fill="#4ca33d" opacity="0.82">
    <circle cx="130" cy="128" r="46"/><circle cx="182" cy="136" r="36"/>
    <circle cx="640" cy="120" r="54"/><circle cx="700" cy="130" r="42"/>
    <circle cx="1140" cy="116" r="58"/><circle cx="1204" cy="128" r="44"/>
  </g>

  <!-- 近景の緑の草むら -->
  <path d="M-120,188 Q260,164 640,182 Q1020,162 1420,184 L1420,260 L-120,260 Z" fill="url(#sanpoHillNear)"/>

  <!-- 左右の大きなクスノキの幹＆緑の枝葉 -->
  <g>
    <path d="M36,204 C50,156 48,108 38,54 L84,54 C76,108 82,156 106,204 Z" fill="#6b4426"/>
    <path d="M-40,54 C-46,16 -6,-16 48,-12 C94,-28 156,-12 168,26 C188,42 178,76 146,84 C112,96 72,88 46,78 C12,94 -34,82 -40,54 Z" fill="#2e7d28"/>
    <path d="M-18,44 C-20,14 14,-8 58,-4 C96,-18 144,-2 150,28 C166,42 154,68 128,74 C98,82 64,76 44,66 C14,78 -14,68 -18,44 Z" fill="#46a339"/>
  </g>
  <g transform="translate(1155, 0)">
    <path d="M18,204 C34,154 32,104 20,48 L72,48 C62,104 70,154 96,204 Z" fill="#6b4426"/>
    <path d="M-64,52 C-72,12 -28,-18 32,-14 C82,-30 148,-14 162,24 C182,42 172,76 138,86 C104,98 62,90 34,80 C-2,96 -56,82 -64,52 Z" fill="#2e7d28"/>
    <path d="M-42,42 C-44,12 -8,-10 42,-6 C84,-20 134,-4 142,26 C158,40 146,66 120,74 C88,82 54,76 34,66 C2,78 -36,68 -42,42 Z" fill="#46a339"/>
  </g>

  <!-- 森の小道（明るい土の散歩道） -->
  <path d="M-120,206 Q320,192 640,204 Q960,214 1420,198 L1420,260 L-120,260 Z" fill="url(#sanpoPath)"/>
  <!-- 道端のたんぽぽ＆しろつめくさ -->
  <g>
    <circle cx="185" cy="196" r="5" fill="#ffd43b"/><circle cx="204" cy="200" r="4.5" fill="#ffffff"/>
    <circle cx="485" cy="194" r="5" fill="#ffd43b"/><circle cx="508" cy="198" r="4" fill="#ffffff"/>
    <circle cx="815" cy="198" r="5" fill="#ffd43b"/><circle cx="838" cy="194" r="4.5" fill="#ffffff"/>
    <circle cx="1055" cy="196" r="5" fill="#ffd43b"/><circle cx="1078" cy="200" r="4.5" fill="#ffffff"/>
  </g>

  <!-- ひらひら舞う緑の葉っぱ＆ちょうちょ -->
  <g fill="#73cc52">
    <g class="ambient-leaf" style="--dur: 7.2s; --delay: -1.4s;"><path d="M480,20 Q494,10 500,24 Q488,28 480,20 Z"/></g>
    <g class="ambient-leaf" style="--dur: 8.6s; --delay: -4.2s;"><path d="M960,16 Q974,6 980,20 Q968,24 960,16 Z" fill="#94e06e"/></g>
  </g>

  <!-- ===== 大トトロ（グレー・ハスの葉傘・3列V字おなか・通常＆ニカッ笑顔！） ===== -->
  <g id="totoro-big-root" transform="translate(520, 152)">
    <ellipse id="totoro-big-shadow" cx="0" cy="64" rx="58" ry="12" fill="#3a5c28" opacity="0.34"/>
    <g id="totoro-big-motion">
      <g transform="scale(0.84)" stroke="#383c42" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- 長いヒゲ（左右3本） -->
        <g stroke="#383c42" stroke-width="2.6">
          <line x1="-42" y1="-26" x2="-74" y2="-32"/><line x1="-44" y1="-20" x2="-78" y2="-20"/><line x1="-42" y1="-14" x2="-72" y2="-10"/>
          <line x1="42" y1="-26" x2="74" y2="-32"/><line x1="44" y1="-20" x2="78" y2="-20"/><line x1="42" y1="-14" x2="72" y2="-10"/>
        </g>
        <!-- 大きな三角耳 -->
        <path d="M-34,-54 L-24,-96 L-10,-58 Z" fill="#7c828a"/>
        <path d="M34,-54 L24,-96 L10,-58 Z" fill="#7c828a"/>
        <!-- ぷっくりどっしり丸ボディ -->
        <path d="M-58,18 C-62,-44 -34,-68 0,-68 C34,-68 62,-44 58,18 C56,56 36,72 0,72 C-36,72 -56,56 -58,18 Z" fill="#7c828a"/>
        <!-- クリーム色のおなか＆V字模様 -->
        <ellipse cx="0" cy="24" rx="44" ry="43" fill="#efe6cf" stroke="none"/>
        <g fill="none" stroke="#6d737a" stroke-width="4.8">
          <path d="M-24,4 Q-16,-7 -8,4 M-6,2 Q2,-9 10,2 M12,4 Q20,-7 28,4"/>
          <path d="M-30,24 Q-22,13 -14,24 M-8,22 Q0,11 8,22 M14,24 Q22,13 30,24"/>
          <path d="M-16,44 Q-8,34 0,44 M4,44 Q12,34 20,44"/>
        </g>
        <!-- ちょこん足＆おてて -->
        <ellipse cx="-26" cy="68" rx="14" ry="7" fill="#6b7178"/>
        <ellipse cx="26" cy="68" rx="14" ry="7" fill="#6b7178"/>
        <path d="M-54,4 C-68,14 -64,34 -50,28" fill="#7c828a"/>
        <path d="M54,4 C68,14 64,34 50,28" fill="#7c828a"/>
        <!-- 頭の緑のハスの葉っぱ傘！ -->
        <path d="M-34,-66 Q0,-92 34,-66 Q0,-58 -34,-66 Z" fill="#46a836" stroke="#28661f" stroke-width="3.2"/>
        <path d="M0,-76 L4,-88" stroke="#28661f" stroke-width="3.5"/>
        <!-- 顔① 通常 -->
        <g id="totoro-big-face-normal">
          <circle cx="-22" cy="-34" r="9" fill="#ffffff" stroke="#383c42" stroke-width="2.6"/>
          <circle cx="-21" cy="-34" r="4" fill="#181c20" stroke="none"/>
          <circle cx="-22.5" cy="-35.5" r="1.4" fill="#ffffff" stroke="none"/>
          <circle cx="22" cy="-34" r="9" fill="#ffffff" stroke="#383c42" stroke-width="2.6"/>
          <circle cx="21" cy="-34" r="4" fill="#181c20" stroke="none"/>
          <circle cx="19.5" cy="-35.5" r="1.4" fill="#ffffff" stroke="none"/>
          <path d="M-7,-28 Q0,-33 7,-28 Q0,-22 -7,-28 Z" fill="#383c42" stroke="none"/>
          <path d="M-10,-19 Q0,-14 10,-19" fill="none" stroke-width="2.8"/>
        </g>
        <!-- 顔② ニカッ大笑顔！ -->
        <g id="totoro-big-face-happy" style="display:none;">
          <path d="M-30,-34 Q-22,-44 -14,-34" fill="none" stroke-width="3.8"/>
          <path d="M14,-34 Q22,-44 30,-34" fill="none" stroke-width="3.8"/>
          <path d="M-7,-28 Q0,-33 7,-28 Q0,-22 -7,-28 Z" fill="#383c42" stroke="none"/>
          <!-- 大きな白いニカッ歯笑顔！ -->
          <path d="M-26,-18 Q0,-12 26,-18 C24,2 -24,2 -26,-18 Z" fill="#ffffff" stroke="#383c42" stroke-width="3"/>
          <line x1="-12" y1="-16" x2="-12" y2="-4" stroke="#383c42" stroke-width="2"/>
          <line x1="0" y1="-15" x2="0" y2="-3" stroke="#383c42" stroke-width="2"/>
          <line x1="12" y1="-16" x2="12" y2="-4" stroke="#383c42" stroke-width="2"/>
        </g>
      </g>
    </g>
  </g>

  <!-- ===== 中トトロ（青・白いお腹に青V字・木の実の白い包み持ち！） ===== -->
  <g id="totoro-mid-root" transform="translate(650, 174)">
    <ellipse id="totoro-mid-shadow" cx="0" cy="40" rx="34" ry="8" fill="#3a5c28" opacity="0.32"/>
    <g id="totoro-mid-motion">
      <g transform="scale(0.72)" stroke="#294c70" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- 背負っている白い木の実包み -->
        <circle cx="-38" cy="-14" r="18" fill="#fdfbf5" stroke="#857c6c" stroke-width="3"/>
        <!-- 耳 -->
        <path d="M-24,-42 L-18,-76 L-7,-46 Z" fill="#5296d6"/>
        <path d="M24,-42 L18,-76 L7,-46 Z" fill="#5296d6"/>
        <!-- 青い丸ボディ -->
        <path d="M-42,14 C-45,-34 -25,-52 0,-52 C25,-52 45,-34 42,14 C40,44 26,56 0,56 C-26,56 -40,44 -42,14 Z" fill="#5296d6"/>
        <ellipse cx="0" cy="18" rx="31" ry="32" fill="#f5f9ff" stroke="none"/>
        <path d="M-18,8 Q-12,-1 -6,8 M6,8 Q12,-1 18,8 M-6,24 Q0,16 6,24" fill="none" stroke="#5296d6" stroke-width="4.2"/>
        <ellipse cx="-16" cy="54" rx="9" ry="5" fill="#417eb8"/>
        <ellipse cx="16" cy="54" rx="9" ry="5" fill="#417eb8"/>
        <!-- 目 -->
        <circle cx="-15" cy="-24" r="7.5" fill="#ffffff" stroke="#294c70" stroke-width="2.4"/>
        <circle cx="-14" cy="-24" r="3.5" fill="#181c20" stroke="none"/>
        <circle cx="15" cy="-24" r="7.5" fill="#ffffff" stroke="#294c70" stroke-width="2.4"/>
        <circle cx="14" cy="-24" r="3.5" fill="#181c20" stroke="none"/>
        <ellipse cx="0" cy="-18" rx="4" ry="2.4" fill="#294c70" stroke="none"/>
      </g>
    </g>
  </g>

  <!-- ===== 小トトロ（真っ白・ちっちゃくて超キュート！） ===== -->
  <g id="totoro-small-root" transform="translate(736, 192)">
    <ellipse id="totoro-small-shadow" cx="0" cy="24" rx="22" ry="6" fill="#3a5c28" opacity="0.28"/>
    <g id="totoro-small-motion">
      <g transform="scale(0.68)" stroke="#63707d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-17,-30 L-13,-58 L-4,-34 Z" fill="#ffffff"/>
        <path d="M17,-30 L13,-58 L4,-34 Z" fill="#ffffff"/>
        <path d="M-30,10 C-33,-26 -18,-38 0,-38 C18,-38 33,-26 30,10 C28,32 18,40 0,40 C-18,40 -28,32 -30,10 Z" fill="#ffffff"/>
        <circle cx="-10" cy="-14" r="4.6" fill="#181c20" stroke="none"/>
        <circle cx="-11.5" cy="-15.5" r="1.4" fill="#ffffff" stroke="none"/>
        <circle cx="10" cy="-14" r="4.6" fill="#181c20" stroke="none"/>
        <circle cx="8.5" cy="-15.5" r="1.4" fill="#ffffff" stroke="none"/>
        <ellipse cx="-16" cy="-7" rx="4" ry="2.5" fill="#ffb3c6" stroke="none" opacity="0.7"/>
        <ellipse cx="16" cy="-7" rx="4" ry="2.5" fill="#ffb3c6" stroke="none" opacity="0.7"/>
      </g>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let totoroBigRoot, totoroBigMotion, totoroBigShadow, totoroBigFaceNormal,
    totoroBigFaceHappy, totoroMidRoot, totoroMidMotion, totoroMidShadow,
    totoroSmallRoot, totoroSmallMotion, totoroSmallShadow;

  // 直接タップ時の表情タイマー
  let totoroTapTimer = null;

  // ==================== トトロ3匹大行進の60fps物理状態 ====================
  const sanpoAnim = {
    xBig: 260, targetXBig: 260, jBig: 0, vBig: 0, rotBig: 0, targetRotBig: 0, sqBig: 0, sqvBig: 0,
    xMid: 390, targetXMid: 390, jMid: 0, vMid: 0, rotMid: 0, targetRotMid: 0, sqMid: 0, sqvMid: 0,
    xSm: 480, targetXSm: 480, jSm: 0, vSm: 0, rotSm: 0, targetRotSm: 0, sqSm: 0, sqvSm: 0,
    happy: false,
    phase: 0
  };

  function setTotoroHappy(isHappy) {
    sanpoAnim.happy = isHappy;
    totoroBigFaceNormal.style.display = isHappy ? "none" : "inline";
    totoroBigFaceHappy.style.display = isHappy ? "inline" : "none";
  }

  function snapSanpoAnim() {
    sanpoAnim.xBig = sanpoAnim.targetXBig;
    sanpoAnim.xMid = sanpoAnim.targetXMid;
    sanpoAnim.xSm = sanpoAnim.targetXSm;
    sanpoAnim.rotBig = sanpoAnim.targetRotBig;
    sanpoAnim.rotMid = sanpoAnim.targetRotMid;
    sanpoAnim.rotSm = sanpoAnim.targetRotSm;
    sanpoAnim.jBig = 0; sanpoAnim.vBig = 0; sanpoAnim.sqBig = 0; sanpoAnim.sqvBig = 0;
    sanpoAnim.jMid = 0; sanpoAnim.vMid = 0; sanpoAnim.sqMid = 0; sanpoAnim.sqvMid = 0;
    sanpoAnim.jSm = 0; sanpoAnim.vSm = 0; sanpoAnim.sqSm = 0; sanpoAnim.sqvSm = 0;
    applySanpoTransform();
  }

  function applySanpoTransform() {
    const ph = sanpoAnim.phase;
    const idleBig = ctx.isInFinale() ? -Math.abs(Math.sin(ph * 4.6)) * 10 : Math.sin(ph * 2.4) * 2;
    const idleMid = ctx.isInFinale() ? -Math.abs(Math.sin(ph * 4.6 + 0.5)) * 10 : Math.sin(ph * 2.8 + 0.6) * 2;
    const idleSm = ctx.isInFinale() ? -Math.abs(Math.sin(ph * 4.6 + 1.0)) * 10 : Math.sin(ph * 3.2 + 1.2) * 2;

    const bx = ctx.clamp(sanpoAnim.xBig, 190, 960);
    const mx = ctx.clamp(sanpoAnim.xMid, 240, 1060);
    const sx = ctx.clamp(sanpoAnim.xSm, 290, 1135);
    const bj = ctx.clamp(sanpoAnim.jBig + idleBig, -54, 6);
    const mj = ctx.clamp(sanpoAnim.jMid + idleMid, -58, 6);
    const sj = ctx.clamp(sanpoAnim.jSm + idleSm, -62, 6);

    const bSx = ctx.clamp(1 - sanpoAnim.sqBig * 0.11, 0.86, 1.15);
    const bSy = ctx.clamp(1 + sanpoAnim.sqBig * 0.13, 0.86, 1.15);
    const mSx = ctx.clamp(1 - sanpoAnim.sqMid * 0.12, 0.85, 1.16);
    const mSy = ctx.clamp(1 + sanpoAnim.sqMid * 0.14, 0.85, 1.16);
    const sSx = ctx.clamp(1 - sanpoAnim.sqSm * 0.12, 0.85, 1.16);
    const sSy = ctx.clamp(1 + sanpoAnim.sqSm * 0.14, 0.85, 1.16);

    totoroBigRoot.setAttribute("transform", `translate(${bx.toFixed(1)}, 152)`);
    totoroBigMotion.setAttribute("transform", `translate(0, ${bj.toFixed(1)}) rotate(${sanpoAnim.rotBig.toFixed(1)}) scale(${bSx.toFixed(3)}, ${bSy.toFixed(3)})`);
    totoroBigShadow.style.opacity = (0.34 * Math.max(0.35, 1 - Math.max(0, -bj) / 120)).toFixed(2);

    totoroMidRoot.setAttribute("transform", `translate(${mx.toFixed(1)}, 174)`);
    totoroMidMotion.setAttribute("transform", `translate(0, ${mj.toFixed(1)}) rotate(${sanpoAnim.rotMid.toFixed(1)}) scale(${mSx.toFixed(3)}, ${mSy.toFixed(3)})`);
    totoroMidShadow.style.opacity = (0.32 * Math.max(0.35, 1 - Math.max(0, -mj) / 120)).toFixed(2);

    totoroSmallRoot.setAttribute("transform", `translate(${sx.toFixed(1)}, 192)`);
    totoroSmallMotion.setAttribute("transform", `translate(0, ${sj.toFixed(1)}) rotate(${sanpoAnim.rotSm.toFixed(1)}) scale(${sSx.toFixed(3)}, ${sSy.toFixed(3)})`);
    totoroSmallShadow.style.opacity = (0.28 * Math.max(0.35, 1 - Math.max(0, -sj) / 120)).toFixed(2);
  }

  // ==================== ステップごとの大行進演出 ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      sanpoAnim.targetXBig = 260;
      sanpoAnim.targetXMid = 390;
      sanpoAnim.targetXSm = 478;
      sanpoAnim.targetRotBig = 0;
      sanpoAnim.targetRotMid = 0;
      sanpoAnim.targetRotSm = 0;
      setTotoroHappy(false);
      if (immediate) snapSanpoAnim();
      return;
    }

    if (step < OFFSETS.length) {
      // 1番フルを通して左→右へ大行進 → 後半は中央に戻って仲良く大ジャンプ！
      const p = step / OFFSETS.length;
      let leadX;
      if (p < 0.72) {
        leadX = 260 + (p / 0.72) * 560; // 左から右へ堂々行進！
      } else {
        // 最後は中央のベストポジションへ集合して盛り上がり！
        const p2 = (p - 0.72) / 0.28;
        leadX = 820 - p2 * 280;
      }
      sanpoAnim.targetXBig = leadX;
      sanpoAnim.targetXMid = leadX + 132;
      sanpoAnim.targetXSm = leadX + 218;

      // いち・に・いち・に！の行進ステップ揺れ
      const sway = step % 2 === 0 ? 7 : -7;
      sanpoAnim.targetRotBig = sway;
      sanpoAnim.targetRotMid = -sway * 1.25;
      sanpoAnim.targetRotSm = sway * 1.4;

      // 盛り上がり（「あるくのだいすき」「いっぽんばし〜」やラスト）は大トトロがニカッ笑顔！
      setTotoroHappy(step >= 41 || (step >= 14 && step <= 21));

      if (!immediate) {
        if (sanpoAnim.jBig > -34) sanpoAnim.vBig = Math.min(sanpoAnim.vBig, -210);
        if (sanpoAnim.jMid > -38) sanpoAnim.vMid = Math.min(sanpoAnim.vMid, -250);
        if (sanpoAnim.jSm > -42) sanpoAnim.vSm = Math.min(sanpoAnim.vSm, -290);
        sanpoAnim.sqvBig = 2.0;
        sanpoAnim.sqvMid = 2.4;
        sanpoAnim.sqvSm = 2.8;
      }
    } else {
      // フィナーレ：中央に並んでニカッ大笑顔！
      sanpoAnim.targetXBig = 520;
      sanpoAnim.targetXMid = 655;
      sanpoAnim.targetXSm = 745;
      sanpoAnim.targetRotBig = 0;
      sanpoAnim.targetRotMid = 0;
      sanpoAnim.targetRotSm = 0;
      setTotoroHappy(true);
      if (!immediate) {
        sanpoAnim.vBig = -260;
        sanpoAnim.vMid = -300;
        sanpoAnim.vSm = -330;
      }
    }

    if (immediate) snapSanpoAnim();
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt) {
    sanpoAnim.phase += dt;
    const ease = 1 - Math.exp(-8.5 * dt);
    sanpoAnim.xBig += (sanpoAnim.targetXBig - sanpoAnim.xBig) * ease;
    sanpoAnim.xMid += (sanpoAnim.targetXMid - sanpoAnim.xMid) * ease;
    sanpoAnim.xSm += (sanpoAnim.targetXSm - sanpoAnim.xSm) * ease;
    sanpoAnim.rotBig += (sanpoAnim.targetRotBig - sanpoAnim.rotBig) * ease;
    sanpoAnim.rotMid += (sanpoAnim.targetRotMid - sanpoAnim.rotMid) * ease;
    sanpoAnim.rotSm += (sanpoAnim.targetRotSm - sanpoAnim.rotSm) * ease;

    // 3匹それぞれの重力バウンド＆天井ガード
    [
      ["jBig", "vBig", "sqvBig", -52, 1350],
      ["jMid", "vMid", "sqvMid", -56, 1450],
      ["jSm", "vSm", "sqvSm", -60, 1550]
    ].forEach(([jk, vk, sqvk, cap, grav]) => {
      if (sanpoAnim[jk] < 0 || sanpoAnim[vk] < 0) {
        sanpoAnim[vk] += grav * dt;
        sanpoAnim[jk] += sanpoAnim[vk] * dt;
        if (sanpoAnim[jk] < cap) { sanpoAnim[jk] = cap; if (sanpoAnim[vk] < 0) sanpoAnim[vk] = 0; }
        if (sanpoAnim[jk] >= 0) { sanpoAnim[jk] = 0; sanpoAnim[vk] = 0; sanpoAnim[sqvk] = -2.8; }
      }
    });

    sanpoAnim.sqvBig += (-160 * sanpoAnim.sqBig - 15 * sanpoAnim.sqvBig) * dt;
    sanpoAnim.sqBig += sanpoAnim.sqvBig * dt;
    sanpoAnim.sqvMid += (-160 * sanpoAnim.sqMid - 15 * sanpoAnim.sqvMid) * dt;
    sanpoAnim.sqMid += sanpoAnim.sqvMid * dt;
    sanpoAnim.sqvSm += (-160 * sanpoAnim.sqSm - 15 * sanpoAnim.sqvSm) * dt;
    sanpoAnim.sqSm += sanpoAnim.sqvSm * dt;

    applySanpoTransform();
  }

  // ==================== トトロ3匹の直接タップギミック ====================
  function bindTapGimmicks() {
    // トトロ3匹直接タップギミック
    totoroBigRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      sanpoAnim.vBig = -280;
      sanpoAnim.sqvBig = 3.2;
      const wasHappy = sanpoAnim.happy;
      setTotoroHappy(true);
      if (totoroTapTimer) clearTimeout(totoroTapTimer);
      totoroTapTimer = setTimeout(() => {
        totoroTapTimer = null;
        if (!ctx.isInFinale()) setTotoroHappy(wasHappy);
      }, 360);
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#a8e6cf");
    });
    totoroMidRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      sanpoAnim.vMid = -320;
      sanpoAnim.sqvMid = 3.2;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#74c0fc");
    });
    totoroSmallRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playRustle();
      sanpoAnim.vSm = -350;
      sanpoAnim.sqvSm = 3.4;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffffff");
    });
  }

  // ==================== フィナーレ演出 ====================
  // さんぽフィナーレ：どんぐり・四つ葉のクローバー・まっくろくろすけ風ふわふわ
  function createSanpoFinaleSVG(kind) {
    if (kind === "clover") {
      return `<svg viewBox="0 0 110 110" width="104" height="104" xmlns="http://www.w3.org/2000/svg">
        <g fill="#51cf66" stroke="#2b8a3e" stroke-width="3">
          <circle cx="40" cy="40" r="18"/><circle cx="70" cy="40" r="18"/>
          <circle cx="40" cy="70" r="18"/><circle cx="70" cy="70" r="18"/>
        </g>
        <path d="M55,70 Q58,92 66,104" stroke="#2b8a3e" stroke-width="5" stroke-linecap="round" fill="none"/>
      </svg>`;
    }
    if (kind === "soot") {
      return `<svg viewBox="0 0 100 100" width="96" height="96" xmlns="http://www.w3.org/2000/svg">
        <g fill="#22252a">
          <circle cx="50" cy="50" r="30"/>
          <circle cx="24" cy="42" r="9"/><circle cx="76" cy="42" r="9"/>
          <circle cx="32" cy="24" r="9"/><circle cx="68" cy="24" r="9"/>
          <circle cx="28" cy="68" r="9"/><circle cx="72" cy="68" r="9"/>
          <circle cx="50" cy="20" r="9"/><circle cx="50" cy="80" r="9"/>
        </g>
        <circle cx="39" cy="48" r="8.5" fill="#ffffff"/>
        <circle cx="41" cy="48" r="3.4" fill="#111"/>
        <circle cx="61" cy="48" r="8.5" fill="#ffffff"/>
        <circle cx="59" cy="48" r="3.4" fill="#111"/>
      </svg>`;
    }
    // 木の実どんぐり
    return `<svg viewBox="0 0 100 116" width="94" height="110" xmlns="http://www.w3.org/2000/svg">
      <path d="M22,46 C20,82 38,100 50,104 C62,100 80,82 78,46 Z" fill="#8c481e" stroke="#4f250c" stroke-width="3.5"/>
      <path d="M16,46 C18,14 82,14 84,46 C84,54 16,54 16,46 Z" fill="#c79f62" stroke="#6e4f23" stroke-width="3.5"/>
      <path d="M50,20 L52,8" stroke="#6e4f23" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }

  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["clover", "soot", "acorn", "clover", "soot"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createSanpoFinaleSVG(kind);

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.22, (vh * 0.24) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -130;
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
      for (let i = 0; i < 8; i++) ctx.spawnMiniLeaf(cx, cy, i % 2 === 0 ? "#69db7c" : "#ffd43b");
    });

    if (forceStatic) return;
    const duration = 3100 + Math.random() * 900;
    const swayAmp = 44 + Math.random() * 42;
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
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    totoroBigRoot = document.getElementById("totoro-big-root");
    totoroBigMotion = document.getElementById("totoro-big-motion");
    totoroBigShadow = document.getElementById("totoro-big-shadow");
    totoroBigFaceNormal = document.getElementById("totoro-big-face-normal");
    totoroBigFaceHappy = document.getElementById("totoro-big-face-happy");
    totoroMidRoot = document.getElementById("totoro-mid-root");
    totoroMidMotion = document.getElementById("totoro-mid-motion");
    totoroMidShadow = document.getElementById("totoro-mid-shadow");
    totoroSmallRoot = document.getElementById("totoro-small-root");
    totoroSmallMotion = document.getElementById("totoro-small-motion");
    totoroSmallShadow = document.getElementById("totoro-small-shadow");
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    if (totoroTapTimer) {
      clearTimeout(totoroTapTimer);
      totoroTapTimer = null;
    }
  }

  window.registerPianoSong({
    id: "sanpo",
    title: "さんぽ",
    ariaLabel: "となりのトトロ さんぽ",
    modeClass: "mode-sanpo",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      sanpo: { step: 18, litKey: "w3" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
