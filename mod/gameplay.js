// Gameplay extension: character rigs, passives, double-tap board, egg pickups.
// Everything hooks through the small window.__MM bridge; the golden bundle is
// never edited beyond the appended bridge line.

import { CHARACTERS, CHARACTER_BY_ID, EGG_TYPES, hashString, seededRandom } from './content.js';

const JET_TOTAL = 9.6;
const CO = 1.81;
const VI = 2.09;
const GI = 37;
const LANE = 3.05;

export class GameplayExtension {
  constructor(mm, store, audio, hooks = {}) {
    this.mm = mm;
    this.store = store;
    this.audio = audio;
    this.hooks = hooks;
    this.rigIndexById = {};
    this.eggs = [];
    this.runBonus = { eggs: 0, eggBonus: 0, flowerExtra: 0, boxExtra: 0, coinExtra: 0, eggsTaken: [] };
    this.lastTap = { t: 0, x: 0, y: 0 };
    this.ready = false;
    this._raf = this.frame.bind(this);
  }

  async init() {
    const { view, run } = this.mm;
    await view.hero.ready;
    await this.loadRigs();
    this.installRunHooks();
    this.installFinishHook();
    this.installDoubleTap();
    this.installEnforceHook();
    this.applyCharacter(this.store.getCharacter(), { silent: true });
    this.ready = true;
    requestAnimationFrame(this._raf);
  }

  async loadRigs() {
    const { GLTFLoader, Rig, HeroScale, view } = this.mm;
    const hero = view.hero;
    const defs = CHARACTERS.filter((c) => c.glb);
    if (!GLTFLoader || !Rig) return;
    try {
      const loader = new GLTFLoader();
      const loaded = await Promise.all(defs.map((c) => loader.loadAsync(new URL(c.glb, document.baseURI).href)));
      for (let i = 0; i < defs.length; i++) {
        const def = defs[i];
        const gltf = loaded[i];
        const scene = gltf.scene;
        let mesh = scene.getObjectByName('MelodyOriginal');
        if (!mesh) {
          scene.traverse((o) => {
            if (!mesh && o.isSkinnedMesh) mesh = o;
          });
        }
        if (!mesh) throw new Error(`No skinned mesh in ${def.glb}`);
        scene.name = `MelodyOriginal-${def.id}`;
        mesh.frustumCulled = false;
        await hero.outfit.fit(mesh.material, def.expr);
        scene.scale.setScalar(HeroScale);
        scene.visible = false;
        hero.root.add(scene);
        const dance = new Rig(scene, hero.motion);
        dance.pose(0);
        hero.rigs.push({ model: scene, dance });
        this.rigIndexById[def.id] = hero.rigs.length - 1;
      }
    } catch (err) {
      console.warn('[mod] character rigs failed to load; keeping Melody rigs.', err);
    }
  }

  rigIndexFor(id) {
    if (id === 'melody') return this.mm.profile.data.look === 1 ? 1 : 0;
    return this.rigIndexById[id] ?? null;
  }

  applyCharacter(id, { silent = false } = {}) {
    if (!CHARACTER_BY_ID[id]) id = 'melody';
    const char = CHARACTER_BY_ID[id];
    this.activeId = id;
    this.store.setCharacter(id);
    this.audio.setCharacter(id);
    this.applyThemeVars(char);
    document.documentElement.dataset.modCharacter = id;
    document.body.dataset.modCharacter = id;
    this.enforceRig(true);
    if (!silent) this.hooks.onCharacterChanged?.(char);
  }

  applyThemeVars(char) {
    const root = document.documentElement;
    root.style.setProperty('--cyan', char.theme.cyan);
    root.style.setProperty('--gold', char.theme.gold);
    root.style.setProperty('--magenta', char.theme.magenta);
    root.style.setProperty('--mod-accent', char.accent);
  }

  enforceRig(force = false) {
    const { view, ui, profile } = this.mm;
    const hero = view.hero;
    const current = ui.current || '';
    if (!force && (hero.trial || current === 'look' || current === 'photo')) return;
    const id = this.activeId || 'melody';
    const target = this.rigIndexFor(id);
    if (target == null || !hero.rigs[target]) return;
    if (hero.selection === target) return;
    try {
      hero.change(target);
    } catch (err) {
      console.warn('[mod] rig switch failed', err);
    }
  }

  activeChar() {
    return CHARACTER_BY_ID[this.activeId || this.store.getCharacter()] || CHARACTER_BY_ID.melody;
  }

  // ---- Hooks -------------------------------------------------------------
  installEnforceHook() {
    const { ui, view, run } = this.mm;
    // W3 doesn't touch real prototypes; instance methods can be wrapped safely.
    const origEquip = ui.equip?.bind(ui);
    if (origEquip) {
      ui.equip = () => {
        origEquip();
        this.enforceRig(true);
      };
    }
    const hero = view.hero;
    const origChange = hero.change?.bind(hero);
    if (origChange) {
      hero.change = (idx) => {
        const current = ui.current || '';
        // Wardrobe previews switch the real model; everything else should
        // keep the active roster character visible.
        if (this.activeId && this.activeId !== 'melody' && current !== 'look' && current !== 'photo' && !hero.trial) {
          const target = this.rigIndexFor(this.activeId);
          if (target != null && hero.rigs[target]) idx = target;
        }
        return origChange(idx);
      };
    }
    void run;
  }

