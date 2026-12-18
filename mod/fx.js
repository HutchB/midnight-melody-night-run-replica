// 2D FX overlay under the DOM HUD: character/board trails, 4 collectible egg
// tokens, and atmosphere particles for storm / fireworks / lantern themes.

import { CHARACTER_BY_ID, EGG_TYPES } from './content.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

export class FxOverlay {
  constructor(mm, store, gameplay, themes) {
    this.mm = mm;
    this.store = store;
    this.gameplay = gameplay;
    this.themes = themes;
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'mod-fx';
    this.canvas.setAttribute('aria-hidden', 'true');
    const ui = document.getElementById('ui');
    document.body.insertBefore(this.canvas, ui || null);
    this.ctx = this.canvas.getContext('2d');
    this.dpr = 1;
    this.w = 1;
    this.h = 1;
    this.tmp = mm.view.camera.position.clone();
    this.particles = [];
    this.spawnAcc = 0;
    this.lastT = 0;
    this.rain = Array.from({ length: 95 }, () => ({
      x: Math.random(), y: Math.random(), len: rand(18, 54), speed: rand(0.85, 1.7), a: rand(0.18, 0.48),
    }));
    this.stars = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), s: rand(1, 2.4), p: Math.random() * TAU }));
    this.lanterns = Array.from({ length: 13 }, (_, i) => ({
      x: (i * 0.149 + 0.07) % 1, y: Math.random(), size: rand(12, 24), speed: rand(0.014, 0.036), phase: Math.random() * TAU,
    }));
    this.bursts = [];
    this.lastFirework = 0;
    this.fireworks = [];
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    this.resize();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
  }

  activeChar() {
    return CHARACTER_BY_ID[document.documentElement.dataset.modCharacter || 'melody'] || CHARACTER_BY_ID.melody;
  }

  project(x, y, z) {
    const cam = this.mm.view.camera;
    const v = this.tmp.set(x, y, z).project(cam);
    return { x: (v.x * 0.5 + 0.5) * this.w, y: (-v.y * 0.5 + 0.5) * this.h, z: v.z, ok: v.z > -1 && v.z < 1 };
  }

  heroAnchor() {
    const v = this.mm.view;
    const p = v.hero.root.position;
    return this.project(p.x, p.y + 0.72, p.z + 0.16);
  }

  resolveTrail(char) {
    const board = this.gameplay?.activeBoard?.();
    if (board && board.id !== 'core0' && board.trail) {
      return { kind: board.trail.kind, color: board.trail.color, char: char };
    }
    return { kind: char.trail, color: char.color, char };
  }

  burst(kind, label) {
    const p = this.heroAnchor();
    if (!p.ok) return;
    const colors =
      kind === 'lemon'
        ? ['#ffe45c', '#fff6a8', '#9ee06a']
        : kind === 'latte'
          ? ['#f2e2ce', '#ffd59a', '#a8e3c4']
          : kind === 'pineapple'
            ? ['#ffc65c', '#ffe6a8', '#ff8a3d']
            : kind === 'eggwaffle'
              ? ['#ffd98a', '#fff0c4', '#e8a24a']
              : ['#ffdd70', '#ff8fbe', '#8fe7ff'];
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * TAU;
      const sp = rand(70, 240);
      this.bursts.push({
        x: p.x, y: p.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70,
        life: rand(0.45, 0.9), age: 0, color: colors[i % colors.length], size: rand(2.5, 5.5),
      });
    }
  }

  spawnTrail(char, dt) {
    const mode = this.mm.run.mode;
    const paused = this.mm.run.paused;
    const page = this.mm.ui.current || '';
    if (paused || page === 'photo' || page === 'ticket' || page === 'exit' || page === 'pause') return;
    if (!(mode === 'menu' || mode === 'play' || mode === 'result')) return;
    const rate = mode === 'play' ? 34 : mode === 'result' ? 70 : 64;
    this.spawnAcc += dt * 1000;
    if (this.spawnAcc < rate) return;
    this.spawnAcc = 0;
    if (this.particles.length > 120) return;
    const anchor = this.heroAnchor();
    if (!anchor.ok || anchor.x < -80 || anchor.x > this.w + 80 || anchor.y < -80 || anchor.y > this.h + 80) return;
    const x = anchor.x + rand(-34, 34);
    const y = anchor.y + rand(-8, 44);
    const base = { x, y, age: 0, life: 1 };
    const t = this.resolveTrail(char);
    const kind = t.kind;
    if (kind === 'petal' || kind === 'rose') {
      this.particles.push({
        ...base, kind: 'petal', vx: rand(-26, 8), vy: rand(8, 42), rot: rand(0, TAU), vr: rand(-2.4, 2.4),
        size: rand(4.5, 9), color: t.color || (Math.random() > 0.5 ? '#ff7eb6' : '#ff9fcb'), life: rand(0.75, 1.35),
      });
    } else if (kind === 'moon' || kind === 'galaxy' || kind === 'star' || kind === 'spark' || kind === 'note') {
      this.particles.push({
        ...base, kind: kind === 'note' ? 'note' : Math.random() > 0.35 ? 'star' : 'dot',
        vx: rand(-18, 18), vy: rand(-46, -16), rot: rand(0, TAU), vr: rand(-1.2, 1.2),
        size: rand(3.2, 8), color: t.color || '#c8f5ff', life: rand(0.7, 1.25),
      });
    } else if (kind === 'steam' || kind === 'puff') {
      this.particles.push({
        ...base, kind: 'puff', vx: rand(-22, 14), vy: rand(-42, -14), size: rand(7, 15), grow: rand(18, 34),
        color: t.color || '#ffd7a3', life: rand(0.65, 1.1),
      });
    } else if (kind === 'flame') {
      this.particles.push({
        ...base, kind: 'dot', vx: rand(-20, 12), vy: rand(-60, -22), size: rand(4, 8),
        color: Math.random() > 0.4 ? t.color || '#ff8a3d' : '#ffe08a', life: rand(0.45, 0.85),
      });
    } else if (kind === 'bubble') {
      this.particles.push({
        ...base, kind: 'ring', vx: rand(-16, 10), vy: rand(-40, -14), size: rand(3, 6.5),
        color: t.color || '#7be7e0', life: rand(0.6, 1.0),
      });
    } else if (kind === 'speed') {
      this.particles.push({
        ...base, kind: 'line', vx: rand(-90, -40), vy: rand(-10, 22), size: rand(14, 30),
        color: Math.random() > 0.5 ? t.color || '#ffcb45' : '#ff5a5f', life: rand(0.32, 0.55),
      });
    } else if (kind === 'crumb') {
      this.particles.push({
        ...base, kind: 'dot', vx: rand(-30, 10), vy: rand(4, 34), size: rand(3, 6),
        color: Math.random() > 0.5 ? t.color || '#ffbf62' : '#ffe6b0', life: rand(0.55, 0.95),
      });
    } else if (kind === 'wave') {
      this.particles.push({
        ...base, kind: 'ring', vx: rand(-24, 8), vy: rand(-18, 10), size: rand(4, 8),
        color: t.color || '#6fe3d2', life: rand(0.55, 0.95),
      });
    } else if (kind === 'sweet') {
      this.particles.push({
        ...base, kind: Math.random() > 0.5 ? 'petal' : 'dot', vx: rand(-26, 10), vy: rand(-24, 12),
        rot: rand(0, TAU), vr: rand(-2, 2), size: rand(4, 8), color: Math.random() > 0.4 ? t.color || '#ff9ad5' : '#f3d7ff', life: rand(0.65, 1.1),
      });
    } else {
      // tea: lemon slices + tea leaves
      if (Math.random() > 0.4) {
        this.particles.push({
          ...base, kind: 'lemon', vx: rand(-34, 4), vy: rand(6, 34), rot: rand(0, TAU), vr: rand(-1.6, 1.6),
          size: rand(5, 9.5), color: '#ffe45c', life: rand(0.7, 1.2),
        });
      } else {
        this.particles.push({
          ...base, kind: 'leaf', vx: rand(-28, 10), vy: rand(-20, 20), rot: rand(0, TAU), vr: rand(-2.4, 2.4),
          size: rand(4.5, 8), color: Math.random() > 0.5 ? '#b8e56a' : '#f3f0d0', life: rand(0.65, 1.1),
        });
      }
    }
  }

  updateParticles(dt) {
    const next = [];
    for (const p of this.particles) {
      p.age += dt;
      if (p.age >= p.life) continue;
      p.x += (p.vx || 0) * dt;
      p.y += (p.vy || 0) * dt;
      if (p.vy && p.kind !== 'puff' && p.kind !== 'line') p.vy += 12 * dt;
      if (p.rot != null) p.rot += (p.vr || 0) * dt;
      next.push(p);
    }
    this.particles = next;
    const bnext = [];
    for (const b of this.bursts) {
      b.age += dt;
      if (b.age >= b.life) continue;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 260 * dt;
      b.vx *= 1 - 1.6 * dt;
      bnext.push(b);
    }
    this.bursts = bnext;
  }

  drawParticles() {
    const c = this.ctx;
    for (const p of this.particles) {
      const t = 1 - p.age / p.life;
      const a = clamp(t * 1.35, 0, 1);
      c.save();
      c.globalAlpha = a;
      c.translate(p.x, p.y);
      if (p.kind === 'petal' || p.kind === 'leaf') {
        c.rotate(p.rot || 0);
        c.fillStyle = p.color;
        c.beginPath();
        c.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, TAU);
        c.fill();
      } else if (p.kind === 'star') {
        c.rotate(p.rot || 0);
        c.fillStyle = p.color;
        c.beginPath();
        const s = p.size;
        for (let i = 0; i < 8; i++) {
          const r = i % 2 ? s * 0.3 : s;
          const ang = (i / 8) * TAU;
          const x = Math.cos(ang) * r;
          const y = Math.sin(ang) * r;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.closePath();
        c.fill();
      } else if (p.kind === 'puff') {
        const r = p.size + (p.grow || 20) * (p.age / p.life);
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, p.color);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        c.globalAlpha = a * 0.34;
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      } else if (p.kind === 'lemon') {
        c.rotate(p.rot || 0);
        const r = p.size;
        c.fillStyle = '#fff4ad';
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
        c.strokeStyle = '#f0cb3c';
        c.lineWidth = 1.2;
        c.beginPath();
        c.arc(0, 0, r * 0.78, 0, TAU);
        c.stroke();
        for (let i = 0; i < 4; i++) {
          const ang = (i / 4) * TAU + p.age * 0.4;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(ang) * r * 0.74, Math.sin(ang) * r * 0.74);
          c.stroke();
        }
      } else if (p.kind === 'line') {
        c.strokeStyle = p.color;
        c.lineWidth = 2;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(p.size, 0);
        c.stroke();
      } else if (p.kind === 'note') {
        c.rotate(p.rot || 0);
        c.fillStyle = p.color;
        c.beginPath();
        c.ellipse(-1.5, 2, p.size * 0.55, p.size * 0.42, -0.35, 0, TAU);
        c.fill();
        c.fillRect(p.size * 0.18, -p.size * 1.2, 1.6, p.size * 1.5);
        c.fillRect(p.size * 0.18, -p.size * 1.2, p.size * 0.7, 1.6);
      } else if (p.kind === 'ring') {
        c.strokeStyle = p.color;
        c.lineWidth = 1.5;
        const r = p.size * (0.6 + (p.age / p.life) * 1.4);
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.stroke();
      } else {
        c.fillStyle = p.color;
        c.beginPath();
        c.arc(0, 0, p.size, 0, TAU);
        c.fill();
      }
      c.restore();
    }
    for (const b of this.bursts) {
      const t = 1 - b.age / b.life;
      c.save();
      c.globalAlpha = clamp(t, 0, 1);
      c.fillStyle = b.color;
      c.beginPath();
      c.arc(b.x, b.y, b.size * (0.4 + t * 0.8), 0, TAU);
      c.fill();
      c.restore();
    }
  }

  drawEggIcon(c, type, scale) {
    c.save();
    c.scale(scale, scale);
    if (type === 'lemon') {
      c.fillStyle = '#ffe45c';
      c.beginPath(); c.moveTo(-8, -10); c.lineTo(8, -10); c.lineTo(6, 12); c.lineTo(-6, 12); c.closePath(); c.fill();
      c.strokeStyle = '#fff7bf'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(2, -11); c.lineTo(7, -22); c.stroke();
      c.fillStyle = '#f3c93f'; c.beginPath(); c.arc(9, -9, 5, 0, TAU); c.fill();
      c.fillStyle = '#7c5a00'; c.fillRect(-4, -3, 8, 2);
    } else if (type === 'latte') {
      c.fillStyle = '#f3e6d6';
      c.beginPath(); c.moveTo(-7, -10); c.lineTo(7, -10); c.lineTo(5, 12); c.lineTo(-5, 12); c.closePath(); c.fill();
      c.fillStyle = '#d8b998'; c.fillRect(-8, -14, 16, 5);
      c.fillStyle = '#5d3a21'; c.fillRect(-5, -1, 10, 3);
      c.fillStyle = '#8fd3b0'; c.beginPath(); c.arc(0, -7, 2.6, 0, TAU); c.fill();
    } else if (type === 'pineapple') {
      // Pineapple bun with a slab of butter
      c.fillStyle = '#e9a13b';
      c.beginPath(); c.ellipse(0, 1, 13, 10, 0, 0, TAU); c.fill();
      c.fillStyle = '#ffd27a';
      c.beginPath(); c.ellipse(0, -2, 11.5, 8, 0, Math.PI, TAU); c.fill();
      c.strokeStyle = '#c47a22'; c.lineWidth = 1.1;
      for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 4 - 4, -7); c.lineTo(i * 4 + 4, 1); c.stroke(); }
      c.fillStyle = '#fff3b0'; c.fillRect(-6, 2, 12, 5);
      c.fillStyle = '#ffe37a'; c.fillRect(-5, 2.6, 10, 2);
    } else {
      // Egg waffle: golden grid bubble
      c.fillStyle = '#f2b64c';
      c.beginPath(); c.roundRect(-12, -12, 24, 24, 6); c.fill();
      c.fillStyle = '#ffe08a';
      for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) {
        c.beginPath(); c.arc(-7 + q * 7, -7 + r * 7, 2.6, 0, TAU); c.fill();
      }
      c.strokeStyle = '#c98a2e'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-10, 2); c.lineTo(-4, -10); c.stroke();
    }
    c.restore();
  }

  drawEggs(time) {
    const { run } = this.mm;
    if (!(run.mode === 'play' || run.mode === 'intro') || run.paused) return;
    const eggs = this.gameplay?.eggs || [];
    if (!eggs.length) return;
    const c = this.ctx;
    const eggMult = this.gameplay?.combined ? this.gameplay.combined().eggMult || 1 : 1;
    for (const egg of eggs) {
      if (egg.taken || egg.missed) continue;
      const rel = egg.s - run.distance;
      if (rel < -1.2 || rel > 72) continue;
      // 道具视觉减负：临近玩家时提前淡出（否则大圆标正好糊在角色与正前
      // 方路面上），远端也做一段淡入，避免突然闪现。
      const fade = clamp((rel - 2.4) / 1.2, 0, 1) * clamp((72 - rel) / 9, 0, 1);
      if (fade <= 0.02) continue;
      const bob = Math.sin(time * 2.6 + egg.s) * 0.12;
      // 悬浮到路面上方 ~2.1m：不再压在车道 / 障碍上，图标只做「提示」。
      const p = this.project(egg.lane * 3.05, 2.15 + bob, 0.0 - rel);
      if (!p.ok) continue;
      const scale = clamp(1.02 - rel * 0.0085, 0.38, 1.02);
      if (p.x < -90 || p.x > this.w + 90 || p.y < -90 || p.y > this.h + 90) continue;
      const def = EGG_TYPES[egg.type];
      const r = 19.5 * scale;
      c.save();
      c.translate(p.x, p.y);
      const glow = c.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.9);
      glow.addColorStop(0, def.glow);
      glow.addColorStop(0.35, `${def.color}88`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = fade * 0.42;
      c.fillStyle = glow;
      c.beginPath();
      c.arc(0, 0, r * 1.9, 0, TAU);
      c.fill();
      c.globalAlpha = fade * clamp(1.1 - rel * 0.006, 0.6, 1);
      c.fillStyle = 'rgba(26,13,49,0.72)';
      c.strokeStyle = def.color;
      c.lineWidth = Math.max(1.1, 1.6 * scale);
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.fill();
      c.stroke();
      this.drawEggIcon(c, egg.type, scale);
      if (rel > 5.2) {
        // 近距离不画文字条：那一段图标本来就在角色头顶，文字只会挡视线。
        const labelSize = Math.max(9.5, 11 * scale);
        c.font = `800 ${labelSize}px "Microsoft YaHei", "PingFang SC", sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'top';
        const text = `${def.name} +${Math.round(def.coins * eggMult)}`;
        const tw = c.measureText(text).width + 10 * scale;
        const ly = r + 5 * scale;
        c.globalAlpha = fade * 0.92;
        c.fillStyle = 'rgba(24,10,44,0.72)';
        c.beginPath();
        c.roundRect(-tw / 2, ly - 3, tw, labelSize + 7, 7);
        c.fill();
        c.fillStyle = def.color;
        c.fillText(text, 0, ly);
      }
      c.restore();
    }
  }

  drawTheme(dt, time) {
    const c = this.ctx;
    const theme = this.themes.current;
    if (theme === 'storm') {
      const g = c.createLinearGradient(0, 0, 0, this.h);
      g.addColorStop(0, 'rgba(22,46,72,0.34)');
      g.addColorStop(0.55, 'rgba(10,25,45,0.08)');
      g.addColorStop(1, 'rgba(8,18,38,0.26)');
      c.fillStyle = g;
      c.fillRect(0, 0, this.w, this.h);
      c.save();
      c.lineCap = 'round';
      for (const d of this.rain) {
        d.y += d.speed * dt * 1.9;
        d.x -= d.speed * dt * 0.42;
        if (d.y > 1.1) { d.y = -0.1; d.x = Math.random() * 1.15; }
        if (d.x < -0.1) d.x += 1.2;
        const x = d.x * this.w;
        const y = d.y * this.h;
        c.strokeStyle = `rgba(185,224,255,${d.a})`;
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - d.len * 0.42, y + d.len * 1.55);
        c.stroke();
        if (Math.random() > 0.86) {
          c.fillStyle = 'rgba(190,228,255,0.28)';
          c.beginPath();
          c.ellipse(x - d.len * 0.34, this.h - 22 - Math.random() * 42, 9, 2.2, 0, 0, TAU);
          c.fill();
        }
      }
      c.restore();
      return;
    }
    if (theme === 'fireworks') {
      const g = c.createLinearGradient(0, 0, 0, this.h);
      g.addColorStop(0, 'rgba(255,94,178,0.16)');
      g.addColorStop(0.5, 'rgba(127,108,255,0.03)');
      g.addColorStop(1, 'rgba(255,208,112,0.12)');
      c.fillStyle = g;
      c.fillRect(0, 0, this.w, this.h);
      if (time - this.lastFirework > 0.52) {
        this.lastFirework = time;
        if (this.fireworks.length < 5) {
          this.fireworks.push({
            x: this.w * rand(0.12, 0.88), y: this.h * rand(0.08, 0.42), age: 0, life: rand(1.1, 1.7),
            hue: [335, 42, 268, 190, 52][Math.floor(Math.random() * 5)], n: 26 + Math.floor(Math.random() * 10), rot: Math.random() * TAU,
          });
        }
      }
      const next = [];
      for (const f of this.fireworks) {
        f.age += dt;
        if (f.age > f.life) continue;
        const t = f.age / f.life;
        c.save();
        c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < f.n; i++) {
          const ang = f.rot + (i / f.n) * TAU;
          const rad = (1 - (1 - t) ** 2) * Math.min(this.w, this.h) * 0.17 * (0.82 + 0.18 * Math.sin(i * 5.3));
          const px = f.x + Math.cos(ang) * rad;
          const py = f.y + Math.sin(ang) * rad * 0.82 + t * t * 42;
          c.fillStyle = `hsla(${f.hue + i * 3}, 95%, ${68 - t * 18}%, ${(1 - t) * 0.88})`;
          c.beginPath();
          c.arc(px, py, 2.3 * (1 - t * 0.5), 0, TAU);
          c.fill();
        }
        c.restore();
        next.push(f);
      }
      this.fireworks = next;
      return;
    }
    if (theme === 'lantern') {
      const g = c.createLinearGradient(0, 0, 0, this.h);
      g.addColorStop(0, 'rgba(255,170,84,0.13)');
      g.addColorStop(0.6, 'rgba(201,79,109,0.025)');
      g.addColorStop(1, 'rgba(255,200,96,0.10)');
      c.fillStyle = g;
      c.fillRect(0, 0, this.w, this.h);
      for (const l of this.lanterns) {
        l.y -= l.speed * dt;
        if (l.y < -0.12) { l.y = 1.1; l.x = Math.random(); }
        const x = (l.x + Math.sin(time * 0.35 + l.phase) * 0.02) * this.w;
        const y = l.y * this.h;
        const s = l.size;
        const glow = c.createRadialGradient(x, y, 1, x, y, s * 3.2);
        glow.addColorStop(0, 'rgba(255,214,128,0.36)');
        glow.addColorStop(1, 'rgba(255,170,80,0)');
        c.fillStyle = glow;
        c.beginPath(); c.arc(x, y, s * 3.2, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,172,86,0.62)';
        c.beginPath(); c.roundRect(x - s * 0.42, y - s * 0.52, s * 0.84, s * 1.04, s * 0.22); c.fill();
        c.fillStyle = 'rgba(255,236,170,0.64)';
        c.beginPath(); c.ellipse(x, y + s * 0.33, s * 0.22, s * 0.28, 0, 0, TAU); c.fill();
      }
      c.save();
      for (const st of this.stars) {
        const tw = 0.35 + 0.35 * Math.sin(time * 1.6 + st.p);
        c.fillStyle = `rgba(255,224,150,${tw})`;
        c.beginPath();
        c.arc((st.x + Math.sin(time * 0.08 + st.p) * 0.01) * this.w, (st.y + Math.cos(time * 0.1 + st.p) * 0.012) * this.h, st.s, 0, TAU);
        c.fill();
      }
      c.restore();
    }
  }

  loop(now) {
    requestAnimationFrame(this.loop);
    const t = now * 0.001;
    const dt = clamp(t - (this.lastT || t), 0, 0.05);
    this.lastT = t;
    const c = this.ctx;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    this.drawTheme(dt, t);
    const char = this.activeChar();
    this.spawnTrail(char, dt);
    this.updateParticles(dt);
    this.drawParticles();
    this.drawEggs(t);
  }
}
