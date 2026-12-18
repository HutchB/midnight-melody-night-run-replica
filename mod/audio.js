// Character-specific audio layer. Sits alongside the original synth/foley
// engine and adds a recognisable musical signature for each roster member.
import { CHARACTER_BY_ID } from './content.js';

const SCALES = {
  melody: [76, 79, 81, 83, 86, 88, 91], // E minor pentatonic-ish glass
  moonwing: [74, 76, 79, 81, 83, 86, 88, 90], // D major pentatonic
  wonton: [62, 64, 67, 69, 71, 74, 76], // D minor / warm
  chacha: [72, 74, 76, 79, 81, 84, 86], // C major bright
  redvan: [64, 67, 71, 74, 76, 79, 83], // E minor drive
  star: [76, 79, 83, 86, 88, 91, 95], // starry high register
  eggtart: [72, 74, 76, 79, 81, 84, 88], // warm mallet
  dingding: [67, 71, 74, 76, 79, 83, 86], // tram bell
  tongsu: [69, 72, 76, 79, 81, 84, 88], // sweet soft major
  nightingale: [74, 76, 79, 81, 83, 86, 90], // songbird
  doubao: [72, 74, 76, 79, 81, 84, 86], // warm chime
  dounailong: [60, 62, 65, 67, 69, 72, 74], // chunky rice drum
  whalegirl: [76, 79, 81, 84, 86, 88, 91], // bubbly whale song
};

const midi = (n) => 440 * 2 ** ((n - 69) / 12);

export class ModAudio {
  constructor(mm, store) {
    this.mm = mm;
    this.store = store;
    this.ctx = null;
    this.master = null;
    this.character = store.getCharacter();
    this.coinStep = 0;
    this.lastCoinAt = 0;
    this.duckAppliedAt = 0;
    this._voicePool = new Map();
    this._voiceSources = new Map();
    this._voiceEl = null;
    this._lastVoiceKey = '';
    this._lastVoiceAt = 0;
    this._liveDest = null;
    this._voiceBus = null;
    this._unlock = this.unlock.bind(this);
    window.addEventListener('pointerdown', this._unlock, { capture: true, passive: true });
    window.addEventListener('keydown', this._unlock, { capture: true, passive: true });
  }

