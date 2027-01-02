// 共通エンジン：画面遷移・鍵盤・フィナーレ進行・60fpsループを担当する
// 曲ごとの絵・音符・演出は songs/*.js にあり、ここでは曲IDで分岐しない
(() => {
  "use strict";

  const SONGS = window.PIANO_SONGS;
  const SONG_MAP = window.PIANO_SONG_MAP;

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
  const songGrid = document.getElementById("song-grid");
  const stageWrap = document.getElementById("stage-wrap");
  const sceneFree = document.getElementById("scene-free");
  const pianoBoard = document.getElementById("piano-board");
  const finaleDim = document.getElementById("finale-dim");
  const fxLayer = document.getElementById("fx-layer");
  const playTitlePill = document.getElementById("play-title-pill");
  const btnRotateHome = document.getElementById("btn-rotate-home");
  const btnRotatePlay = document.getElementById("btn-rotate-play");

  // ==================== 縦持ち／90°回転よこ表示の自動レイアウト管理 ====================
  const queryParams = new URLSearchParams(window.location.search);
  let preferRotatedLandscape = false;
  try {
    preferRotatedLandscape = localStorage.getItem("piano_rotate_landscape") === "1";
  } catch (_) {}
  const rotateQuery = queryParams.get("rotate");
  if (rotateQuery === "1" || rotateQuery === "true") preferRotatedLandscape = true;
  else if (rotateQuery === "0" || rotateQuery === "false") preferRotatedLandscape = false;

  let isRotatedLandscape = false;

  function updateOrientationLayout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isPortraitViewport = vh >= vw;
    isRotatedLandscape = isPortraitViewport && preferRotatedLandscape;
    const isPortraitLayout = isPortraitViewport && !preferRotatedLandscape;

    document.body.classList.toggle("is-portrait-viewport", isPortraitViewport);
    document.body.classList.toggle("is-portrait-layout", isPortraitLayout);
    document.body.classList.toggle("is-rotated-landscape", isRotatedLandscape);

    if (isRotatedLandscape) {
      document.documentElement.style.setProperty("--rot-w", `${vh}px`);
      document.documentElement.style.setProperty("--rot-h", `${vw}px`);
    } else {
      document.documentElement.style.removeProperty("--rot-w");
      document.documentElement.style.removeProperty("--rot-h");
    }

    const homeLabel = btnRotateHome && btnRotateHome.querySelector(".rotate-btn-label");
    if (homeLabel) homeLabel.textContent = isRotatedLandscape ? "たて表示" : "よこ表示";
    if (btnRotateHome) {
      btnRotateHome.setAttribute("aria-label", isRotatedLandscape ? "縦表示にきりかえ" : "横表示にきりかえ");
    }
    const playLabel = btnRotatePlay && btnRotatePlay.querySelector(".rotate-fab-label");
    if (playLabel) playLabel.textContent = isRotatedLandscape ? "たて" : "よこ";
    if (btnRotatePlay) {
      btnRotatePlay.setAttribute("aria-label", isRotatedLandscape ? "縦表示にきりかえ" : "横表示にきりかえ");
    }
  }

  function toggleRotateMode() {
    window.pianoAudio.ensureContext();
    window.pianoAudio.playSelectPop();
    releaseAllKeys();
    preferRotatedLandscape = !preferRotatedLandscape;
    try { localStorage.setItem("piano_rotate_landscape", preferRotatedLandscape ? "1" : "0"); } catch (_) {}
    updateOrientationLayout();
  }

  if (btnRotateHome) btnRotateHome.addEventListener("click", toggleRotateMode);
  if (btnRotatePlay) btnRotatePlay.addEventListener("click", toggleRotateMode);
  window.addEventListener("resize", updateOrientationLayout);
  window.addEventListener("orientationchange", updateOrientationLayout);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", updateOrientationLayout);
  }
  updateOrientationLayout();

  // ビューポート座標（e.clientX/Y・getBoundingClientRect中心）を #fx-layer のローカル座標へ変換
  function toFxCoords(clientX, clientY) {
    if (!isRotatedLandscape) return { x: clientX, y: clientY };
    return { x: clientY, y: window.innerWidth - clientX };
  }

  function getViewportSize() {
    return {
      width: fxLayer.clientWidth || (isRotatedLandscape ? window.innerHeight : window.innerWidth),
      height: fxLayer.clientHeight || (isRotatedLandscape ? window.innerWidth : window.innerHeight)
    };
  }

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
  let currentMode = "home"; // "home" | "free" | 各曲のID
  let noteStep = 0;
  let inFinale = false;
  let finaleTimers = [];
  let leafChimeCounter = 0;
  let finaleHeldKey = null;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // マルチタッチ＆なぞり弾き管理（pointerId -> 現在押している鍵要素）
  const activePointers = new Map();
  let lastSongPressAt = 0;

  // ==================== 共通エフェクト（ミニ落ち葉・キラキラ） ====================
  function spawnMiniLeaf(x, y, forcedColor = null) {
    const pt = toFxCoords(x, y);
    const p = document.createElement("div");
    p.className = "leaf-particle";
    const colors = ["#ff4d5a", "#ff7aa2", "#ffd43b", "#ff8c24", "#5cd65c"];
    const col = forcedColor || colors[Math.floor(Math.random() * colors.length)];
    const size = 11 + Math.random() * 10;
    p.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}"><path d="M12,2 C19,7 21,15 12,22 C3,15 5,7 12,2 Z" fill="${col}"/></svg>`;
    p.style.left = `${pt.x - size / 2}px`;
    p.style.top = `${pt.y - size / 2}px`;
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
    const pt = toFxCoords(x, y);
    for (let i = 0; i < 6; i++) {
      const s = document.createElement("div");
      s.className = "leaf-particle";
      s.textContent = "✦";
      s.style.color = color;
      s.style.fontSize = `${14 + Math.random() * 10}px`;
      s.style.left = `${pt.x}px`;
      s.style.top = `${pt.y}px`;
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

  // ==================== 曲モジュールの組み込み（カード・ステージ生成 → init） ====================
  // 各曲モジュールへ渡す共通の道具箱
  const ctx = {
    audio: window.pianoAudio,
    fxLayer,
    clamp,
    getViewportSize,
    spawnMiniLeaf,
    spawnMiniSparkles,
    nextChimeIndex: () => leafChimeCounter++,
    isInFinale: () => inFinale,
    getNoteStep: () => noteStep
  };

  // 曲ID → ステージ <svg>
  const sceneEls = Object.create(null);

  function createSongCard(song) {
    const btn = document.createElement("button");
    btn.className = "song-card";
    btn.id = `btn-song-${song.id}`;
    btn.type = "button";
    btn.setAttribute("aria-label", song.ariaLabel || song.title);
    btn.innerHTML = song.cardSvg;
    const label = document.createElement("div");
    label.className = "song-card-label";
    label.textContent = song.title;
    btn.appendChild(label);
    btn.addEventListener("click", () => startSong(song.id));
    return btn;
  }

  for (const song of SONGS) {
    songGrid.appendChild(createSongCard(song));
    sceneFree.insertAdjacentHTML("beforebegin", song.stageSvg);
    sceneEls[song.id] = stageWrap.querySelector(`#scene-${song.id}`);
    song.init(ctx);
  }

  function clearAllTapTimers() {
    for (const song of SONGS) song.clearTapTimers();
  }

  // ==================== 60fps ループ（アクティブな曲だけ物理更新） ====================
  let lastFrame = performance.now();

  function animLoop(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    const song = SONG_MAP[currentMode];
    if (song) song.tick(dt, now);
    requestAnimationFrame(animLoop);
  }
  requestAnimationFrame(animLoop);

  // ==================== 画面切り替え ====================
  function hideAllScenes() {
    for (const song of SONGS) {
      sceneEls[song.id].style.display = "none";
      if (song.modeClass) playScreen.classList.remove(song.modeClass);
    }
    sceneFree.style.display = "none";
    playScreen.classList.remove("mode-free");
  }

  // プレイ画面に切り替え、指定モードのステージだけを表示する
  function showStage(mode) {
    const song = SONG_MAP[mode];
    currentMode = mode;
    homeScreen.classList.remove("active");
    hideAllScenes();
    playScreen.classList.add("active");
    const modeClass = song ? song.modeClass : "mode-free";
    if (modeClass) playScreen.classList.add(modeClass);
    if (playTitlePill) playTitlePill.textContent = song ? song.title : "ふつうのピアノ";
    (song ? sceneEls[mode] : sceneFree).style.display = "block";
  }

  function showHome() {
    clearFinale();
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
    releaseAllKeys();
    noteStep = 0;
    showStage(mode);
    const song = SONG_MAP[mode];
    if (song) song.updateStage(0, true);
  }

  document.getElementById("btn-free-piano").addEventListener("click", () => startSong("free"));
  document.getElementById("btn-back-home").addEventListener("click", () => {
    window.pianoAudio.playSelectPop();
    showHome();
  });

  // ==================== フィナーレ進行（暗転・曲ごと特大アイテム・暗転裏リセット） ====================
  function triggerFinale(song, lastKeyEl) {
    inFinale = true;
    leafChimeCounter = 0;
    finaleHeldKey = lastKeyEl || null;
    song.updateStage(song.offsets.length, false);

    finaleTimers.push(
      setTimeout(() => {
        if (!inFinale) return;
        finaleDim.classList.add("active");
        window.pianoAudio.playApplause(4.6);

        for (let i = 0; i < 8; i++) {
          finaleTimers.push(
            setTimeout(() => {
              if (!inFinale) return;
              song.spawnFinaleItem(ctx, false, null);
            }, 220 + i * 440)
          );
        }
      }, 240)
    );

    finaleTimers.push(
      setTimeout(() => {
        if (!inFinale) return;
        noteStep = 0;
        song.updateStage(0, true);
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

    const song = SONG_MAP[currentMode];
    if (!song) return;
    window.pianoAudio.playPiano(getBaseC() + song.offsets[noteStep]);
    setKeyLit(keyEl, true);
    noteStep++;
    if (noteStep >= song.offsets.length) triggerFinale(song, keyEl);
    else song.updateStage(noteStep, false);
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

  // プレビュー確認用（?preview=home / free / 各曲の previewPresets のキー）
  function applyPreview(pv) {
    if (pv === "home") {
      showHome();
      return;
    }
    if (pv === "free") {
      showStage("free");
      return;
    }
    const hasPreset = (song) => Boolean(song.previewPresets && Object.prototype.hasOwnProperty.call(song.previewPresets, pv));
    const song = SONGS.find(hasPreset);
    if (!song) {
      // 未知の値は従来どおり、先頭の曲の初期状態を表示する
      showStage(SONGS[0].id);
      return;
    }
    const preset = song.previewPresets[pv];
    showStage(song.id);
    song.updateStage(preset.step, true);
    if (preset.litKey) setKeyLit(pianoBoard.querySelector(`[data-key-id="${preset.litKey}"]`), true);
  }

  const pv = queryParams.get("preview");
  if (pv) applyPreview(pv);
})();
