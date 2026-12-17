// Gameplay extension: lazy character rigs, character/board/aircraft passives,
// double-tap board, collectible eggs, finish settlement + shared-board submit.

import {
  BOARD_BY_ID,
  CHARACTERS,
  CHARACTER_BY_ID,
  EGG_ORDER,
  EGG_TYPES,
  FLIGHT_BY_ID,
  hashString,
  seededRandom,
} from './content.js';
import { FaceAnimator } from './facefx.js';

const JET_TOTAL = 9.6;
const CO = 1.81;
const VI = 2.09;
const GI = 37;
const LANE = 3.05;

export class GameplayExtension {
  constructor(mm, store, audio, online, hooks = {}) {
    this.mm = mm;
    this.store = store;
    this.audio = audio;
    this.online = online;
    this.hooks = hooks;
    this.rigIndexById = {};
    this._loading = {};
    this.rigFaceFx = {};
    this.activeFaceFx = null;
    this.eggs = [];
    this.lastCoreBoard = null;
    this.lastCoreFlight = null;
    this.runBonus = this.freshRunBonus();
    this.lastTap = { t: 0, x: 0, y: 0 };
    this.pkSeed = null;
    this.pkCode = null;
    this.ready = false;
    this._raf = this.frame.bind(this);
  }

  freshRunBonus() {
    return {
      eggs: 0,
      eggBonus: 0,
      coinExtra: 0,
      coinCount: 0,
      rates: {},
      eggsTaken: [],
    };
  }

  async init() {
    const { view } = this.mm;
    await view.hero.ready;
    this.lastCoreBoard = this.mm.profile.data.board;
    this.lastCoreFlight = this.mm.profile.data.flight;
    this.installRunHooks();
    this.installFinishHook();
    this.installDoubleTap();
    this.installEnforceHook();
    await this.applyCharacter(this.store.getCharacter(), { silent: true });
    this.ready = true;
    requestAnimationFrame(this._raf);
  }

  // PK mode: force the route RNG seed so both racers get the same map.
  setPkSeed(seed, code) {
    this.pkSeed = Number.isFinite(seed) ? seed >>> 0 : null;
    this.pkCode = code || null;
  }

  clearPkSeed() {
    this.pkSeed = null;
    this.pkCode = null;
  }