  installRunHooks() {
    const { run } = this.mm;
    const self = this;
    const origCue = run.cue;
    run.cue = (event, data) => {
      this.beforeCue(event, data);
      this.hooks.onCue?.(event, data, run);
      origCue(event, data);
    };

    const origReset = run.reset.bind(run);
    run.reset = (mode, ...args) => {
      const result = origReset(mode, ...args);
      if (mode === 'intro') this.planEggs();
      else if (mode === 'menu') this.eggs = [];
      return result;
    };

    // Custom fly(): identical to the original for Melody, with a smooth
    // 1.8s stretch of both envelopes when 月白 is flying.
    const mm = this.mm;
    const smooth = mm.smooth;
    const lerp = mm.lerp;
    run.fly = function fly(t) {
      const bonus = self.activeId === 'moonwing' ? 1.8 : 0;
      const total = JET_TOTAL + bonus;
      const e = this.power.jet;
      const stretch = total / JET_TOTAL;
      const s = smooth(0, CO * stretch, total - e);
      const o = smooth(0, VI * stretch, e);
      this.flightMix = s * o;
      this.climb = 4 * (s * (1 - s) - o * (1 - o));
      this.y = lerp(this.jetOrigin, GI, s) * o + Math.sin(this.time * 3) * 0.18 * this.flightMix;
      this.ground = this.vy = 0;
      if (e <= t) {
        this.y = this.flightMix = this.climb = 0;
        this.landing = 1;
        this.invincible = 0.86;
        this.cue('endJet');
      }
    };
  }

  beforeCue(event, data) {
    const { run } = this.mm;
    const char = this.activeId || 'melody';
    if (char === 'wonton') {
      if (event === 'board' && run.mode === 'play') {
        run.shield = Math.max(run.shield || 0, 22);
        this.runBonus.shieldExtended = true;
      } else if (event === 'break') {
        run.cooldown = Math.max(0, (run.cooldown || 0) - 2);
        run.coolingTime = 8;
      } else if (event === 'endBoard') {
        run.cooldown = Math.max(0, (run.cooldown || 0) - 2);
        run.coolingTime = 6;
      }
    }
    if (char === 'moonwing' && event === 'jet' && run.power) {
      // Core has already set power.jet = 9.6 and built the 9.6s coin chain;
      // custom fly() stretches both envelopes over the extra 1.8 seconds.
      run.power.jet = JET_TOTAL + 1.8;
    }
    if (char === 'chacha' && event === 'coin' && data && data.kind === 'coin') {
      this.runBonus.coinCount = (this.runBonus.coinCount || 0) + 1;
      if (this.runBonus.coinCount % 10 === 0) {
        run.coins += 1;
        this.runBonus.coinExtra += 1;
      }
    }
  }