  ensureCtx() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.62;
      const comp = this.ctx.createDynamicsCompressor();
      this.compressor = comp;
      comp.threshold.value = -14;
      comp.knee.value = 12;
      comp.ratio.value = 3;
      comp.attack.value = 0.004;
      comp.release.value = 0.16;
      this.master.connect(comp).connect(this.ctx.destination);
    } catch {
      this.ctx = null;
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    this.applyDuck();
  }

  setCharacter(id) {
    this.character = id;
    this.coinStep = 0;
    this.applyDuck();
  }

  enabled() {
    const d = this.mm?.profile?.data;
    return !!(d && d.sound !== false);
  }

  fxGain() {
    const d = this.mm?.profile?.data;
    const e = d && Number.isFinite(d.effects) ? d.effects / 100 : 0.83;
    return 0.35 + 0.65 * e;
  }

  // Lower the original effects bus slightly for the new roster members so
  // their signature timbres read clearly; the default Melody keeps full mix.
  applyDuck() {
    const mixer = this.mm?.sound?.mixer;
    const ctx = this.ctx;
    if (!mixer || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - this.duckAppliedAt < 0.35) return;
    this.duckAppliedAt = now;
    const d = this.mm.profile.data;
    if (!mixer.effect || !mixer.effect.gain) return;
    const base = (Number.isFinite(d.effects) ? d.effects : 83) * 0.01;
    const target = base * (this.character === 'melody' ? 1 : 0.56);
    try {
      mixer.effect.gain.setTargetAtTime(target, now, 0.06);
    } catch {
      mixer.effect.gain.value = target;
    }
  }

  tone({
    freq,
    endFreq = null,
    type = 'sine',
    dur = 0.18,
    gain = 0.12,
    attack = 0.006,
    delay = 0,
    pan = 0,
  }) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + Math.min(attack, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let tail = g;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(p);
      tail = p;
    }
    osc.connect(g);
    tail.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  noise({ dur = 0.2, gain = 0.08, type = 'highpass', freq = 1400, endFreq = null, q = 0.8, delay = 0, pan = 0 }) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const len = Math.max(0.05, dur + 0.05);
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.Q.value = q;
    filt.frequency.setValueAtTime(freq, t0);
    if (endFreq) filt.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + Math.min(0.018, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let tail = g;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(p);
      tail = p;
    }
    src.connect(filt).connect(g);
    tail.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  note(pack, step, opts = {}) {
    const scale = SCALES[pack] || SCALES.melody;
    const n = scale[((step % scale.length) + scale.length) % scale.length];
    return midi(n + (opts.octave || 0));
  }

  // v2.10 live broadcast capture: expose the game mix (original effects/music
  // + mod sounds + character voice lines) as a WebRTC audio track.
  liveAudioStream() {
    const ctx = this.ensureCtx();
    if (!ctx) return null;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (!this.compressor) return null;
    if (!this._liveDest) {
      try {
        this._liveDest = ctx.createMediaStreamDestination();
        this.compressor.connect(this._liveDest);
        if (this._voiceBus) this._voiceBus.connect(this._liveDest);
        // The golden engine exposes mixer.master (GainNode); tapping it keeps
        // music/effects synchronized with the broadcaster's local playback.
        const mixer = this.mm?.sound?.mixer;
        if (mixer?.master && !mixer.master.__mmLiveTap) {
          mixer.master.connect(this._liveDest);
          mixer.master.__mmLiveTap = true;
        }
      } catch (err) {
        console.warn('[mod audio] live tap failed', err);
        return null;
      }
    }
    const mixer = this.mm?.sound?.mixer;
    if (mixer?.master && !mixer.master.__mmLiveTap) {
      try {
        mixer.master.connect(this._liveDest);
        mixer.master.__mmLiveTap = true;
      } catch {
        /* ignore */
      }
    }
    return this._liveDest.stream;
  }

  // Route character voice MP3s through WebAudio so spectators hear them while
  // the local player keeps normal speaker playback.
  routeVoiceElement(el) {
    const ctx = this.ensureCtx();
    if (!ctx || !el?.src) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    try {
      let bus = this._voiceBus;
      if (!bus) {
        bus = this._voiceBus = ctx.createGain();
        bus.gain.value = 1;
        bus.connect(ctx.destination);
        if (this._liveDest) bus.connect(this._liveDest);
      }
      let src = this._voiceSources.get(el);
      if (!src) {
        src = ctx.createMediaElementSource(el);
        this._voiceSources.set(el, src);
        src.connect(bus);
      }
    } catch {
      /* autoplay/CORS limitations: local voice still plays via el.volume */
    }
  }

  // Character voice lines (standard Mandarin neural-voice MP3 assets) --------
  // `event` is start / finish / board / egg / poke; returns { char, event, line, el }.
  voice(event, { force = false, characterId = null } = {}) {
    if (!this.enabled()) return null;
    const id = characterId || this.character;
    const char = CHARACTER_BY_ID[id];
    const line = char?.voice?.[event];
    if (!line?.src) return null;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const key = `${id}:${event}`;
    if (!force && this._lastVoiceKey === key && now - this._lastVoiceAt < 1600) return null;
    this._lastVoiceKey = key;
    this._lastVoiceAt = now;
    if (this._voiceEl) {
      try {
        this._voiceEl.pause();
      } catch {
        /* ignore */
      }
    }
    let el = this._voicePool.get(line.src);
    if (!el) {
      el = new Audio(line.src);
      el.preload = 'auto';
      this._voicePool.set(line.src, el);
    }
    const d = this.mm?.profile?.data;
    const vol = d && Number.isFinite(d.effects) ? d.effects / 100 : 0.83;
    el.volume = Math.max(0.15, Math.min(0.95, 0.45 + 0.5 * vol));
    try {
      el.currentTime = 0;
    } catch {
      /* ignore */
    }
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    this.routeVoiceElement(el);
    this._voiceEl = el;
    return { char, event, line, el };
  }

  // UI + audition helpers --------------------------------------------------
  ui(kind) {
    if (!this.enabled()) return;
    const ctx = this.ensureCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    const pack = this.character;
    const base = this.fxGain();
    if (pack === 'moonwing') {
      const n = kind === 'back' ? 74 : kind === 'confirm' ? 81 : 79;
      this.tone({ freq: midi(n), type: 'sine', dur: 0.26, gain: 0.1 * base, delay: 0 });
      this.tone({ freq: midi(n + 7), type: 'triangle', dur: 0.3, gain: 0.05 * base, delay: 0.025 });
      this.noise({ dur: 0.18, gain: 0.025 * base, type: 'bandpass', freq: 4200, q: 1.4 });
    } else if (pack === 'wonton') {
      if (kind === 'back') {
        this.tone({ freq: 184, endFreq: 128, type: 'triangle', dur: 0.16, gain: 0.13 * base });
      } else if (kind === 'confirm') {
        this.tone({ freq: 138, endFreq: 92, type: 'sine', dur: 0.24, gain: 0.17 * base });
        this.tone({ freq: 276, type: 'triangle', dur: 0.14, gain: 0.07 * base, delay: 0.01 });
      } else {
        this.tone({ freq: 660, type: 'triangle', dur: 0.08, gain: 0.09 * base });
        this.noise({ dur: 0.04, gain: 0.04 * base, type: 'highpass', freq: 2600 });
      }
    } else if (pack === 'chacha') {
      const n = kind === 'back' ? 76 : kind === 'confirm' ? 88 : 84;
      this.tone({ freq: midi(n), type: 'triangle', dur: kind === 'confirm' ? 0.28 : 0.16, gain: 0.11 * base });
      if (kind === 'confirm') {
        this.tone({ freq: midi(n + 4), type: 'sine', dur: 0.32, gain: 0.08 * base, delay: 0.075 });
      }
    } else {
      const n = kind === 'back' ? 76 : kind === 'confirm' ? 88 : 83;
      this.tone({ freq: midi(n), type: 'sine', dur: 0.24, gain: 0.09 * base });
      this.tone({ freq: midi(n + 12), type: 'sine', dur: 0.2, gain: 0.035 * base, delay: 0.02 });
    }
  }

  // Special pickups / interactions for v2 content --------------------------
  special(kind, detail = '') {
    if (!this.enabled()) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const pack = this.character;
    const base = this.fxGain();
    if (kind === 'egg') {
      const roots = { lemon: 84, latte: 79, pineapple: 86, eggwaffle: 88 };
      const root = roots[detail] || 84;
      const arp = detail === 'latte' ? [0, 3, 7, 12] : detail === 'eggwaffle' ? [0, 2, 4, 7, 12, 16] : detail === 'pineapple' ? [0, 4, 7, 11, 12] : [0, 4, 7, 12, 16];
      if (pack === 'wonton') {
        this.tone({ freq: 196, endFreq: 147, type: 'triangle', dur: 0.22, gain: 0.12 * base });
        arp.forEach((iv, i) =>
          this.tone({ freq: midi(root - 12 + iv), type: 'triangle', dur: 0.34, gain: (0.095 - i * 0.01) * base, delay: i * 0.055, pan: i % 2 ? 0.25 : -0.25 }),
        );
      } else if (pack === 'moonwing') {
        arp.forEach((iv, i) =>
          this.tone({ freq: midi(root + iv + 12), type: 'sine', dur: 0.46, gain: (0.095 - i * 0.01) * base, delay: i * 0.05, pan: i % 2 ? 0.3 : -0.3 }),
        );
        this.noise({ dur: 0.32, gain: 0.03 * base, type: 'bandpass', freq: 5200, q: 1.3 });
      } else {
        arp.forEach((iv, i) =>
          this.tone({ freq: midi(root + iv), type: pack === 'chacha' ? 'triangle' : 'sine', dur: 0.38, gain: (0.13 - i * 0.012) * base, delay: i * 0.045, pan: i % 2 ? 0.28 : -0.28 }),
        );
        if (pack === 'chacha') this.noise({ dur: 0.12, gain: 0.06 * base, type: 'highpass', freq: 4800, delay: 0.02 });
      }
      return;
    }
    if (kind === 'doubleBoard') {
      this.tone({ freq: 180, endFreq: 320, type: 'triangle', dur: 0.09, gain: 0.07 * base });
    }
  }

  // Run event cues ---------------------------------------------------------
  cue(event, data, run) {
    if (!this.enabled()) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const pack = this.character;
    const base = this.fxGain();
    const packet = PACKS[pack] || PACKS.melody;
    try {
      packet(event, this, { data, run, base });
    } catch (err) {
      console.warn('[mod audio]', err);
    }
  }

  // Per-frame housekeeping: ducking and resetting coin phrasing after pauses.
  frame() {
    if (!this.ctx) return;
    if (this.ctx.state === 'running') {
      if (this.ctx.currentTime - this.lastCoinAt > 0.8) this.coinStep = 0;
      this.applyDuck();
    }
  }
}

