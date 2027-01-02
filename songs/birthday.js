// 曲モジュール④：ハッピーバースデー（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ④：ハッピーバースデー（Fメジャー・全25音） ====================
  // C=0, D=2, E=4, F=5, G=7, A=9, Bb=10, C↑=12
  const OFFSETS = [
    // ハッピーバースデートゥーユー (6)
    0, 0, 2, 0, 5, 4,
    // ハッピーバースデートゥーユー (6)
    0, 0, 2, 0, 7, 5,
    // ハッピーバースデー ディア 〇〇ちゃん (7)
    0, 0, 12, 9, 5, 4, 2,
    // ハッピーバースデートゥーユー (6)
    10, 10, 9, 5, 7, 5
  ];

  // ==================== ホーム画面のカード絵 ====================
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="144" fill="#fff4d6"/>
  <!-- 壁紙ストライプ -->
  <g fill="#ffe8b3" opacity="0.65">
    <rect x="0" y="0" width="20" height="144"/><rect x="40" y="0" width="20" height="144"/>
    <rect x="80" y="0" width="20" height="144"/><rect x="120" y="0" width="20" height="144"/>
    <rect x="160" y="0" width="20" height="144"/><rect x="200" y="0" width="20" height="144"/>
    <rect x="240" y="0" width="20" height="144"/><rect x="280" y="0" width="20" height="144"/>
  </g>
  <!-- テーブル -->
  <rect x="0" y="114" width="320" height="30" fill="#a86a3a"/>
  <!-- 左右の風船 -->
  <g>
    <ellipse cx="44" cy="64" rx="22" ry="27" fill="#ff5c77"/>
    <ellipse cx="36" cy="54" rx="5" ry="9" fill="#fff" opacity="0.45"/>
    <ellipse cx="76" cy="82" rx="18" ry="22" fill="#ffd43b"/>
    <ellipse cx="272" cy="62" rx="22" ry="27" fill="#4dabf7"/>
    <ellipse cx="264" cy="52" rx="5" ry="9" fill="#fff" opacity="0.45"/>
    <ellipse cx="240" cy="84" rx="18" ry="22" fill="#b197fc"/>
  </g>
  <!-- いちごバースデーケーキ -->
  <g transform="translate(160, 114)">
    <ellipse cx="0" cy="4" rx="64" ry="10" fill="#ffffff" stroke="#d4b08c" stroke-width="2"/>
    <rect x="-50" y="-34" width="100" height="36" rx="6" fill="#fff9eb" stroke="#e0b88a" stroke-width="2"/>
    <path d="M-50,-16 Q-38,-8 -25,-16 T0,-16 T25,-16 T50,-16" fill="none" stroke="#ff7aa2" stroke-width="4"/>
    <rect x="-34" y="-60" width="68" height="28" rx="6" fill="#ffffff" stroke="#e0b88a" stroke-width="2"/>
    <!-- ろうそく3本 -->
    <rect x="-20" y="-76" width="6" height="16" rx="2" fill="#ff6b8b"/>
    <rect x="-3" y="-79" width="6" height="19" rx="2" fill="#4dabf7"/>
    <rect x="14" y="-76" width="6" height="16" rx="2" fill="#69db7c"/>
    <ellipse cx="-17" cy="-82" rx="3.5" ry="5.5" fill="#ffb703"/>
    <ellipse cx="0" cy="-85" rx="3.5" ry="5.5" fill="#ffb703"/>
    <ellipse cx="17" cy="-82" rx="3.5" ry="5.5" fill="#ffb703"/>
  </g>