  installDoubleTap() {
    const canvas = document.getElementById('world');
    if (!canvas) return;
    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.target !== canvas) return;
        const { run } = this.mm;
        if (run.mode !== 'play' || run.paused) return;
        const now = performance.now();
        const last = this.lastTap;
        if (now - last.t < 330 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 28) {
          last.t = 0;
          // Double tap / double click = board. The game itself decides whether
          // the shield is ready (caches pendingBoard while cooling down).
          run.action('board');
          this.audio.ui('confirm');
          this.hooks.onDoubleTapBoard?.();
        } else {
          this.lastTap = { t: now, x: e.clientX, y: e.clientY };
        }
      },
      true,
    );
  }

  installFinishHook() {
    const { profile } = this.mm;
    const self = this;
    const origFinish = profile.finish.bind(profile);
    profile.finish = (run) => {
      const res = origFinish(run);
      const char = this.activeChar();
      const extra = { flower: 0, box: 0, egg: self.runBonus.eggs || 0, total: 0 };

      if (char.id === 'melody') {
        extra.flower = Math.max(0, Math.floor(run.flowers || 0)) * 5;
      } else if (char.id === 'chacha') {
        // +15% on every mystery box (rounded to whole coins).
        const boosted = (res.boxes || []).map((v) => {
          const add = Math.round(v * 0.15);
          extra.box += add;
          return v + add;
        });
        res.boxes = boosted;
      }

      // Egg bonuses apply to every character; 茶茶 gets +50% on each cup.
      const eggBonus = self.runBonus.eggBonus || 0;
      let eggTotal = eggBonus;
      if (char.id === 'chacha' && eggBonus > 0) eggTotal = Math.round(eggBonus * 1.5);
      extra.egg = eggTotal;
      extra.total = extra.flower + extra.box + extra.egg;

      if (extra.total > 0) {
        res.bonus = (res.bonus || 0) + extra.total;
        profile.data.balance = (profile.data.balance || 0) + extra.total;
        profile.save();
      }

      const summary = {
        character: char.id,
        characterName: char.name,
        score: res.score,
        meters: res.meters,
        coins: res.coins,
        rawBonus: res.bonus,
        modBonus: { ...extra, coinExtra: self.runBonus.coinExtra || 0 },
        boxes: res.boxes,
        flowers: res.flowers,
        newBest: res.newBest,
        tickets: res.tickets,
        date: new Date().toISOString(),
        week: self.store.weekKey,
      };
      res.mod = summary;

      self.store.recordMastery(char.id, res.meters);
      const rec = self.store.recordRun({
        character: char.id,
        board: profile.data.board,
        flight: profile.data.flight,
        score: res.score,
        meters: res.meters,
        coins: res.coins,
        bonus: res.bonus,
        modBonus: extra.total,
      });
      summary.leaderboardId = rec.id;
      self.store.setLastResult(summary);
      self.hooks.onRunFinished?.(summary, res, run);
      return res;
    };
  }

  // ---- Eggs --------------------------------------------------------------
  planEggs() {
    const { run, profile } = this.mm;
    const char = this.activeId || 'melody';
    const seedBase = ((profile.data.races || 0) + 1) * 131 + hashString(char) + ((Date.now() / 600000) | 0);
    const rng = seededRandom(seedBase);
    this.eggs = [
      { id: 'lemon-0', type: 'lemon', s: 132 + Math.floor(rng() * 44), lane: 0, laneLocked: false, taken: false, missed: false },
      { id: 'latte-0', type: 'latte', s: 338 + Math.floor(rng() * 56), lane: 0, laneLocked: false, taken: false, missed: false },
    ];
    if (char === 'chacha') {
      this.eggs.push({
        id: 'bonus-0',
        type: rng() > 0.5 ? 'latte' : 'lemon',
        s: 572 + Math.floor(rng() * 58),
        lane: 0,
        laneLocked: false,
        taken: false,
        missed: false,
      });
    }
    this.runBonus = { eggs: 0, eggBonus: 0, flowerExtra: 0, boxExtra: 0, coinExtra: 0, coinCount: 0, eggsTaken: [], shieldExtended: false };
    void run;
  }

  chooseEggLane(egg) {
    const { run } = this.mm;
    const near = [-1, 0, 1];
    // Prefer a coin trail lane near this distance.
    const coin = run.route.items.find((it) => it.kind === 'coin' && !it.got && Math.abs(it.s - egg.s) < 12);
    if (coin && near.includes(coin.lane)) return coin.lane;
    // Otherwise pick a lane without an overlapping obstacle.
    const blocked = new Set();
    for (const b of run.route.blocks) {
      if (b.broken) continue;
      const len = b.kind === 'ramp' ? 10.6 : b.kind === 'train' ? 19.2 : b.kind === 'tram' ? 10.4 : b.kind === 'bus' ? 11.3 : 5;
      if (b.s - 6 < egg.s && b.s + len + 6 > egg.s) blocked.add(b.lane);
    }
    const free = near.filter((l) => !blocked.has(l));
    if (free.includes(0)) return 0;
    if (free.length) return free[Math.floor(seededRandom(egg.s * 77)() * free.length)];
    return 0;
  }

  collectEgg(egg) {
    const { run } = this.mm;
    const type = EGG_TYPES[egg.type];
    egg.taken = true;
    const bonus = type.coins;
    this.runBonus.eggs += 1;
    this.runBonus.eggBonus += bonus;
    this.runBonus.eggsTaken.push(egg.type);
    this.store.addEgg(egg.type, 1);
    this.audio.special?.('egg', egg.type);
    this.hooks.onEgg?.(egg, bonus, type, run);
  }

  updateEggs() {
    const { run } = this.mm;
    if (!this.eggs.length) return;
    if (run.mode !== 'play' && run.mode !== 'intro') return;
    for (const egg of this.eggs) {
      if (egg.taken || egg.missed) continue;
      const rel = egg.s - run.distance;
      if (!egg.laneLocked && rel < 82) {
        egg.lane = this.chooseEggLane(egg);
        egg.laneLocked = true;
      }
      if (rel < -2) {
        egg.missed = true;
        continue;
      }
      if (run.mode !== 'play' || run.paused) continue;
      if (
        Math.abs(rel) < 1.2 &&
        Math.abs(egg.lane * LANE - run.x) < 1.15 &&
        run.y - run.ground < 3.4
      ) {
        this.collectEgg(egg);
      }
    }
  }

  // ---- Frame -------------------------------------------------------------
  frame() {
    requestAnimationFrame(this._raf);
    if (!this.ready) return;
    const { run } = this.mm;
    this.enforceRig(false);
    this.updateEggs();

    // 月白: extended aerial pickup magnet on sky coins.
    if (this.activeId === 'moonwing' && run.mode === 'play' && !run.paused && run.sky) {
      for (const it of run.route.items) {
        if (it.got || it.kind !== 'coin' || !it.skyCoin) continue;
        const ds = it.s - run.distance;
        if (ds < -0.5 || ds > 2.4) continue;
        if (Math.abs(it.lane * LANE - run.x) > 3.3) continue;
        if (Math.abs(it.y - run.y) > 3.2) continue;
        run.collect(it);
      }
    }
    this.audio.frame();
  }
}