const PACKS = {
  melody(event, a, { data, base }) {
    if (event === 'coin') {
      const now = a.ctx.currentTime;
      if (now - a.lastCoinAt > 0.8) a.coinStep = 0;
      a.lastCoinAt = now;
      const step = a.coinStep++;
      if (step % 2 === 0) {
        a.tone({ freq: a.note('melody', step >> 1), type: 'sine', dur: 0.2, gain: 0.035 * base, pan: 0.16 });
      }
      return;
    }
    if (event === 'go') {
      a.tone({ freq: 659.25, type: 'sine', dur: 0.36, gain: 0.09 * base });
      a.tone({ freq: 987.77, type: 'sine', dur: 0.5, gain: 0.08 * base, delay: 0.12 });
      a.tone({ freq: 1318.5, type: 'sine', dur: 0.55, gain: 0.05 * base, delay: 0.22 });
      return;
    }
    if (event === 'board' || event === 'break') {
      const notes = event === 'board' ? [76, 81, 88, 93] : [81, 76, 69, 64];
      notes.forEach((n, i) =>
        a.tone({ freq: midi(n), type: i === 3 ? 'triangle' : 'sine', dur: 0.42, gain: (event === 'board' ? 0.075 : 0.06) * base, delay: i * 0.035, pan: i % 2 ? 0.2 : -0.2 }),
      );
      return;
    }
    if (event === 'finish') {
      [64, 69, 73, 76, 81].forEach((n, i) =>
        a.tone({ freq: midi(n), type: 'sine', dur: 0.7, gain: 0.065 * base, delay: i * 0.075, pan: i % 2 ? 0.25 : -0.25 }),
      );
    }
  },

  moonwing(event, a, { data, base }) {
    const now = a.ctx.currentTime;
    if (event === 'coin') {
      if (now - a.lastCoinAt > 0.8) a.coinStep = 0;
      a.lastCoinAt = now;
      const step = a.coinStep++;
      const n = a.note('moonwing', step);
      a.tone({ freq: n, type: 'sine', dur: 0.3, gain: 0.105 * base, pan: 0.22 });
      a.tone({ freq: n * 2, type: 'sine', dur: 0.18, gain: 0.028 * base, delay: 0.01, pan: -0.2 });
      if (data?.skyCoin) a.tone({ freq: a.note('moonwing', step + 2, { octave: 1 }), type: 'sine', dur: 0.12, gain: 0.04 * base });
      return;
    }
    if (event === 'up') {
      a.tone({ freq: 392, endFreq: 988, type: 'sine', dur: 0.24, gain: 0.115 * base });
      a.noise({ dur: 0.26, gain: 0.05 * base, type: 'bandpass', freq: 1300, endFreq: 4200, q: 1.1, pan: 0.2 });
      return;
    }
    if (event === 'down') {
      a.tone({ freq: 660, endFreq: 247, type: 'sine', dur: 0.24, gain: 0.1 * base });
      a.noise({ dur: 0.28, gain: 0.055 * base, type: 'bandpass', freq: 1900, endFreq: 420, q: 0.9, pan: -0.2 });
      return;
    }
    if (event === 'left' || event === 'right') {
      const pan = (data?.lane ?? 0) * 0.4;
      a.noise({ dur: 0.22, gain: 0.06 * base, type: 'bandpass', freq: 2600, endFreq: 900, q: 1.2, pan });
      a.tone({ freq: 1174, type: 'sine', dur: 0.08, gain: 0.045 * base, pan });
      return;
    }
    if (event === 'board') {
      [88, 83, 90, 85, 95].forEach((n, i) =>
        a.tone({ freq: midi(n), type: 'sine', dur: 0.55, gain: (0.1 - i * 0.008) * base, delay: i * 0.045, pan: i % 2 ? 0.35 : -0.35 }),
      );
      a.noise({ dur: 0.5, gain: 0.05 * base, type: 'bandpass', freq: 3600, endFreq: 7000, q: 1.6 });
      return;
    }
    if (event === 'break') {
      a.noise({ dur: 0.45, gain: 0.14 * base, type: 'highpass', freq: 2200, endFreq: 5200 });
      a.tone({ freq: 523, endFreq: 147, type: 'sine', dur: 0.36, gain: 0.11 * base });
      return;
    }
    if (event === 'jet' || event === 'go') {
      a.tone({ freq: 392, endFreq: 1174, type: 'sine', dur: 0.55, gain: 0.105 * base });
      a.tone({ freq: 587, endFreq: 1760, type: 'sine', dur: 0.65, gain: 0.05 * base, delay: 0.05 });
      a.noise({ dur: 0.7, gain: 0.055 * base, type: 'bandpass', freq: 900, endFreq: 5200, q: 1.2 });
      return;
    }
    if (event === 'endJet') {
      a.tone({ freq: 880, endFreq: 392, type: 'sine', dur: 0.36, gain: 0.085 * base });
      a.noise({ dur: 0.35, gain: 0.04 * base, type: 'bandpass', freq: 3000, endFreq: 700, q: 1.1 });
      return;
    }
    if (event === 'stumble' || event === 'bump') {
      a.tone({ freq: 659, endFreq: 294, type: 'triangle', dur: 0.34, gain: 0.13 * base });
      a.noise({ dur: 0.3, gain: 0.08 * base, type: 'lowpass', freq: 1200, endFreq: 220 });
      return;
    }
    if (event === 'beat' || event === 'skim') {
      a.tone({ freq: 1174, type: 'sine', dur: 0.1, gain: 0.07 * base, pan: 0.25 });
      a.tone({ freq: 1568, type: 'sine', dur: 0.14, gain: 0.05 * base, delay: 0.05, pan: -0.25 });
      return;
    }
    if (event === 'flower' || event === 'letter' || event === 'box' || event === 'double' || event === 'magnet' || event === 'shoes') {
      const root = event === 'flower' ? 79 : event === 'letter' ? 81 : event === 'box' ? 76 : 78;
      [0, 4, 7, 12].forEach((iv, i) =>
        a.tone({ freq: midi(root + iv), type: 'sine', dur: 0.42, gain: (0.085 - i * 0.008) * base, delay: i * 0.055, pan: i % 2 ? 0.25 : -0.25 }),
      );
      return;
    }
    if (event === 'finish') {
      [74, 78, 81, 86, 90].forEach((n, i) =>
        a.tone({ freq: midi(n), type: 'sine', dur: 0.85, gain: 0.075 * base, delay: i * 0.085, pan: i % 2 ? 0.3 : -0.3 }),
      );
    }
  },

  wonton(event, a, { data, base }) {
    const hit = (freq, dur, gain, type = 'sine', delay = 0) =>
      a.tone({ freq, endFreq: freq * 0.62, type, dur, gain: gain * base, delay });
    const click = (gain = 0.06, freq = 1800, delay = 0) =>
      a.noise({ dur: 0.035, gain: gain * base, type: 'bandpass', freq, q: 1.4, delay });
    if (event === 'coin') {
      const now = a.ctx.currentTime;
      if (now - a.lastCoinAt > 0.8) a.coinStep = 0;
      a.lastCoinAt = now;
      const step = a.coinStep++;
      const n = a.note('wonton', step);
      hit(n, 0.11, 0.13, 'triangle');
      click(0.055, 2200);
      if (step % 4 === 3) a.tone({ freq: midi(n - 12), type: 'sine', dur: 0.36, gain: 0.08 * base, delay: 0.03 });
      return;
    }
    if (event === 'up') {
      hit(156, 0.24, 0.2);
      click(0.08, 900);
      a.tone({ freq: 312, type: 'triangle', dur: 0.12, gain: 0.06 * base, delay: 0.01 });
      return;
    }
    if (event === 'down') {
      a.noise({ dur: 0.22, gain: 0.11 * base, type: 'lowpass', freq: 700, endFreq: 180 });
      hit(110, 0.2, 0.14);
      return;
    }
    if (event === 'left' || event === 'right') {
      const pan = (data?.lane ?? 0) * 0.45;
      click(0.07, 1500, 0);
      a.tone({ freq: 392, type: 'triangle', dur: 0.06, gain: 0.055 * base, pan });
      return;
    }
    if (event === 'board') {
      [110, 165, 220, 330].forEach((f, i) => a.tone({ freq: f, type: i === 0 ? 'sine' : 'triangle', dur: 1.0, gain: (0.13 - i * 0.02) * base, delay: i * 0.012 }));
      a.noise({ dur: 0.7, gain: 0.06 * base, type: 'bandpass', freq: 420, endFreq: 1600, q: 0.8 });
      hit(82, 0.4, 0.12, 'sine', 0.01);
      return;
    }
    if (event === 'break') {
      hit(98, 0.4, 0.19);
      a.noise({ dur: 0.36, gain: 0.12 * base, type: 'bandpass', freq: 900, endFreq: 300, q: 1.2 });
      click(0.08, 1300);
      return;
    }
    if (event === 'jet' || event === 'go') {
      [0, 0.11, 0.22].forEach((d, i) => hit(120 + i * 24, 0.26, 0.19 - i * 0.03, 'sine', d));
      a.noise({ dur: 0.5, gain: 0.07 * base, type: 'bandpass', freq: 500, endFreq: 2200, q: 0.8 });
      return;
    }
    if (event === 'endJet') {
      hit(130, 0.26, 0.13);
      return;
    }
    if (event === 'stumble' || event === 'bump') {
      hit(140, 0.24, 0.2);
      hit(104, 0.34, 0.18, 'sine', 0.14);
      a.noise({ dur: 0.34, gain: 0.1 * base, type: 'lowpass', freq: 900, endFreq: 200 });
      return;
    }
    if (event === 'beat' || event === 'skim') {
      click(0.09, 2400);
      a.tone({ freq: 523, type: 'triangle', dur: 0.12, gain: 0.07 * base, delay: 0.02 });
      return;
    }
    if (event === 'flower' || event === 'letter' || event === 'box' || event === 'double' || event === 'magnet' || event === 'shoes') {
      const baseNote = event === 'flower' ? 69 : event === 'letter' ? 67 : event === 'box' ? 64 : 62;
      [0, 3, 7, 10].forEach((iv, i) => hit(midi(baseNote + iv), 0.3, 0.1 - i * 0.012, 'triangle', i * 0.06));
      return;
    }
    if (event === 'finish') {
      hit(98, 0.95, 0.2);
      [62, 67, 69, 74].forEach((n, i) => hit(midi(n), 0.48, 0.085, 'triangle', i * 0.09));
    }
  },

  chacha(event, a, { data, base }) {
    if (event === 'coin') {
      const now = a.ctx.currentTime;
      if (now - a.lastCoinAt > 0.8) a.coinStep = 0;
      a.lastCoinAt = now;
      const step = a.coinStep++;
      const n = a.note('chacha', step);
      a.tone({ freq: n, type: 'triangle', dur: 0.17, gain: 0.11 * base, pan: 0.2 });
      a.tone({ freq: n * 2.01, type: 'sine', dur: 0.12, gain: 0.055 * base, pan: -0.2 });
      if (step % 3 === 2) a.noise({ dur: 0.05, gain: 0.045 * base, type: 'bandpass', freq: 5200, q: 2 });
      return;
    }
    if (event === 'up') {
      a.tone({ freq: 392, endFreq: 1046, type: 'triangle', dur: 0.22, gain: 0.11 * base });
      a.tone({ freq: 784, type: 'sine', dur: 0.1, gain: 0.04 * base, delay: 0.02 });
      return;
    }
    if (event === 'down') {
      a.noise({ dur: 0.2, gain: 0.07 * base, type: 'bandpass', freq: 2600, endFreq: 700, q: 1.1 });
      a.tone({ freq: 523, endFreq: 262, type: 'triangle', dur: 0.18, gain: 0.09 * base });
      return;
    }
    if (event === 'left' || event === 'right') {
      const pan = (data?.lane ?? 0) * 0.4;
      a.tone({ freq: 880, type: 'triangle', dur: 0.07, gain: 0.075 * base, pan });
      a.noise({ dur: 0.1, gain: 0.035 * base, type: 'highpass', freq: 3800, pan });
      return;
    }
    if (event === 'board') {
      a.noise({ dur: 0.55, gain: 0.08 * base, type: 'highpass', freq: 3200, endFreq: 6200 });
      [83, 88, 92].forEach((n, i) => a.tone({ freq: midi(n), type: 'triangle', dur: 0.34, gain: 0.11 * base, delay: i * 0.06, pan: i % 2 ? 0.28 : -0.28 }));
      a.tone({ freq: 1568, type: 'sine', dur: 0.5, gain: 0.06 * base, delay: 0.16 });
      return;
    }
    if (event === 'break') {
      a.noise({ dur: 0.42, gain: 0.13 * base, type: 'bandpass', freq: 3600, endFreq: 1400, q: 2.4 });
      [988, 1319, 784].forEach((f, i) => a.tone({ freq: f, type: 'triangle', dur: 0.18, gain: 0.085 * base, delay: i * 0.045 }));
      return;
    }
    if (event === 'jet' || event === 'go') {
      a.tone({ freq: 1046, type: 'sine', dur: 0.22, gain: 0.1 * base });
      a.tone({ freq: 1568, type: 'sine', dur: 0.34, gain: 0.095 * base, delay: 0.11 });
      a.noise({ dur: 0.36, gain: 0.045 * base, type: 'highpass', freq: 5200, delay: 0.04 });
      return;
    }
    if (event === 'endJet') {
      [81, 86].forEach((n, i) => a.tone({ freq: midi(n), type: 'triangle', dur: 0.26, gain: 0.09 * base, delay: i * 0.08 }));
      return;
    }
    if (event === 'stumble' || event === 'bump') {
      [76, 71, 67].forEach((n, i) => a.tone({ freq: midi(n), endFreq: midi(n - 5), type: 'triangle', dur: 0.22, gain: 0.11 * base, delay: i * 0.07 }));
      a.noise({ dur: 0.24, gain: 0.07 * base, type: 'bandpass', freq: 1600, endFreq: 500, q: 1.1 });
      return;
    }
    if (event === 'beat' || event === 'skim') {
      a.tone({ freq: 1568, type: 'sine', dur: 0.1, gain: 0.075 * base, pan: 0.24 });
      a.tone({ freq: 2093, type: 'sine', dur: 0.14, gain: 0.055 * base, delay: 0.045, pan: -0.24 });
      return;
    }
    if (event === 'flower' || event === 'letter' || event === 'box' || event === 'double' || event === 'magnet' || event === 'shoes') {
      const root = event === 'box' ? 84 : event === 'letter' ? 81 : event === 'flower' ? 79 : 76;
      [0, 4, 7, 12].forEach((iv, i) => a.tone({ freq: midi(root + iv), type: 'triangle', dur: 0.32, gain: (0.095 - i * 0.01) * base, delay: i * 0.05, pan: i % 2 ? 0.26 : -0.26 }));
      return;
    }
    if (event === 'finish') {
      [72, 76, 79, 84, 88, 91].forEach((n, i) => a.tone({ freq: midi(n), type: 'triangle', dur: 0.55, gain: 0.088 * base, delay: i * 0.065, pan: i % 2 ? 0.3 : -0.3 }));
    }
  },
};