  // ── Roster rigs (loaded on demand) ────────────────────────────────────────
  async ensureRig(id) {
    const def = CHARACTER_BY_ID[id];
    if (!def || !def.glb || id === 'melody') return null;
    if (this.rigIndexById[id] != null) return this.rigIndexById[id];
    if (this._loading[id]) return this._loading[id];
    const { GLTFLoader, Rig, HeroScale, view } = this.mm;
    const hero = view.hero;
    const job = (async () => {
      const gltf = await new GLTFLoader().loadAsync(new URL(def.glb, document.baseURI).href);
      const scene = gltf.scene;
      let mesh = scene.getObjectByName('MelodyOriginal');
      let faceMat = null;
      scene.traverse((o) => {
        if (!o.isMesh) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m && !faceMat && /^face[_-]/i.test(String(m.name || ''))) faceMat = m;
        }
      });
      const skinned = [];
      scene.traverse((o) => {
        if (o.isSkinnedMesh) skinned.push(o);
      });
      const fabricMesh = skinned.find((o) => {
        const at = o.geometry && o.geometry.attributes;
        return !!(at && (at._fabric || at._FABRIC));
      }) || null;
      if (def.custom && fabricMesh && skinned.length === 1) {
        // Hybrid character built directly on the original hand-sculpted
        // Melody/BlueRose rig: keeps _FABRIC + the original face shader
        // pipeline (portrait expression map, blink, glance, reactions).
        mesh = fabricMesh;
        mesh.frustumCulled = false;
        await hero.outfit.fit(mesh.material, def.expr ?? 0);
        if (def.expression) await this.applyExpressionOverride(mesh.material, def.expression);
      } else if (def.custom) {
        // Newly modeled Blender character (or a custom body with an original
        // sculpted head merged in): multi-material glTF → a group of
        // SkinnedMesh primitives with standard PBR materials. The engine's
        // contact probe expects an object named 'MelodyOriginal' with
        // geometry + skinIndex, so promote the primitive containing the
        // lowest vertices (shoe soles) to that name.
        if (!skinned.length) throw new Error(`No skinned mesh in ${def.glb}`);
        for (const sm of skinned) {
          if (!sm.geometry.boundingBox) sm.geometry.computeBoundingBox();
          sm.frustumCulled = false;
        }
        skinned.sort((a, b) => {
          const dy = a.geometry.boundingBox.min.y - b.geometry.boundingBox.min.y;
          if (Math.abs(dy) > 1e-4) return dy;
          return b.geometry.attributes.position.count - a.geometry.attributes.position.count;
        });
        const pick = skinned[0];
        if (scene.getObjectByName('MelodyOriginal') && scene.getObjectByName('MelodyOriginal') !== pick) {
          scene.getObjectByName('MelodyOriginal').name = 'MelodyOriginalGroup';
        }
        pick.name = 'MelodyOriginal';
        mesh = pick;
        if (fabricMesh) {
          await hero.outfit.fit(fabricMesh.material, def.expr ?? 0);
          if (def.expression) await this.applyExpressionOverride(fabricMesh.material, def.expression);
        }
      } else {
        if (!mesh) {
          scene.traverse((o) => {
            if (!mesh && o.isSkinnedMesh) mesh = o;
          });
        }
        if (!mesh) throw new Error(`No skinned mesh in ${def.glb}`);
        mesh.frustumCulled = false;
        await hero.outfit.fit(mesh.material, def.expr);
      }
      scene.name = `MelodyOriginal-${def.id}`;
      scene.scale.setScalar(HeroScale);
      scene.visible = false;
      hero.root.add(scene);
      const dance = new Rig(scene, hero.motion);
      dance.pose(0);
      const entry = { model: scene, dance, faceFx: null };
      if (def.custom && !fabricMesh && faceMat) {
        try {
          const fx = await FaceAnimator.create(id, faceMat);
          entry.faceFx = fx;
          this.rigFaceFx[id] = fx;
        } catch (err) {
          console.warn('[mod] face animation load failed', id, err);
        }
      }
      hero.rigs.push(entry);
      const idx = hero.rigs.length - 1;
      this.rigIndexById[id] = idx;
      if (this.activeId === id) {
        this.activeFaceFx = entry.faceFx || null;
        this.enforceRig(true);
      }
      return idx;
    })().finally(() => {
      delete this._loading[id];
    });
    this._loading[id] = job;
    return job;
  }

  async applyExpressionOverride(material, url) {
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => reject(new Error(`expression map failed: ${url}`));
      im.src = new URL(url, document.baseURI).href;
    });
    const prev = material.onBeforeCompile;
    let tex = null;
    material.onBeforeCompile = function (shader, renderer) {
      if (typeof prev === 'function') prev.call(this, shader, renderer);
      const slot = shader.uniforms && shader.uniforms.expressionMap;
      const orig = slot && slot.value;
      if (!orig) return;
      if (!tex) {
        tex = new orig.constructor(img);
        tex.flipY = orig.flipY;
        tex.colorSpace = orig.colorSpace;
        tex.wrapS = orig.wrapS;
        tex.wrapT = orig.wrapT;
        tex.minFilter = orig.minFilter;
        tex.magFilter = orig.magFilter;
        tex.anisotropy = orig.anisotropy || 4;
        tex.needsUpdate = true;
      }
      slot.value = tex;
    };
    material.needsUpdate = true;
  }

  rigIndexFor(id) {
    if (id === 'melody') return this.mm.profile.data.look === 1 ? 1 : 0;
    return this.rigIndexById[id] ?? null;
  }

  async applyCharacter(id, { silent = false } = {}) {
    if (!CHARACTER_BY_ID[id]) id = 'melody';
    const char = CHARACTER_BY_ID[id];
    this.activeId = id;
    this.store.setCharacter(id);
    this.audio.setCharacter(id);
    this.applyThemeVars(char);
    document.documentElement.dataset.modCharacter = id;
    document.body.dataset.modCharacter = id;
    this.enforceRig(true);
    const hero = this.mm.view.hero;
    if (char.glb) {
      try {
        await this.ensureRig(id);
      } catch (err) {
        console.warn('[mod] rig load failed', id, err);
        this.hooks.onRigError?.(id, err);
      }
      this.enforceRig(true);
    }
    const activeIdx = this.rigIndexFor(id);
    const activeEntry = activeIdx != null ? hero?.rigs?.[activeIdx] : null;
    this.activeFaceFx = activeEntry?.faceFx || (id !== 'melody' ? this.rigFaceFx[id] || null : null);
    if (!silent) this.hooks.onCharacterChanged?.(char);
    return char;
  }

  applyThemeVars(char) {
    const root = document.documentElement;
    root.style.setProperty('--cyan', char.theme.cyan);
    root.style.setProperty('--gold', char.theme.gold);
    root.style.setProperty('--magenta', char.theme.magenta);
    root.style.setProperty('--mod-accent', char.accent);
  }

  enforceRig(force = false) {
    const { view, ui } = this.mm;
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

  // React the active rider's painted face to a voice line / interaction event.
  faceEvent(event, ms = 2600) {
    this.activeFaceFx?.onEvent(event, ms);
  }

  faceState() {
    return this.activeFaceFx ? this.activeFaceFx.state : null;
  }

  activeBoard() {
    return BOARD_BY_ID[this.store.getBoardId()] || BOARD_BY_ID.core0;
  }

  activeFlight() {
    return FLIGHT_BY_ID[this.store.getFlightId()] || FLIGHT_BY_ID.core0;
  }

  combined() {
    const c = this.activeChar().effects || {};
    const b = this.activeBoard().attrs || {};
    const f = this.activeFlight().attrs || {};
    const up = (id) => this.store.upgradeEffect?.(id) || 0;
    return {
      char: c,
      board: b,
      flight: f,
      shieldBonus: (c.shieldBonus || 0) + (b.shield || 0) + up('shield'),
      cooldownDelta: (c.cooldownDelta || 0) + (b.cooldown || 0),
      jetBonus: (c.jetBonus || 0) + (b.jetBonus || 0) + (f.jetBonus || 0) + up('jet'),
      skyBase: f.skyRadius || 0,
      skyMult: c.skyMult || 1,
      landInvincible: f.landInvincible || 0,
      settlePct: (b.settlePct || 0) + (f.settlePct || 0),
      magnetBonus: (c.magnetBonus || 0) + up('magnet'),
      doubleBonus: (c.doubleBonus || 0) + up('double'),
      shoesBonus: (c.shoesBonus || 0) + up('shoes'),
      flowerBonus: c.flowerBonus || 0,
      boxBoostPct: c.boxBoostPct || 0,
      extraEgg: c.extraEgg || 0,
      eggMult: c.eggMult || 1,
      stumbleGuard: c.stumbleGuard || 1,
      beatBonus: c.beatBonus || 0,
      coinRates: [
        ...(c.coinRate ? [{ key: 'char', n: c.coinRate }] : []),
        ...(b.coinRate ? [{ key: 'board', n: b.coinRate }] : []),
      ],
    };
  }

  // ── Equipment application ─────────────────────────────────────────────────
  applyBoard(id) {
    const b = BOARD_BY_ID[id];
    if (!b) return false;
    this.store.setBoardId(id);
    const p = this.mm.profile.data;
    this.lastCoreBoard = b.base;
    p.board = b.base;
    this.mm.profile.save();
    try {
      this.mm.view.gear.select(b.base);
      this.mm.ui.boardIcon?.();
    } catch (err) {
      console.warn('[mod] board apply failed', err);
    }
    return true;
  }

  applyFlight(id) {
    const f = FLIGHT_BY_ID[id];
    if (!f) return false;
    this.store.setFlightId(id);
    const p = this.mm.profile.data;
    this.lastCoreFlight = f.base;
    p.flight = f.base;
    this.mm.profile.save();
    try {
      this.mm.view.gear.flight = f.base;
    } catch (err) {
      console.warn('[mod] flight apply failed', err);
    }
    return true;
  }

  // Keep equipment in sync when the player changes the core 滑板工房 / 飞行 page.
  syncCoreEquipment() {
    const p = this.mm.profile?.data;
    if (!p) return;
    if (p.board !== this.lastCoreBoard) {
      this.lastCoreBoard = p.board;
      const id = `core${p.board}`;
      if (BOARD_BY_ID[id]) {
        this.store.setBoardId(id);
        this.hooks.onEquipmentChanged?.('board', id);
      }
    }
    if (p.flight !== this.lastCoreFlight) {
      this.lastCoreFlight = p.flight;
      const id = `core${p.flight}`;
      if (FLIGHT_BY_ID[id]) {
        this.store.setFlightId(id);
        this.hooks.onEquipmentChanged?.('flight', id);
      }
    }
  }

  // ── Hooks ─────────────────────────────────────────────────────────────────
  installEnforceHook() {
    const { ui, view, run } = this.mm;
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
      if (mode === 'intro' && this.pkSeed != null) {
        try {
          // origReset built a randomly seeded route; rebuild with PK seed.
          run.route.reset(this.pkSeed, args[1] ?? 0);
        } catch {
          /* ignore */
        }
      }
      if (mode === 'intro') {
        this.runBonus = this.freshRunBonus();
        this.planEggs();
        if (this.combined().board.startBoard) {
          try {
            run.action('board');
          } catch (err) {
            console.warn('[mod] start board failed', err);
          }
        }
      } else if (mode === 'menu') {
        this.eggs = [];
      }
      return result;
    };

    // Flight law with combined character + board + aircraft duration.
    const mm = this.mm;
    const smooth = mm.smooth;
    const lerp = mm.lerp;
    run.fly = function fly(t) {
      const total = JET_TOTAL + self.combined().jetBonus;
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
    const eff = this.combined();

    if (event === 'jet' && run.power) {
      run.power.jet = JET_TOTAL + eff.jetBonus;
      return;
    }
    if ((event === 'magnet' || event === 'double' || event === 'shoes') && run.power) {
      const extra = event === 'magnet' ? eff.magnetBonus : event === 'double' ? eff.doubleBonus : eff.shoesBonus;
      if (extra) run.power[event] = (run.power[event] || 0) + extra;
      return;
    }
    if (event === 'board' && run.mode === 'play') {
      run.shield = Math.max(run.shield || 0, 18 + eff.shieldBonus);
      return;
    }
    if (event === 'break' || event === 'endBoard') {
      const base = event === 'break' ? 10 : 8;
      const cd = Math.max(0.5, base + eff.cooldownDelta);
      run.cooldown = cd;
      run.coolingTime = cd;
      return;
    }
    if (event === 'endJet') {
      if (eff.landInvincible > 0) run.invincible = Math.max(run.invincible || 0, 0.86 + eff.landInvincible);
      return;
    }
    if (event === 'stumble') {
      if (eff.stumbleGuard < 1 && run.stumble > 0) run.stumble *= eff.stumbleGuard;
      return;
    }
    if (event === 'beat' || event === 'skim') {
      if (eff.beatBonus > 0) run.score += eff.beatBonus * (run.multiplier || 1);
      return;
    }
    if (event === 'coin' && data && data.kind === 'coin') {
      this.runBonus.coinCount += 1;
      for (const r of eff.coinRates) {
        const k = `rate_${r.key}_${r.n}`;
        this.runBonus.rates[k] = (this.runBonus.rates[k] || 0) + 1;
        if (this.runBonus.rates[k] % r.n === 0) {
          run.coins += 1;
          this.runBonus.coinExtra += 1;
        }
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
      const board = this.activeBoard();
      const flight = this.activeFlight();
      const eff = this.combined();
      const extra = { flower: 0, box: 0, egg: 0, settle: 0, total: 0 };
      const rawBoxes = [...(res.boxes || [])];

      if (eff.flowerBonus > 0) {
        extra.flower = Math.max(0, Math.floor(run.flowers || 0)) * eff.flowerBonus;
      }
      if (eff.boxBoostPct > 0) {
        res.boxes = rawBoxes.map((v) => {
          const add = Math.round(v * eff.boxBoostPct);
          extra.box += add;
          return v + add;
        });
      }
      const eggBase = self.runBonus.eggBonus || 0;
      extra.egg = eggBase > 0 ? Math.round(eggBase * (eff.eggMult || 1)) : 0;
      if (eff.settlePct > 0) extra.settle = Math.round((res.coins || 0) * eff.settlePct);
      extra.total = extra.flower + extra.box + extra.egg + extra.settle;

      if (extra.total > 0) {
        res.bonus = (res.bonus || 0) + extra.total;
        profile.data.balance = (profile.data.balance || 0) + extra.total;
        profile.save();
      }

      const runId = `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const summary = {
        runId,
        character: char.id,
        characterName: char.name,
        board: board.id,
        boardName: board.name,
        flight: flight.id,
        flightName: flight.name,
        score: res.score,
        meters: res.meters,
        coins: res.coins,
        rawBonus: res.bonus,
        modBonus: { ...extra, coinExtra: self.runBonus.coinExtra || 0 },
        boxes: res.boxes,
        rawBoxes,
        flowers: res.flowers,
        newBest: res.newBest,
        tickets: res.tickets,
        date: new Date().toISOString(),
        week: self.store.weekKey,
      };
      res.mod = summary;

      self.store.recordMastery(char.id, res.meters);
      const localRec = self.store.recordRunLocal({
        runId,
        character: char.id,
        board: board.id,
        flight: flight.id,
        score: res.score,
        meters: res.meters,
        coins: res.coins,
        bonus: res.bonus,
        modBonus: extra.total,
      });
      summary.leaderboardId = localRec.runId;
      self.store.setLastResult(summary);

      // Shared leaderboard submit (fire & forget; queued locally on network error).
      self.online
        ?.submitRun({
          runId,
          character: char.id,
          board: board.id,
          flight: flight.id,
          score: res.score,
          meters: res.meters,
          coins: res.coins,
          bonus: res.bonus,
        })
        .then((r) => self.hooks.onScoreSubmitted?.(r, summary))
        .catch((err) => self.hooks.onScoreFailed?.(err, summary));

      self.hooks.onRunFinished?.(summary, res, run);
      self.hooks.onPkRunFinished?.(summary, res, run);
      return res;
    };
  }

  // ── Eggs ──────────────────────────────────────────────────────────────────
  planEggs() {
    const { profile } = this.mm;
    const char = this.activeChar();
    const eff = this.combined();
    const seedBase = this.pkSeed != null ? this.pkSeed >>> 0 : ((profile.data.races || 0) + 1) * 131 + hashString(char.id) + ((Date.now() / 600000) | 0);
    const rng = seededRandom(seedBase);
    const eggs = [
      { id: 'lemon-0', type: 'lemon', s: 132 + Math.floor(rng() * 44) },
      { id: 'latte-0', type: 'latte', s: 338 + Math.floor(rng() * 56) },
      { id: 'pineapple-0', type: 'pineapple', s: 560 + Math.floor(rng() * 66) },
      { id: 'eggwaffle-0', type: 'eggwaffle', s: 812 + Math.floor(rng() * 80) },
    ].map((e) => ({ ...e, lane: 0, laneLocked: false, taken: false, missed: false }));
    const extraCount = eff.extraEgg || 0;
    for (let i = 0; i < extraCount; i++) {
      eggs.push({
        id: `extra-${i}`,
        type: EGG_ORDER[Math.floor(rng() * EGG_ORDER.length)],
        s: 990 + i * 170 + Math.floor(rng() * 60),
        lane: 0,
        laneLocked: false,
        taken: false,
        missed: false,
      });
    }
    this.eggs = eggs;
  }

  chooseEggLane(egg) {
    const { run } = this.mm;
    const lanes = [-1, 0, 1];
    const coin = run.route.items.find((it) => it.kind === 'coin' && !it.got && Math.abs(it.s - egg.s) < 12);
    if (coin && lanes.includes(coin.lane)) return coin.lane;
    const blocked = new Set();
    for (const b of run.route.blocks) {
      if (b.broken) continue;
      const len = b.kind === 'ramp' ? 10.6 : b.kind === 'train' ? 19.2 : b.kind === 'tram' ? 10.4 : b.kind === 'bus' ? 11.3 : 5;
      if (b.s - 6 < egg.s && b.s + len + 6 > egg.s) blocked.add(b.lane);
    }
    const free = lanes.filter((l) => !blocked.has(l));
    if (free.includes(0)) return 0;
    if (free.length) return free[Math.floor(seededRandom(egg.s * 77)() * free.length)];
    return 0;
  }

  collectEgg(egg) {
    const type = EGG_TYPES[egg.type];
    egg.taken = true;
    this.runBonus.eggs += 1;
    this.runBonus.eggBonus += type.coins;
    this.runBonus.eggsTaken.push(egg.type);
    this.store.addEgg(egg.type, 1);
    this.audio.special?.('egg', egg.type);
    this.hooks.onEgg?.(egg, type.coins, type, this.mm.run);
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
      if (Math.abs(rel) < 1.2 && Math.abs(egg.lane * LANE - run.x) < 1.15 && run.y - run.ground < 3.4) {
        this.collectEgg(egg);
      }
    }
  }

  // ── Frame ─────────────────────────────────────────────────────────────────
  frame() {
    requestAnimationFrame(this._raf);
    if (!this.ready) return;
    const { run } = this.mm;
    this.enforceRig(false);
    this.syncCoreEquipment();
    this.updateEggs();

    // Aerial coin magnet from character + aircraft bonuses.
    if (run.mode === 'play' && !run.paused && run.sky) {
      const eff = this.combined();
      let base = eff.skyBase;
      if (this.activeId === 'moonwing') base = Math.max(2.4, base);
      const reach = base * (eff.skyMult || 1);
      if (reach > 0) {
        for (const it of run.route.items) {
          if (it.got || it.kind !== 'coin' || !it.skyCoin) continue;
          const ds = it.s - run.distance;
          if (ds < -0.5 || ds > 2.6) continue;
          if (Math.abs(it.lane * LANE - run.x) > reach) continue;
          if (Math.abs(it.y - run.y) > 3.2) continue;
          run.collect(it);
        }
      }
    }
    this.audio.frame();
    if (this.activeFaceFx) this.activeFaceFx.update(performance.now());
    this.hooks.onRunFrame?.(run);
  }
}
