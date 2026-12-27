// 本物の生録音サウンドエンジン（FluidR3_GM Bright Acoustic Piano E3〜E7 全49鍵 + Wikimedia実録音SE/拍手 + 本物グロッケン）
class PianoAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.reverbSend = null;
    this.pianoBuffers = new Map(); // midi -> AudioBuffer
    this.sfxBuffers = new Map();   // key -> AudioBuffer
    this.loadingPromise = null;

    // E3 (MIDI 52) 〜 E7 (MIDI 100) 全49鍵の個別収録サンプル（ピッチ伸縮劣化ゼロ！）
    const NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
    this.pianoDefs = [];
    for (let midi = 52; midi <= 100; midi++) {
      const oct = Math.floor(midi / 12) - 1;
      const name = `${NAMES[midi % 12]}${oct}`;
      this.pianoDefs.push({ midi, file: `./samples_bright/${name}.mp3` });
    }

    // 実録音の各種効果音＆本物グロッケン
    this.sfxDefs = {
      applause: "./sfx/applause.mp3",
      boing: "./sfx/boing.mp3",
      waterdrop: "./sfx/waterdrop.mp3",
      chime: "./sfx/chime.mp3",
      glock0: "./sfx/glock_C6.mp3",
      glock1: "./sfx/glock_D6.mp3",
      glock2: "./sfx/glock_E6.mp3",
      glock3: "./sfx/glock_G6.mp3",
      glock4: "./sfx/glock_A6.mp3",
      glock5: "./sfx/glock_C7.mp3"
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.96;

      // 連打・和音・大拍手でも歪まない自然なリミッター
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -8;
      comp.knee.value = 16;
      comp.ratio.value = 4.0;
      comp.attack.value = 0.004;
      comp.release.value = 0.16;

      this.master.connect(comp);
      comp.connect(this.ctx.destination);

      // 自然で透明感のあるステレオ・ルーム残響（ピアノの豊かな響き＆余韻を底上げ）
      const convolver = this.ctx.createConvolver();
      convolver.buffer = this._createReverbImpulse(1.5, 2.8);

      const reverbFilter = this.ctx.createBiquadFilter();
      reverbFilter.type = "lowpass";
      reverbFilter.frequency.value = 4800;

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.28;
      this.reverbSend.connect(convolver);
      convolver.connect(reverbFilter);
      reverbFilter.connect(this.master);

      this.preloadAll();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  _createReverbImpulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = Math.random() * 2 - 1;
        prev = prev * 0.42 + white * 0.58;
        data[i] = prev * env;
      }
    }
    return impulse;
  }

  preloadAll() {
    if (this.loadingPromise || !this.ctx) return this.loadingPromise;

    const loadAudio = async (url) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        return await this.ctx.decodeAudioData(arr);
      } catch (_) {
        return null;
      }
    };

    const sfxJobs = Object.entries(this.sfxDefs).map(async ([key, url]) => {
      const buf = await loadAudio(url);
      if (buf) this.sfxBuffers.set(key, buf);
    });

    const pianoJobs = this.pianoDefs.map(async (def) => {
      const buf = await loadAudio(def.file);
      if (buf) this.pianoBuffers.set(def.midi, buf);
    });

    this.loadingPromise = Promise.all([...sfxJobs, ...pianoJobs]);
    return this.loadingPromise;
  }

  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  _playSfxBuffer(key, { gain = 1.0, rate = 1.0, reverb = false, offset = 0 } = {}) {
    const buf = this.sfxBuffers.get(key);
    if (!buf || !this.ctx) return false;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;

    const g = this.ctx.createGain();
    g.gain.value = gain;

    src.connect(g);
    g.connect(this.master);
    if (reverb) g.connect(this.reverbSend);
    src.start(now, offset);
    return true;
  }

  // 本物の明るく響くグランドピアノ（FluidR3 Bright Acoustic Piano E3〜E7 全49鍵個別サンプル）
  playPiano(midi, velocity = 0.95) {
    this.ensureContext();
    const ctx = this.ctx;
    const now = ctx.currentTime;

    let buf = this.pianoBuffers.get(midi);
    let playbackRate = 1.0;

    // もし該当鍵がまだ読み込み途中なら最寄りの読み込み済み鍵から即座に補間再生
    if (!buf && this.pianoBuffers.size > 0) {
      let bestMidi = null;
      let bestDiff = Infinity;
      for (const m of this.pianoBuffers.keys()) {
        const d = Math.abs(m - midi);
        if (d < bestDiff) {
          bestDiff = d;
          bestMidi = m;
        }
      }
      if (bestMidi !== null) {
        buf = this.pianoBuffers.get(bestMidi);
        playbackRate = Math.pow(2, (midi - bestMidi) / 12);
      }
    }

    if (buf) {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = playbackRate;

      // スマホスピーカーでも温かく綺麗に抜ける軽いボディEQ
      const body = ctx.createBiquadFilter();
      body.type = "peaking";
      body.frequency.value = 950;
      body.Q.value = 0.7;
      body.gain.value = 2.0;

      const gain = ctx.createGain();
      const tail = midi >= 84 ? 1.7 : 2.6;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(1.15 * velocity, now + 0.003);
      gain.gain.setValueAtTime(1.10 * velocity, now + tail * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + tail);

      src.connect(body);
      body.connect(gain);
      gain.connect(this.master);
      gain.connect(this.reverbSend);

      src.start(now);
      src.stop(now + tail + 0.06);
      return;
    }

    // 超初期フォールバック（初回ロード完了前の数ミリ秒のみ）
    const freq = this.midiToFreq(midi);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.35, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    osc.connect(g);
    g.connect(this.master);
    g.connect(this.reverbSend);
    osc.start(now);
    osc.stop(now + 1.25);
  }

  // 選曲・ホームボタン「ポポン♪」（本物グロッケン2音）
  playSelectPop() {
    this.ensureContext();
    if (this.sfxBuffers.has("glock0") && this.sfxBuffers.has("glock3")) {
      this._playSfxBuffer("glock0", { gain: 0.55, reverb: true });
      setTimeout(() => this._playSfxBuffer("glock3", { gain: 0.6, reverb: true }), 65);
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    [523.25, 783.99].forEach((f, idx) => {
      const t = now + idx * 0.06;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.28, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.16);
    });
  }

  // どんぐりタップ：本物カートゥーン「ボヨヨ〜ン！」
  playAcornPop() {
    this.ensureContext();
    const pitchJitter = 0.96 + Math.random() * 0.1;
    if (this._playSfxBuffer("boing", { gain: 1.0, rate: pitchJitter, reverb: false })) {
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.16);
    g.gain.setValueAtTime(0.4, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  // 池／どじょうタップ：本物の水滴「ポチャンッ♪」
  playDojoPop() {
    this.ensureContext();
    const pitchJitter = 0.94 + Math.random() * 0.16;
    if (this._playSfxBuffer("waterdrop", { gain: 1.15, rate: pitchJitter, reverb: true })) {
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1020, now + 0.14);
    g.gain.setValueAtTime(0.36, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // 木タップ：可愛い本物グロッケンのかすかなキラッ＋葉っぱ音
  playRustle() {
    this.ensureContext();
    const keys = ["glock2", "glock3", "glock4"];
    const pick = keys[Math.floor(Math.random() * keys.length)];
    this._playSfxBuffer(pick, { gain: 0.45, rate: 1.0, reverb: true });
  }

  // 落ち葉タップ：本物ウィンドチャイム＋本物グロッケン2音の「シャラララ・ポロロン♪」
  playLeafChime(index = 0) {
    this.ensureContext();
    const glockKeys = ["glock0", "glock1", "glock2", "glock3", "glock4", "glock5"];
    const k1 = glockKeys[index % glockKeys.length];
    const k2 = glockKeys[(index + 2) % glockKeys.length];
    // ウィンドチャイム生録音＋グロッケン生録音の豪華レイヤー！
    this._playSfxBuffer("chime", { gain: 0.72, rate: 0.95 + (index % 3) * 0.08, reverb: true });
    this._playSfxBuffer(k1, { gain: 0.72, reverb: true });
    setTimeout(() => this._playSfxBuffer(k2, { gain: 0.58, reverb: true }), 55);
  }

  // フィナーレ拍手：本物のコンサート会場生録音の大拍手（音量しっかり大きく＆温かく！）
  playApplause() {
    this.ensureContext();
    this._playSfxBuffer("applause", { gain: 1.35, rate: 1.0, reverb: false });
  }
}

window.pianoAudio = new PianoAudio();