// ── Signature packs for the 6 additional roster members ────────────────────
function signaturePack(cfg) {
  return (event, a, { data, base }) => {
    const now = a.ctx.currentTime;
    const scale = SCALES[cfg.id] || SCALES.melody;
    const note = (step, oct = 0) => midi(scale[((step % scale.length) + scale.length) % scale.length] + oct * 12);
    const hit = (freq, dur, gain, type, delay = 0, pan = 0, endFreq = null) =>
      a.tone({ freq, endFreq: endFreq || undefined, type, dur, gain: gain * base, delay, pan });

    if (event === 'coin') {
      if (now - a.lastCoinAt > 0.8) a.coinStep = 0;
      a.lastCoinAt = now;
      const step = a.coinStep++;
      const f = note(step);
      hit(f, cfg.coinDur || 0.18, cfg.coinGain || 0.11, cfg.wave, 0, 0.2);
      if (cfg.shimmer) hit(f * 2, 0.12, 0.036, 'sine', 0.008, -0.2);
      if (cfg.trill && step % 2 === 1) hit(note(step + 2), 0.09, 0.07, 'sine', 0.035, -0.12);
      if (cfg.bell && step % 4 === 3) hit(f * 1.5, 0.3, 0.055, 'sine', 0.02, 0.1);
      return;
    }
    if (event === 'up') {
      hit(cfg.up[0], 0.22, 0.115, cfg.wave, 0, 0, cfg.up[1]);
      a.noise({ dur: 0.2, gain: 0.04 * base, type: 'bandpass', freq: cfg.noise || 1500, endFreq: (cfg.noise || 1500) * 3, q: 1.2, pan: 0.2 });
      return;
    }
    if (event === 'down') {
      hit(cfg.down[0], 0.22, 0.1, cfg.wave, 0, 0, cfg.down[1]);
      a.noise({ dur: 0.24, gain: 0.05 * base, type: 'bandpass', freq: (cfg.noise || 1500) * 1.4, endFreq: 420, q: 1.1, pan: -0.2 });
      return;
    }
    if (event === 'left' || event === 'right') {
      const pan = (data?.lane ?? 0) * 0.42;
      a.noise({ dur: 0.16, gain: 0.045 * base, type: 'bandpass', freq: (cfg.noise || 1500) * 1.6, endFreq: 700, q: 1.2, pan });
      hit(note(0, 1), 0.07, 0.06, cfg.wave, 0, pan);
      return;
    }
    if (event === 'board') {
      cfg.board.forEach((n, i) => hit(midi(n), cfg.boardDur || 0.42, (cfg.boardGain || 0.095) - i * 0.008, i === 0 ? cfg.wave : cfg.wave2 || cfg.wave, i * 0.045, i % 2 ? 0.3 : -0.3));
      a.noise({ dur: 0.45, gain: 0.05 * base, type: 'bandpass', freq: (cfg.noise || 1500) * 2.2, endFreq: (cfg.noise || 1500) * 4.5, q: 1.3 });
      if (cfg.engine) hit(92, 0.35, 0.12, 'sawtooth', 0, 0, 150);
      return;
    }
    if (event === 'break') {
      a.noise({ dur: 0.38, gain: 0.12 * base, type: 'bandpass', freq: 2400, endFreq: 700, q: 1.6 });
      hit(midi(cfg.board[0] - 12), 0.3, 0.12, 'triangle', 0, 0, midi(cfg.board[0] - 24));
      return;
    }
    if (event === 'jet' || event === 'go') {
      hit(cfg.up[0], 0.5, 0.095, cfg.wave, 0, 0, cfg.up[1]);
      hit(cfg.up[1] * 0.75, 0.45, 0.045, cfg.wave2 || 'sine', 0.06, -0.2);
      a.noise({ dur: 0.55, gain: 0.05 * base, type: 'bandpass', freq: (cfg.noise || 1500) * 0.7, endFreq: (cfg.noise || 1500) * 3.2, q: 1.2 });
      return;
    }
    if (event === 'endJet') {
      hit(cfg.up[1] * 0.6, 0.3, 0.08, cfg.wave, 0, 0, cfg.up[0] * 0.5);
      return;
    }
    if (event === 'stumble' || event === 'bump') {
      hit(280, 0.3, 0.13, 'triangle', 0, 0, 110);
      a.noise({ dur: 0.28, gain: 0.075 * base, type: 'lowpass', freq: 1100, endFreq: 220 });
      return;
    }
    if (event === 'beat' || event === 'skim') {
      hit(midi(scale[scale.length - 1], 1), 0.1, 0.07, 'sine', 0, 0.24);
      if (cfg.trill) hit(midi(scale[scale.length - 2], 1), 0.12, 0.055, 'sine', 0.045, -0.24);
      return;
    }
    if (event === 'flower' || event === 'letter' || event === 'box' || event === 'double' || event === 'magnet' || event === 'shoes') {
      const b = cfg.collect || [0, 4, 7, 12];
      b.forEach((iv, i) => hit(midi(cfg.collectRoot + iv), 0.34, (cfg.collectGain || 0.085) - i * 0.008, i % 2 ? cfg.wave2 || cfg.wave : cfg.wave, i * 0.055, i % 2 ? 0.26 : -0.26));
      return;
    }
    if (event === 'finish') {
      cfg.finish.forEach((n, i) => hit(midi(n), 0.65, 0.075, i % 2 ? cfg.wave2 || 'sine' : cfg.wave, i * 0.075, i % 2 ? 0.3 : -0.3));
    }
  };
}

