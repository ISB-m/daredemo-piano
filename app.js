(() => {
  "use strict";

  // ==================== 曲データ：どんぐりころころ（C基準の半音オフセット・全41音） ====================
  // 0=C, 2=D, 4=E, 5=F, 7=G, 9=A, 11=B, 12=高C
  const DONGURI_OFFSETS = [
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

  // ==================== 曲データ②：プリンとマフィンのポムポムビート☆ フルサビ（原曲キー Eメジャー・全79音） ====================
  // 基準Cからの半音オフセット：B↓=-1, C#=1, E=4, F#=6, G#=8, A=9, B=11, E↑=16
  const POMPOM_OFFSETS = [
    // チャームポイントはー (8)
    4, 6, 8, 9, 11, 9, 8, 6,
    // おしりのしるしー (7)
    8, 4, 4, -1, 4, 8, 8,
    // みぎにひだりに いっしょに bounce! ポムポムしよ？ (10)
    4, 6, 8, 9, 11, 9, 8, 8, 8, 4,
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
    // ⑦ ポッ・ポポ・ポポ ポムポム！(9) + 決め「ぼくプリン！」(1)
    4, 4, 4, 4, 4, 6, 8, 6, 8, 16
  ];

  // ==================== 曲データ③：さんぽ（となりのトトロ・ハ長調・1番フル全64音） ====================
  // C=0, D=2, E=4, F=5, G=7, G#=8, A=9, B=11, C↑=12, D↑=14
  const SANPO_OFFSETS = [
    // あるこう あるこう (6)：あ・る・こう・あ・る・こう
    4, 7, 12, 7, 9, 7,
    // わたしは げんき (7)：わ・た・し・は・げ・ん・き
    0, 4, 7, 12, 11, 9, 7,
    // あるくの だいすき (8)：あ・る・く・の・だ・い・す・き
    9, 9, 9, 9, 12, 5, 9, 7,
    // どんどん ゆこう (7)：ど・ん・ど・ん・ゆ・こ・う
    9, 7, 9, 7, 2, 4, 0,
    // さかみち (4)：さ・か・み・ち
    8, 8, 8, 8,
    // とんねる (3)：とん・ね・る
    7, 7, 7,
    // くさっぱら (4)：く・さっ・ぱ・ら
    5, 5, 2, 4,
    // いっぽんばしに (5)：いっ・ぽん・ば・し・に
    4, 12, 11, 7, 9,
    // でこぼこじゃりみち (8)：で・こ・ぼ・こ・じゃ・り・み・ち
    9, 11, 12, 14, 12, 11, 9, 7,
    // くものすくぐって (7)：く・も・の・す・く・ぐっ・て
    12, 11, 12, 7, 4, 12, 11,
    // くだりみち (5)：く・だ・り・み・ち
    7, 7, 9, 11, 12
  ];

  // ==================== 曲データ④：ハッピーバースデー（Fメジャー・全25音） ====================
  // C=0, D=2, E=4, F=5, G=7, A=9, Bb=10, C↑=12
  const BIRTHDAY_OFFSETS = [
    // ハッピーバースデートゥーユー (6)
    0, 0, 2, 0, 5, 4,
    // ハッピーバースデートゥーユー (6)
    0, 0, 2, 0, 7, 5,
    // ハッピーバースデー ディア 〇〇ちゃん (7)
    0, 0, 12, 9, 5, 4, 2,
    // ハッピーバースデートゥーユー (6)
    10, 10, 9, 5, 7, 5
  ];

  // ==================== 曲データ⑤：ぴ〜ぴ〜ぱお！（はなかっぱOP・原曲キーAbメジャー・TVサイズ全95音） ====================
  // C4=0 基準：Ab3=-4, Bb3=-2, C4=0, Eb4=3, F4=5, G4=7, Ab4=8, Bb4=10, C5=12
  const PIPIPAO_OFFSETS = [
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

  // 本家実測の鍵ごとの固定虹色発光カラー（左→右）
  const KEY_COLOR_MAP = {
    w0: { grad: "linear-gradient(180deg, #ff5c5c 0%, #ff8f8f 40%, #ff4545 100%)", glow: "rgba(255,92,92,0.75)" },
    b0: { grad: "linear-gradient(180deg, #d62888 0%, #ff63b8 40%, #b5186f 100%)", glow: "rgba(214,40,136,0.75)" },
    w1: { grad: "linear-gradient(180deg, #ffa834 0%, #ffd07a 40%, #ff9514 100%)", glow: "rgba(255,168,52,0.75)" },
    b1: { grad: "linear-gradient(180deg, #f08000 0%, #ffb042 40%, #d46b00 100%)", glow: "rgba(240,128,0,0.75)" },
    w2: { grad: "linear-gradient(180deg, #fff04d 0%, #fff99e 40%, #ffe01a 100%)", glow: "rgba(255,235,60,0.75)" },
    w3: { grad: "linear-gradient(180deg, #72ff66 0%, #b3ffab 40%, #48e63c 100%)", glow: "rgba(114,255,102,0.75)" },
    b2: { grad: "linear-gradient(180deg, #d8d018 0%, #f5ee62 40%, #b5ad0c 100%)", glow: "rgba(216,208,24,0.75)" },
    w4: { grad: "linear-gradient(180deg, #44f0ff 0%, #99f8ff 40%, #14d4eb 100%)", glow: "rgba(68,240,255,0.75)" },
    b3: { grad: "linear-gradient(180deg, #18d040 0%, #62ed80 40%, #0ea830 100%)", glow: "rgba(24,208,64,0.75)" },
    w5: { grad: "linear-gradient(180deg, #55aaff 0%, #9ecfff 40%, #2e8cff 100%)", glow: "rgba(85,170,255,0.75)" },
    b4: { grad: "linear-gradient(180deg, #2090ff 0%, #6bb8ff 40%, #0d6edb 100%)", glow: "rgba(32,144,255,0.75)" },
    w6: { grad: "linear-gradient(180deg, #b26bff 0%, #d5adff 40%, #9542ff 100%)", glow: "rgba(178,107,255,0.75)" },
    w7: { grad: "linear-gradient(180deg, #ff77c8 0%, #ffb3e0 40%, #ff4eb5 100%)", glow: "rgba(255,119,200,0.75)" }
  };

  // ==================== DOM 参照 ====================
  const homeScreen = document.getElementById("home-screen");
  const playScreen = document.getElementById("play-screen");
  const sceneDonguri = document.getElementById("scene-donguri");
  const scenePompom = document.getElementById("scene-pompom");
  const sceneSanpo = document.getElementById("scene-sanpo");
  const sceneBirthday = document.getElementById("scene-birthday");
  const scenePipipao = document.getElementById("scene-pipipao");
  const sceneFree = document.getElementById("scene-free");
  const pianoBoard = document.getElementById("piano-board");
  const finaleDim = document.getElementById("finale-dim");
  const fxLayer = document.getElementById("fx-layer");

  // さんぽ（トトロ3匹）DOM
  const totoroBigRoot = document.getElementById("totoro-big-root");
  const totoroBigMotion = document.getElementById("totoro-big-motion");
  const totoroBigShadow = document.getElementById("totoro-big-shadow");
  const totoroBigFaceNormal = document.getElementById("totoro-big-face-normal");
  const totoroBigFaceHappy = document.getElementById("totoro-big-face-happy");
  const totoroMidRoot = document.getElementById("totoro-mid-root");
  const totoroMidMotion = document.getElementById("totoro-mid-motion");
  const totoroMidShadow = document.getElementById("totoro-mid-shadow");
  const totoroSmallRoot = document.getElementById("totoro-small-root");
  const totoroSmallMotion = document.getElementById("totoro-small-motion");
  const totoroSmallShadow = document.getElementById("totoro-small-shadow");

  // ハッピーバースデー DOM
  const bdayCakeRoot = document.getElementById("bday-cake-root");
  const bdayCakeMotion = document.getElementById("bday-cake-motion");
  const bdayBalloonLeft = document.getElementById("bday-balloon-left");
  const bdayBalloonRight = document.getElementById("bday-balloon-right");
  const bdayFlames = [0, 1, 2, 3, 4].map((i) => document.getElementById(`flame-${i}`));

  // ぴ〜ぴ〜ぱお！（はなかっぱ＆ももかっぱちゃん）DOM
  const hanaRoot = document.getElementById("hana-root");
  const hanaMotion = document.getElementById("hana-motion");
  const hanaShadow = document.getElementById("hana-shadow");
  const hanaFaceNormal = document.getElementById("hana-face-normal");
  const hanaFaceHappy = document.getElementById("hana-face-happy");
  const hanaFlowers = [
    document.getElementById("hana-flower-pink"),
    document.getElementById("hana-flower-sun"),
    document.getElementById("hana-flower-waka")
  ];
  const momoRoot = document.getElementById("momo-root");
  const momoMotion = document.getElementById("momo-motion");
  const momoShadow = document.getElementById("momo-shadow");

  const donguriCamera = document.getElementById("donguri-camera");
  const acornClipWrap = document.getElementById("acorn-clip-wrap");
  const acornRoot = document.getElementById("acorn-root");
  const acornBounce = document.getElementById("acorn-bounce");
  const acornSpin = document.getElementById("acorn-spin");
  const acornShadow = document.getElementById("acorn-shadow");
  const dojoRoot = document.getElementById("dojo-root");
  const pondGroup = document.getElementById("pond-group");

  // ポムポムビート DOM
  const pomBeatRings = document.getElementById("pom-beat-rings");
  const purinRoot = document.getElementById("purin-root");
  const purinMotion = document.getElementById("purin-motion");
  const purinShadow = document.getElementById("purin-shadow");
  const muffinRoot = document.getElementById("muffin-root");
  const muffinMotion = document.getElementById("muffin-motion");
  const muffinShadow = document.getElementById("muffin-shadow");

  const purinPoses = {
    front: document.getElementById("purin-pose-front"),
    butt: document.getElementById("purin-pose-butt"),
    happy: document.getElementById("purin-pose-happy")
  };
  const muffinPoses = {
    front: document.getElementById("muffin-pose-front"),
    butt: document.getElementById("muffin-pose-butt"),
    happy: document.getElementById("muffin-pose-happy")
  };

  const acornFaces = {
    normal: document.getElementById("acorn-face-normal"),
    dizzy: document.getElementById("acorn-face-dizzy"),
    happy: document.getElementById("acorn-face-happy"),
    shy: document.getElementById("acorn-face-shy")
  };
  const dojoFaces = {
    normal: document.getElementById("dojo-face-normal"),
    happy: document.getElementById("dojo-face-happy")
  };

  // ==================== オクターブ設定（4=ひくめC4 / 5=ふつうC5 / 6=本家C6） ====================
  let baseOctave = 4;
  try {
    const saved = parseInt(localStorage.getItem("piano_octave") || "4", 10);
    if (saved === 4 || saved === 5 || saved === 6) baseOctave = saved;
  } catch (_) {}

  function getBaseC() {
    // C4=60, C5=72, C6=84
    return (baseOctave + 1) * 12;
  }

  function updateOctaveButtons() {
    document.querySelectorAll(".oct-btn").forEach((btn) => {
      btn.classList.toggle("active", parseInt(btn.dataset.oct, 10) === baseOctave);
    });
  }

  document.querySelectorAll(".oct-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      baseOctave = parseInt(btn.dataset.oct, 10);
      try { localStorage.setItem("piano_octave", String(baseOctave)); } catch (_) {}
      updateOctaveButtons();
      // 試し鳴り（ド・ミ・ソ♪）で違いがすぐ分かる
      window.pianoAudio.ensureContext();
      const c = getBaseC();
      window.pianoAudio.playPiano(c);
      setTimeout(() => window.pianoAudio.playPiano(c + 4), 110);
      setTimeout(() => window.pianoAudio.playPiano(c + 7), 220);
    });
  });
  updateOctaveButtons();

  // ==================== アプリ状態 ====================
  let currentMode = "home"; // "home" | "donguri" | "free"
  let noteStep = 0;
  let inFinale = false;
  let finaleTimers = [];
  let leafChimeCounter = 0;
  let shyTimer = null;
  let savedFaceBeforeShy = "normal";
  let purinTapTimer = null;
  let muffinTapTimer = null;
  let totoroTapTimer = null;
  let hanaTapTimer = null;
  let savedPurinPose = "front";
  let savedMuffinPose = "front";
  let finaleHeldKey = null;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // マルチタッチ＆なぞり弾き管理（pointerId -> 現在押している鍵要素）
  const activePointers = new Map();
  let lastSongPressAt = 0;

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
    idlePhase: 0,
    lastFrame: performance.now()
  };

  function clearAllTapTimers() {
    if (shyTimer) {
      clearTimeout(shyTimer);
      shyTimer = null;
      acornRoot.classList.remove("is-shy");
    }
    if (purinTapTimer) {
      clearTimeout(purinTapTimer);
      purinTapTimer = null;
    }
    if (muffinTapTimer) {
      clearTimeout(muffinTapTimer);
      muffinTapTimer = null;
    }
    if (totoroTapTimer) {
      clearTimeout(totoroTapTimer);
      totoroTapTimer = null;
    }
    if (hanaTapTimer) {
      clearTimeout(hanaTapTimer);
      hanaTapTimer = null;
    }
  }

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
    } else if (noteStep >= 22 && noteStep <= 27 && !anim.arcActive) {
      // どじょう頭上の空中でふわふわ待機
      idleBob = Math.sin(anim.idlePhase * 3.6) * 5.0;
      idleWobble = Math.sin(anim.idlePhase * 3.0) * 4.0;
    } else if (inFinale) {
      idleBob = -Math.abs(Math.sin(anim.idlePhase * 4.2)) * 5.5;
      idleWobble = Math.sin(anim.idlePhase * 4.2) * 3.5;
    }

    const dojoIdle =
      anim.dojoFace === "happy"
        ? Math.sin(anim.idlePhase * 4.2 + 0.5) * 4.0
        : Math.sin(anim.idlePhase * 2.1) * 2.0;

    const sx = clamp(1 - anim.squash * 0.12, 0.84, 1.18);
    const sy = clamp(1 + anim.squash * 0.14, 0.84, 1.18);

    // 絶対に画面外（上下・左右）へ消えないように安全クランプ！
    const safeCamX = clamp(anim.camX, -155, 0);
    const safeAx = clamp(anim.ax, -safeCamX + 70, -safeCamX + 1210);
    const safeAy = clamp(anim.ay + anim.jumpOffset + idleBob, 82, 194);
    const safeDy = clamp(anim.dy + anim.dojoPopOffset + dojoIdle, 142, 226);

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

  // ==================== ポムポムビート 60fps ダンス物理状態 ====================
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
    const idleP = inFinale ? -Math.abs(Math.sin(pomAnim.phase * 5.2)) * 12 : Math.sin(pomAnim.phase * 3.0) * 2.5;
    const idleM = inFinale ? -Math.abs(Math.sin(pomAnim.phase * 5.2 + 0.5)) * 10 : Math.sin(pomAnim.phase * 3.4 + 0.8) * 2.5;
    const wP = pomAnim.purinPose === "butt" ? Math.sin(pomAnim.phase * 11) * 9 : Math.sin(pomAnim.phase * 2.6) * 2;
    const wM = pomAnim.muffinPose === "butt" ? Math.sin(pomAnim.phase * 11 + 0.6) * 10 : Math.sin(pomAnim.phase * 2.8 + 0.5) * 2.5;

    const sxP = clamp(1 - pomAnim.sqP * 0.12, 0.84, 1.18);
    const syP = clamp(1 + pomAnim.sqP * 0.14, 0.84, 1.18);
    const sxM = clamp(1 - pomAnim.sqM * 0.12, 0.84, 1.18);
    const syM = clamp(1 + pomAnim.sqM * 0.14, 0.84, 1.18);

    // 絶対に画面上端・左右端から消えないように厳密クランプ！
    const safePx = clamp(pomAnim.px, 220, 1060);
    const safeMx = clamp(pomAnim.mx, 220, 1060);
    const safeJumpP = clamp(pomAnim.jumpP + idleP, -68, 8);
    const safeJumpM = clamp(pomAnim.jumpM + idleM, -72, 8);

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

  function updatePompomStage(step, immediate = false) {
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
    } else if (step <= 25) {
      // 「みぎに ひだりに いっしょに bounce! ポムポムしよ？」
      const sub = step - 15; // 1..10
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
      } else {
        // bounce! ポムポムしよ？ → 中央で大きくハイジャンプ＆満面スマイル！
        pomAnim.targetPx = 575;
        pomAnim.targetMx = 730;
        pomAnim.targetRotP = 0;
        pomAnim.targetRotM = 0;
        setPurinPose("happy");
        setMuffinPose("happy");
      }
      if (!immediate) {
        const big = sub >= 8;
        bouncePom(big ? -330 : -230, big ? -350 : -260);
        pomAnim.sqVelP = big ? 3.2 : 2.2;
        pomAnim.sqVelM = big ? 3.2 : 2.4;
        if (big) spawnBeatRing(640, 145, "#ffffff");
      }
    } else if (step < POMPOM_OFFSETS.length) {
      // 後半「ポッポッポ ポムポム」原曲フル7フレーズ：前半はステップ＆おしり、後半は左右クロス＆大盛り上がり！
      const sub = step - 25; // 0..53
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

  // ==================== さんぽ（トトロ3匹大行進）60fps物理状態 ====================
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
    const idleBig = inFinale ? -Math.abs(Math.sin(ph * 4.6)) * 10 : Math.sin(ph * 2.4) * 2;
    const idleMid = inFinale ? -Math.abs(Math.sin(ph * 4.6 + 0.5)) * 10 : Math.sin(ph * 2.8 + 0.6) * 2;
    const idleSm = inFinale ? -Math.abs(Math.sin(ph * 4.6 + 1.0)) * 10 : Math.sin(ph * 3.2 + 1.2) * 2;

    const bx = clamp(sanpoAnim.xBig, 190, 960);
    const mx = clamp(sanpoAnim.xMid, 240, 1060);
    const sx = clamp(sanpoAnim.xSm, 290, 1135);
    const bj = clamp(sanpoAnim.jBig + idleBig, -54, 6);
    const mj = clamp(sanpoAnim.jMid + idleMid, -58, 6);
    const sj = clamp(sanpoAnim.jSm + idleSm, -62, 6);

    const bSx = clamp(1 - sanpoAnim.sqBig * 0.11, 0.86, 1.15);
    const bSy = clamp(1 + sanpoAnim.sqBig * 0.13, 0.86, 1.15);
    const mSx = clamp(1 - sanpoAnim.sqMid * 0.12, 0.85, 1.16);
    const mSy = clamp(1 + sanpoAnim.sqMid * 0.14, 0.85, 1.16);
    const sSx = clamp(1 - sanpoAnim.sqSm * 0.12, 0.85, 1.16);
    const sSy = clamp(1 + sanpoAnim.sqSm * 0.14, 0.85, 1.16);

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

  function updateSanpoStage(step, immediate = false) {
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

    if (step < SANPO_OFFSETS.length) {
      // 1番フルを通して左→右へ大行進 → 後半は中央に戻って仲良く大ジャンプ！
      const p = step / SANPO_OFFSETS.length;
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
      setTotoroHappy(step >= 40 || (step >= 14 && step <= 21));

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

  // ==================== ハッピーバースデー 60fps 演出状態 ====================
  const bdayAnim = {
    sq: 0, sqv: 0,
    bLeftY: 0, bLeftV: 0,
    bRightY: 0, bRightV: 0,
    phase: 0
  };

  function applyBdayTransform() {
    const ph = bdayAnim.phase;
    const sx = clamp(1 - bdayAnim.sq * 0.1, 0.88, 1.14);
    const sy = clamp(1 + bdayAnim.sq * 0.12, 0.88, 1.14);
    bdayCakeMotion.setAttribute("transform", `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);

    const ly = clamp(bdayAnim.bLeftY + Math.sin(ph * 2.2) * 6, -34, 14);
    const ry = clamp(bdayAnim.bRightY + Math.sin(ph * 2.4 + 1.1) * 6, -34, 14);
    bdayBalloonLeft.setAttribute("transform", `translate(260, ${(128 + ly).toFixed(1)})`);
    bdayBalloonRight.setAttribute("transform", `translate(990, ${(130 + ry).toFixed(1)})`);
  }

  function updateBirthdayStage(step, immediate = false) {
    // 5本のろうそくを曲の進行に合わせて1本ずつ順番に点灯！
    const litCount = step === 0 ? 0 : Math.min(5, Math.ceil((step / BIRTHDAY_OFFSETS.length) * 5));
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

  // ==================== ぴ〜ぴ〜ぱお！（はなかっぱ＆ももかっぱちゃん）60fps物理状態 ====================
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
    const idleH = inFinale ? -Math.abs(Math.sin(ph * 5.4)) * 12 : Math.sin(ph * 3.0) * 2.5;
    const idleM = inFinale ? -Math.abs(Math.sin(ph * 5.4 + 0.7)) * 12 : Math.sin(ph * 3.2 + 0.8) * 2.5;

    const hx = clamp(hanaAnim.hx, 380, 740);
    const mx = clamp(hanaAnim.mx, 540, 900);
    const jH = clamp(hanaAnim.jH + idleH, -52, 6);
    const jM = clamp(hanaAnim.jM + idleM, -54, 6);

    const hSx = clamp(1 - hanaAnim.sqH * 0.11, 0.86, 1.15);
    const hSy = clamp(1 + hanaAnim.sqH * 0.13, 0.86, 1.15);
    const mSx = clamp(1 - hanaAnim.sqM * 0.11, 0.86, 1.15);
    const mSy = clamp(1 + hanaAnim.sqM * 0.13, 0.86, 1.15);

    hanaRoot.setAttribute("transform", `translate(${hx.toFixed(1)}, 174)`);
    hanaMotion.setAttribute("transform", `translate(0, ${jH.toFixed(1)}) rotate(${hanaAnim.rotH.toFixed(1)}) scale(${hSx.toFixed(3)}, ${hSy.toFixed(3)})`);
    hanaShadow.style.opacity = (0.34 * Math.max(0.35, 1 - Math.max(0, -jH) / 110)).toFixed(2);

    momoRoot.setAttribute("transform", `translate(${mx.toFixed(1)}, 178)`);
    momoMotion.setAttribute("transform", `translate(0, ${jM.toFixed(1)}) rotate(${hanaAnim.rotM.toFixed(1)}) scale(${mSx.toFixed(3)}, ${mSy.toFixed(3)})`);
    momoShadow.style.opacity = (0.32 * Math.max(0.35, 1 - Math.max(0, -jM) / 110)).toFixed(2);
  }

  function updatePipipaoStage(step, immediate = false) {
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

    if (step < PIPIPAO_OFFSETS.length) {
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

  function animLoop(now) {
    const dt = Math.min((now - anim.lastFrame) / 1000, 0.05);
    anim.lastFrame = now;

    if (currentMode === "donguri") {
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
    } else if (currentMode === "pompom") {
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
    } else if (currentMode === "sanpo") {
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
    } else if (currentMode === "birthday") {
      bdayAnim.phase += dt;
      bdayAnim.sqv += (-150 * bdayAnim.sq - 14 * bdayAnim.sqv) * dt;
      bdayAnim.sq += bdayAnim.sqv * dt;
      bdayAnim.bLeftV += (-80 * bdayAnim.bLeftY - 10 * bdayAnim.bLeftV) * dt;
      bdayAnim.bLeftY += bdayAnim.bLeftV * dt;
      bdayAnim.bRightV += (-80 * bdayAnim.bRightY - 10 * bdayAnim.bRightV) * dt;
      bdayAnim.bRightY += bdayAnim.bRightV * dt;
      applyBdayTransform();
    } else if (currentMode === "pipipao") {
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

    requestAnimationFrame(animLoop);
  }
  requestAnimationFrame(animLoop);

  // ==================== 画面切り替え ====================
  function hideAllScenes() {
    sceneDonguri.style.display = "none";
    scenePompom.style.display = "none";
    sceneSanpo.style.display = "none";
    sceneBirthday.style.display = "none";
    scenePipipao.style.display = "none";
    sceneFree.style.display = "none";
    playScreen.classList.remove("mode-free", "mode-pompom", "mode-sanpo", "mode-birthday", "mode-pipipao");
  }

  function showHome() {
    clearFinale();
    clearAllTapTimers();
    releaseAllKeys();
    currentMode = "home";
    hideAllScenes();
    playScreen.classList.remove("active");
    homeScreen.classList.add("active");
  }

  function startSong(mode) {
    window.pianoAudio.ensureContext();
    window.pianoAudio.playSelectPop();
    clearFinale();
    clearAllTapTimers();
    releaseAllKeys();
    currentMode = mode;
    noteStep = 0;
    homeScreen.classList.remove("active");
    hideAllScenes();
    playScreen.classList.add("active");

    if (mode === "donguri") {
      sceneDonguri.style.display = "block";
      updateDonguriStage(0, true);
    } else if (mode === "pompom") {
      playScreen.classList.add("mode-pompom");
      scenePompom.style.display = "block";
      updatePompomStage(0, true);
    } else if (mode === "sanpo") {
      playScreen.classList.add("mode-sanpo");
      sceneSanpo.style.display = "block";
      updateSanpoStage(0, true);
    } else if (mode === "birthday") {
      playScreen.classList.add("mode-birthday");
      sceneBirthday.style.display = "block";
      updateBirthdayStage(0, true);
    } else if (mode === "pipipao") {
      playScreen.classList.add("mode-pipipao");
      scenePipipao.style.display = "block";
      updatePipipaoStage(0, true);
    } else if (mode === "free") {
      playScreen.classList.add("mode-free");
      sceneFree.style.display = "block";
    }
  }

  document.getElementById("btn-song-donguri").addEventListener("click", () => startSong("donguri"));
  document.getElementById("btn-song-pompom").addEventListener("click", () => startSong("pompom"));
  document.getElementById("btn-song-sanpo").addEventListener("click", () => startSong("sanpo"));
  document.getElementById("btn-song-birthday").addEventListener("click", () => startSong("birthday"));
  document.getElementById("btn-song-pipipao").addEventListener("click", () => startSong("pipipao"));
  document.getElementById("btn-free-piano").addEventListener("click", () => startSong("free"));
  document.getElementById("btn-back-home").addEventListener("click", () => {
    window.pianoAudio.playSelectPop();
    showHome();
  });

  // ==================== 本家完全振り付け（1280ワイド引き構図版） ====================
  function updateDonguriStage(step, immediate = false) {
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
    } else if (step < DONGURI_OFFSETS.length) {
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

  // ==================== キャラ・池・木の直接タップギミック（本家完全仕様） ====================
  // どんぐりタップ：0.18秒真っ赤＋＞＜照れ顔＋ぷるん伸縮＋「ポヨンッ！」
  acornRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playAcornPop();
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

    spawnMiniSparkles(e.clientX, e.clientY, "#ffcf40");
  });

  // 池／どじょうタップ：水中でキュッと小さくボビング＋「ポチャッ・ピチョン♪」
  const onDojoOrPondTap = (e) => {
    e.stopPropagation();
    window.pianoAudio.playDojoPop();
    anim.dojoPopVel = -300;
    spawnMiniSparkles(e.clientX, e.clientY, "#6ce0ff");
  };
  dojoRoot.addEventListener("pointerdown", onDojoOrPondTap);
  pondGroup.addEventListener("pointerdown", onDojoOrPondTap);

  document.querySelectorAll(".tree-hit").forEach((tree) => {
    tree.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      window.pianoAudio.playRustle();
      for (let i = 0; i < 5; i++) {
        spawnMiniLeaf(e.clientX + (Math.random() - 0.5) * 65, e.clientY + (Math.random() - 0.5) * 35);
      }
    });
  });

  // プリン・マフィン直接タップギミック（タイマー競合＆回転暴走防止済み）
  purinRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playAcornPop();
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
      if (!inFinale && currentMode === "pompom") setPurinPose(savedPurinPose);
    }, 340);
    spawnBeatRing(pomAnim.px, 148, "#ffffff");
    spawnMiniSparkles(e.clientX, e.clientY, "#fff176");
  });

  muffinRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playDojoPop();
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
      if (!inFinale && currentMode === "pompom") setMuffinPose(savedMuffinPose);
    }, 360);
    spawnMiniSparkles(e.clientX, e.clientY, "#ff9ec4");
  });

  // トトロ3匹直接タップギミック
  totoroBigRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playAcornPop();
    sanpoAnim.vBig = -280;
    sanpoAnim.sqvBig = 3.2;
    const wasHappy = sanpoAnim.happy;
    setTotoroHappy(true);
    if (totoroTapTimer) clearTimeout(totoroTapTimer);
    totoroTapTimer = setTimeout(() => {
      totoroTapTimer = null;
      if (!inFinale && currentMode === "sanpo") setTotoroHappy(wasHappy);
    }, 360);
    spawnMiniSparkles(e.clientX, e.clientY, "#a8e6cf");
  });
  totoroMidRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playDojoPop();
    sanpoAnim.vMid = -320;
    sanpoAnim.sqvMid = 3.2;
    spawnMiniSparkles(e.clientX, e.clientY, "#74c0fc");
  });
  totoroSmallRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playRustle();
    sanpoAnim.vSm = -350;
    sanpoAnim.sqvSm = 3.4;
    spawnMiniSparkles(e.clientX, e.clientY, "#ffffff");
  });

  // バースデーケーキ＆風船直接タップギミック
  bdayCakeRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playLeafChime(leafChimeCounter++);
    bdayAnim.sqv = 3.6;
    spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
  });
  bdayBalloonLeft.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playAcornPop();
    bdayAnim.bLeftV = -220;
    spawnMiniSparkles(e.clientX, e.clientY, "#ff8fab");
  });
  bdayBalloonRight.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playDojoPop();
    bdayAnim.bRightV = -220;
    spawnMiniSparkles(e.clientX, e.clientY, "#74c0fc");
  });

  // はなかっぱ＆ももかっぱちゃん直接タップギミック（タップでお花がポンッと咲いて変わる！）
  hanaRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playAcornPop();
    hanaAnim.vH = -310;
    hanaAnim.sqvH = 3.4;
    setHanaFlower(hanaAnim.flowerIdx + 1);
    const wasHappy = hanaAnim.happy;
    setHanaHappy(true);
    if (hanaTapTimer) clearTimeout(hanaTapTimer);
    hanaTapTimer = setTimeout(() => {
      hanaTapTimer = null;
      if (!inFinale && currentMode === "pipipao") setHanaHappy(wasHappy);
    }, 380);
    spawnMiniSparkles(e.clientX, e.clientY, "#ff6b9d");
  });
  momoRoot.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    window.pianoAudio.playDojoPop();
    hanaAnim.vM = -320;
    hanaAnim.sqvM = 3.4;
    spawnMiniSparkles(e.clientX, e.clientY, "#ffd43b");
  });

  // ==================== フィナーレ演出（暗転・曲ごと特大アイテム・暗転裏リセット） ====================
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

  function spawnPipipaoFinaleFlower(forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["pink", "sun", "waka", "pink", "sun"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createPipipaoFinaleSVG(kind);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.22, (vh * 0.25) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -130;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 35;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      window.pianoAudio.playLeafChime(leafChimeCounter++);
      el.remove();
      const cols = ["#ff6b9d", "#ffd43b", "#72efdd", "#b197fc", "#ff922b"];
      for (let i = 0; i < 8; i++) {
        spawnMiniSparkles(cx + (Math.random() - 0.5) * 30, cy + (Math.random() - 0.5) * 30, cols[i % cols.length]);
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

  function spawnSanpoFinaleItem(forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["clover", "soot", "acorn", "clover", "soot"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createSanpoFinaleSVG(kind);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.22, (vh * 0.24) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -130;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 30;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      window.pianoAudio.playLeafChime(leafChimeCounter++);
      el.remove();
      for (let i = 0; i < 8; i++) spawnMiniLeaf(cx, cy, i % 2 === 0 ? "#69db7c" : "#ffd43b");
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

  // ハッピーバースデーフィナーレ：下からフワ〜ッと浮かび上がるカラフル風船（本家プレビューそのまま！）
  function spawnBirthdayBalloon(forceStatic = false, preset = null) {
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

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = preset ? preset.scale : Math.max(0.8, Math.min(1.25, (vh * 0.28) / 120));
    const startX = preset ? preset.x : vw * 0.1 + Math.random() * (vw * 0.8);
    const startY = preset ? preset.y : vh + 40;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(${scale})`;
    fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      window.pianoAudio.playLeafChime(leafChimeCounter++);
      el.remove();
      const cols = [col.body, "#fff3a1", "#ffffff", "#ff8fab"];
      for (let i = 0; i < 8; i++) {
        spawnMiniSparkles(cx + (Math.random() - 0.5) * 32, cy + (Math.random() - 0.5) * 32, cols[i % cols.length]);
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

  function spawnPomFinaleItem(forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["pudding", "star", "pudding", "bone", "star"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createPomFinaleItemSVG(kind);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.25, (vh * 0.25) / 115));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.76);
    const startY = preset ? preset.y : -140;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 30;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      window.pianoAudio.playLeafChime(leafChimeCounter++);
      el.remove();
      const cols = ["#ffe047", "#ff8fab", "#72efdd", "#ffb703", "#ffffff"];
      for (let i = 0; i < 8; i++) {
        spawnMiniSparkles(cx + (Math.random() - 0.5) * 30, cy + (Math.random() - 0.5) * 30, cols[i % cols.length]);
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

  function spawnFallingLeaf(forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const pal = BIG_LEAF_PALETTES[Math.floor(Math.random() * BIG_LEAF_PALETTES.length)];
    el.innerHTML = createBigLeafSVG(pal, Math.random() < 0.7);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // 画面高さの約24〜30%サイズの超特大リーフ
    const targetH = vh * (0.24 + Math.random() * 0.08);
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.35, targetH / 140));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.78);
    const startY = preset ? preset.y : -150;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 35;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    fxLayer.appendChild(el);

    let popped = false;
    const popLeaf = (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      window.pianoAudio.playLeafChime(leafChimeCounter++);
      el.remove();
      // 9枚のカラフル極小ミニ落ち葉が放射状に弾ける！
      for (let i = 0; i < 9; i++) {
        spawnMiniLeaf(cx, cy, null);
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

  function spawnMiniLeaf(x, y, forcedColor = null) {
    const p = document.createElement("div");
    p.className = "leaf-particle";
    const colors = ["#ff4d5a", "#ff7aa2", "#ffd43b", "#ff8c24", "#5cd65c"];
    const col = forcedColor || colors[Math.floor(Math.random() * colors.length)];
    const size = 11 + Math.random() * 10;
    p.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}"><path d="M12,2 C19,7 21,15 12,22 C3,15 5,7 12,2 Z" fill="${col}"/></svg>`;
    p.style.left = `${x - size / 2}px`;
    p.style.top = `${y - size / 2}px`;
    const angle = Math.random() * Math.PI * 2;
    const dist = 42 + Math.random() * 78;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + 55;
    const rot = (Math.random() - 0.5) * 360;
    p.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    p.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    p.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    p.style.animation = `leafFlutter ${0.75 + Math.random() * 0.35}s ease-out forwards`;
    fxLayer.appendChild(p);
    setTimeout(() => p.remove(), 1150);
  }

  function spawnMiniSparkles(x, y, color) {
    for (let i = 0; i < 6; i++) {
      const s = document.createElement("div");
      s.className = "leaf-particle";
      s.textContent = "✦";
      s.style.color = color;
      s.style.fontSize = `${14 + Math.random() * 10}px`;
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
      const dist = 28 + Math.random() * 34;
      s.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      s.style.setProperty("--dy", `${(Math.sin(angle) * dist).toFixed(1)}px`);
      s.style.setProperty("--rot", "90deg");
      s.style.animation = "leafFlutter 0.55s ease-out forwards";
      fxLayer.appendChild(s);
      setTimeout(() => s.remove(), 600);
    }
  }

  function triggerFinale(lastKeyEl) {
    inFinale = true;
    leafChimeCounter = 0;
    finaleHeldKey = lastKeyEl || null;
    const songMode = currentMode;
    if (songMode === "donguri") {
      updateDonguriStage(DONGURI_OFFSETS.length, false);
    } else if (songMode === "pompom") {
      updatePompomStage(POMPOM_OFFSETS.length, false);
    } else if (songMode === "sanpo") {
      updateSanpoStage(SANPO_OFFSETS.length, false);
    } else if (songMode === "birthday") {
      updateBirthdayStage(BIRTHDAY_OFFSETS.length, false);
    } else if (songMode === "pipipao") {
      updatePipipaoStage(PIPIPAO_OFFSETS.length, false);
    }

    finaleTimers.push(
      setTimeout(() => {
        if (!inFinale) return;
        finaleDim.classList.add("active");
        window.pianoAudio.playApplause(4.6);

        for (let i = 0; i < 8; i++) {
          finaleTimers.push(
            setTimeout(() => {
              if (!inFinale) return;
              if (songMode === "pompom") spawnPomFinaleItem(false);
              else if (songMode === "sanpo") spawnSanpoFinaleItem(false);
              else if (songMode === "birthday") spawnBirthdayBalloon(false);
              else if (songMode === "pipipao") spawnPipipaoFinaleFlower(false);
              else spawnFallingLeaf(false);
            }, 220 + i * 440)
          );
        }
      }, 240)
    );

    finaleTimers.push(
      setTimeout(() => {
        if (!inFinale) return;
        noteStep = 0;
        if (songMode === "donguri") updateDonguriStage(0, true);
        else if (songMode === "pompom") updatePompomStage(0, true);
        else if (songMode === "sanpo") updateSanpoStage(0, true);
        else if (songMode === "birthday") updateBirthdayStage(0, true);
        else if (songMode === "pipipao") updatePipipaoStage(0, true);
        if (finaleHeldKey) {
          finaleHeldKey.classList.remove("lit");
          finaleHeldKey = null;
        }
        finaleDim.classList.remove("active");
      }, 4850)
    );

    finaleTimers.push(
      setTimeout(() => {
        clearFinale();
      }, 5350)
    );
  }

  function clearFinale() {
    inFinale = false;
    clearAllTapTimers();
    finaleDim.classList.remove("active");
    for (const tid of finaleTimers) clearTimeout(tid);
    finaleTimers = [];
    if (finaleHeldKey) {
      finaleHeldKey.classList.remove("lit");
      finaleHeldKey = null;
    }
    fxLayer.innerHTML = "";
  }

  // ==================== 鍵盤の発光・演奏ロジック（本家準拠：押している間点灯→離すと消灯） ====================
  function setKeyLit(keyEl, on) {
    if (!keyEl) return;
    if (on) {
      const col = KEY_COLOR_MAP[keyEl.dataset.keyId] || KEY_COLOR_MAP.w0;
      keyEl.style.setProperty("--lit-grad", col.grad);
      keyEl.style.setProperty("--lit-glow", col.glow);
      keyEl.classList.add("lit");
    } else if (keyEl !== finaleHeldKey) {
      // 他の指がその鍵を押していなければ即消灯
      for (const held of activePointers.values()) {
        if (held === keyEl) return;
      }
      keyEl.classList.remove("lit");
    }
  }

  function releaseAllKeys() {
    activePointers.clear();
    pianoBoard.querySelectorAll(".lit").forEach((el) => {
      if (el !== finaleHeldKey) el.classList.remove("lit");
    });
  }

  function pressKey(keyEl) {
    if (!keyEl) return;
    if (currentMode === "free") {
      const semi = parseInt(keyEl.dataset.midi, 10) - 60; // 0..12
      window.pianoAudio.playPiano(getBaseC() + semi);
      setKeyLit(keyEl, true);
      return;
    }
    if (inFinale) return;

    // 曲モード：複数指の同時押しや黒鍵→白鍵の微小滑りによる「1拍2音進み」を防止（50ms）
    const now = performance.now();
    if (now - lastSongPressAt < 50) {
      setKeyLit(keyEl, true);
      return;
    }
    lastSongPressAt = now;

    if (currentMode === "donguri") {
      const midi = getBaseC() + DONGURI_OFFSETS[noteStep];
      window.pianoAudio.playPiano(midi);
      setKeyLit(keyEl, true);
      noteStep++;
      if (noteStep >= DONGURI_OFFSETS.length) triggerFinale(keyEl);
      else updateDonguriStage(noteStep, false);
    } else if (currentMode === "pompom") {
      const midi = getBaseC() + POMPOM_OFFSETS[noteStep];
      window.pianoAudio.playPiano(midi);
      setKeyLit(keyEl, true);
      noteStep++;
      if (noteStep >= POMPOM_OFFSETS.length) triggerFinale(keyEl);
      else updatePompomStage(noteStep, false);
    } else if (currentMode === "sanpo") {
      const midi = getBaseC() + SANPO_OFFSETS[noteStep];
      window.pianoAudio.playPiano(midi);
      setKeyLit(keyEl, true);
      noteStep++;
      if (noteStep >= SANPO_OFFSETS.length) triggerFinale(keyEl);
      else updateSanpoStage(noteStep, false);
    } else if (currentMode === "birthday") {
      const midi = getBaseC() + BIRTHDAY_OFFSETS[noteStep];
      window.pianoAudio.playPiano(midi);
      setKeyLit(keyEl, true);
      noteStep++;
      if (noteStep >= BIRTHDAY_OFFSETS.length) triggerFinale(keyEl);
      else updateBirthdayStage(noteStep, false);
    } else if (currentMode === "pipipao") {
      const midi = getBaseC() + PIPIPAO_OFFSETS[noteStep];
      window.pianoAudio.playPiano(midi);
      setKeyLit(keyEl, true);
      noteStep++;
      if (noteStep >= PIPIPAO_OFFSETS.length) triggerFinale(keyEl);
      else updatePipipaoStage(noteStep, false);
    }
  }

  function keyFromPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    if (el.classList.contains("key-black") || el.classList.contains("key-white")) {
      return el;
    }
    return null;
  }

  pianoBoard.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const keyEl = keyFromPoint(e.clientX, e.clientY);
    if (keyEl) {
      activePointers.set(e.pointerId, keyEl);
      pressKey(keyEl);
    }
  });

  pianoBoard.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    e.preventDefault();
    const keyEl = keyFromPoint(e.clientX, e.clientY);
    const prev = activePointers.get(e.pointerId);
    // 鍵盤間の2px隙間(null)を跨いだだけで同じ鍵が再発火しないよう、null時は直前の鍵を保持
    if (!keyEl || keyEl === prev) return;
    activePointers.set(e.pointerId, keyEl);
    if (prev) setKeyLit(prev, false);
    pressKey(keyEl);
  });

  const releasePointer = (e) => {
    const prev = activePointers.get(e.pointerId);
    activePointers.delete(e.pointerId);
    if (prev) setKeyLit(prev, false);
  };
  pianoBoard.addEventListener("pointerup", releasePointer);
  pianoBoard.addEventListener("pointercancel", releasePointer);
  pianoBoard.addEventListener("pointerleave", releasePointer);

  // PCキーボード対応
  const PC_KEY_MAP = {
    a: "w0", w: "b0", s: "w1", e: "b1", d: "w2",
    f: "w3", t: "b2", g: "w4", y: "b3", h: "w5", u: "b4", j: "w6", k: "w7"
  };
  const activePcKeys = new Set();
  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    const id = PC_KEY_MAP[e.key.toLowerCase()];
    if (!id) return;
    const keyEl = pianoBoard.querySelector(`[data-key-id="${id}"]`);
    if (keyEl) {
      activePcKeys.add(id);
      pressKey(keyEl);
    }
  });
  window.addEventListener("keyup", (e) => {
    const id = PC_KEY_MAP[e.key.toLowerCase()];
    if (!id) return;
    activePcKeys.delete(id);
    const keyEl = pianoBoard.querySelector(`[data-key-id="${id}"]`);
    if (keyEl) setKeyLit(keyEl, false);
  });

  // 初回タップで即座にAudioContext解禁＆サンプル先読み
  window.addEventListener(
    "pointerdown",
    () => {
      window.pianoAudio.ensureContext();
    },
    { once: true, capture: true }
  );

  // Service Worker 登録
  if (location.protocol === "http:" || location.protocol === "https:") {
    window.addEventListener("load", () => {
      try {
        if ("serviceWorker" in navigator) {
          navigator.serviceWorker.register("./sw.js").catch(() => {});
        }
      } catch (_) {}
    });
  }

  // プレビュー確認用
  const params = new URLSearchParams(window.location.search);
  const pv = params.get("preview");
  if (pv) {
    hideAllScenes();
    homeScreen.classList.remove("active");
    playScreen.classList.add("active");
    if (pv.startsWith("pom")) {
      currentMode = "pompom";
      playScreen.classList.add("mode-pompom");
      scenePompom.style.display = "block";
      if (pv === "pom1") updatePompomStage(0, true);
      else if (pv === "pom2") { updatePompomStage(12, true); setKeyLit(pianoBoard.querySelector('[data-key-id="w2"]'), true); }
    } else if (pv === "sanpo") {
      currentMode = "sanpo";
      playScreen.classList.add("mode-sanpo");
      sceneSanpo.style.display = "block";
      updateSanpoStage(18, true);
      setKeyLit(pianoBoard.querySelector('[data-key-id="w3"]'), true);
    } else if (pv === "birthday") {
      currentMode = "birthday";
      playScreen.classList.add("mode-birthday");
      sceneBirthday.style.display = "block";
      updateBirthdayStage(20, true);
      setKeyLit(pianoBoard.querySelector('[data-key-id="w0"]'), true);
    } else if (pv === "pipipao") {
      currentMode = "pipipao";
      playScreen.classList.add("mode-pipipao");
      scenePipipao.style.display = "block";
      updatePipipaoStage(60, true);
      setKeyLit(pianoBoard.querySelector('[data-key-id="w4"]'), true);
    } else {
      currentMode = "donguri";
      sceneDonguri.style.display = "block";
      if (pv === "1") updateDonguriStage(0, true);
      else if (pv === "2") { updateDonguriStage(14, true); setKeyLit(pianoBoard.querySelector('[data-key-id="w1"]'), true); }
    }
  }
})();