</svg>`;

  // ==================== ステージ絵 ====================
  const STAGE_SVG = `<svg id="scene-birthday" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="bdayStripes" width="44" height="44" patternUnits="userSpaceOnUse">
      <rect width="44" height="44" fill="#fff6dc"/>
      <rect width="22" height="44" fill="#ffedc2"/>
    </pattern>
    <linearGradient id="bdayTable" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a86a3a"/>
      <stop offset="100%" stop-color="#875028"/>
    </linearGradient>
  </defs>

  <!-- 温かいストライプ壁紙（縦持ち時に上方向へシームレスに伸ばせるよう負のyから描画） -->
  <rect x="-120" y="-1600" width="1520" height="1860" fill="url(#bdayStripes)"/>

  <!-- 三角フラッグガーランド -->
  <g>
    <path d="M40,0 Q340,78 640,22 Q940,78 1240,0" fill="none" stroke="#c98a5b" stroke-width="3"/>
    <polygon points="110,20 144,28 122,58" fill="#ff6b8b"/>
    <polygon points="182,36 218,41 196,72" fill="#ffd43b"/>
    <polygon points="258,46 294,48 274,80" fill="#4dabf7"/>
    <polygon points="336,48 372,46 356,78" fill="#69db7c"/>
    <polygon points="414,43 450,38 436,70" fill="#b197fc"/>
    <polygon points="830,38 866,43 844,70" fill="#ff922b"/>
    <polygon points="908,46 944,48 924,78" fill="#ff6b8b"/>
    <polygon points="986,48 1022,46 1006,80" fill="#69db7c"/>
    <polygon points="1062,41 1098,36 1084,72" fill="#ffd43b"/>
    <polygon points="1136,28 1170,20 1158,58" fill="#4dabf7"/>
  </g>

  <!-- 壁の「HAPPY BIRTHDAY」ポップロゴ＆虹の額縁 -->
  <text x="640" y="54" text-anchor="middle" font-size="30" font-weight="900" fill="#ff5c8a" stroke="#ffffff" stroke-width="6" paint-order="stroke" letter-spacing="2">HAPPY BIRTHDAY</text>
  <g transform="translate(1060, 86)">
    <rect x="-46" y="-32" width="92" height="64" rx="8" fill="#ffffff" stroke="#d4a068" stroke-width="5"/>
    <path d="M-30,18 A30,30 0 0,1 30,18" fill="none" stroke="#ff6b8b" stroke-width="6"/>
    <path d="M-23,18 A23,23 0 0,1 23,18" fill="none" stroke="#ffd43b" stroke-width="6"/>
    <path d="M-16,18 A16,16 0 0,1 16,18" fill="none" stroke="#4dabf7" stroke-width="6"/>
  </g>

  <!-- 木製パーティーテーブル -->
  <rect x="-120" y="198" width="1520" height="70" fill="url(#bdayTable)"/>
  <line x1="-120" y1="198" x2="1400" y2="198" stroke="#6e3e1b" stroke-width="4"/>

  <!-- 左右のぷかぷか風船（タップで跳ねる！） -->
  <g id="bday-balloon-left" class="bday-balloon-hit" transform="translate(260, 128)">
    <path d="M-30,32 Q-35,62 -20,86 M30,22 Q36,56 20,86" stroke="#c49a6c" stroke-width="2.5" fill="none"/>
    <ellipse cx="-30" cy="0" rx="34" ry="42" fill="#ff5c77"/>
    <ellipse cx="-42" cy="-14" rx="7" ry="13" fill="#ffffff" opacity="0.45"/>
    <ellipse cx="30" cy="-12" rx="32" ry="39" fill="#ffd43b"/>
    <ellipse cx="18" cy="-24" rx="6" ry="12" fill="#ffffff" opacity="0.45"/>
    <ellipse cx="-2" cy="18" rx="28" ry="34" fill="#69db7c"/>
    <ellipse cx="-12" cy="8" rx="5.5" ry="10" fill="#ffffff" opacity="0.45"/>
  </g>

  <g id="bday-balloon-right" class="bday-balloon-hit" transform="translate(990, 130)">
    <path d="M-28,24 Q-32,56 -16,84 M32,30 Q36,60 22,84" stroke="#c49a6c" stroke-width="2.5" fill="none"/>
    <ellipse cx="-28" cy="-10" rx="34" ry="41" fill="#4dabf7"/>
    <ellipse cx="-40" cy="-22" rx="7" ry="13" fill="#ffffff" opacity="0.45"/>
    <ellipse cx="32" cy="2" rx="32" ry="39" fill="#b197fc"/>
    <ellipse cx="20" cy="-10" rx="6" ry="12" fill="#ffffff" opacity="0.45"/>
    <ellipse cx="2" cy="18" rx="28" ry="34" fill="#ff922b"/>
    <ellipse cx="-8" cy="8" rx="5.5" ry="10" fill="#ffffff" opacity="0.45"/>
  </g>

  <!-- ===== 中央：豪華な2段いちごバースデーケーキ＆5本ろうそく（演奏で順番に点灯！） ===== -->
  <g id="bday-cake-root" transform="translate(640, 206)">
    <g id="bday-cake-motion">
      <!-- 白いケーキ皿 -->
      <ellipse cx="0" cy="10" rx="132" ry="18" fill="#ffffff" stroke="#d4b08c" stroke-width="3"/>
      <!-- 下段ケーキ -->
      <rect x="-104" y="-44" width="208" height="54" rx="12" fill="#fffaf0" stroke="#e2bc8f" stroke-width="3"/>
      <path d="M-104,-18 Q-84,-6 -64,-18 T-24,-18 T16,-18 T56,-18 T104,-18" fill="none" stroke="#ff85a8" stroke-width="7" stroke-linecap="round"/>
      <!-- 下段のクリーム＆いちご -->
      <g fill="#ff4d6d">
        <circle cx="-78" cy="-46" r="9"/><circle cx="-42" cy="-46" r="9"/>
        <circle cx="42" cy="-46" r="9"/><circle cx="78" cy="-46" r="9"/>
      </g>
      <!-- 上段ケーキ -->
      <rect x="-72" y="-88" width="144" height="46" rx="10" fill="#ffffff" stroke="#e2bc8f" stroke-width="3"/>
      <path d="M-72,-66 Q-54,-56 -36,-66 T0,-66 T36,-66 T72,-66" fill="none" stroke="#ffd43b" stroke-width="6" stroke-linecap="round"/>
      <!-- 5本のカラフルろうそく＆演奏で灯る炎！ -->
      <g id="bday-candles">
        <!-- Candle 0 -->
        <rect x="-50" y="-116" width="10" height="28" rx="3" fill="#ff6b8b"/>
        <g class="candle-flame" id="flame-0" style="opacity:0;">
          <ellipse cx="-45" cy="-126" rx="7" ry="11" fill="#ff922b"/>
          <ellipse cx="-45" cy="-124" rx="3.5" ry="6" fill="#fff3a1"/>
        </g>
        <!-- Candle 1 -->
        <rect x="-27" y="-120" width="10" height="32" rx="3" fill="#ffd43b"/>
        <g class="candle-flame" id="flame-1" style="opacity:0;">
          <ellipse cx="-22" cy="-130" rx="7" ry="11" fill="#ff922b"/>
          <ellipse cx="-22" cy="-128" rx="3.5" ry="6" fill="#fff3a1"/>
        </g>
        <!-- Candle 2 -->
        <rect x="-5" y="-124" width="10" height="36" rx="3" fill="#4dabf7"/>
        <g class="candle-flame" id="flame-2" style="opacity:0;">
          <ellipse cx="0" cy="-134" rx="7" ry="11" fill="#ff922b"/>
          <ellipse cx="0" cy="-132" rx="3.5" ry="6" fill="#fff3a1"/>
        </g>
        <!-- Candle 3 -->
        <rect x="17" y="-120" width="10" height="32" rx="3" fill="#69db7c"/>
        <g class="candle-flame" id="flame-3" style="opacity:0;">
          <ellipse cx="22" cy="-130" rx="7" ry="11" fill="#ff922b"/>
          <ellipse cx="22" cy="-128" rx="3.5" ry="6" fill="#fff3a1"/>
        </g>
        <!-- Candle 4 -->
        <rect x="40" y="-116" width="10" height="28" rx="3" fill="#b197fc"/>
        <g class="candle-flame" id="flame-4" style="opacity:0;">
          <ellipse cx="45" cy="-126" rx="7" ry="11" fill="#ff922b"/>
          <ellipse cx="45" cy="-124" rx="3.5" ry="6" fill="#fff3a1"/>
        </g>
      </g>
    </g>
  </g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let bdayCakeRoot, bdayCakeMotion, bdayBalloonLeft, bdayBalloonRight,
    bdayFlames;

  // ==================== 60fps 演出状態 ====================
  const bdayAnim = {
    sq: 0, sqv: 0,
    bLeftY: 0, bLeftV: 0,
    bRightY: 0, bRightV: 0,
    phase: 0
  };

  function applyBdayTransform() {
    const ph = bdayAnim.phase;
    const sx = ctx.clamp(1 - bdayAnim.sq * 0.1, 0.88, 1.14);
    const sy = ctx.clamp(1 + bdayAnim.sq * 0.12, 0.88, 1.14);
    bdayCakeMotion.setAttribute("transform", `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);

    const ly = ctx.clamp(bdayAnim.bLeftY + Math.sin(ph * 2.2) * 6, -34, 14);
    const ry = ctx.clamp(bdayAnim.bRightY + Math.sin(ph * 2.4 + 1.1) * 6, -34, 14);
    bdayBalloonLeft.setAttribute("transform", `translate(260, ${(128 + ly).toFixed(1)})`);
    bdayBalloonRight.setAttribute("transform", `translate(990, ${(130 + ry).toFixed(1)})`);
  }

  // ==================== ステップごとのろうそく点灯演出 ====================
  function updateStage(step, immediate = false) {
    // 5本のろうそくを曲の進行に合わせて1本ずつ順番に点灯！
    const litCount = step === 0 ? 0 : Math.min(5, Math.ceil((step / OFFSETS.length) * 5));
    bdayFlames.forEach((f, idx) => {
      if (f) f.style.opacity = idx < litCount ? "1" : "0";
    });
    if (!immediate && step > 0) {
      bdayAnim.sqv = 2.6;
      bdayAnim.bLeftV = -120;
      bdayAnim.bRightV = -120;
    }
    if (immediate) {
      bdayAnim.sq = 0; bdayAnim.sqv = 0;
      bdayAnim.bLeftY = 0; bdayAnim.bLeftV = 0;
      bdayAnim.bRightY = 0; bdayAnim.bRightV = 0;
      applyBdayTransform();
    }
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt) {
    bdayAnim.phase += dt;
    bdayAnim.sqv += (-150 * bdayAnim.sq - 14 * bdayAnim.sqv) * dt;
    bdayAnim.sq += bdayAnim.sqv * dt;
    bdayAnim.bLeftV += (-80 * bdayAnim.bLeftY - 10 * bdayAnim.bLeftV) * dt;
    bdayAnim.bLeftY += bdayAnim.bLeftV * dt;
    bdayAnim.bRightV += (-80 * bdayAnim.bRightY - 10 * bdayAnim.bRightV) * dt;
    bdayAnim.bRightY += bdayAnim.bRightV * dt;
    applyBdayTransform();
  }

  // ==================== ケーキ＆風船の直接タップギミック ====================
  function bindTapGimmicks() {
    // バースデーケーキ＆風船直接タップギミック
    bdayCakeRoot.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playLeafChime(ctx.nextChimeIndex());
      bdayAnim.sqv = 3.6;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
    });
    bdayBalloonLeft.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playAcornPop();
      bdayAnim.bLeftV = -220;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#ff8fab");
    });
    bdayBalloonRight.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      ctx.audio.playDojoPop();
      bdayAnim.bRightV = -220;
      ctx.spawnMiniSparkles(e.clientX, e.clientY, "#74c0fc");
    });
  }

  // ==================== フィナーレ演出 ====================
  // ハッピーバースデーフィナーレ：下からフワ〜ッと浮かび上がるカラフル風船（本家プレビューそのまま！）
  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const colors = [
      { body: "#ff5c77", knot: "#d93855" },
      { body: "#ffd43b", knot: "#e0a800" },
      { body: "#b197fc", knot: "#845ef7" },
      { body: "#4dabf7", knot: "#228be6" },
      { body: "#69db7c", knot: "#40c057" },
      { body: "#ff922b", knot: "#e8590c" }
    ];
    const col = colors[Math.floor(Math.random() * colors.length)];
    el.innerHTML = `<svg viewBox="0 0 100 140" width="98" height="138" xmlns="http://www.w3.org/2000/svg">
      <path d="M50,98 Q44,118 54,136" stroke="#ffffff" stroke-width="2.6" fill="none" opacity="0.8"/>
      <polygon points="45,94 55,94 50,102" fill="${col.knot}"/>
      <ellipse cx="50" cy="48" rx="40" ry="46" fill="${col.body}"/>
      <ellipse cx="34" cy="32" rx="9" ry="16" transform="rotate(-18 34 32)" fill="#ffffff" opacity="0.45"/>
    </svg>`;

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.8, Math.min(1.25, (vh * 0.28) / 120));
    const startX = preset ? preset.x : vw * 0.1 + Math.random() * (vw * 0.8);
    const startY = preset ? preset.y : vh + 40;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(${scale})`;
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
      const cols = [col.body, "#fff3a1", "#ffffff", "#ff8fab"];
      for (let i = 0; i < 8; i++) {
        ctx.spawnMiniSparkles(cx + (Math.random() - 0.5) * 32, cy + (Math.random() - 0.5) * 32, cols[i % cols.length]);
      }
    });

    if (forceStatic) return;
    const duration = 3400 + Math.random() * 900;
    const swayAmp = 32 + Math.random() * 34;
    const dir = Math.random() > 0.5 ? 1 : -1;
    const t0 = performance.now();
    function stepAnim(now) {
      if (popped || !el.isConnected) return;
      const p = (now - t0) / duration;
      if (p >= 1) { el.remove(); return; }
      const x = startX + dir * Math.sin(p * Math.PI * 2.2) * swayAmp;
      const y = startY - (vh + 220) * p;
      const rot = dir * Math.cos(p * Math.PI * 2.2) * 10;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    bdayCakeRoot = document.getElementById("bday-cake-root");
    bdayCakeMotion = document.getElementById("bday-cake-motion");
    bdayBalloonLeft = document.getElementById("bday-balloon-left");
    bdayBalloonRight = document.getElementById("bday-balloon-right");
    bdayFlames = [0, 1, 2, 3, 4].map((i) => document.getElementById(`flame-${i}`));
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    // この曲には表情タイマーがないため、片付けるものはない
  }

  window.registerPianoSong({
    id: "birthday",
    title: "ハッピーバースデー",
    ariaLabel: "ハッピーバースデー",
    modeClass: "mode-birthday",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      birthday: { step: 20, litKey: "w0" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
