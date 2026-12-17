// Lightweight 2D facial-animation controller for the custom-modeled riders.
// Each custom head carries a static paint texture that is swapped between
// eight pre-rendered states (neutral / half-blink / blink / gaze left / gaze
// right / talk1 / talk2 / happy) using cloned Three.js textures, so the face
// can blink, look around, move its mouth while a voice line plays and react
// to events — without any rig or shader changes.

export const FACE_STATES = ['neutral', 'half', 'closed', 'left', 'right', 'talk1', 'talk2', 'happy'];

const rand = (a, b) => a + Math.random() * (b - a);

export class FaceAnimator {
  constructor(id, material, textures, baseTexture) {
    this.id = id;
    this.material = material;
    this.textures = textures;
    this.baseTexture = baseTexture || null;
    this.state = '';
    this.talkUntil = 0;
    this.reactUntil = 0;
    this.blinkAt = 0;
    this.nextBlink = performance.now() + rand(900, 2200);
    this.gaze = 'neutral';
    this.gazeUntil = 0;
    this.nextGaze = performance.now() + rand(1400, 2800);
    this._talkStart = 0;
  }

  static async create(id, material) {
    const base = material && material.map ? material.map : null;
    const load = (url) =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`face image failed: ${url}`));
        img.src = url;
      });
    const urls = FACE_STATES.map((name) => new URL(`assets/face-${id}-${name}.png`, document.baseURI).href);
    const images = await Promise.all(urls.map(load));
    const TexCtor = base && base.constructor ? base.constructor : null;
    const textures = {};
    FACE_STATES.forEach((name, i) => {
      let tex = null;
      if (TexCtor) {
        try {
          tex = new TexCtor(images[i]);
        } catch {
          tex = null;
        }
      }
      if (!tex && base) {
        tex = base.clone();
        tex.image = images[i];
      }
      if (!tex) return;
      if (base) {
        tex.flipY = base.flipY;
        tex.colorSpace = base.colorSpace;
        tex.wrapS = base.wrapS;
        tex.wrapT = base.wrapT;
        tex.minFilter = base.minFilter;
        tex.magFilter = base.magFilter;
        tex.generateMipmaps = base.generateMipmaps;
        tex.anisotropy = base.anisotropy;
      } else {
        tex.flipY = false;
      }
      tex.needsUpdate = true;
      textures[name] = tex;
    });
    const fx = new FaceAnimator(id, material, textures, base);
    if (textures.neutral) fx.setState('neutral', true);
    return fx;
  }

  setState(name, force = false) {
    if (!force && name === this.state) return;
    const tex = this.textures[name];
    if (!tex || !this.material) return;
    this.state = name;
    this.material.map = tex;
  }

  isTalking(now) {
    return now < this.talkUntil;
  }

  // Called when a voice line or interaction sound starts.
  onEvent(event, ms = 2600) {
    const now = performance.now();
    if (!this.isTalking(now)) this._talkStart = now;
    this.talkUntil = Math.max(this.talkUntil, now + Math.max(600, ms * 0.82));
    if (event === 'poke' || event === 'finish' || event === 'egg' || event === 'board') {
      this.reactUntil = Math.max(this.reactUntil, now + Math.max(900, ms));
    }
  }

  update(now = performance.now()) {
    const talking = this.isTalking(now);
    if (!talking && now >= this.nextBlink && this.blinkAt === 0) {
      this.blinkAt = now;
      this.nextBlink = now + rand(2400, 5800);
    }
    if (!talking && now >= this.nextGaze) {
      const r = Math.random();
      this.gaze = r < 0.42 ? 'left' : r < 0.84 ? 'right' : 'neutral';
      this.gazeUntil = now + rand(900, 1700);
      this.nextGaze = this.gazeUntil + rand(1400, 3200);
    }
    let state = 'neutral';
    if (talking) {
      const phase = Math.floor((now - this._talkStart) / 115);
      const seq = [1, 2, 1, 0];
      const p = seq[phase % seq.length];
      state = p === 1 ? 'talk1' : p === 2 ? 'talk2' : 'neutral';
    } else if (now < this.reactUntil) {
      state = 'happy';
    } else if (this.blinkAt) {
      const dt = now - this.blinkAt;
      if (dt < 55) state = 'half';
      else if (dt < 180) state = 'closed';
      else if (dt < 240) state = 'half';
      else {
        this.blinkAt = 0;
        state = now < this.gazeUntil ? this.gaze : 'neutral';
      }
    } else if (now < this.gazeUntil) {
      state = this.gaze;
    }
    this.setState(state);
  }
}