Object.assign(PACKS, {
  redvan: signaturePack({
    id: 'redvan', wave: 'square', wave2: 'triangle', shimmer: false, coinGain: 0.075, coinDur: 0.14,
    up: [330, 1320], down: [880, 220], noise: 1800, engine: true,
    board: [64, 67, 71, 74, 79], finish: [64, 67, 71, 74, 79], collectRoot: 64,
  }),
  star: signaturePack({
    id: 'star', wave: 'sine', wave2: 'triangle', shimmer: true, bell: true, coinGain: 0.1,
    up: [523, 1568], down: [1175, 330], noise: 3600,
    board: [88, 92, 95, 99, 102], boardDur: 0.5, finish: [76, 79, 83, 86, 91], collectRoot: 76,
  }),
  eggtart: signaturePack({
    id: 'eggtart', wave: 'triangle', wave2: 'sine', bell: true, coinGain: 0.12, coinDur: 0.2,
    up: [440, 880], down: [660, 247], noise: 1300,
    board: [72, 76, 79, 84], finish: [72, 76, 79, 84, 88], collectRoot: 72,
  }),
  dingding: signaturePack({
    id: 'dingding', wave: 'triangle', wave2: 'sine', bell: true, coinGain: 0.105,
    up: [660, 1320], down: [784, 294], noise: 2200,
    board: [67, 71, 74, 79, 83], finish: [67, 71, 74, 79, 83], collectRoot: 67,
  }),
  tongsu: signaturePack({
    id: 'tongsu', wave: 'sine', wave2: 'triangle', shimmer: true, coinGain: 0.11,
    up: [523, 1046], down: [698, 262], noise: 2600,
    board: [69, 74, 78, 81, 86], boardDur: 0.5, finish: [69, 74, 78, 81, 86], collectRoot: 69,
  }),
  nightingale: signaturePack({
    id: 'nightingale', wave: 'sine', wave2: 'triangle', trill: true, shimmer: true, coinGain: 0.1, coinDur: 0.16,
    up: [880, 1760], down: [988, 392], noise: 4200,
    board: [74, 78, 81, 86, 90], finish: [74, 79, 83, 86, 90], collectRoot: 74,
  }),
});
