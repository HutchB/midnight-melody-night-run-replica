import {
  O as un,
  m as mn,
  G as Ka,
  c as vn,
  W as bn,
  E as gn,
  R as yn,
  U as wn,
} from "./engine-CvV9xNlS.js";
import {
  C as gt,
  V as pe,
  h as t0,
  a as D,
  cO as xn,
  W as si,
  o as Xa,
  H as Ja,
  ap as ke,
  ax as Zt,
  am as kt,
  bD as t1,
  cP as S0,
  cQ as kn,
  S as We,
  a3 as e1,
  ct as ve,
  bL as Wt,
  an as Me,
  c6 as xt,
  cA as X,
  cR as Mn,
  cS as Si,
  cT as Sn,
  cU as s1,
  cV as Pi,
  cj as Y0,
  ao as De,
  d as xo,
  cn as o0,
  cW as G0,
  cl as k0,
  cX as Nt,
  ck as qe,
  M as Ps,
  cE as o1,
  bF as ko,
  D as Ot,
  cY as so,
  cZ as oo,
  c_ as Ni,
  c$ as Pn,
  bt as me,
  cN as i1,
  d0 as An,
  F as Ln,
  cM as zn,
  ch as oi,
  d1 as a1,
  cz as jn,
  B as Tn,
  P as ii,
  d2 as Cn,
  j as In,
  a5 as Rn,
  d3 as $n,
  cm as n1,
  cw as En,
  cs as qn,
  d4 as On,
  bW as Dn,
  d5 as Hn,
  d6 as Fn,
  ci as Ui,
} from "./math-and-geometry-D1TdBxTO.js";
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) s(o);
  new MutationObserver((o) => {
    for (const a of o)
      if (a.type === "childList")
        for (const n of a.addedNodes)
          n.tagName === "LINK" && n.rel === "modulepreload" && s(n);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(o) {
    const a = {};
    return (
      o.integrity && (a.integrity = o.integrity),
      o.referrerPolicy && (a.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (a.credentials = "omit")
          : (a.credentials = "same-origin"),
      a
    );
  }
  function s(o) {
    if (o.ep) return;
    o.ep = !0;
    const a = e(o);
    fetch(o.href, a);
  }
})();
const U = (i, t = 0, e = 1) => Math.min(e, Math.max(t, i)),
  z = (i, t, e) => i + (t - i) * e,
  K = (i, t, e, s) => z(i, t, 1 - Math.exp(-e * s));
function r1(i) {
  return ((i = U(i)), i * i * (3 - 2 * i));
}
const w = (i, t, e) => r1((e - i) / (t - i)),
  $ = Math.PI * 2;
function Ct(i) {
  let t = i | 0;
  return () => (
    (t = (Math.imul(t, 1664525) + 1013904223) | 0),
    (t >>> 0) / 4294967296
  );
}
const Bi = [-1, 0, 1],
  Gt = 3.05,
  Ft = ["旺角", "廟街", "維港"],
  Tt = 24,
  X0 = 25,
  we = X0 * Tt,
  ue = we * 2,
  yt = we * Ft.length,
  Ie = (i, t = yt) => Math.floor(Math.max(0, i) / t),
  e0 = (i, t = yt) => Math.floor(Math.max(0, i) / (t / Ft.length)) % Ft.length,
  l1 = (i, t = yt) => (i > 0 && i % t === 0 ? 1 : (i % t) / t),
  Ee = (i) => 14.8 + 12.5 * (1 - Math.exp(-i / 1250)),
  rt = {
    train: { w: 2.67, h: 3.36, d: 19.2 },
    tram: { w: 2.43, h: 4.8, d: 10.4 },
    bus: { w: 2.54, h: 4.48, d: 11.3 },
    taxi: { w: 2.15, h: 1.52, d: 4.62 },
    jump: { w: 2.57, h: 1.06, d: 0.68 },
    slide: { w: 2.65, h: 3.12, d: 0.72 },
    ramp: { w: 2.65, h: 3.36, d: 10.6 },
  };
function io(i, t) {
  const e = i.approach;
  if (!e) return i.s;
  const s =
      i.kind === "train"
        ? 0.59
        : i.kind === "taxi"
          ? 0.472
          : i.kind === "bus"
            ? 0.32
            : 0.242,
    o = (i.s - t) * s;
  return i.s + (e * o) / Math.sqrt(e * e + o * o);
}
const c1 = [
    [
      ["hop", 0, "magnet"],
      ["duck", 0],
      ["roof", -1],
      ["breath", 0, "double"],
      ["flank", 0, "letter"],
      ["cross", 0, "shoes"],
      ["hop", 0, "box"],
      ["flank", 0, "jet"],
    ],
    [
      ["duck", 0, "magnet"],
      ["flank", 1, "double"],
      ["hop", 1],
      ["roof", 0],
      ["cross", -1, "letter"],
      ["fork", 0, "shoes"],
      ["blossom", 0, "box"],
      ["junction", 1, "jet"],
    ],
    [
      ["roof", 0],
      ["breath", -1, "double"],
      ["hurdle", -1, "magnet"],
      ["express", 0, "letter"],
      ["duck", 1, "box"],
      ["fork", 0, "jet"],
    ],
    [
      ["flank", 1, "shoes"],
      ["blossom", 1, "double"],
      ["cross", 0, "magnet"],
      ["duck", 0, "letter"],
      ["transfer", -1],
      ["fork", 0, "flower"],
      ["hurdle", 1],
      ["express", 0, "box"],
      ["hop", 0, "jet"],
    ],
  ],
  Ts = [
    "flank",
    "roof",
    "hop",
    "duck",
    "cross",
    "express",
    "hurdle",
    "fork",
    "junction",
    "transfer",
    "doublet",
    "blossom",
  ],
  h1 = 265,
  Wn = (i, t) => (i < h1 ? 0 : 1 + (Math.max(0, t - 1) % (c1.length - 1)));
class Nn {
  blocks = [];
  items = [];
  rng = Ct(1);
  next = 0;
  row = 0;
  lead = 0;
  previous;
  opening = 0;
  side = 1;
  tail = [0, 0, 0];
  prize = 0;
  letter = 0;
  pack = 0;
  gift = 520;
  prune = 0;
  reset(t, e = 0) {
    ((this.rng = Ct(t)),
      this.tail.fill(0),
      (this.opening = e),
      (this.side = e && this.rng() < 0.5 ? -1 : 1),
      (this.blocks.length = 0),
      (this.items.length = 0),
      (this.next = 46),
      (this.row = this.lead = this.prize = this.pack = this.prune = 0),
      (this.letter = 216),
      (this.gift = 520),
      (this.previous = void 0),
      this.line(0, 16, 9),
      this.prolong(0));
  }
  obstacle(t, e, s, o = 0) {
    ((this.tail[e + 1] = Math.max(this.tail[e + 1], s + rt[t].d)),
      this.blocks.push({
        kind: t,
        section: this.row,
        lane: e,
        s,
        broken: !1,
        approach: o,
        service: (this.row + e) % 3,
      }));
  }
  item(t, e, s, o = 1.04, a = 0) {
    const n = {
      kind: t,
      section: this.row,
      lane: e,
      s,
      y: o,
      spring: a,
      got: !1,
      pull: 0,
    };
    return (this.items.push(n), n);
  }
  line(t, e, s, o = 0.97, a = 2.42) {
    for (let n = 0; n < s; n++) this.item("coin", t, e + n * a, o);
  }
  arc(t, e) {
    const s = U(Ee(e) * 0.108, 1.64, 2.52);
    for (let o = -3; o <= 3; o++)
      this.item(
        "coin",
        t,
        e + o * s,
        2.94 - 0.205 * o * o,
        2.108 + 0.024 * o * o,
      ).arcStep = o + 3;
  }
  vehicle(t, e) {
    const s = ["tram", "bus", "train", "taxi"][Math.floor(this.rng() * 4)];
    this.obstacle(s, t, e, this.rng() > 0.36 ? Math.max(0, 23 - rt[s].d) : 0);
  }
  viaduct(t, e) {
    const s = e + rt.ramp.d;
    (this.obstacle("ramp", t, e), this.obstacle("train", t, s));
    for (let o = 0; o < 5; o++)
      this.item("coin", t, e + 2 * o, 0.94 + (rt.ramp.h * o * 2) / rt.ramp.d);
    this.line(t, s + 1, 7, rt.train.h + 0.92);
  }
  pattern() {
    const t = this.row++,
      e = this.rng,
      s = c1[this.opening][t],
      o = this.opening === 0;
    let a, n;
    if (s) ((n = s[0]), (a = s[1] * this.side));
    else {
      a = U(this.lead + (e() < 0.25 ? 0 : e() > 0.5 ? 1 : -1), -1, 1);
      const p = this.next < 500 ? 8 : this.next < 770 ? 10 : Ts.length,
        m = Math.floor(e() * p);
      n = Ts[m] === this.previous ? Ts[(m + 2) % p] : Ts[m];
    }
    const r = Math.max(
        n === "junction" || n === "roof" ? 14 : 10.6,
        Ee(this.next) * 0.574,
      ),
      l =
        a === this.lead ? this.next : Math.max(this.next, this.tail[a + 1] + r);
    ((this.next = l + U(z(2.12, 1.14, l / 1700) * Ee(l), 28, 36)),
      (this.previous = n),
      (this.lead = a));
    const c = Bi.filter((p) => p !== a);
    e() < 0.5 && c.reverse();
    const [h, f] = c;
    switch (n) {
      case "flank":
        (this.vehicle(h, l), this.vehicle(f, l + 3), this.line(a, l - 8, 8));
        break;
      case "roof":
        (this.viaduct(a, l),
          t ? this.line(a, l - 12.5, 4) : this.line(a, l - 8, 3),
          o && t === 2
            ? this.obstacle("train", 0, l + 4)
            : (this.obstacle("train", h, l + 7),
              this.obstacle(e() < 0.5 ? "jump" : "slide", f, l + 1)),
          (this.next = Math.max(
            this.next + 14,
            this.tail[a + 1] + Ee(this.next + 14),
          )));
        return;
      case "hop":
        (this.obstacle("jump", a, l),
          o && t === 0
            ? this.obstacle("tram", -1, l + 1, 12)
            : this.vehicle(h, l + 1),
          this.arc(a, l),
          t > 9 && this.obstacle("jump", f, l));
        break;
      case "duck":
        (this.obstacle("slide", a, l),
          o && t === 1
            ? this.obstacle("bus", 1, l, 9)
            : (this.vehicle(h, l + 1), this.obstacle("jump", f, l)),
          this.line(a, l - 7, 6, 0.55));
        break;
      case "breath":
        (this.obstacle("taxi", this.side, l + 2, 13), this.line(a, l, 7));
        break;
      case "cross":
        (this.obstacle("taxi", h, l),
          this.obstacle("slide", f, l + 3),
          this.line(a, l - 8, 8));
        break;
      case "express":
        (this.obstacle("train", f, l + 2),
          this.obstacle("slide", h, l),
          this.line(a, l - 8, 8));
        break;
      case "hurdle":
        for (const p of Bi) this.obstacle("jump", p, l);
        this.arc(a, l);
        break;
      case "fork":
        (this.obstacle("jump", h, l),
          this.obstacle("slide", f, l),
          this.line(a, l - 8, 8));
        break;
      case "junction":
        (this.obstacle("train", h, l, 21),
          this.obstacle(e() > 0.5 ? "tram" : "bus", f, l + 5, 16),
          this.line(a, l - 12, 11),
          (this.next += 16));
        break;
      case "transfer": {
        const p = a === 0 ? h : 0,
          m = p === h ? f : h;
        (this.viaduct(a, l),
          this.line(a, l - 8, 3),
          this.obstacle("slide", m, l + 2));
        const v = l + rt.ramp.d + 8;
        (this.obstacle("train", p, v),
          this.line(p, v + 3, 5, rt.train.h + 0.92),
          this.item("box", p, v + 15.7, rt.train.h + 0.91),
          (this.next += 35));
        return;
      }
      case "doublet": {
        const p = l + Ee(l) * 0.998;
        (this.obstacle("slide", a, l),
          this.obstacle("train", h, l + 3),
          this.obstacle("bus", f, l + 1, 8),
          this.obstacle("jump", a, p),
          this.line(a, l - 6, 6, 0.58),
          this.arc(a, p),
          (this.next += p - l));
        return;
      }
      case "blossom":
        (this.obstacle("taxi", a, l, 13),
          this.vehicle(h, l + 1),
          this.arc(a, l + 1.64),
          this.item("flower", a, l + 1.59, 3.78, 2.108),
          this.line(f, l - 4, 5));
        break;
    }
    const d =
      l +
      (n === "junction" ? 19 : n === "breath" ? -6 : o && t === 0 ? 12 : 14);
    let u = s?.[2];
    (s ||
      (l >= this.letter
        ? (u = "letter")
        : l - this.pack > 548
          ? (u = "jet")
          : d >= this.gift
            ? (u = "flower")
            : e() < 0.378 &&
              (u = ["magnet", "box", "shoes", "double", "flower", "box"][
                this.prize++ % 6
              ])),
      u &&
        (u === "letter" && (this.letter = l + 132),
        u === "jet" && (this.pack = l),
        u === "flower" && d >= this.gift && (this.gift += yt),
        this.item(u, a, d)));
  }
  runway(t) {
    const e = t + Math.max(28, Ee(t) * 1.47);
    for (; this.next < e + 26; ) this.pattern();
    const s = new Set();
    for (const n of this.blocks)
      n.s + rt[n.kind].d > t - 18 && n.s < e && s.add(n.section);
    for (const n of this.blocks) s.has(n.section) && (n.broken = !0);
    let o = 1 / 0,
      a = 0;
    for (const n of this.items)
      (s.has(n.section) &&
        ((n.y = 1),
        (n.spring = 0),
        (n.arcStep = void 0),
        n.kind === "coin" && n.s < t + 1.85 && (n.got = !0)),
        !n.got &&
          n.kind === "coin" &&
          n.s > t &&
          n.s < o &&
          ((o = n.s), (a = n.lane)));
    return a;
  }
  prolong(t) {
    for (; this.next < t + 178; ) this.pattern();
    for (
      ;
      this.blocks.length &&
      this.blocks[0].s + rt[this.blocks[0].kind].d < t - 16;

    )
      this.blocks.shift();
    t >= this.prune &&
      ((this.items = this.items.filter((e) => e.s > t - 9 && !e.got)),
      (this.prune = t + 24));
  }
}
const ze = 3,
  ks = { look: [0, 0], board: [0, 260, 520, 1314], flight: [0, 0] },
  xe = "MELODY",
  Kt = [520, 1314],
  _i = "hk.midnight-melody.save.v1",
  Ai = 180,
  Yi = 1350;
function Qs() {
  const i = new Date();
  return i.getFullYear() * 1e4 + (i.getMonth() + 1) * 100 + i.getDate();
}
function Un() {
  return {
    best: 0,
    longest: 0,
    bestLaps: 0,
    balance: 0,
    races: 0,
    flowers: 0,
    day: Qs(),
    letters: 0,
    lastRide: null,
    closet: 2,
    owned: { look: [0, 1], board: [0], flight: [0, 1] },
    look: 1,
    board: 0,
    flight: 0,
    sound: !0,
    music: 71,
    effects: 83,
    showFps: !1,
    quality: "auto",
  };
}
class Bn {
  data;
  persistent = !0;
  constructor() {
    const t = Un();
    this.data = t;
    try {
      const o = localStorage.getItem(_i);
      if (o) {
        const a = JSON.parse(o);
        if (Array.isArray(a.owned?.look) && Array.isArray(a.owned?.board)) {
          this.data = {
            ...t,
            ...a,
            flight: a.flight === 1 ? 1 : 0,
            owned: { ...a.owned, flight: t.owned.flight },
          };
          const n = this.data;
          ((n.bestLaps = a.bestLaps ?? Ie(n.longest, Yi)),
            n.lastRide && (n.lastRide.lapLength ??= Yi),
            a.closet ||
              (a.owned.look.includes(1) && (n.balance += 380),
              a.owned.look.includes(2) && (n.balance += 760),
              (n.owned.look = [0, 1]),
              (n.look = a.look === 1 || a.look === 2 ? 1 : 0),
              this.save()));
        }
      }
    } catch {
      this.persistent = !1;
    }
    const e = this.data,
      s = e.owned.look.filter(
        (o) => Number.isInteger(o) && o >= 0 && o < ks.look.length,
      );
    (s.includes(0) || s.unshift(0),
      s.includes(1) || s.push(1),
      (s.length !== e.owned.look.length || !s.includes(e.look)) &&
        ((e.owned.look = s), s.includes(e.look) || (e.look = 0), this.save()),
      this.refreshDate());
  }
  refreshDate() {
    this.data.day !== Qs() &&
      ((this.data.day = Qs()), (this.data.letters = 0), this.save());
  }
  save() {
    try {
      localStorage.setItem(_i, JSON.stringify(this.data));
    } catch {
      this.persistent = !1;
    }
  }
  select(t, e) {
    const s = this.data;
    if (!s.owned[t].includes(e)) {
      const o = ks[t][e];
      if (o == null || o > s.balance) return !1;
      ((s.balance -= o), s.owned[t].push(e));
    }
    return ((s[t] = e), this.save(), !0);
  }
  finish(t) {
    const e = this.data,
      s = Math.floor(t.score),
      o = Math.floor(t.distance),
      a = s > e.best,
      n = Array.from({ length: t.boxes }, () => {
        const h = Math.random();
        return h < 0.07 ? 128 : h < 0.33 ? 68 : 38;
      }),
      r = e.letters < xe.length && e.letters + t.letters >= xe.length,
      l = (r ? Ai : 0) + t.flowers * 15 + n.reduce((h, f) => h + f, 0);
    ((e.letters = Math.min(xe.length, e.letters + t.letters)),
      (e.best = Math.max(e.best, s)));
    const c = Kt.filter((h) => e.longest < h && o >= h);
    return (
      (e.longest = Math.max(e.longest, o)),
      (e.bestLaps = Math.max(e.bestLaps, Ie(o))),
      e.races++,
      (e.lastRide = {
        meters: o,
        score: s,
        look: e.look,
        day: Qs(),
        races: e.races,
        lapLength: yt,
      }),
      (e.balance += t.coins + l),
      (e.flowers += t.flowers),
      this.save(),
      {
        score: s,
        meters: o,
        coins: t.coins,
        boxes: n,
        flowers: t.flowers,
        bonus: l,
        newBest: a,
        complete: r,
        tickets: c,
      }
    );
  }
}
const Qt = 2.25 / 16,
  he = { sit: 5, perch: 9, hop: 11, card: 13, wake: 29, end: 32 },
  ft = {
    sit: he.sit * Qt,
    perch: he.perch * Qt,
    hop: he.hop * Qt,
    card: he.card * Qt,
    wake: he.wake * Qt,
  },
  Ze = { magnet: 12, shoes: 10, double: 14, jet: 9.6 },
  ao = 20,
  no = 16 * Qt,
  Gi = 37,
  ro = (i) => i * 8.917 + 0.21 * Math.sin(i * 2.91),
  Co = 1.81,
  Vi = 2.09,
  Io = 0.15,
  Qi = 0.168,
  _n = 11.26,
  Ro = 29,
  Cs = 0.64,
  Yn = () => ({ magnet: 0, shoes: 0, double: 0, jet: 0 });
class Li {
  mode = "menu";
  paused = !1;
  collision;
  landingRamp;
  route = new Nn();
  elapsed = 0;
  time = 0;
  clock = 0;
  distance = 0;
  speed = 0;
  x = 0;
  y = 0;
  ground = 0;
  vy = 0;
  lane = 0;
  lean = 0;
  pitch = 0;
  score = 0;
  coins = 0;
  letters = 0;
  daily = 0;
  flowers = 0;
  boxes = 0;
  streak = 0;
  bestStreak = 0;
  beats = 0;
  skims = 0;
  roll = 0;
  landing = 0;
  bob = 0;
  step = 0;
  stumble = 0;
  shield = 0;
  jade = !1;
  cooldown = 0;
  coolingTime = 8;
  invincible = 0;
  flightMix = 0;
  climb = 0;
  shoeLift = 0;
  chase = 0;
  shake = 0;
  power = Yn();
  zone = 0;
  stamp = -1;
  jumped = !1;
  diving = !1;
  leftLane = 0;
  switchedAt = -1;
  laneStart = 0;
  laneTime = 1;
  laneDur = Qi;
  lateral = 0;
  pushOff = 0;
  returning = 0;
  jumpBuffer = 0;
  rollBuffer = 0;
  coyote = 0;
  justHit = 0;
  lastPickup = -1;
  jetOrigin = 0;
  springJump = !1;
  pendingLane;
  pendingMove;
  pendingBoard = !1;
  encore = !1;
  cheeredAt = -10;
  lastBell = -100;
  cue = () => {};
  constructor() {
    this.route.reset(911);
  }
  get playing() {
    return this.mode === "play" || this.mode === "intro";
  }
  get finale() {
    return this.mode === "crash"
      ? this.elapsed
      : this.mode === "result"
        ? this.elapsed + ft.card
        : -1;
  }
  get cheer() {
    return this.mode === "result" ? this.elapsed - this.cheeredAt : 10;
  }
  salute() {
    return this.mode !== "result" || this.cheer < 1.17
      ? !1
      : ((this.cheeredAt = this.elapsed), !0);
  }
  get airborne() {
    return this.jumped || this.vy < -0.02;
  }
  get sliding() {
    return this.roll > 0 && !this.airborne;
  }
  get sky() {
    return this.power.jet > 0;
  }
  get boardReady() {
    return this.power.jet <= Io && this.cooldown <= Io && !this.shield;
  }
  get rolling() {
    return this.roll > 0 ? U(1 - this.roll / Cs) : 0;
  }
  get dash() {
    if (!this.jade || !this.shield || this.sky) return 0;
    const t = 18 - this.shield;
    return w(0, 0.109, t) * w(0.913, 0.185, t);
  }
  get chain() {
    return this.time - this.lastPickup < 0.56 ? this.streak : 0;
  }
  get multiplier() {
    return this.power.double > 0 ? 2 : 1;
  }
  get nextLetter() {
    return xe[this.daily + this.letters] || "";
  }
  prizeFor(t) {
    return t.kind === "letter" && !this.nextLetter ? "flower" : t.kind;
  }
  reset(t, e = 0, s = 0) {
    const o = this.mode === "result",
      a = this.clock,
      n = this.cue;
    (Object.assign(this, new Li()),
      (this.clock = a),
      (this.mode = t),
      (this.daily = e),
      (this.cue = n),
      (this.pendingMove = this.pendingLane = void 0),
      t === "intro" &&
        ((this.encore = o),
        this.route.reset((Date.now() / 10) | 0, s),
        this.cue("go")));
  }
  togglePause() {
    this.playing &&
      ((this.paused = !this.paused),
      !this.paused && this.mode === "play" && (this.returning = 0.46));
  }
  takeInputs() {
    (this.pendingBoard && this.action("board"),
      this.pendingLane && this.action(this.pendingLane),
      this.pendingMove && this.action(this.pendingMove),
      (this.pendingLane = this.pendingMove = void 0));
  }
  action(t) {
    if (!this.paused) {
      if (this.mode === "intro") {
        t === "board"
          ? (this.pendingBoard = !0)
          : this.elapsed > 1.05 &&
            (t === "right" || t === "left"
              ? (this.pendingLane = t)
              : (this.pendingMove = t));
        return;
      }
      if (this.mode === "play") {
        if (t === "left" || t === "right") {
          const e = t === "left" ? -1 : 1;
          if (Math.abs(this.lane + e) > 1) {
            !this.sky &&
              this.laneTime >= 0.9 &&
              this.justHit <= 0 &&
              this.trip(e);
            return;
          }
          (Math.abs(this.x - this.lane * Gt) < 0.58 &&
            ((this.leftLane = this.lane), (this.switchedAt = this.time)),
            this.changeLane(this.lane + e),
            this.cue(t));
          return;
        }
        if (t === "board") {
          if (!this.boardReady) return;
          this.sky || this.cooldown > 0
            ? (this.pendingBoard = !0)
            : ((this.pendingBoard = !1), (this.shield = 18), this.cue(t));
          return;
        }
        if (this.sky) {
          this.power.jet <= Io && (this.pendingMove = t);
          return;
        }
        if (
          (t === "up" &&
            (!this.airborne || this.coyote > 0
              ? this.jump()
              : (this.jumpBuffer = 0.135)),
          t === "down")
        ) {
          if (((this.jumpBuffer = 0), this.airborne))
            ((this.diving = !0),
              (this.vy = Math.min(this.vy, -19)),
              (this.roll = Cs));
          else if (!this.roll) this.roll = Cs;
          else {
            this.roll <= 0.17 && (this.rollBuffer = 0.18);
            return;
          }
          this.cue(t);
        }
      }
    }
  }
  jump() {
    ((this.roll = 0),
      (this.rollBuffer = this.jumpBuffer = this.coyote = 0),
      (this.jumped = !0),
      (this.diving = !1),
      (this.springJump = this.power.shoes > 0),
      (this.vy = this.springJump ? 15.85 : _n),
      this.cue("up"));
  }
  changeLane(t) {
    ((this.laneStart = this.x), (this.laneTime = 0), (this.lane = t));
    const e = t * Gt - this.x;
    ((this.laneDur =
      Qi *
      (1 - 0.116 * w(15, 27, this.speed)) *
      U(Math.abs(e) / Gt, 0.62, 1.62)),
      (this.pushOff = e
        ? U((this.lateral * this.laneDur) / e, 0.62, 1.62)
        : 0));
  }
  trip(t, e) {
    if (!(this.justHit > 0 || this.invincible > 0)) {
      if (this.shield > 0 || this.stumble > 0) {
        this.crash(e);
        return;
      }
      ((this.stumble = 4.7),
        (this.justHit = 0.48),
        (this.shake = 0.46),
        (this.lean = -t * 1.18),
        this.cue("stumble", e));
    }
  }
  floorAt(t) {
    return this.landingRamp
      ? rt.ramp.h * U((this.distance - this.landingRamp.s - t) / rt.ramp.d)
      : this.ground;
  }
  crash(t) {
    if (!(this.invincible > 0)) {
      if (this.shield > 0) {
        ((this.shield = 0),
          (this.cooldown = this.coolingTime = 10),
          (this.invincible = 1.58),
          (this.shake = 0.86),
          t && (t.broken = !0),
          this.cue("break", t));
        return;
      }
      ((this.shake = 1),
        (this.lean = this.roll = 0),
        (this.vy = Math.min(
          0,
          0.5 * Ro * ft.sit - (this.y - this.ground) / ft.sit,
        )),
        (this.jumped = this.diving = !1),
        (this.collision = t),
        this.ground > 0 &&
          (this.landingRamp = this.route.blocks.find(
            (e) =>
              e.kind === "ramp" &&
              !e.broken &&
              Math.abs(this.x - e.lane * Gt) <= rt.ramp.w / 2 + 0.07 &&
              e.s <= this.distance &&
              this.distance - e.s < rt.ramp.d + 1.78,
          )),
        (this.mode = "crash"),
        (this.elapsed = 0),
        this.cue("bump", t));
    }
  }
  collect(t) {
    t.got = !0;
    const e = this.prizeFor(t);
    (e === "coin"
      ? (this.coins++,
        (this.score += 5 * this.multiplier),
        (this.streak =
          this.time - this.lastPickup < 0.56 ? this.streak + 1 : 1),
        this.streak % 10 === 0 && (this.score += 10 * this.multiplier),
        (this.lastPickup = this.time),
        (this.bestStreak = Math.max(this.bestStreak, this.streak)))
      : e === "box"
        ? this.boxes++
        : e === "letter"
          ? this.letters++
          : e === "flower"
            ? this.flowers++
            : ((this.power[e] = Ze[e]), e === "jet" && this.launch()),
      this.cue(e, t));
  }
  launch() {
    ((this.jetOrigin = this.y),
      (this.roll = this.vy = this.stumble = this.justHit = 0),
      (this.diving = this.jumped = this.springJump = !1));
    const t = [];
    let e = this.distance,
      s = e;
    for (let r = 0; r < Ze.jet * 60; r++) {
      const l = (r + 0.5) / 60,
        c = w(0, Co, l),
        h = w(0, Vi, Ze.jet - l);
      ((e += (Ee(e) * (1 + 0.36 * c * h)) / 60),
        !(l < Co - 0.272 || e < s || l > Ze.jet - 0.19) &&
          (t.push({ s: e, y: z(this.jetOrigin, Gi, c) * h + 0.964, t: l }),
          (s = e + 2.375)));
    }
    const o = this.route.runway(e),
      a = this.lane || (Math.floor(e / 30) & 1 ? -1 : 1),
      n = this.lane === 0 ? [0, a, 0, -a, 0, 0, o] : [a, 0, -a, 0, a, 0, o];
    !o && this.lane === 0 && (n[5] = a);
    for (const r of t) {
      const l = U((r.t - 1.704) / 0.924, 0, 6),
        c = Math.min(5, Math.floor(l)),
        h = z(n[c], n[c + 1], w(0.742, 1, l - c));
      this.route.item("coin", h, r.s, r.y).skyCoin = !0;
    }
  }
  fly(t) {
    const e = this.power.jet,
      s = w(0, Co, Ze.jet - e),
      o = w(0, Vi, e);
    ((this.flightMix = s * o),
      (this.climb = 4 * (s * (1 - s) - o * (1 - o))),
      (this.y =
        z(this.jetOrigin, Gi, s) * o +
        Math.sin(this.time * 3) * 0.18 * this.flightMix),
      (this.ground = this.vy = 0),
      e <= t &&
        ((this.y = this.flightMix = this.climb = 0),
        (this.landing = 1),
        (this.invincible = 0.86),
        this.cue("endJet")));
  }
  pickupHeight(t) {
    return t.y + (t.spring ?? 0) * this.shoeLift;
  }
  checkItems() {
    for (const t of this.route.items) {
      const e = t.s - this.distance;
      if (t.got || e < -1.6 || e > 13) continue;
      const s = t.lane * Gt - this.x,
        o = this.pickupHeight(t) - this.y - (this.sliding ? 0.5 : 0.98);
      t.kind === "coin" &&
      this.power.magnet > 0 &&
      Math.abs(o) < 7.5 &&
      e < 9 &&
      e > -0.6
        ? ((t.pull = Math.max(t.pull, w(9, 0, e))), e < 0.6 && this.collect(t))
        : Math.abs(e) < 0.88 &&
          Math.abs(s) < (this.sky ? 1.378 : 1.02) &&
          Math.abs(o) < (t.kind === "coin" ? 1.22 : 1.48) &&
          this.collect(t);
    }
  }
  physics(t) {
    let e = 0,
      s;
    const o = !this.airborne;
    for (const a of this.route.blocks) {
      const { w: n, d: r, h: l } = rt[a.kind],
        c = this.distance - io(a, this.distance);
      if (
        !(
          a.broken ||
          c < -0.18 ||
          c > r + 0.12 ||
          Math.abs(this.x - a.lane * Gt) > n / 2 + 0.07
        )
      )
        if (a.kind === "ramp") {
          const h = U(c / r) * l;
          this.y >= h - 0.23 && ((e = Math.max(e, h)), (s = a));
        } else
          a.kind !== "slide" &&
            a.kind !== "jump" &&
            this.y >= l - 0.2 &&
            ((e = l), (s = a));
    }
    ((this.ground = e),
      (this.y > e + 0.002 || this.vy > 0) &&
        ((this.vy -= Ro * t),
        (this.y += this.vy * t),
        o && this.y > e + 0.22 && (this.coyote = 0.105)),
      this.y <= e + 0.002 &&
        this.vy <= 0 &&
        (this.vy < -4 && ((this.landing = 1), this.cue("land")),
        (this.y = e),
        (this.vy = 0),
        (this.jumped = this.diving = this.springJump = !1),
        this.jumpBuffer > 0 && this.jump()));
    for (const a of this.route.blocks) {
      if (a.broken || a === s) continue;
      const { w: n, d: r, h: l } = rt[a.kind],
        c = this.distance - io(a, this.distance);
      a.kind === "tram" &&
        c > -21 &&
        c < -19 &&
        this.distance - this.lastBell > 48 &&
        ((this.lastBell = this.distance), this.cue("bell", a));
      const h = a.kind === "jump" || a.kind === "slide";
      if (h ? Math.abs(c - r * 0.5) > 0.216 : c < -0.2 || c > r + 0.06)
        continue;
      const f = this.x - a.lane * Gt;
      if (
        (!h &&
          a.kind !== "ramp" &&
          !a.judged &&
          c >= 0 &&
          ((a.judged = !0),
          a.lane === this.leftLane &&
            this.time - this.switchedAt < 0.221 &&
            this.y < 0.24 &&
            !this.stumble &&
            !this.invincible &&
            Math.abs(f) > n / 2 + 0.115 &&
            (this.skims++,
            (this.score += ao * this.multiplier),
            this.cue("skim", a))),
        Math.abs(f) > n / 2 + 0.115)
      )
        continue;
      h &&
        !a.judged &&
        c >= r * 0.5 &&
        ((a.judged = !0),
        (a.kind === "jump"
          ? this.jumped && Math.abs(this.vy) < 2.58
          : this.sliding && Math.abs(this.rolling - 0.5) < 0.146) &&
          Math.abs(f) < 0.8 &&
          this.ground < 0.01 &&
          !this.invincible &&
          (this.beats++,
          (this.score += ao * this.multiplier),
          this.cue("beat", a)));
      const d = a.kind === "ramp" ? l * U(c / r) : l;
      if (
        !(this.y > d - (a.kind === "jump" && this.vy < 0 ? 0.246 : 0.15)) &&
        !(
          !h &&
          a.kind !== "ramp" &&
          r - c < 0.44 &&
          Math.abs(f) > n / 2 - 0.08
        ) &&
        !(a.kind === "slide" && this.sliding)
      ) {
        if (this.invincible > 0) {
          a.broken = !0;
          continue;
        }
        if (Math.abs(f) > n / 2 - 0.34 && this.laneTime < 1) {
          const u = Math.sign(f);
          ((this.lane - a.lane) * u <= 0 &&
            this.changeLane(U(a.lane + u, -1, 1)),
            this.trip(-u, a));
          continue;
        }
        if ((this.crash(a), this.mode === "crash")) break;
      }
    }
  }
  tick(t) {
    if (
      this.paused ||
      ((this.clock += t),
      this.returning > 0 &&
        ((this.returning = Math.max(0, this.returning - t)),
        (t *= 1 - 0.71 * w(0, 0.46, this.returning))),
      this.mode === "intro" &&
        this.encore &&
        (t *= 1 + 0.96 * w(2.18, 1.456, this.elapsed)),
      (this.elapsed += t),
      (this.shake = K(this.shake, 0, 7.5, t)),
      this.mode === "menu" || this.mode === "result")
    )
      return;
    if (this.mode === "crash") {
      (this.y > this.ground &&
        ((this.vy -= Ro * t),
        (this.y = Math.max(this.ground, this.y + this.vy * t)),
        this.y === this.ground && (this.vy = 0)),
        (this.stumble = Math.max(0, this.stumble - t * 7)),
        (this.chase = K(this.chase, 1, 4, t)),
        this.elapsed >= ft.sit && this.elapsed - t < ft.sit && this.cue("sit"),
        this.elapsed >= ft.perch &&
          this.elapsed - t < ft.perch &&
          this.cue("perch"),
        this.elapsed >= ft.card &&
          ((this.mode = "result"),
          (this.elapsed -= ft.card),
          this.cue("finish")));
      return;
    }
    if (this.mode === "intro") {
      ((this.chase = w(0.28, 0.88, this.elapsed)),
        (this.speed = w(1, no, this.elapsed) * Ee(0)),
        (this.distance += this.speed * t),
        (this.step += this.speed * t * 0.78),
        this.elapsed >= no &&
          ((this.mode = "play"), (this.elapsed = 0), this.takeInputs()));
      return;
    }
    ((this.time += t),
      (this.shoeLift = K(
        this.shoeLift,
        this.power.shoes > 0 || this.springJump ? 1 : 0,
        18,
        t,
      )),
      (this.stumble = Math.max(0, this.stumble - t)),
      (this.justHit = Math.max(0, this.justHit - t)),
      (this.jumpBuffer = Math.max(0, this.jumpBuffer - t)),
      (this.rollBuffer = Math.max(0, this.rollBuffer - t)),
      (this.coyote = Math.max(0, this.coyote - t)),
      (this.invincible = Math.max(0, this.invincible - t)),
      (this.landing = Math.max(0, this.landing - t * 5.3)),
      this.diving || (this.roll = Math.max(0, this.roll - t)),
      !this.roll &&
        this.rollBuffer > 0 &&
        ((this.roll = Cs), (this.rollBuffer = 0), this.cue("down")),
      this.sky ||
        (this.shield > 0
          ? ((this.shield = Math.max(0, this.shield - t)),
            this.shield <= 0 &&
              ((this.cooldown = this.coolingTime = 8), this.cue("endBoard")))
          : ((this.cooldown = Math.max(0, this.cooldown - t)),
            this.pendingBoard && !this.cooldown && this.action("board"))),
      (this.chase = K(this.chase, this.stumble > 0 ? 1 : 0, 2.4, t)),
      (this.speed =
        Ee(this.distance) *
        (1 +
          0.36 * this.flightMix +
          0.132 * this.dash -
          0.3 * w(3.8, 4.72, this.stumble))));
    const e = this.distance;
    this.distance += this.speed * t;
    const s = this.stamp + 1;
    (e < Kt[s] &&
      this.distance >= Kt[s] &&
      ((this.stamp = s), this.cue("stamp")),
      (this.score += this.speed * t * this.multiplier),
      e0(this.distance) !== this.zone &&
        ((this.zone = e0(this.distance)), this.cue("district")),
      (this.step += t * (11.5 + 0.29 * (this.speed - 14))),
      this.route.prolong(this.distance),
      (this.laneTime = Math.min(1, this.laneTime + t / this.laneDur)));
    const o = this.x,
      a = this.laneTime;
    ((this.x = z(
      this.laneStart,
      this.lane * Gt,
      r1(a) + this.pushOff * a * (1 - a) ** 2,
    )),
      (this.lateral = (this.x - o) / t),
      (this.lean = K(this.lean, U(this.lateral / 22, -1, 1), 18, t)));
    const n = this.sky;
    n ? this.fly(t) : this.physics(t);
    for (const r of ["jet", "double", "shoes", "magnet"])
      this.power[r] = Math.max(0, this.power[r] - t);
    (n && !this.sky && this.takeInputs(),
      this.mode === "play" && this.checkItems());
  }
}
const f1 = `
const vec3 printY=vec3(.239,.59,.171);
const vec3 blackPoint=vec3(.0036,.0043,.0015);
const float contrast=1.04,shoulder=.028,chroma=1.037,vignette=.84;
vec3 printNight(vec3 linear){
  float level=dot(linear,printY);
  vec3 film=mix(vec3(level),linear,chroma);
  return max(film*(contrast+level*shoulder)-blackPoint,vec3(.001));
}
`,
  zi =
    f1 +
    `
uniform float portraitExposure;
varying vec3 clipPosition;
vec3 plateToScene(vec3 ink){
  // Invert the print curve, then solve the rational ACES RRT fit in
  // working space. This leaves HDR reflections and gameplay glows free
  // to go through the normal scene pass, not through a separate overlay.
  vec3 target=max(ink,vec3(.0))+blackPoint;
  float y=dot(target,printY);
  float v=(contrast+sqrt(contrast*contrast+4.*shoulder*y))*.5;
  vec3 ldr=mix(vec3(y),target,1./chroma)/v;
  const mat3 toFit=mat3(
    .643038,.059269,.005962,
    .311187,.931436,.063929,
    .045775,.009295,.930118);
  const mat3 fromFit=mat3(
    1.764741,-.147028,-.036337,
    -.675778,1.160252,-.162436,
    -.088963,-.013224,1.198773);
  vec3 f=clamp(toFit*ldr,.0,.927);
  vec3 a=1.-.983729*f;
  vec3 b=.0245786-.432951*f;
  vec3 c=-.000090537-.238081*f;
  vec3 x=(sqrt(b*b-4.*a*c)-b)/(2.*a);
  vec2 coord=.5*clipPosition.xy/max(.001,clipPosition.z);
  float loss=1.-vignette*dot(coord,coord);
  return max(fromFit*x,vec3(.0))*.6/(portraitExposure*max(.68,loss));
}
`,
  Gn =
    f1 +
    `
  uniform sampler2D tDepth;
  uniform vec2 pixel;
  uniform float photoWeight;
  uniform float portrait;
  uniform float focusAt;
  uniform float sprint;
  uniform float height;
  uniform float aspect;
  uniform vec4 player;
  uniform vec4 activity;
  uniform vec3 pulse;
  uniform vec4 impulse;
  float metres(vec2 uv){
    float d=texture2D(tDepth,uv).x;
    return (.067*340.)/(340.-d*(340.-.067));
  }
  vec3 echo(vec2 uv, float behind, vec3 tint){
    float extent=activity.x*behind;
    vec2 src=uv+vec2(extent*player.z/aspect,0.);
    vec2 relative=(src-player.xy)*vec2(aspect,1.)/player.z;
    float ellipse=length(relative*vec2(1.271,.86));
    if(ellipse>1.12)return vec3(0.);
    float delta=abs(metres(src)-player.w);
    float mask=(1.-smoothstep(.45,.95,delta))*(1.-smoothstep(.884,1.12,ellipse));
    vec3 img=texture2D(tDiffuse,src).rgb;
    mask*=smoothstep(-.881,-.246,relative.y);
    return mask*(.172*tint+img*.167);
  }
  float luma(vec3 c){return dot(c,printY);}
  // Resolve only discontinuities. The longer of the two local axes can
  // follow a lash, a tram rail or a shallow brim for several pixels.
  float edgeLuma(vec2 p){return luma(texture2D(tDiffuse,p).rgb);}
  vec3 antialias(vec2 uv,vec3 mid){
    vec2 h=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
    vec3 top=texture2D(tDiffuse,uv+v).rgb,bot=texture2D(tDiffuse,uv-v).rgb;
    vec3 right=texture2D(tDiffuse,uv+h).rgb,left=texture2D(tDiffuse,uv-h).rgb;
    float m=luma(mid),n=luma(top),s=luma(bot),w=luma(left),e=luma(right);
    float lo=min(m,min(min(n,e),min(s,w)));
    float hi=max(m,max(max(n,e),max(s,w)));
    float range=hi-lo;
    if(range<max(.0108,hi*.118))return mid;
    float ne=edgeLuma(uv+h+v),nw=edgeLuma(uv-h+v);
    float se=edgeLuma(uv+h-v),sw=edgeLuma(uv-h-v);
    float acrossY=abs(2.*w-nw-sw)+2.*abs(2.*m-n-s)+abs(2.*e-ne-se);
    float acrossX=abs(2.*n-nw-ne)+2.*abs(2.*m-w-e)+abs(2.*s-sw-se);
    bool alongX=acrossY>=acrossX;
    bool positive=abs(m-(alongX?n:e))>=abs(m-(alongX?s:w));
    vec3 other=alongX?(positive?top:bot):(positive?right:left);
    vec2 tangent=alongX?h:v;
    vec2 line=uv+(alongX?v:h)*(positive?.5:-.5);
    float farSide=luma(other);
    float mean=(m+farSide)*.5;
    float threshold=.222*abs(m-farSide);
    // Stop on either side at the end of this step, not the next stripe.
    float a1=edgeLuma(line-tangent)-mean,a2=edgeLuma(line+tangent)-mean;
    float d1=1.,d2=1.;
    for(int i=0;i<3;i++){
      bool f1=abs(a1)<threshold,f2=abs(a2)<threshold;
      if(!f1&&!f2)break;
      float stepLen=float(i+1);
      if(f1){d1+=stepLen;a1=edgeLuma(line-tangent*d1)-mean;}
      if(f2){d2+=stepLen;a2=edgeLuma(line+tangent*d2)-mean;}
    }
    float coverage=.5-min(d1,d2)/(d1+d2);
    if((d1<d2?a1:a2)*(m-mean)>=0.)coverage=0.;
    float fine=abs((2.*(n+e+s+w)+ne+nw+se+sw)/12.-m)/range;
    fine=smoothstep(.035,1.,fine);
    float weight=max(coverage,.47*fine*fine);
    // Bound the influence of bright linear lights before the print curve.
    float gain=clamp((m+.27)/(farSide+.27),.08,12.);
    return mix(mid,other,weight*gain/mix(1.,gain,weight));
  }
  // Integrate the peripheral street lights along the direction of travel.
  // Exclude the in-focus rider, including the tail that extends toward us.
  vec3 acceleration(vec2 uv,vec3 c,float d){
    float force=impulse.x;
    vec2 apex=vec2(.5-.069*activity.x,mix(.65,.56,impulse.z));
    vec2 dir=uv-apex;
    vec2 physical=(uv-player.xy)*vec2(aspect,1.)/max(player.z,.00001);
    float wing=impulse.z;
    float size=length(physical*mix(vec2(.99,.642),vec2(.598,.578),wing));
    float protect=(1.-smoothstep(.825,1.343,size))*
      (1.-smoothstep(1.02,1.832,abs(d-player.w+wing*.44)));
    float extent=length(dir*vec2(.98,.87));
    float mask=smoothstep(.093,.518,extent)*(1.-protect);
    if(mask*force<.009)return c;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    vec2 smear=dir*mask*(.157*force+.041*impulse.y);
    vec3 trail=c;
    float total=1.;
    float f,weight;
    vec3 light;
    #pragma unroll_loop_start
    for ( int i = 0; i < 9; i ++ ) {
      f=(float(UNROLLED_LOOP_INDEX)+jitter)*.111111;
      light=texture2D(tDiffuse,uv-smear*f).rgb;
      weight=(1.-.46*f)*clamp(.96/(.657+luma(light)),.114,1.);
      total+=weight;
      trail+=weight*light;
    }
    #pragma unroll_loop_end
    c=mix(c,trail/total,smoothstep(0.,.919,mask*force)*.993);
    // Reflected points stretch into translucent warm or sea-glass rays.
    // Quantise the angle, not the radius: streaks never cross the horizon.
    float theta=atan(dir.y,dir.x)*19.75;
    float id=floor(theta);
    float seed=fract(sin(id*14.37)*747.64);
    float needle=abs(fract(theta)-.5);
    float ray=1.-smoothstep(.0,.044+.141*seed,needle);
    float reach=fract(seed*9.11-impulse.w*1.891+extent*1.6);
    ray*=smoothstep(.0,.451,reach)*(1.-smoothstep(.67,.93,reach));
    vec3 glass=mix(vec3(1.,.473,.106),vec3(.064,.867,.943),wing);
    c+=glass*mask*mask*(.035+.068*impulse.y+.149*ray*seed)*force;
    return c;
  }
  vec3 sampleFrame(vec2 uv){
    vec3 color=texture2D(tDiffuse,uv).rgb;
    float d=metres(uv);
    float coc=portrait*smoothstep(focusAt+1.08,focusAt+6.7,d);
    // Keep the stopping tram's headlights out of the portrait. Reuse
    // the current depth and defocus pass; neither a mask nor a new target.
    float stage=activity.w*smoothstep(-.491,-.041,d-player.w);
    coc=max(coc,.843*stage);
    if(coc>.04){
      vec2 delta=pixel*coc*height*.0042;
      vec2 r=vec2(0.,1.);
      float total=1.;
      vec3 sum=color;
      for(int i=0;i<14;i++){
        r=mat2(-.73737,.67549,-.67549,-.73737)*r;
        vec2 location=uv+delta*r*sqrt((float(i)+.5)/14.);
        vec3 sampleColor=texture2D(tDiffuse,location).rgb;
        float weight=1.+min(luma(sampleColor),2.)*1.45;
        sum+=sampleColor*weight;
        total+=weight;
      }
      color=sum/total;
    }else if(photoWeight==0.)color=antialias(uv,color);
    vec2 outwards=uv-vec2(.5,.65);
    float speed=smoothstep(.16,.53,length(outwards))*sprint;
    if(impulse.x>.038){
      color=acceleration(uv,color,d);
    }else if(speed>.01){
      vec2 shift=outwards*.023*speed;
      vec3 pull=texture2D(tDiffuse,uv-shift).rgb+texture2D(tDiffuse,uv-shift*.54).rgb;
      color=mix(color,pull*.5,speed*.54);
    }
    float lean=abs(activity.x);
    if(lean>.055&&d>player.w+.19){
      vec3 traces=echo(uv,.517,vec3(.078,1.266,1.67))+
        .68*echo(uv,1.051,vec3(1.69,.151,.51));
      color+=traces*min(lean,1.)*.805*smoothstep(player.w+.19,player.w+.951,d);
    }
    float edge=dot(uv-.5,uv-.5);
    float haze=smoothstep(16.,71.,d)*(1.-smoothstep(92.,181.,d));
    float street=1.-smoothstep(.699,.968,uv.y);
    vec3 mottle=mix(vec3(.02,.014,.017),vec3(.008,.023,.031),uv.x);
    color+=haze*street*mottle*(1.-activity.y);
    color+=pulse*(.031+edge*1.36);
    vec2 delta=(uv-.5)*vec2(aspect,1.);
    color+=vec3(.47,.056,.132)*activity.z*smoothstep(.37,.961,length(delta))*.26;
    color*=1.-vignette*edge;
    color*=1.-.24*coc;
    color*=mix(vec3(1.),vec3(.894,.862,.89),coc);
    if(stage>.001){
      // A soft shoulder rather than hard clipping for the high beams
      // half a metre behind the cap. The pavement stays in focus.
      vec3 soft=color/(1.+1.635*color);
      color=mix(color,soft*vec3(.69,.794,.952)+vec3(.014,.01,.028),stage);
    }
    return color;
  }
`;
class Vn extends un {
  uniformsFx = {
    tDepth: { value: null },
    pixel: { value: new t0() },
    portrait: { value: 0 },
    photoWeight: { value: 0 },
    impulse: { value: new pe() },
    player: { value: new pe(0, 0, 1, 0) },
    activity: { value: new pe() },
    pulse: { value: new gt(0) },
    focusAt: { value: 3 },
    sprint: { value: 0 },
    height: { value: 900 },
    aspect: { value: 1 },
  };
  constructor() {
    (super(),
      Object.assign(this.uniforms, this.uniformsFx),
      (this.material.fragmentShader = this.material.fragmentShader
        .replace(
          "varying vec2 vUv;",
          `varying vec2 vUv;
` + Gn,
        )
        .replace(
          "gl_FragColor = texture2D( tDiffuse, vUv );",
          "gl_FragColor=vec4(sampleFrame(vUv),photoWeight>0.?photoWeight:1.);",
        )
        .replace(
          "// color space",
          `
        gl_FragColor.rgb=printNight(gl_FragColor.rgb);
      `,
        )));
  }
  set photoSample(t) {
    ((this.material.transparent = t > 0),
      (this.uniformsFx.photoWeight.value = t > 0 ? 1 / t : 0));
  }
  motion(t, e, s = 0) {
    ((this.uniformsFx.activity.value.w = s),
      this.uniformsFx.impulse.value.set(
        t.surge * (1 - 0.758 * t.crest),
        t.hit,
        t.air ? 1 : 0,
        e,
      ));
  }
  center = new D();
  subject(t, e, s, o, a, n, r) {
    const l = this.uniformsFx,
      c = this.center.set(e, s, 0).applyMatrix4(t.matrixWorldInverse),
      h = Math.max(0.08, -c.z),
      f = (0.5 * t.projectionMatrix.elements[5]) / h;
    return (
      c.applyMatrix4(t.projectionMatrix),
      l.player.value.set(0.5 + c.x * 0.5, 0.5 + c.y * 0.5, f, h),
      l.activity.value.set(o, a, n, 0),
      l.pulse.value.copy(r),
      h
    );
  }
  update(t, e, s, o) {
    const a = this.uniformsFx;
    ((a.tDepth.value = t.depthTexture),
      (a.portrait.value = e),
      (a.focusAt.value = s),
      (a.sprint.value = o),
      a.pixel.value.set(1 / t.width, 1 / t.height),
      (a.height.value = t.height),
      (a.aspect.value = t.width / t.height));
  }
}
const ai = 2,
  ge = 1600,
  re = 2e3,
  $o = ge / re,
  Qn = [
    [-0.375, -0.125],
    [0.375, 0.125],
    [0.125, -0.375],
    [-0.125, 0.375],
  ];
function Zn(i) {
  const t = new ke(
    new Zt(2, 2),
    new kt({
      uniforms: { sheet: { value: i }, portraitExposure: { value: 0.93 } },
      depthWrite: !1,
      depthTest: !1,
      vertexShader: `
      varying vec3 clipPosition;
      void main(){
        clipPosition=vec3(position.xy,1.);
        gl_Position=vec4(position.xy,.999,1.);
      }`,
      fragmentShader:
        zi +
        `
      uniform vec2 sheet;
      void main(){
        vec2 p=clipPosition.xy*sheet;
        vec2 softbox=p-vec2(-.13,.08);
        float key=exp(-.74*dot(softbox,softbox));
        float floorLight=exp(-13.*(p.y+.842)*(p.y+.842));
        vec3 paper=mix(vec3(.565,.53,.584),vec3(.826,.789,.827),key);
        paper+=.092*floorLight*exp(-.58*p.x*p.x);
        gl_FragColor=vec4(plateToScene(paper),1.);
      }`,
    }),
  );
  return ((t.frustumCulled = !1), (t.renderOrder = -10), t.layers.set(ai), t);
}
class Kn {
  active = !1;
  silk = !0;
  fraction = 1;
  sheet = new t0(1, 1);
  get plain() {
    return this.active && this.silk;
  }
  bind({ scene: t, hero: e }) {
    const s = (o) => o.layers.enable(ai);
    (e.root.traverse(s),
      e.shade.traverse(s),
      t.traverse((o) => {
        o instanceof xn && s(o);
      }),
      t.add(Zn(this.sheet)));
  }
  resize(t, e) {
    const s = Math.max(1, Math.min(e * 0.78, e - 112, (t * 0.93) / $o));
    ((this.fraction = s / e),
      document.documentElement.style.setProperty("--photo-height", s + "px"));
  }
  frame(t, e, s, o) {
    const a = this.silk ? 5.82 : 3.75,
      n = this.silk ? 0.082 : 0.169,
      r = e ? 0.121 : 0,
      l = z(1.007 + r * 0.44, 1.382 + r * 0.63 + o, s),
      c = z(2.426 + r, 1.726 + r * 0.73, s);
    (t.position.set(
      Math.sin(n) * a,
      1.55 + 0.204 * s + o * s,
      -Math.cos(n) * a,
    ),
      t.lookAt(0, l, 0.072),
      t.clearViewOffset(),
      (t.fov =
        (2 * Math.atan((c * 0.5) / (a * this.fraction)) * 180) / Math.PI),
      t.updateProjectionMatrix(),
      this.silk &&
        (t.layers.set(ai),
        this.sheet.set(t.aspect / $o, 1).divideScalar(this.fraction)));
  }
  async expose(t) {
    const { renderer: e, scene: s, lens: o, camera: a, bloom: n } = t,
      r = a.clone();
    ((r.aspect = $o),
      (r.fov =
        (2 *
          Math.atan(Math.tan((r.fov * Math.PI) / 360) * this.fraction) *
          180) /
        Math.PI),
      r.updateProjectionMatrix());
    const l = new si(ge, re, { type: Ja, depthTexture: new Xa(ge, re) }),
      c = new si(ge, re, { depthBuffer: !1 }),
      h = new Uint8Array(ge * re * 4),
      f = this.sheet.clone(),
      d = o.renderToScreen,
      u = e.autoClear;
    try {
      try {
        (this.sheet.set(1, 1),
          o.update(l, this.silk ? 0 : 1, r.position.length(), 0),
          (o.renderToScreen = !1));
        const y = this.silk || t.quality ? 4 : 2;
        for (let x = 0; x < y; x++) {
          const [S, M] = Qn[x];
          (r.setViewOffset(ge, re, S, M, ge, re),
            (e.autoClear = !0),
            e.setRenderTarget(l),
            e.render(s, r),
            this.silk || n.render(e, c, l, 0, !1),
            (e.autoClear = !1),
            (o.photoSample = x + 1),
            o.render(e, c, l, 0, !1));
        }
      } finally {
        ((e.autoClear = u),
          e.setRenderTarget(null),
          (o.photoSample = 0),
          (o.renderToScreen = d),
          this.sheet.copy(f),
          l.dispose());
      }
      await e.readRenderTargetPixelsAsync(c, 0, 0, ge, re, h);
    } finally {
      c.dispose();
    }
    const p = document.createElement("canvas");
    ((p.width = ge), (p.height = re));
    const m = p.getContext("2d"),
      v = m.createImageData(ge, re),
      g = 4 * ge;
    for (let y = 0; y < re; y++)
      v.data.set(h.subarray(y * g, (y + 1) * g), (re - y - 1) * g);
    return (
      m.putImageData(v, 0, 0),
      new Promise((y, x) => p.toBlob((S) => (S ? y(S) : x()), "image/png"))
    );
  }
}
const Xn = "" + new URL("melody-B2SFoUNW.glb", import.meta.url).href,
  Jn = "" + new URL("blue-rose-CBKbfkJM.glb", import.meta.url).href,
  d1 = "" + new URL("jiaozi-DSlwE_bg.png", import.meta.url).href,
  lo = new Map();
function St(i, t = 0.63, e = 0.03) {
  const s = "s" + i + ":" + t + ":" + e;
  let o = lo.get(s);
  return (
    o || ((o = new ve({ color: i, roughness: t, metalness: e })), lo.set(s, o)),
    o
  );
}
function _(i, t = 1) {
  const e = "e" + i + ":" + t;
  let s = lo.get(e);
  return (
    s || ((s = new Wt({ color: new gt(i).multiplyScalar(t) })), lo.set(e, s)),
    s
  );
}
function i0(i, t, e) {
  const s = document.createElement("canvas");
  ((s.width = i), (s.height = t));
  const o = s.getContext("2d");
  return (e(o), s);
}
function a0(i, t = !1) {
  const e = new kn(i);
  return (
    (e.colorSpace = We),
    t && (e.wrapS = e.wrapT = e1),
    (e.anisotropy = 4),
    e
  );
}
function Jt(i, t, e = 0, s = 0, o = 0) {
  return (i.position.set(e, s, o), t.add(i), i);
}
function at(i, t = 0, e = 0, s = 0) {
  return Jt(new X(), i, t, e, s);
}
function H(i, t, e, s = 0, o = 0, a = 0) {
  return Jt(new ke(t, typeof e == "object" ? e : St(e)), i, s, o, a);
}
const tr = new t1(),
  er = new Zt(),
  sr = new S0(1, 18, 12),
  or = new S0(1, 10, 7);
function ir(i, t, e, s, o) {
  const a = 2 * s + 1,
    n = 0.5 / a,
    r = new t1(1, 1, 1, a, a, a),
    l = r.getAttribute("position"),
    c = r.getAttribute("normal");
  o = Math.min(o, i * 0.5, t * 0.5, e * 0.5);
  const h = new D(),
    f = (d) => Math.sign(d) * Math.max(0, Math.abs(d) - n - 1e-7);
  for (let d = 0; d < l.count; d++) {
    const u = l.getX(d),
      p = l.getY(d),
      m = l.getZ(d);
    (h.set(f(u), f(p), f(m)).normalize(),
      c.setXYZ(d, h.x, h.y, h.z),
      l.setXYZ(
        d,
        (i * 0.5 - o) * Math.sign(u) + h.x * o,
        (t * 0.5 - o) * Math.sign(p) + h.y * o,
        (e * 0.5 - o) * Math.sign(m) + h.z * o,
      ));
  }
  return r;
}
function b(i, t, e, s, o, a, n, r, l = 0, c = 1) {
  const h = H(i, l ? ir(a, n, r, c, l) : tr, t, e, s, o);
  return (l || h.scale.set(a, n, r), h);
}
function V(i, t, e, s, o, a, n, r, l = !1) {
  const c = H(i, l ? or : sr, t, e, s, o);
  return (c.scale.set(a, n, r), c);
}
function P(i, t, e, s, o, a, n, r = 18, l = a) {
  return H(i, new Mn(a, l, n, r), t, e, s, o);
}
function At(i, t, e, s, o, a, n, r = 24) {
  return H(i, new Pi(a, n, 6, r), t, e, s, o);
}
function p1(i, t, e, s, o, a, n, r = 0) {
  const l = H(i, er, t, e, s, o);
  return (l.scale.set(a, n, 1), (l.rotation.y = r), l);
}
function I(i, t, e, s, o = e.length * 3, a = 6) {
  const n = e.map((l) => new D(...l)),
    r = e.length > 2 ? new Si(n) : new Sn(...n);
  return H(i, new s1(r, o, s, a, !1), t);
}
function lt(i, t, e, s = !1, o = !1) {
  const a = [],
    n = [],
    r = [],
    l = [];
  for (let h = 0; h <= t; h++)
    for (let f = 0; f <= i; f++) {
      const d = f / i,
        u = h / t,
        [p, m, v, g = d, y = u, x, S, M] = e(d, u);
      (a.push(p, m, v), n.push(g, y), x != null && l.push(x, S, M));
      const A = f + h * (i + 1);
      if (h < t && f < i) {
        const j = A + i + 1;
        s
          ? r.push(A, j, A + 1, j, j + 1, A + 1)
          : r.push(A, A + 1, j, j, A + 1, j + 1);
      }
    }
  const c = new Me();
  if (
    (c.setAttribute("position", new xt(a, 3)),
    c.setAttribute("uv", new xt(n, 2)),
    l.length && c.setAttribute("color", new xt(l, 3)),
    c.setIndex(r),
    c.computeVertexNormals(),
    o)
  ) {
    const h = c.getAttribute("normal");
    for (let f = 0; f <= t; f++) {
      const d = f * (i + 1),
        u = d + i,
        p = new D()
          .fromBufferAttribute(h, d)
          .add(new D().fromBufferAttribute(h, u))
          .normalize();
      (h.setXYZ(d, p.x, p.y, p.z), h.setXYZ(u, p.x, p.y, p.z));
    }
  }
  return c;
}
function Is(i, t, e, s = 24, o = 0, a = 0) {
  const n = e[0][0],
    r = e[e.length - 1][0] - n;
  return H(
    i,
    lt(
      s,
      e.length - 1,
      (l, c) => {
        const [h, f, d, u = 0] = e[Math.round(c * (e.length - 1))],
          p = l * $,
          m = 1 + a * Math.cos(p * o);
        return [
          Math.sin(p) * f * m,
          h,
          u + Math.cos(p) * d * m,
          l,
          (h - n) / (r || 1),
        ];
      },
      !1,
      !0,
    ),
    t,
  );
}
function V0(i, t, e, s = [1, 0, 0], o = 10, a = e.length * 3) {
  const n = new Si(e.map((f) => new D(f[0], f[1], f[2]))),
    r = new D(...s).normalize(),
    l = new D(),
    c = new D(),
    h = lt(
      o,
      a,
      (f, d) => {
        const u = U(d * (e.length - 1), 0, e.length - 1),
          p = Math.min(Math.floor(u), e.length - 2),
          m = z(e[p][3], e[p + 1][3], u - p),
          v = z(e[p][4] ?? e[p][3], e[p + 1][4] ?? e[p + 1][3], u - p),
          g = n.getPoint(d),
          y = n.getTangent(d);
        return (
          c.crossVectors(r, y).normalize(),
          l.crossVectors(y, c).normalize(),
          g
            .addScaledVector(c, v * Math.cos(f * $))
            .addScaledVector(l, m * Math.sin(f * $)),
          [g.x, g.y, g.z, f, d]
        );
      },
      !1,
      !0,
    );
  return H(i, h, t);
}
const Eo = new Map();
function ar(i) {
  if (
    (i instanceof ve || i instanceof Wt) &&
    !i.map &&
    !i.transparent &&
    !i.vertexColors &&
    i.side === xo &&
    !i.userData.unique
  ) {
    const t =
      i instanceof Wt
        ? "flat"
        : "s" + i.roughness + ":" + i.metalness + ":" + i.emissive.getHex();
    if (!Eo.has(t)) {
      const e = i.clone();
      (e.color.set(16777215), (e.vertexColors = !0), Eo.set(t, e));
    }
    return Eo.get(t);
  }
  return i;
}
function be(i, t = !1, e) {
  const s = new Map();
  for (const o of i.children) {
    if (!(o instanceof ke) || o instanceof Y0 || o.userData.dynamic) {
      t && o instanceof X && be(o, !0, e);
      continue;
    }
    const a = ar(o.material);
    (s.has(a) || s.set(a, []), s.get(a).push(o));
  }
  for (const [o, a] of s) {
    if (a.length === 1) continue;
    const n = [];
    for (const l of a) {
      l.updateMatrix();
      const c = new Me().copy(l.geometry).applyMatrix4(l.matrix),
        h = c.getAttribute("position").count;
      if (
        (c.index || c.setIndex(Array.from({ length: h }, (f, d) => d)),
        o !== l.material)
      ) {
        const f = new De(new Float32Array(h * 3), 3),
          d = l.material.color;
        for (let u = 0; u < h; u++) f.setXYZ(u, d.r, d.g, d.b);
        c.setAttribute("color", f);
      }
      (n.push(c), i.remove(l));
    }
    const r = mn(n, !1);
    (e?.(r, o), H(i, r, o));
    for (const l of n) l.dispose();
  }
  return i;
}
let Zi;
function Xe(i, t, e, s = 0.75) {
  Zi ??= new Wt({
    color: 1248550,
    map: a0(
      i0(128, 128, (n) => {
        const r = n.createRadialGradient(64, 64, 4, 64, 64, 64);
        (r.addColorStop(0, "#fff"),
          r.addColorStop(0.38, "#ffffffbf"),
          r.addColorStop(1, "#ffffff00"),
          (n.fillStyle = r),
          n.fillRect(0, 0, 128, 128));
      }),
    ),
    transparent: !0,
    depthWrite: !1,
  });
  const o = Zi.clone();
  o.opacity = s;
  const a = p1(i, o, 0, 0.021, 0, t, e);
  return ((a.rotation.x = -Math.PI / 2), a);
}
const nr = [
    [44, 581],
    [49, 557],
    [65, 522],
    [91, 513],
    [119, 529],
    [154, 543],
    [185, 536],
    [206, 504],
    [236, 463],
    [284, 427],
    [323, 414],
    [347, 415],
    [375, 383],
    [421, 351],
    [468, 338],
    [509, 342],
    [530, 351],
    [556, 329],
    [608, 308],
    [657, 307],
    [696, 318],
    [731, 344],
    [804, 361],
    [911, 399],
    [969, 426],
    [1015, 462],
    [1041, 503],
    [1049, 540],
    [1080, 569],
    [1108, 584],
    [1141, 574],
    [1168, 559],
    [1197, 570],
    [1208, 600],
    [1201, 652],
    [1183, 702],
    [1153, 742],
    [1128, 764],
    [1103, 822],
    [1051, 888],
    [980, 944],
    [882, 996],
    [770, 1032],
    [619, 1055],
    [465, 1040],
    [357, 1008],
    [271, 965],
    [194, 907],
    [139, 832],
    [115, 772],
    [105, 723],
    [73, 684],
    [53, 638],
    [46, 602],
  ],
  rr = [
    [701, 372],
    [707, 353],
    [749, 330],
    [755, 311],
    [756, 272],
    [767, 241],
    [792, 218],
    [838, 210],
    [902, 215],
    [969, 237],
    [1025, 276],
    [1055, 319],
    [1056, 354],
    [1036, 385],
    [1011, 404],
    [997, 428],
    [972, 418],
    [942, 430],
    [883, 434],
    [803, 424],
    [744, 406],
    [710, 388],
  ];
function Ki(i, t) {
  let e = 0;
  for (; e < i.length - 2 && i[e + 1][0] < t; ) e++;
  const s = i[Math.max(0, e - 1)],
    o = i[e],
    a = i[e + 1],
    n = i[Math.min(i.length - 1, e + 2)],
    r = a[0] - o[0],
    l = (t - o[0]) / r,
    c = (r * (a[1] - s[1])) / (a[0] - s[0]),
    h = (r * (n[1] - o[1])) / (n[0] - o[0]);
  return (
    o[1] +
    (a[1] - o[1]) * l * l * (3 - 2 * l) +
    l * (1 - l) * (c * (1 - l) - h * l)
  );
}
function lr(i, t, e = !1) {
  const s = i[0][0],
    o = i[i.length - 1][0],
    a = lt(
      e ? 84 : 148,
      48,
      (l, c) => {
        const h = s + (o - s) * (0.5 - 0.5 * Math.cos(l * Math.PI)),
          f = Ki(i, h),
          d = Ki(t, h),
          u = Math.max(0, d - f),
          p = c * $,
          m = Math.sin(p),
          v = 0.5 - 0.5 * Math.cos(p),
          g = f + v * u,
          y = Math.pow(Math.abs(h - 623) / 587, 3),
          x = w(614, 359, g),
          S = Math.sin(((h + 62 * Math.sin(0.0057 * g)) * $) / 185),
          M = e ? 84 + w(310, 417, g) * 53 : y * 94 - 28 * x,
          A = Math.sin(Math.PI * l),
          j = e ? 170 * A : 285 * A * (1 - x * (0.152 + 0.07 * S)),
          R = M + j * m,
          q = 1 - w(0.18, 0.62, Math.abs(m)),
          Y = h + (e ? 877 - h : 624 - h) * 0.036 * q,
          T = g + (0.5 - v) * 0.102 * u * q;
        return [
          (h - 623) / 2264,
          (675 - g - (e ? 24 : 0)) / 2264,
          R / 2264,
          Y / 1254,
          1 - T / 1254,
        ];
      },
      !0,
    ),
    n = a.getAttribute("normal"),
    r = e ? 85 : 149;
  for (let l = 0; l < r; l++) {
    const c = l + r * 48,
      h = new D()
        .fromBufferAttribute(n, l)
        .add(new D().fromBufferAttribute(n, c))
        .normalize();
    (n.setXYZ(l, h.x, h.y, h.z), n.setXYZ(c, h.x, h.y, h.z));
  }
  return a;
}
function cr() {
  return a0(
    i0(1024, 1024, (i) => {
      i.scale(1024 / 1254, 1024 / 1254);
      const t = (o, a) => {
          ((i.fillStyle = a), i.fill(new Path2D(o)));
        },
        e = i.createLinearGradient(0, 407, 0, 1085);
      (e.addColorStop(0, "#fff5df"),
        e.addColorStop(0.53, "#fff7e9"),
        e.addColorStop(1, "#ffecdb"),
        (i.fillStyle = e),
        i.fillRect(0, 0, 1254, 1254),
        t(
          "M0 558 Q100 734 163 726 C279 1097 988 1102 1103 749 Q1220 714 1254 611 L1254 1195 H0Z",
          "#ffdbb6",
        ));
      const s = [
        "M342 432 C292 501 290 563 198 591 Q290 578 339 562 Q302 511 342 432",
        "M527 365 C417 387 458 536 361 564 Q454 537 511 529 Q458 496 527 365",
        "M708 352 C600 396 634 494 543 549 Q626 533 671 555 Q608 494 708 352",
        "M896 421 C832 427 817 559 715 565 Q797 554 827 579 Q808 513 896 421",
        "M1034 516 C959 469 918 603 845 604 Q965 591 984 672 Q926 559 1034 516",
      ];
      for (const [o, a] of s.entries()) t(a, o % 2 ? "#ffd7ae" : "#ffdbb8");
      (t("M706 378 Q729 477 937 475 L1010 411 L734 312Z", "#f2c3ae"),
        t(
          "M75 563 Q107 614 146 611 Q86 651 75 563 M1106 635 Q1169 615 1172 589 Q1176 651 1106 635",
          "#fffefd",
        ));
    }),
  );
}
const ji = new o0().load(d1);
ji.colorSpace = We;
ji.anisotropy = 8;
const hr = cr(),
  fr = `
  uniform float beat;
  uniform float cover;
  uniform float pulse;
  uniform float pride;
  varying vec2 p;
  varying vec3 norm;
  varying float side;
  void main(){
    p=vec2(uv.x,1.-uv.y)*1254.;
    norm=normalMatrix*normal;
    side=normal.z;
    vec3 q=position;
    float ear=smoothstep(.15,.257,abs(q.x));
    q.y+=(.014*ear+.006*cover)*sin(beat*7.1+q.x*6.61);
    q.y+=.008*cover*pulse;
    q.y+=pride*(.014*cover+.013*ear*(1.-cover));
    q.x-=pride*.006*cover;
    q.x+=.003*cover*sin(beat*7.);
    q.x*=1.-.041*pulse;
    q.y*=1.+.077*pulse;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
  }`,
  dr = `
  varying vec2 p;
  varying vec3 norm;
  varying float side;
  uniform sampler2D picture;
  uniform sampler2D backArt;
  uniform float blink;
  uniform float cover;
  uniform float beat;
  uniform float rest;
  uniform float pride;
  vec4 at(vec2 v){return texture2D(picture,vec2(v.x,1254.-v.y)/1254.);}
  vec3 lid(vec3 ink,vec2 centre){
    vec2 off=p-centre;
    float r=length(off);
    if(r>52.||blink<.001)return ink;
    vec2 stretched=off;
    stretched.y/=(1.-.951*blink);
    float k=length(stretched);
    vec3 eye=at(centre+stretched*min(1.,40./max(.001,k))).rgb;
    float line=1.-smoothstep(41.,45.,k);
    vec3 color=mix(vec3(.991,.861,.755),eye,line*(1.-smoothstep(.814,.92,blink)));
    float curve=off.y+.008*(38.*38.-off.x*off.x);
    float brush=(1.-smoothstep(3.,8.,abs(curve)))*(1.-smoothstep(29.,42.,abs(off.x)));
    color=mix(color,vec3(.137,.041,.023),brush*smoothstep(.72,.962,blink));
    return mix(ink,color,smoothstep(.0,.33,blink)*(1.-smoothstep(47.,52.,r)));
  }
  void main(){
    vec3 line=vec3(.115,.034,.024);
    vec2 v=p;
    float hand=1.-smoothstep(62.,126.,length(v-vec2(205.,661.)));
    v.x+=hand*13.*sin(beat*8.7);
    v.y+=hand*18.*cos(beat*8.7);
    float fist=1.-smoothstep(66.,152.,length(v-vec2(938.,824.)));
    v.y+=pride*(fist*(42.+15.*sin(13.*beat))+hand*44.);
    v.x+=pride*(hand*11.-fist*22.);
    float mouth=1.-smoothstep(57.,97.,length(v-vec2(579.,717.)));
    v.y+=mouth*(v.y-688.)*((.086+.067*sin(13.*beat))*(1.-rest)-pride*.127);
    vec4 paint=at(v);
    vec3 front=mix(line,paint.rgb,smoothstep(.16,.69,paint.a));
    vec3 back=texture2D(backArt,vec2(p.x,1254.-p.y)/1254.).rgb;
    if(cover>.5){
      float stripe=p.y-319.-.358*(p.x-802.)-.00044*pow(abs(p.x-842.),2.);
      back=mix(vec3(.122,.119,.442),vec3(.052,.034,.176),smoothstep(-58.,6.,stripe));
      back=mix(back,vec3(.973,.654,.116),1.-smoothstep(10.,14.,abs(stripe)));
      back=mix(back,line,smoothstep(28.,42.,stripe));
    }else{
      front=lid(lid(front,vec2(431.,635.)),vec2(741.,678.));
      // Behind the peak there is only pastry, never another cap.
      if(v.x>685.&&v.y<449.&&v.x<1016.)front=mix(back,front,smoothstep(429.,449.,v.y));
      if(v.y<559.&&v.x>995.&&front.r<.27)front=back;
    }
    vec3 col=mix(back,front,smoothstep(-.077,.132,side));
    if(cover>.5&&side<.49&&col.r<.24&&col.b<.167)col=vec3(.064,.048,.27);
    if(cover<.5&&col.r<.29&&
      (p.y<559.||p.y>939.||p.x<112.||p.x>1027.||side<.397))col=back;
    vec3 n=normalize(norm);
    float edge=abs(n.z);
    col=mix(col,vec3(.124,.036,.022),1.-smoothstep(.223,.33,edge));
    col*=.971+.059*max(.0,n.y-.38*n.x);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`;
class pr {
  root = new X();
  uniform = {
    picture: { value: ji },
    backArt: { value: hr },
    beat: { value: 0 },
    blink: { value: 0 },
    rest: { value: 0 },
    pulse: { value: 0 },
    pride: { value: 0 },
  };
  constructor() {
    this.root.name = "餃子車長";
    const t = (e, s) => {
      const o = new kt({
        uniforms: { ...this.uniform, cover: { value: s } },
        vertexShader: fr,
        fragmentShader: dr,
        toneMapped: !1,
      });
      H(this.root, e, o);
    };
    for (const [e, s] of [
      [nr, 0],
      [rr, 1],
    ]) {
      const o = e.reduce((a, [n], r) => (n > e[a][0] ? r : a), 0);
      t(lr(e.slice(0, o + 1), [...e.slice(o), e[0]].reverse(), s === 1), s);
    }
  }
  animate(t, e, s = 0) {
    const o = this.uniform,
      a = (t % 3.814) - 0.83;
    return (
      (o.beat.value = t),
      (o.blink.value = w(0, 0.093, a) * w(0.227, 0.117, a)),
      (o.pulse.value = Math.sin(t * (8.2 - 2.147 * e))),
      (o.rest.value = e),
      (o.pride.value = s),
      0.168 * (1 + 0.077 * o.pulse.value)
    );
  }
}
function ur() {
  return a0(
    i0(512, 512, (i) => {
      ((i.lineJoin = i.lineCap = "round"), i.translate(128, 128));
      const t = i.createLinearGradient(0, -88, 0, 89);
      (t.addColorStop(0, "#fff8bf"),
        t.addColorStop(0.39, "#ffdc41"),
        t.addColorStop(1, "#f79122"));
      const e = new Path2D();
      for (let r = 0; r < 10; r++) {
        const l = (r * $) / 10,
          c = r % 2 ? 49 : 94;
        e.lineTo(Math.sin(l) * c, -Math.cos(l) * c);
      }
      (e.closePath(),
        (i.strokeStyle = "#ae491d"),
        (i.lineWidth = 29),
        i.stroke(e),
        (i.strokeStyle = "#fff2aa"),
        (i.lineWidth = 18),
        i.stroke(e),
        (i.fillStyle = t),
        i.fill(e),
        (i.lineWidth = 8),
        (i.strokeStyle = "#fffae3"),
        i.stroke(new Path2D("M-50 -15 L-20 -20 L-8 -42")),
        i.translate(256, 0));
      const s = i.createRadialGradient(0, 0, 6, 0, 0, 121);
      (s.addColorStop(0, "#fff4caff"),
        s.addColorStop(0.48, "#ffb53263"),
        s.addColorStop(1, "#ff761400"),
        (i.fillStyle = s),
        i.fillRect(-123, -123, 246, 246),
        (i.fillStyle = "#fffbd9"),
        i.fill(
          new Path2D(
            "M0 -104Q10 -12 81 0Q10 12 0 104Q-10 12 -81 0Q-10 -12 0 -104",
          ),
        ),
        i.translate(-256, 256));
      const o = new Path2D(
        "M-99 -66H99Q110 -66 110 -54V-17A17 17 0 0 0 110 17V54Q110 66 99 66H-99Q-110 66 -110 54V17A17 17 0 0 0 -110 -17V-54Q-110 -66 -99 -66Z",
      );
      ((i.strokeStyle = "#713338"),
        (i.lineWidth = 20),
        i.stroke(o),
        (i.strokeStyle = "#ffe09c"),
        (i.lineWidth = 11),
        i.stroke(o));
      const a = i.createLinearGradient(23, -64, 1, 65);
      (a.addColorStop(0, "#ff8576"),
        a.addColorStop(0.55, "#ff4760"),
        a.addColorStop(1, "#b81a52"),
        (i.fillStyle = a),
        i.fill(o),
        (i.fillStyle = "#fff2b9"),
        i.fill(
          new Path2D("M-19 38C-81 -5 -52 -53 -19 -24C17 -56 44 -5 -19 38Z"),
        ),
        (i.lineWidth = 6));
      for (let r = -2; r <= 2; r++)
        (i.beginPath(),
          i.moveTo(56, r * 23 - 5),
          i.lineTo(56, r * 23 + 5),
          i.stroke());
      i.translate(256, 0);
      const n = new Path2D(
        "M-87 -4Q-95 -11 -84 -21L-4 -99Q22 -116 33 -91Q42 -70 23 -63ZM-51 38Q-62 31 -50 20L74 -26Q103 -31 103 -4Q104 17 88 20ZM-63 75Q-66 63 -52 60L19 62Q41 65 34 85Q30 103 8 99Z",
      );
      ((i.lineWidth = 14),
        (i.strokeStyle = "#8d431e"),
        i.stroke(n),
        (i.lineWidth = 7),
        (i.strokeStyle = "#fff6c5"),
        i.stroke(n),
        (i.fillStyle = "#ffcc36"),
        i.fill(n));
    }),
  );
}
const mr = `
  attribute vec4 at,stamp;
  varying vec2 paper;
  varying float alpha;
  void main(){
    vec4 p=modelViewMatrix*vec4(at.xyz,1.);
    float a=stamp.x;
    vec2 offset=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
    p.xy+=offset*at.w;
    paper=(uv*.975+.0125+stamp.yz)*.5;
    alpha=stamp.w;
    gl_Position=projectionMatrix*p;
  }`,
  vr = `
  uniform sampler2D album;
  varying vec2 paper;
  varying float alpha;
  void main(){
    vec4 ink=texture2D(album,paper);
    // Present only the cutout to the lens. The distant shop behind the
    // ticket must not decide the focus of the heart printed on its face.
    float opacity=ink.a*alpha;
    if(opacity<.083)discard;
    gl_FragColor=vec4(ink.rgb*1.105,opacity);
    #include <colorspace_fragment>
  }`;
class br {
  marks = new G0();
  at = new k0(new Float32Array(64), 4).setUsage(Nt);
  stamp = new k0(new Float32Array(64), 4).setUsage(Nt);
  point = new D();
  count = 0;
  root;
  constructor(t) {
    const e = new Zt(1, 1),
      s = this.marks;
    (s.setAttribute("position", e.attributes.position),
      s.setAttribute("uv", e.attributes.uv),
      s.setIndex(e.index),
      s.setAttribute("at", this.at),
      s.setAttribute("stamp", this.stamp),
      (s.instanceCount = 0));
    const o = (this.root = H(
      t,
      s,
      new kt({
        uniforms: { album: { value: ur() } },
        vertexShader: mr,
        fragmentShader: vr,
        transparent: !0,
        depthWrite: !0,
        toneMapped: !1,
      }),
    ));
    ((o.frustumCulled = !1), (o.renderOrder = 11), o.layers.set(1));
  }
  mark(t, e, s, o, a, n, r = 1) {
    (this.at.setXYZW(this.count, e, s, o, a),
      this.stamp.setXYZW(this.count++, n, t % 2, t < 2 ? 1 : 0, r));
  }
  update(t, e, s, o, a) {
    this.count = 0;
    const n = this.root.parent.position,
      r = w(ft.sit, 0.982, t) * w(ft.wake, 3.491, t);
    if (r > 0) {
      const d = (o ? 0.593 : 0.497) * (0.75 + 0.25 * r);
      for (let u = 0; u < 3; u++)
        for (let p = 0; p < 3; p++) {
          const m = t * 3.73 + (u * $) / 3 - 0.214 * p,
            v = d * Math.cos(m),
            g = Math.sin(m),
            y = -0.017 - 0.123 * g + 0.079 * Math.sin(2 * m + 0.71),
            x =
              (p ? 0.088 - 0.024 * p : 0.153 + 0.018 * Math.sin(6 * t + u)) * r;
          this.mark(
            p ? 1 : 0,
            e.x - n.x + v,
            e.y - n.y + y,
            e.z - n.z + 0.347 * g,
            x,
            m * 0.781,
            (1 - 0.244 * p) * r,
          );
        }
    }
    const l = t - ft.hop,
      c = Math.min(l, a - 0.155),
      h = w(-0.112, 0.132, l) * w(2.062, 1.743, l),
      f = Math.max(h, w(0.013, 0.185, a) * w(1.163, 0.858, a));
    if (f > 0) {
      const d = f + 0.197 * w(0.026, 0.116, c) * w(0.275, 0.13, c),
        u = Math.sin(l * 11.8),
        p = this.point
          .set(-0.172 - 0.124 * d, 0.039 + (0.068 + 0.027 * u) * d, 0.133)
          .multiply(s.scale)
          .applyQuaternion(s.quaternion);
      this.mark(
        2,
        p.x,
        p.y,
        p.z,
        0.276 * d,
        -0.529 - 0.201 * u + s.rotation.z,
        f,
      );
      const m = w(0, 0.106, c) * w(0.723, 0.478, c);
      (m > 0 && this.mark(3, 0.329, 0.115, 0.018, 0.191 * m, -0.027),
        this.mark(
          1,
          p.x - 0.092,
          p.y + 0.128,
          p.z,
          0.107 * f * (0.54 + 0.46 * Math.sin(l * 15.1)),
          0.32,
        ));
    }
    ((this.root.visible = this.count > 0),
      (this.marks.instanceCount = this.count),
      this.count && (this.at.needsUpdate = this.stamp.needsUpdate = !0));
  }
}
class gr {
  turn = 0;
  recoil = 0;
  brace = 0;
  reach = 0;
  sit = 0;
  bump = 0;
  bend = 0;
  slide = 0;
  kick = 0;
  sway = 0;
  peek = 0;
  tap = 0;
  lap = 0;
  time = -1;
  sample(t, e) {
    if (t < 0 && this.time < 0) return;
    this.time = t;
    const s = t - ft.sit,
      o = U(1 + s / 0.388);
    ((this.turn = w(0.059, 0.443, t)),
      (this.recoil = w(0, 0.098, t) * w(0.307, 0.114, t)),
      (this.brace = w(0.114, 0.334, t) * w(0.618, 0.401, t)),
      (this.reach = w(0.245, 0.677, t)),
      (this.kick = w(0.129, 0.427, t) * w(0.709, 0.454, t)),
      (this.sit = o * o));
    const a = (c, h) => {
      const f = U((s - c) / h);
      return 4 * f * (1 - f);
    };
    ((this.bump = 0.038 * a(0, 0.183) + 0.009 * a(0.183, 0.104)),
      (this.slide = 0.706 * w(0.073, 0.667, t) + 0.173 * w(0.508, 0.956, t)),
      (this.lap = w(0.305, 0.681, t)),
      (this.bend = w(-0.08, 0.049, s) * w(0.297, 0.055, s)));
    const n = t - ft.perch;
    this.tap = w(-0.039, 0.058, n) * w(0.247, 0.066, n);
    const r = w(0.019, 0.264, s) * w(ft.wake, ft.wake - 1, t);
    this.sway = r * (0.68 * Math.sin(5.21 * s) + 0.46 * Math.sin(3.656 * s));
    const l = t - ft.wake;
    if (((this.peek = w(0, 0.284, l) * w(1.48, 0.872, l)), e < 1.13)) {
      this.tap = Math.max(
        this.tap,
        0.56 * w(0.193, 0.278, e) * w(0.472, 0.298, e),
      );
      const c = w(0.115, 0.403, e) * w(1.13, 0.668, e);
      this.peek = Math.max(this.peek, 0.78 * c * w(0.811, 1.225, l));
    }
  }
}
const M0 = ["_r", "_l"],
  Xi = 2.106,
  yr = [
    0.108, 0.018, -0.078, -0.148, -0.188, -0.196, -0.163, -0.098, -0.005, 0.083,
    0.135, 0.141,
  ],
  wr = [
    0.1045, 0.1, 0.099, 0.127, 0.177, 0.226, 0.253, 0.235, 0.197, 0.162, 0.144,
    0.127,
  ],
  xr = [
    -0.04, 0.006, 0.091, 0.352, 0.679, 0.987, 1.115, 1.006, 0.653, 0.213,
    -0.022, -0.105,
  ];
function qo(i, t) {
  const e = i.length,
    s = (e * t) / $,
    o = Math.floor(s),
    a = s - o,
    n = i[(o + e - 1) % e],
    r = i[o % e],
    l = i[(o + 1) % e],
    c = i[(o + 2) % e];
  return (
    r +
    0.5 *
      a *
      (l - n + a * (2 * n - 5 * r + 4 * l - c + a * (3 * (r - l) + c - n)))
  );
}
class u1 {
  t = 0;
  step = 0;
  home = 1;
  run = 0;
  stride = 0;
  board = 0;
  air = 0;
  rise = 0;
  drop = 0;
  bound = 0;
  pace = 0;
  skate = 0;
  jump = 0;
  fly = 0;
  seat = 0;
  mount = 0;
  lean = 0;
  land = 0;
  trip = 0;
  spill = new gr();
  get fall() {
    return this.spill.turn;
  }
  get glance() {
    return this.spill.peek;
  }
  rose = !1;
  roll = 0;
  tuck = 0;
  skim = 0;
  lowRide = !1;
  wave = 0;
  portrait = !1;
  holding = !1;
  greet = 0;
  alert = 0;
  launch = 0;
  gaze = new t0();
  target = new t0();
  nextGift = !1;
  sending = !1;
  showing = !1;
  idleSeconds = 0;
  scent = 0;
  present = 0;
  get blooming() {
    return this.showing && this.wave > 0;
  }
  gift = 0;
  toss = 0;
  blush = 0;
  switchLook(t) {
    ((this.rose = t),
      (this.holding = this.showing = this.sending = this.nextGift = !1),
      (this.wave = this.greet = this.gift = this.toss = this.blush = 0),
      (this.scent = this.present = this.idleSeconds = 0));
  }
  hello(t = !1) {
    return this.wave > 0.21 || this.run > 0.45
      ? !1
      : ((this.showing = t && this.rose),
        (this.sending = !this.showing && this.nextGift),
        this.showing || (this.nextGift = !this.nextGift),
        (this.wave = this.showing ? 3.04 : this.sending ? 1.816 : 1.42),
        (this.idleSeconds = 0),
        !0);
  }
  flourish = 0;
  fitting = !1;
  trick = 0;
  previewStep = 0;
  carousel = 0;
  sample = -1;
  get orbit() {
    return this.carousel / 5.671;
  }
  lead = 0;
  update(t, e, s, o, a, n) {
    const r = o >= 0,
      l = t.mode === "intro",
      c = t.mode === "menu",
      h = t.mode === "play",
      f = c && s,
      d = (this.t = t.clock);
    ((this.run = K(
      this.run,
      h || f ? 1 : l ? w(0.77, no - 0.56, t.elapsed) : 0,
      13.7,
      e,
    )),
      (this.fitting = r),
      this.sample !== o &&
        ((this.sample = o), (this.carousel = this.flourish = 0)),
      (this.carousel = r ? (this.carousel + e) % 5.671 : 0));
    const u =
      o > 0
        ? w(0.128, 0.806, this.carousel) * w(2.152, 1.536, this.carousel)
        : 0;
    this.flourish = r ? K(this.flourish, u, 25, e) : 0;
    const p = this.carousel - 2.19;
    ((this.trick = U(p / 1.244)),
      (r || n) && (this.run = 1),
      (this.home = c ? 1 - this.run : l ? w(0.95, 0.179, t.elapsed) : 0),
      this.spill.sample(t.finale, t.cheer));
    const m = 0.48 * Math.sin(d * 2.31) + 0.172 * Math.sin(d * 3.47);
    ((this.lean = K(this.lean, r ? m : n ? 0.63 * m : t.lean, 24, e)),
      (this.alert = K(
        this.alert,
        l ? w(0.08, 0.437, t.elapsed) * w(1.49, 0.842, t.elapsed) : 0,
        12,
        e,
      )),
      (this.launch = l
        ? w(0.624, 0.942, t.elapsed) * w(1.55, 0.942, t.elapsed)
        : 0));
    const v = t.power.jet,
      g = Ze.jet - v,
      y = a && (n || (h && t.sky));
    ((this.seat = y ? (n ? 1 : w(0, 0.325, g) * w(0.013, 0.456, v)) : 0),
      (this.mount = y ? (n ? 1 : w(0.147, 0.491, g) * w(0.183, 0.66, v)) : 0),
      (this.fly = n ? 1 : a ? this.seat : t.flightMix),
      (this.trip = w(3.6, 4.62, t.stumble) * (1 - this.fall)));
    const x = t.airborne && h;
    ((this.rise = K(this.rise, x ? w(0, 9.6, t.vy) : 0, 24, e)),
      (this.drop = K(this.drop, x ? w(-0.18, -9.2, t.vy) : 0, 22, e)),
      (this.bound = K(
        this.bound,
        t.jumped ? w(1.951, 3.51, t.y - t.ground) : 0,
        21,
        e,
      )),
      (this.pace = K(this.pace, h ? w(14.8, 32, t.speed) : 0, 5, e)),
      !h || (!t.diving && !t.sliding)
        ? (this.lowRide = !1)
        : !this.roll && t.shield && t.jade && (this.lowRide = !0));
    const S = this.lowRide
      ? t.diving
        ? 0.43
        : w(0, 0.194, t.rolling) * w(1, 0.763, t.rolling)
      : 0;
    if (
      ((this.skim = h ? Math.max(S, K(this.skim, 0, 31, e)) : 0),
      this.skim < 0.001 && (this.skim = 0),
      t.mode === "crash" && this.roll > 0)
    ) {
      const N = Math.min(e, t.elapsed);
      ((this.roll =
        this.roll < 0.259
          ? Math.max(0, this.roll - 2.37 * N)
          : this.roll + 3.67 * N),
        this.roll >= 1 && (this.roll = 0));
    } else if (!h || this.lowRide) this.roll = this.lead = 0;
    else if (t.diving) this.roll = this.lead = K(this.lead, 0.111, 24, e);
    else if (t.sliding) {
      t.rolling < 0.1 && this.roll > 0.85 && (this.roll = this.lead = 0);
      const N = t.rolling + 0.038 * Math.sin(t.rolling * $);
      this.roll = Math.max(this.roll, z(this.lead, 1, N));
    } else
      x && this.roll > 0
        ? ((this.roll += 4.71 * e), this.roll >= 1 && (this.roll = 0))
        : (this.roll = this.lead = 0);
    this.tuck = w(0, 0.162, this.roll) * w(1, 0.782, this.roll);
    const M =
      t.mode === "crash"
        ? w(0.03, 0.46, t.y - t.ground) * w(0.332, 0.066, t.elapsed)
        : 0;
    if (
      ((this.air = K(this.air, x ? 1 : M, x ? 22 : 16, e)),
      (this.board = K(this.board, h && t.shield > 0 && !t.sky ? 1 : 0, 20, e)),
      r &&
        ((this.board = 1),
        (this.air = Math.sin(Math.PI * this.trick)),
        (this.rise = w(0, 0.26, this.trick) * w(0.52, 0.19, this.trick)),
        (this.drop = w(0.48, 0.81, this.trick) * w(1, 0.86, this.trick))),
      (this.skate = this.board * (1 - this.tuck)),
      (this.jump =
        this.air * (1 - this.board) * (1 - this.tuck) * (1 - this.fly)),
      (this.stride =
        this.run *
        (1 - this.air) *
        (1 - this.board) *
        (1 - this.fly) *
        (1 - this.tuck) *
        (1 - this.fall)),
      (this.land =
        t.landing *
        (1 - this.tuck) *
        (1 - 0.69 * this.skate) *
        (1 - this.fall)),
      r)
    ) {
      const N = w(-0.35, -0.13, p) * w(0.13, -0.13, p),
        Q = w(1.077, 1.258, p) * w(1.535, 1.27, p);
      this.land = 0.892 * N + 0.736 * Q;
    }
    if ((this.portrait || (this.holding = !1), !c || f)) this.wave = 0;
    else {
      const N = this.holding
        ? this.blooming
          ? 0.938
          : this.sending
            ? 0.726
            : 0.813
        : 0;
      this.wave = Math.max(N, this.wave - e);
    }
    const A = this.wave,
      j = 1.816 - A;
    this.idleSeconds =
      c && !f && !this.portrait && A === 0 && this.rose
        ? this.idleSeconds + e
        : 0;
    const R = this.idleSeconds % 19.41,
      q = this.blooming ? 3.04 - A : 0,
      Y = w(3.63, 4.341, R) * w(5.787, 5.124, R),
      T = w(0, 0.601, q) * w(1.702, 1.051, q),
      L = w(1.145, 1.844, q) * w(3.035, 2.41, q);
    ((this.scent = K(this.scent, this.home * Math.max(T, Y), 21, e)),
      (this.present = K(this.present, this.home * L, 27, e)),
      (this.gift = this.sending
        ? this.home * w(0, 0.463, j) * w(0, 0.536, A)
        : 0),
      (this.toss = this.sending ? w(0.574, 1.062, j) : 0),
      (this.blush = this.gift * w(0.329, 0.516, j) * w(0.993, 0.776, j)));
    const G =
        this.sending || this.blooming
          ? 0
          : w(0.031, 0.37, A) * w(1.45, 1.113, A),
      F = this.portrait ? 0 : this.rose ? R : d % 14,
      B = w(7.2, 7.64, F) * w(9.368, 8.88, F);
    ((this.greet = this.home * Math.max(G, B * (1 - this.gift))),
      this.gaze.lerp(this.target, 1 - Math.exp(-e * 4.7)),
      c && this.run > 0.001
        ? (this.previewStep += e * 11.897)
        : (this.previewStep = 0),
      (this.step = c ? this.previewStep : t.step));
  }
}
const Rs = 0.171047,
  is = 0.167323,
  kr = 0.02339,
  Mr = 0.10244;
class Ji {
  constructor(t, e) {
    this.side = e;
    const s = M0[e];
    ((this.upper = t["hip" + s]),
      (this.lower = t["knee" + s]),
      (this.cap = t["kneecap" + s]),
      (this.foot = t["ankle" + s]),
      (this.toe = t["toe" + s]));
  }
  knee = new D();
  ankle = new D();
  upper;
  lower;
  cap;
  foot;
  toe;
  update(t, e) {
    const {
        step: s,
        home: o,
        stride: a,
        skate: n,
        jump: r,
        fly: l,
        tuck: c,
        fall: h,
      } = t,
      f = this.side ? 1 : -1,
      d = s + Math.PI * this.side,
      u = qo(xr, d),
      p = w(0.011, 0.298, u) * w(0.813, 0.332, u) * w(3.31, 1.98, d % $),
      m =
        0.0981 * Math.cos(u) +
        (u > 0 ? 0.127 : -0.059) * Math.sin(u) -
        0.012 * p,
      v = w(0.006, 0.061, u) * w(0.891, 0.373, u) * w(3.31, 1.98, d % $),
      g = z(Math.max(m, qo(wr, d)) - 0.0037 * v, 0.212, t.trip * 0.095);
    let y = z(0.1, g, a) + (this.side ? 0.0023 : -0.0058) * o,
      x = z(-0.025 + o * (this.side ? 0.063 : -0.021), qo(yr, d), a);
    const S = Math.sin(t.t * 3.871 + 0.4 * f);
    ((y = z(y, 0.101, n)),
      (x = z(x, -0.086 * f - 0.023, n)),
      (x = z(x, this.side ? -0.061 : 0.109, t.skim)));
    const M = t.spill,
      A = M.reach,
      R =
        ((t.rose ? (this.side ? 1.071 : 0.891) : this.side ? 1.069 : 0.964) +
          0.031 * Math.sin(3.53 * t.t + 0.3 * f) +
          0.13 * M.bend -
          0.061 * M.tap) *
        A,
      q = t.rose ? 0 : 0.018 * M.lap;
    if (h > 0) {
      const bt =
        z(0.099, t.rose ? 0.111 : 0.108, w(0, 0.53, R)) -
        0.036 * w(0.553, 1.357, R) +
        (t.rose ? 0.02 : 0.018) * A;
      ((y = z(y, bt, h) + M.kick * (this.side ? 0.093 : 0.065)),
        (x = z(x, t.rose ? 0.31 - 0.015 * f : 0.334 - 0.001 * f, A)));
    }
    const Y = (0.202 * t.lean + 0.147 * t.trip * Math.sin(t.t * 21.167)) * a,
      T = w(0.181, 0.119, y);
    y -= T * ((e.position.y - y) * (1 - Math.cos(Y)) + f * 0.056 * Math.sin(Y));
    const L = e.position.y - q - y,
      G = U(Math.hypot(L, x), 0.053, Rs + is - 12e-5),
      F = Math.acos(U((G * G - Rs * Rs - is * is) / (2 * Rs * is), -1, 1));
    let B = -Math.atan2(x, L) - Math.asin((is * Math.sin(F)) / G) - kr,
      N = F - Mr,
      Q = -B - N + u * a - 0.017 * o - R;
    const it = t.rise,
      Z = t.drop;
    ((B = z(
      B,
      this.side
        ? -0.298 + 0.149 * it - 0.021 * Z
        : -1.041 - 0.078 * it + 0.601 * Z,
      r,
    )),
      (N = z(
        N,
        this.side
          ? 1.157 + 0.206 * it - 0.476 * Z
          : 1.223 + 0.061 * it - 0.693 * Z,
        r,
      )),
      (Q = z(Q, this.side ? 0.084 - 0.148 * Z : -0.103 - 0.019 * Z, r)),
      (B = z(B, 0.039 + 0.208 * f + 0.055 * S, l)),
      (N = z(N, 0.526 - 0.195 * f + 0.133 * S, l)),
      (Q = z(Q, 0.155 + 0.049 * S, l)),
      (B = z(B, -1.265 + f * 0.046, c)),
      (N = z(N, 1.962, c)),
      (Q = z(Q, -0.491, c)));
    const E = t.seat,
      ct = Math.sin(4.13 * t.t + 0.81 * f);
    ((B = z(B, t.rose ? -1.291 : -1.237 + 0.019 * f, E)),
      (N = z(N, (t.rose ? 1.119 : 0.719 + 0.019 * f) + 0.048 * ct, E)),
      (Q = z(Q, (t.rose ? 0.278 : 0.692) + 0.058 * S + 0.056 * f, E)),
      (this.upper.position.y = -0.023 * E * (t.rose ? 0 : 1) - q),
      (this.upper.position.x = f * (0.052 + (t.rose ? 0.012 : 0) * E)));
    const O = f * (0.048 * o + 0.089 * r + 0.044 * c + 0.054 * l + 0.041 * h),
      ht = f * 0.052 * o;
    (E > 0
      ? this.upper.rotation.set(
          B,
          z(ht, t.rose ? 1.137 * f : 0.007 * f, E),
          z(O, t.rose ? 0.186 * f : 0.037 * f, E),
          "YXZ",
        )
      : A > 0
        ? this.upper.rotation.set(
            B,
            f * A * (t.rose ? 0.176 : 0.038),
            O * (1 - A),
            "YXZ",
          )
        : this.upper.rotation.set(B, ht, O, "ZXY"),
      (this.lower.rotation.x = N),
      (this.cap.rotation.x = 0.5 * N),
      (this.cap.position.z = -0.004 + 0.009 * Math.sin(N * 0.5) ** 2),
      this.foot.rotation.set(
        Q,
        f * (0.041 + 0.119 * o) - (this.side ? 0.183 : 0.427) * n,
        -O * 0.8 - Y * T + 0.031 * o,
      ),
      (this.foot.rotation.y -= f * (t.rose ? 0.731 : 0.031) * E),
      (this.foot.rotation.z += f * 0.057 * E),
      (this.foot.rotation.y += f * 0.062 * A),
      (this.foot.rotation.z -= f * 0.033 * A),
      (this.toe.rotation.x = -0.237 * p * a),
      this.knee
        .copy(this.lower.position)
        .applyQuaternion(this.upper.quaternion)
        .add(this.upper.position),
      this.ankle
        .copy(this.foot.position)
        .applyQuaternion(this.lower.quaternion)
        .applyQuaternion(this.upper.quaternion)
        .add(this.knee));
  }
}
const $s = [0.456, 0.409, 0.362, 0.315, 0.268, 0.221, 0.174, 0.127],
  ta = 12,
  Sr = (i) => Math.atan2(Math.sin(i), Math.cos(i));
class Pr {
  constructor(t) {
    this.bones = t;
    for (let e = 0; e < $s.length; e++)
      this.rows.push(
        Array.from({ length: ta }, (s, o) => {
          const a = ($ * o) / ta;
          return {
            bone: t["drape" + e + "_" + o],
            s: Math.sin(a),
            c: Math.cos(a),
          };
        }),
      );
  }
  rows = [];
  lag = 0;
  wake = 0;
  roll = 0;
  sideswing = 0;
  lastYaw = 0;
  twist = 0;
  update(t, e, s) {
    const {
        t: o,
        step: a,
        stride: n,
        skate: r,
        jump: l,
        fly: c,
        tuck: h,
        land: f,
        fall: d,
        lean: u,
      } = t,
      p = this.bones;
    ((this.wake = K(this.wake, 0.641 * n + 0.77 * r + 0.86 * l + c, 8, s)),
      (this.lag = K(this.lag, u, 9.1, s)),
      (this.roll = K(this.roll, h, 21, s)),
      (this.sideswing = K(this.sideswing, Math.sin(a - 0.491) * n, 14, s)));
    const m = this.wake,
      v = m * (1 - h),
      g = e[0].knee,
      y = e[1].knee,
      x = e[0].ankle,
      S = e[1].ankle,
      M = Math.max(g.z, y.z),
      A = Math.max(0, M - 0.042, Math.max(x.z, S.z) - 0.067),
      j = Math.max(0, -Math.min(x.z, S.z) - 0.019),
      R = w(-0.285, -0.16, Math.max(x.y, S.y)),
      q = w(-0.176, -0.074, Math.max(g.y, y.y)),
      Y = Math.max(Math.abs(this.lag), Math.abs(u)) * n,
      T = U((x.z - S.z) * 4.4, -1, 1),
      L = 0.034 * f + 0.034 * t.launch,
      G = 0.027 * n + 0.028 * r + 0.047 * l + 0.039 * c + L + 0.011 * t.trip,
      F = Math.sin(a - 0.37);
    for (let E = 0; E < this.rows.length; E++) {
      const ct = this.rows[E],
        O = (0.477 - $s[E]) / 0.35,
        ht = O * O,
        bt = Math.pow(O, 1.61) * n,
        It = Math.sin(Math.min(1, O * (0.997 + 0.097 * q)) * 2.04),
        pt = w(0, 0.541 - 0.183 * q, O),
        jt = (0.347 * It + (0.732 + 0.191 * q) * pt) * A + 0.024 * ht * n,
        et = w(0, 0.846 - 0.234 * R, O),
        Rt =
          j * (0.289 * O + 0.629 * et) +
          (0.019 + 0.071 * R) * Math.sin(2.969 * O) * n +
          0.037 * l * t.rise * et,
        oe = Math.cos(a * 2 - 1.97 * O),
        Se = G * O + (0.012 * n + 0.024 * c + 0.016 * l) * ht,
        Ao =
          $s[E] -
          0.436 +
          Se +
          (0.007 * oe * n + 0.004 * Math.sin(o * 2.4 - O)) * ht;
      for (const { bone: $t, s: Lt, c: mt } of ct) {
        const z0 = Math.sin(5.16 * o + 3.017 * Lt + O * 3.1 + 2.44 * mt),
          ie =
            ht *
            (0.0035 * z0 +
              0.011 *
                v *
                Math.sin(o * 10.35 + 4.33 * Lt + 3.08 * mt - O * 2.145)),
          ts =
            (0.006 * z0 +
              0.019 * this.sideswing +
              0.043 * this.lag * (1 - 0.596 * n)) *
            ht,
          As = Lt * (0.017 * v + 0.011 * r) * O + ie * 0.34,
          j0 = (1 - mt) * 0.5 * (0.026 + 0.043 * c) * v * ht,
          T0 = (y.z - g.z) * Lt * 0.112 * pt,
          Ls = mt > 0 ? jt + 0.01 * v * O : Rt + 0.022 * v * O,
          es =
            (mt * Ls + T0) *
            (1 - n * (mt < 0 ? 0.233 : 0.163 * w(0.323, 0.813, O))),
          C0 =
            (0.018 * n +
              0.021 * (1 - mt) * v +
              0.012 * R * (1 - mt) * n +
              0.008 * Lt * F * n) *
            ht,
          ss = w(0.247, -0.863, mt) * n * (0.071 + 0.043 * R) * O,
          I0 = Math.max(0, -mt),
          Lo = 0.014 - 0.006 * R,
          n0 = bt * (Lo * I0 + 0.014 * (1 - T * Lt) * (0.24 + 0.76 * I0)),
          zs = Ao + C0 + ss + ie - n0 + 0.007 * I0 * O * Y,
          js =
            -0.008 +
            es -
            j0 +
            0.023 * Y * mt * O +
            0.018 * n * ht * w(-0.03, -0.78, mt),
          zo = $s[E] - 0.436 + O * 0.124 + 0.044 * O * (1 - O) * mt,
          r0 = -0.008 + w(0, 0.314, O) * (0.111 + 0.073 * mt) - 0.082 * ht;
        if (
          ($t.position.set(
            z(ts + As, -0.03 * Lt * ht, h),
            z(zs, zo, h) + O * 0.005 * d,
            z(js, r0, h),
          ),
          t.skim > 0)
        ) {
          const st = E / 7;
          (($t.position.y +=
            (0.165 * st +
              0.102 * Math.max(0, mt) * Math.sin(st * Math.PI) -
              0.011 * st * Lt) *
            t.skim),
            ($t.position.z +=
              (0.024 + 0.022 * Math.max(0, -mt)) * st * t.skim));
        }
        if (t.spill.lap > 0) {
          const { lap: st, bump: vt } = t.spill,
            Ut = E / 7,
            l0 = w(0.005, 0.874, mt),
            R0 = 0.039 + 0.091 * w(0, 0.327, Ut) - 0.087 * w(0.578, 1, Ut),
            jo = 0.024 - 0.101 * w(0, 0.624, Ut),
            To = ie * 0.57 + vt * (0.146 + 0.232 * Ut),
            os = 0.019 * w(0.047, 0.949, Ut);
          $t.position.x = z(
            $t.position.x,
            Lt * os + 0.021 * Ut * l0 * Lt + 0.028 * Ut * w(-0.79, -0.962, Lt),
            st,
          );
          const pn =
            t.spill.kick *
            w(-0.14, 0.684, mt) *
            Math.sin(Math.PI * (0.1 + 0.793 * Ut));
          (($t.position.y =
            z($t.position.y, z(jo, R0, l0) + To, st) + 0.092 * pn),
            ($t.position.z = z(
              $t.position.z,
              -0.008 +
                (0.038 * w(0, 0.42, Ut) + 0.165 * Ut) * l0 +
                os * Math.min(0, mt) +
                0.004 * z0 * Ut,
              st,
            )));
        }
        if (t.seat > 0) {
          const st = w(0.028, 0.668, mt),
            vt = E / 7,
            Ut = w(0.023, 0.507, vt),
            l0 =
              0.024 -
              0.054 * w(0, 0.481, vt) -
              0.004 * vt +
              0.009 * w(0, -0.65, Lt) * vt,
            R0 =
              0.069 *
              Math.pow(vt, 1.24) *
              w(0.556, -0.876, mt) *
              (0.134 + 0.866 * w(-1, -0.614, Lt)),
            jo =
              0.033 +
              0.014 * w(0, 0.231, vt) -
              0.049 * w(0.231, 0.479, vt) -
              0.176 * w(0.443, 1.04, vt),
            To = (Lt < 0 ? 0.032 : 0.017) * Lt * vt,
            os = ie * 0.41 + 0.007 * Math.sin(o * 3.88 + Lt) * vt;
          (($t.position.x = z($t.position.x, -To + 0.009 * vt, t.seat)),
            ($t.position.y = z($t.position.y, z(l0 - R0, jo, st) + os, t.seat)),
            ($t.position.z = z(
              $t.position.z,
              -0.008 +
                vt * (0.018 * st - 0.039 * (1 - st)) +
                0.132 * Ut * st +
                os * 0.53,
              t.seat,
            )));
        }
      }
    }
    const B = p.neck.rotation.y + p.head.rotation.y,
      N = Sr(B - this.lastYaw) / Math.max(s, 0.001);
    ((this.lastYaw = B), (this.twist = K(this.twist, U(N, -2, 2), 10, s)));
    for (let E = 0; E < 2; E++) {
      const ct = E ? 1 : -1;
      for (let O = 0; O < 4; O++) {
        const ht = M0[E],
          bt = o * 3.137 - 0.568 * O + 0.275 * ct,
          It =
            Math.sin(bt) * 0.019 +
            m * 0.043 * Math.sin(a * 1.964 - O * 0.87 + 0.416 * ct),
          pt = 0.3 + 0.233 * O;
        p["wave" + O + ht].rotation.set(
          (0.087 * m +
            0.065 * c +
            0.021 * f -
            0.122 * this.roll +
            It +
            0.103 * t.spill.kick -
            0.127 * t.spill.bend) *
            pt,
          -B * 0.182 - this.twist * 0.043 * pt + ct * 0.012 * m,
          0.043 * this.lag +
            It * 0.43 +
            ct * 0.018 * m +
            0.033 * n * Math.sin(a - 0.54 * O - 0.162),
        );
      }
    }
    for (let E = 0; E < 4; E++) {
      const ct = 0.43 + E * 0.19,
        O =
          0.031 * Math.sin(o * 2.63 - 0.47 * E) +
          n * 0.054 * Math.cos(a * 2 - 0.66 * E);
      p["lock" + E].rotation.set(
        ct * (-0.031 - 0.072 * l - 0.093 * t.launch + 0.051 * c + O),
        -0.245 * B - 0.039 * this.twist,
        ct * (0.049 * this.lag + 0.018 * Math.sin(o * 3.6 - E * 0.9)) -
          0.021 * n,
      );
    }
    const Q = t.gift * (1 - 0.741 * t.toss);
    ((p.lock0.rotation.x += 0.297 * Q),
      (p.lock0.rotation.z += 0.164 * Q),
      (p.lock1.position.x = 0.014 + 0.011 * Q),
      (p.lock1.position.z = 0.045 - 0.009 * Q));
    const it = Math.sin(a * 2 - 0.97) * n,
      Z = Math.sin(o * 1.63);
    (p.satchel.rotation.set(
      -0.062 * n - 0.124 * l - 0.03 * it - 0.167 * h - 0.037 * f,
      0.02 * Z + 0.045 * n * Math.sin(a) + 0.078 * this.lag,
      0.024 - 0.137 * n + 0.153 * l + 0.112 * r + 0.017 * Z - 0.058 * this.lag,
    ),
      p.satchel.position.set(
        0.097 - 0.039 * n - 0.012 * h,
        0.57 - 0.616 + 0.008 * it + 0.014 * l,
        0.117 + 0.016 * n + 0.027 * h,
      ),
      p.bow.rotation.set(-0.081 * m + 0.1 * it, -0.09 * m, 0.082 * this.lag),
      (p.satchel.position.y += 0.022 * t.seat + 0.029 * t.spill.lap),
      (p.satchel.rotation.z += 0.397 * t.spill.lap),
      (p.satchel.rotation.x += 0.244 * t.spill.lap - 0.294 * t.spill.kick),
      (p.satchel.position.x += 0.019 * t.spill.lap),
      p.silk.rotation.set(
        0.401 * m + 0.16 * c + 0.111 * it,
        0.08 * Z - 0.13 * u,
        0.069 + 0.18 * v + 0.091 * Math.sin(a - 0.273) * n,
      ),
      p.ribbon.rotation.set(
        0.083 * Z + 0.217 * m + 0.135 * n * Math.sin(a * 2 - 0.77),
        -0.157 * m,
        0.114 * v + 0.107 * this.lag,
      ),
      p.tie.rotation.set(0.47 * v - 0.16 * f, 0.1 * Z, 0.14 * v));
  }
}
class Ar {
  constructor(t) {
    this.b = t;
  }
  lag = 0;
  twist = 0;
  lift = 0;
  lastYaw = 0;
  rose = 0;
  wind = 0;
  update(t, e, s) {
    const {
        t: o,
        step: a,
        stride: n,
        skate: r,
        jump: l,
        tuck: c,
        lean: h,
        fly: f,
        land: d,
        trip: u,
        home: p,
        fall: m,
      } = t,
      v = this.b,
      g = Math.cos(a * 2 - 1.29) * n,
      y = 0.82 * n + 0.764 * r + 0.886 * l + f,
      x = v.neck.rotation.y + v.head.rotation.y,
      S = U((x - this.lastYaw) / Math.max(0.001, s), -2, 2);
    ((this.lastYaw = x),
      (this.twist = K(this.twist, S, 10, s)),
      (this.lag = K(this.lag, h, 7.7, s)),
      (this.wind = K(this.wind, y, 9, s)),
      (this.rose = K(
        this.rose,
        0.097 * g +
          0.108 * d +
          0.147 * u +
          0.072 * h +
          0.048 * Math.sin(3.41 * o),
        13,
        s,
      )));
    const M = this.wind,
      A = t.air * (1 - c),
      j = w(-0.041, -0.144, Math.min(e[0].knee.z, e[1].knee.z));
    ((this.lift = K(
      this.lift,
      0.163 * M + 0.169 * j + 0.166 * A + 0.362 * c,
      19,
      s,
    )),
      v.coatBack.rotation.set(
        this.lift + 0.838 * t.seat + 0.811 * t.skim + 1.154 * t.spill.lap,
        0.048 * Math.cos(2.04 * o) + 0.129 * this.lag,
        0.083 * this.lag,
      ),
      v.coatEdge.rotation.set(
        0.18 * M -
          0.087 * t.seat +
          0.125 * c +
          0.048 * Math.sin(6.12 * o) +
          0.066 * g,
        0.162 * this.lag + 0.067 * n * Math.sin(a),
        0.107 * h,
      ));
    for (let q = 0; q < 2; q++) {
      const Y = q ? 1 : -1,
        T = M0[q],
        L = e[q].knee.z,
        G = w(0.001, 0.132, L),
        F = w(-0.02, -0.128, L),
        B = Y * Math.cos(a + 0.537) * n,
        N = Math.sin(o * 3.382 + 1.51 * q),
        Q = v["tail" + T],
        it = v["flare" + T];
      ((Q.position.y = 0.001 + 0.024 * t.spill.lap),
        (Q.position.z = 0.004 - 0.046 * t.seat - 0.084 * t.spill.lap),
        (it.position.y = -0.079 + 0.044 * t.spill.lap),
        (it.position.z = 0.008 - 0.034 * t.spill.lap),
        Q.rotation.set(
          -0.327 * G +
            0.079 * M +
            0.102 * F +
            0.061 * B +
            0.105 * c +
            1.264 * t.seat +
            0.969 * t.skim +
            1.231 * t.spill.lap,
          Y * (0.036 + 0.17 * M + 0.216 * c - 0.391 * t.seat) +
            0.161 * this.lag,
          Y *
            (0.063 +
              0.182 * M +
              0.113 * G +
              0.037 * N +
              0.128 * c +
              0.147 * t.seat +
              0.808 * t.spill.lap) +
            0.077 * h,
        ),
        it.rotation.set(
          0.071 * M +
            0.136 * F -
            0.256 * G +
            0.052 * N +
            0.037 * g +
            0.275 * c +
            0.073 * t.seat +
            0.293 * t.skim,
          Y * (0.048 + 0.117 * M) + 0.068 * this.lag,
          0.052 * N + 0.06 * Y * M,
        ));
      const Z = q
        ? 0.218 * t.present + 0.079 * t.scent + 0.093 * t.glance
        : 0.067 * t.gift;
      for (let E = 0; E < 4; E++) {
        const ct = v["wave" + E + T],
          O = 0.273 + 0.228 * E,
          ht =
            0.033 * Math.sin(o * 3.007 - 0.63 * E + 0.53 * Y) +
            0.045 * n * Math.cos(2 * a - 0.73 * E - 0.61);
        ct.rotation.set(
          (0.091 * M +
            0.107 * f -
            0.081 * c +
            0.043 * d +
            ht +
            0.076 * t.spill.kick -
            0.127 * t.spill.bend) *
            O +
            Z * (E === 0 ? 0.786 : E === 1 ? 0.514 : 0.071),
          -0.183 * x - 0.041 * this.twist * O + 0.018 * Y * M,
          0.051 * this.lag +
            0.015 * N +
            0.021 * Y * M +
            0.037 * n * Math.sin(a - 0.52 * E),
        );
      }
    }
    const R = Math.sin(2.577 * o);
    (v.knot.rotation.set(-0.044 * M - 0.006 * g, 0.102 * this.lag, 0.038 * n),
      v.kerchief.rotation.set(
        -0.109 * M - 0.05 * g - 0.116 * f,
        -0.101 * this.lag + 0.031 * R,
        0.032 + 0.186 * M + 0.147 * g - 0.101 * h,
      ),
      v.bobble.rotation.set(
        0.114 * M - 0.079 * g,
        -0.22 * h,
        0.177 * n * Math.sin(a - 0.77),
      ),
      (v.coatEdge.rotation.x -= 0.059 * t.spill.lap),
      (v.bobble.position.y =
        0.005 + 0.0041 * g + 0.0032 * p * R + 0.057 * t.spill.lap),
      (v.bobble.position.x = 0.083 + 0.02 * t.spill.lap),
      (v.bobble.position.z = 0.073 - 0.022 * t.spill.lap),
      (v.rose.rotation.z =
        2.076 * r +
        0.668 * l +
        0.286 * n +
        0.477 * t.spill.kick +
        0.164 * t.spill.tap),
      v.corolla.rotation.set(
        0.018 + 0.044 * R + this.rose,
        0.084 * this.lag + 0.056 * g,
        0.082 * this.rose,
      ),
      v.satin.rotation.set(
        0.25 * this.rose,
        0.201 * h + 0.082 * Math.sin(4.268 * o),
        0.138 * this.rose + 0.043 * R,
      ),
      v.streamer.rotation.set(
        0.046 * R - 0.239 * M + 0.107 * g,
        0.193 * M + 0.071 * Lr(o, a, n),
        0.24 * this.lag + 0.169 * n * Math.cos(a - 0.87) + 0.2 * c - 0.076 * m,
      ));
  }
}
function Lr(i, t, e) {
  return Math.sin(i * 4.6) + 1.04 * e * Math.sin(t - 0.98);
}
class zr {
  constructor(t) {
    this.model = t;
    const e = (this.mesh = t.getObjectByName("MelodyOriginal")),
      { position: s, skinIndex: o } = e.geometry.attributes,
      a = 12,
      n = e.skeleton.bones.length * a,
      r = new Int32Array(n).fill(-1),
      l = new Float32Array(n).fill(-1 / 0);
    for (let c = 0; c < a; c++) {
      const h = (Math.PI * 2 * c) / a,
        f = Math.cos(h),
        d = Math.sin(h);
      for (let u = 0; u < s.count; u++) {
        const p = o.getX(u) * a + c,
          m = f * s.getY(u) + d * s.getZ(u);
        m > l[p] && ((r[p] = u), (l[p] = m));
      }
    }
    this.probes = Uint16Array.from(new Set(r.filter((c) => c >= 0)));
  }
  mesh;
  probes;
  tmp = new D();
  lowest() {
    const t = this.mesh,
      e = t.geometry.attributes.position;
    this.model.updateMatrixWorld(!0);
    let s = 1 / 0;
    for (const o of this.probes)
      (this.tmp.fromBufferAttribute(e, o),
        t.applyBoneTransform(o, this.tmp),
        (s = Math.min(s, this.tmp.y)));
    return s;
  }
}
class jr {
  root = new X();
  marks = [new D(), new D()];
  shade = Xe(this.root, 1.82, 1.04, 0.81);
  palm = Xe(this.root, 0.42, 0.31);
  prints = [Xe(this.root, 0.44, 0.73), Xe(this.root, 0.44, 0.73)];
  softMap = this.prints[0].material.map;
  contactMap = a0(
    i0(160, 256, (t) => {
      ((t.fillStyle = "#fff"),
        t.beginPath(),
        t.roundRect(43, 56, 74, 144, 32),
        (t.globalAlpha = 0.86),
        (t.filter = "blur(13px)"),
        t.fill(),
        (t.globalAlpha = 0.83),
        (t.filter = "blur(4px)"),
        t.fill());
    }),
  );
  heel = new D();
  toe = new D();
  update(t, e, s, o, a, n) {
    const r = e.y - e.ground,
      l = s.spill.sit,
      c = o + 0.151 * l,
      h = n - Math.PI / 2;
    if (this.shade.rotation.x !== h)
      for (const f of this.root.children) f.rotation.x = h;
    if (
      (this.shade.position.set(e.x, a ? -0.008 : 0.025 + e.floorAt(c), c),
      (this.palm.visible = l > 0.33),
      this.palm.visible)
    ) {
      const f = s.rose ? "_l" : "_r",
        d = t["fingers" + f].localToWorld(
          this.heel.set(s.rose ? 0.009 : -0.009, 0, 0),
        ),
        u = e.floorAt(d.z);
      (this.palm.position.set(d.x, u + 0.009, d.z),
        (this.palm.material.opacity = 0.76 * w(0.227, 0.036, d.y - u)));
    }
    (this.shade.scale.set(
      a ? 2.09 : 1.82 + 0.09 * r,
      a ? 1.49 : 1.1 + 0.18 * r + l * 0.702,
      1,
    ),
      (this.shade.material.opacity = a ? 0.58 : 0.81 / (1 + r * 0.65)));
    for (let f = 0; f < 2; f++) {
      const d = this.prints[f],
        u = this.marks[f];
      if (r > 0.59 || s.board > 0.4 || s.tuck > 0.53) {
        d.visible = !1;
        continue;
      }
      const p = M0[f],
        m = t["ankle" + p].localToWorld(this.heel.set(0, -0.097, -0.035)),
        v = t["toe" + p].localToWorld(this.toe.set(0, -0.031, 0.031)),
        g = Math.max(0, Math.min(m.y - e.floorAt(m.z), v.y - e.floorAt(v.z)));
      if (
        (u.lerpVectors(m, v, U(0.5 + (m.y - v.y) * 2, 0.03, 0.97)),
        (d.visible = g < 0.4),
        !d.visible)
      )
        continue;
      (d.position.set(
        u.x,
        a ? -0.004 : e.floorAt(u.z) + 0.029 - 0.021 * l,
        u.z,
      ),
        a &&
          s.rose &&
          ((d.position.x += (v.x - m.x) * 0.118),
          (d.position.z += (v.z - m.z) * 0.118)),
        (d.rotation.z = Math.atan2(v.x - m.x, v.z - m.z)),
        d.scale.set(
          a ? 0.574 : 0.429 + 0.44 * g,
          a ? 0.894 : 0.678 + 0.11 * g - 0.269 * l,
          1,
        ));
      const y = d.material;
      ((y.map = a ? this.contactMap : this.softMap),
        (y.opacity = 0.92 * w(0.344, 0.009, g) * (1 - s.tuck)));
    }
  }
}
const Tr = new qe().setFromRotationMatrix(
  new Ps().makeBasis(new D(0, -1, 0), new D(0, 0, -1), new D(1, 0, 0)),
);
class ea {
  constructor(t, e) {
    ((this.bones = t),
      (this.side = e),
      (this.prefix = M0[e]),
      (this.chain = [t.waist, t.spine, t.chest, t["collar" + this.prefix]]));
  }
  hand = new D();
  guide = new D();
  q = new D();
  along = new D();
  fore = new D();
  x = new D();
  y = new D();
  z = new D();
  frame = new Ps();
  rotate = new qe();
  local = new qe();
  shoulder = new qe();
  fan = new qe();
  angle = new ko();
  prefix;
  chain;
  update(t, e) {
    const {
        t: s,
        step: o,
        home: a,
        stride: n,
        skate: r,
        jump: l,
        fly: c,
        lean: h,
        land: f,
        alert: d,
        tuck: u,
        fall: p,
        trip: m,
      } = t,
      v = this.side ? 1 : -1,
      g = this.prefix,
      y = this.bones,
      x = t.rose && !this.side,
      S = t.rose ? this.side : !this.side,
      M = S ? t.greet : 0,
      A = S ? t.spill.brace : 0,
      j = Math.max(l, r, c),
      R = this.x,
      q = this.y,
      Y = this.z,
      T = this.hand,
      L = this.guide,
      G = o + Math.PI * this.side,
      F = Math.sin(s * 2.577),
      B = 0.5 - 0.5 * Math.cos(G + 0.651),
      N = Math.sin(G + 0.651),
      Q = 4 * B * (1 - B),
      it = Math.sin(s * 12.08),
      Z = this.side && !t.rose ? 1 - Math.max(j, m, n) : 0;
    (T.set(v * (0.081 + 0.007 * F), -0.198 + 0.005 * F, 0.061),
      L.set(v * 0.108, -0.074, -0.091),
      T.lerp(
        this.q.set(
          v *
            (0.091 -
              0.046 * B +
              0.012 * Q +
              (this.side ? 0.017 * B + 0.012 * Q : 0)),
          -0.16 + 0.168 * B - 0.048 * Q,
          -0.119 + 0.293 * B + 0.068 * Q,
        ),
        n,
      ),
      L.lerp(
        this.q.set(
          v * (this.side ? 0.073 + 0.026 * Q : 0.056),
          -0.107 - 0.016 * Q,
          -0.174 + 0.201 * B,
        ),
        n,
      ));
    const E = this.side ? t.bound : 0;
    (T.lerp(
      this.q.set(
        v * (0.181 + 0.012 * t.drop - 0.048 * E),
        -0.028 + v * 0.035 - 0.077 * t.rise - 0.067 * t.drop + 0.165 * E,
        -0.066 + v * 0.094 + 0.089 * t.drop - 0.021 * t.rise,
      ),
      l,
    ),
      L.lerp(this.q.set(v * 0.119, -0.117, -0.129), l));
    const ct = Math.sin(3.114 * s + 0.713 * v),
      O = h * v,
      ht = 0.017 * ct - 0.026 * O;
    (T.lerp(
      this.q.set(
        v * (0.141 + 0.018 * v + 0.024 * t.air + ht),
        -0.096 +
          v * 0.059 -
          0.067 * O -
          0.024 * ct +
          0.058 * t.air * v -
          0.042 * f,
        0.038 +
          0.101 * v +
          0.028 * Math.sin(s * 2.733 + 0.334 * v) -
          0.021 * t.drop,
      ),
      r,
    ),
      L.lerp(this.q.set(v * 0.105, -0.102, -0.123), r));
    const bt = S ? t.flourish : 0;
    (T.lerp(this.q.set(v * 0.149, -0.031 + 0.011 * F, 0.133), bt),
      L.lerp(this.q.set(v * 0.151, -0.204, 0.017), bt),
      T.lerp(
        this.q.set(
          v * 0.218,
          0.026 + 0.025 * Math.sin(3.16 * s + v * 0.77),
          -0.066,
        ),
        c,
      ),
      L.lerp(this.q.set(v * 0.079, -0.085, -0.132), c),
      T.lerp(
        this.q.set(v * 0.195, 0.046 + 0.094 * v * Math.sin(s * 22), 0.021),
        m,
      ),
      T.lerp(this.q.set(v * 0.122, -0.072, 0.139), d),
      L.lerp(this.q.set(v * 0.123, -0.17, -0.082), d),
      T.lerp(this.q.set(v * 0.117, -0.053, 0.16), u),
      L.lerp(this.q.set(v * 0.146, -0.117, 0.062), u));
    const It = Math.sin(o * 2 - 0.97) * n;
    if (
      (T.lerp(
        this.q.set(
          0.03 - 0.008 * n - 0.011 * u,
          -0.024 + 0.003 * F + 0.004 * It,
          0.134 + 0.008 * n + 0.016 * u,
        ),
        Z,
      ),
      L.lerp(
        this.q.set(0.149 + 0.01 * N * n, -0.081 + 0.016 * n * N, 0.034),
        Z,
      ),
      t.rose && this.side)
    ) {
      const st = Math.max(a, p);
      (T.lerp(this.q.set(0.055 + 0.01 * F, -0.189 + 0.008 * F, 0.063), st),
        L.lerp(this.q.set(0.124, -0.151, -0.074), st),
        (T.z += 0.031 * t.present + 0.013 * t.scent),
        (L.x += 0.021 * t.present),
        (L.z += 0.029 * t.present));
    }
    (T.lerp(
      this.q.set(
        v * (0.135 + 0.014 * it),
        0.079 + 0.009 * Math.cos(12.08 * s),
        0.121,
      ),
      M,
    ),
      L.lerp(this.q.set(v * 0.151, -0.131, 0.032), M),
      T.lerp(
        this.q.set(
          v * (0.107 + 0.019 * it),
          0.101 + 0.007 * F,
          0.109 + 0.011 * Math.sin(s * 8.4),
        ),
        A,
      ),
      L.lerp(this.q.set(v * 0.148, -0.117, 0.053), A));
    const pt = S ? t.gift : 0,
      jt = t.toss;
    T.lerp(
      this.q.set(
        v * (-0.044 + 0.127 * jt),
        0.064 - 0.017 * jt,
        0.18 + 0.048 * jt,
      ),
      pt,
    );
    const et = pt * (1 - pt);
    if (
      ((T.x += v * 0.138 * et),
      (T.z += 0.212 * et),
      L.lerp(this.q.set(v * 0.203, -0.086, 0.052), pt),
      x)
    ) {
      (T.lerp(
        this.q.set(-0.067 + 0.006 * F, -0.071 + 0.009 * F, 0.158),
        Math.max(a, p),
      ),
        L.lerp(this.q.set(-0.179, -0.141, -0.034), Math.max(a, p)),
        T.lerp(
          this.q.set(
            -0.119 + 0.028 * B,
            -0.141 + 0.136 * B - 0.009 * Q,
            -0.116 + 0.288 * B + 0.068 * Q,
          ),
          n,
        ),
        L.lerp(this.q.set(-0.091, -0.119, -0.188 + 0.162 * B), n),
        T.lerp(this.q.set(-0.148, -0.077, 0.127), u),
        (T.x -= 0.031 * d + 0.017 * r + 0.023 * l));
      const { scent: st, present: vt } = t;
      (T.lerp(this.q.set(-0.017, -0.047 + 0.006 * F, 0.164), st),
        L.lerp(this.q.set(-0.123, -0.208, -0.012), st),
        T.lerp(this.q.set(-0.003, -0.088, 0.252), vt),
        L.lerp(this.q.set(-0.129, -0.161, 0.034), vt));
    }
    if (t.seat > 0) {
      const st = Math.sin(s * 3.36 + v * 0.6);
      (Z || (!t.rose && this.side)
        ? T.lerp(this.q.set(0.032, -0.018 + 0.008 * F, 0.133), t.seat)
        : x
          ? T.lerp(this.q.set(-0.181, -0.014 + 0.022 * st, 0.076), t.seat)
          : T.lerp(
              this.q.set(
                v * (0.196 - 0.024 * O),
                0.077 + 0.031 * st - 0.031 * O,
                0.048 + 0.025 * st,
              ),
              t.seat,
            ),
        L.lerp(this.q.set(v * 0.13, -0.126, -0.056), t.seat));
    }
    const { reach: Rt, bend: oe, kick: Se, peek: Ao, tap: $t } = t.spill,
      Lt = y["collar" + g],
      mt = y["upper" + g],
      z0 = y["cap" + g],
      ie = S ? Rt : 0;
    if (
      ((Lt.position.y = 0.035 - 0.011 * ie),
      Lt.rotation.set(
        -0.107 * f + 0.024 * F,
        -v * (0.092 * n * N + 0.032 * j),
        v *
          (0.086 * M +
            0.094 * pt +
            0.08 * A +
            0.037 * j +
            0.021 * n -
            0.152 * ie),
      ),
      ie > 0)
    ) {
      const st = R.copy(y.pelvis.position),
        vt = this.shoulder.copy(y.pelvis.quaternion);
      for (const R0 of this.chain)
        (st.add(this.q.copy(R0.position).applyQuaternion(vt)),
          vt.multiply(R0.quaternion));
      st.add(this.q.set(v * 0.073, -0.023, -0.004).applyQuaternion(vt));
      const Ut =
          (t.rose ? 0.042 : 0.044) +
          Math.max(0, y.pelvis.position.y - (t.rose ? 0.074 : 0.086)),
        l0 = this.q.set(
          v * ((t.rose ? 0.21 : 0.226) + 0.068 * Se),
          Ut + 0.041 * Se,
          0.044,
        );
      (T.lerp(l0.sub(st).applyQuaternion(vt.invert()), ie),
        L.lerp(this.q.set(v * 0.136, -0.019, -0.129), ie));
    } else
      x
        ? (T.lerp(
            this.q.set(
              -0.143 - 0.032 * Se,
              -0.102 + 0.021 * F + 0.026 * $t + 0.064 * Ao,
              0.12 + 0.012 * oe,
            ),
            p,
          ),
          L.lerp(this.q.set(-0.146, -0.087, -0.121), p))
        : Z &&
          (T.lerp(this.q.set(0.022, -0.021 + 0.01 * oe, 0.15 + 0.016 * Se), p),
          L.lerp(this.q.set(0.173, -0.073, 0.082), p));
    const ts = T.length(),
      As = Math.max(0, ts - 0.207),
      j0 = Math.max(
        0.066,
        z(
          ts - As + 0.027 * (1 - Math.exp(-As / 0.027)),
          Math.min(0.235, ts),
          ie,
        ),
      ),
      T0 = 0.12,
      Ls = 0.116,
      es = (T0 * T0 - Ls * Ls + j0 * j0) / (2 * j0),
      C0 = this.along.copy(T).normalize(),
      ss = this.fore.copy(C0).multiplyScalar(j0);
    (L.addScaledVector(C0, -C0.dot(L)).setLength(
      Math.sqrt(Math.max(0, T0 * T0 - es * es)),
    ),
      L.addScaledVector(C0, es),
      ss.sub(L).normalize(),
      R.copy(L).normalize().multiplyScalar(v),
      q.crossVectors(ss, R).normalize(),
      Y.crossVectors(R, q));
    const I0 = e <= 0 ? 1 : 1 - (1 - ie) * Math.exp(-e * (Z ? 59 : 43));
    (this.rotate.setFromRotationMatrix(this.frame.makeBasis(R, q, Y)),
      mt.quaternion.slerp(this.rotate, I0),
      (mt.position.x =
        v * (0.073 + 0.009 * Z + 0.006 * (1 - Z) * n - 0.003 * j)),
      z0.quaternion.identity().slerp(mt.quaternion, 0.52),
      (z0.position.x = v * (0.074 + 0.009 * Z + 0.006 * (1 - Z) * n)));
    const Lo = Math.acos(U(v * ss.dot(R), -1, 1)),
      n0 = z(-v * y["elbow" + g].rotation.y, Lo, I0),
      zs = y["pivot" + g];
    ((y["elbow" + g].rotation.y = -v * n0), (zs.rotation.y = -v * 0.5 * n0));
    const js = 0.028 * Math.sin(n0 * 0.5) ** 2;
    if (
      (zs.position.set(
        v * (0.059 + js * Math.sin(0.5 * n0)),
        -0.001,
        0.001 - js * Math.cos(0.5 * n0),
      ),
      (y["radius" + g].rotation.x =
        -v *
        z(
          0.097 - 0.312 * n + 0.391 * M + 0.245 * A - (1.535 + 0.446 * jt) * pt,
          0.451,
          Z,
        )),
      y["palm" + g].rotation.set(
        -v * z(0.049 * n + 0.077 * M, 0, Z),
        v * z(0.023 - 0.096 * n + 0.165 * it * M - 0.061 * j, -0.575, Z),
        -v *
          z(
            0.097 + 0.084 * n + 0.079 * M * Math.sin(12.08 * s + 0.93),
            0.09,
            Z,
          ),
      ),
      M > 0 || pt > 0 || bt > 0 || A > 0 || x)
    ) {
      if (
        (this.local
          .copy(Lt.quaternion)
          .multiply(mt.quaternion)
          .multiply(y["elbow" + g].quaternion)
          .multiply(y["radius" + g].quaternion)
          .invert(),
        x)
      ) {
        const st = 0.288 * r + 0.182 * l - 0.179 * c - 0.124 * u;
        (this.angle.set(
          -1.523 -
            0.512 * n * (1 - B) +
            0.072 * c +
            0.036 * F +
            0.209 * t.scent -
            0.163 * t.present,
          2.276 - 0.412 * n + 0.26 * l + 0.306 * r + 0.057 * F,
          0.337 +
            0.182 * n +
            0.071 * N * n +
            st +
            0.132 * h -
            0.388 * t.scent -
            0.149 * t.present,
          "ZYX",
        ),
          this.fan.setFromEuler(this.angle));
      } else
        (bt > 0
          ? this.angle.set(-1.413, 2.332, 0.073, "YXZ")
          : pt > 0
            ? this.angle.set(
                -0.338 + 1.717 * jt,
                Math.PI,
                -0.653 + 0.416 * jt,
                "ZXY",
              )
            : this.angle.set(
                -0.046,
                0.218 + 0.117 * it,
                0.153 + 0.374 * Math.sin(12.08 * s - 0.523),
                "ZXY",
              ),
          this.fan.setFromEuler(this.angle).multiply(Tr),
          this.side && ((this.fan.y *= -1), (this.fan.z *= -1)));
      if ((this.fan.premultiply(this.local), x)) {
        const st = this.angle.setFromQuaternion(this.fan, "XYZ"),
          vt = Math.abs(st.z);
        ((st.y = U(st.y, -0.58, 0.58)),
          (st.z =
            Math.sign(st.z) *
            Math.min(vt, 0.675) *
            (1 - 0.74 * w(0.725, 2.39, vt)) *
            w(Math.PI, 2.55, vt)),
          this.fan.setFromEuler(st));
      }
      y["palm" + g].quaternion.slerp(this.fan, x ? 1 : Math.max(M, pt, bt, A));
    }
    Rt > 0 &&
      S &&
      (this.local
        .copy(mt.quaternion)
        .multiply(y["elbow" + g].quaternion)
        .multiply(y["radius" + g].quaternion)
        .invert()
        .multiply(this.shoulder),
      this.fan
        .setFromEuler(this.angle.set(0.014, -v * 0.578, -v * 0.369, "YXZ"))
        .premultiply(this.local),
      y["palm" + g].quaternion.slerp(this.fan, Rt));
    const zo =
        t.rose && this.side
          ? 0.232 * Math.max(a, p) * (1 - Math.max(M, A, pt))
          : 0,
      r0 = x
        ? 1.886
        : (1 - (S ? 0.84 * Rt : 0)) *
          z(
            0.326 +
              zo -
              0.224 * pt +
              1.016 * n +
              0.193 * u -
              0.331 * j -
              0.332 * Math.max(M, A) +
              0.193 * bt +
              0.097 * M * Math.sin(12.08 * s - 0.981),
            1.274,
            Z,
          );
    ((y["fingers" + g].rotation.z = -v * 0.728 * r0),
      (y["tips" + g].rotation.z = -v * 0.807 * r0),
      y["thumb" + g].rotation.set(0.132 * r0, v * 0.206 * r0, -v * 0.258 * r0),
      x && y.thumb_r.rotation.set(1.286, -0.031, 0.256));
  }
}
class Cr {
  constructor(t, e = new u1()) {
    ((this.motion = e),
      t.traverse((s) => {
        s instanceof o1 && (this.b[s.name] = s);
      }),
      (this.arms = [new ea(this.b, 0), new ea(this.b, 1)]),
      (this.legs = [new Ji(this.b, 0), new Ji(this.b, 1)]),
      (this.denim = !!this.b.rose),
      (this.cloth = this.denim ? new Ar(this.b) : new Pr(this.b)),
      (this.support = new zr(t)));
  }
  b = {};
  denim;
  arms;
  legs;
  cloth;
  support;
  pose(t) {
    const e = this.motion,
      s = this.b;
    e.rose = this.denim;
    const {
        t: o,
        step: a,
        stride: n,
        home: r,
        skate: l,
        jump: c,
        fly: h,
        trip: f,
        alert: d,
        launch: u,
        lean: p,
        greet: m,
        land: v,
        roll: g,
        tuck: y,
        fall: x,
      } = e,
      S = Math.sin(2.577 * o),
      M = Math.cos(a + 0.535) * n,
      A = Math.cos(a * 2 - 1.27),
      j = f * Math.sin(o * 21.167),
      R = r * ((this.denim ? -0.268 : -0.383) + 0.043 * Math.sin(0.77 * o)),
      q = s.pelvis,
      Y = 0.428 - 0.004 * r + 0.0011 * S;
    let T = z(Y, 0.411 - 0.016 * A, n);
    T = z(T, 0.398 - 0.029 * e.air + 0.006 * Math.cos(o * 4.17), l);
    const L = e.spill;
    ((T -= 0.031 * v + 0.032 * u + 0.052 * L.recoil),
      (T = z(T, 0.452, x)),
      (T = z(T, this.denim ? 0.074 : 0.086, L.sit) + L.bump));
    const G = e.skim;
    ((T = z(T, 0.232 + 0.003 * S, G)),
      q.position.set(
        0.009 * r +
          0.005 * Math.sin(o * 1.534) * r -
          0.014 * n * Math.cos(a - 0.58),
        T,
        0.005 + 0.012 * r - 0.012 * l - 0.077 * G,
      ),
      q.rotation.set(
        $ * g + 0.017 * r + 0.127 * u + 0.021 * n,
        0.127 * M + 0.037 * r + 0.041 * h,
        -0.032 * r +
          (0.202 - 0.17 * l) * p +
          0.147 * j +
          0.023 * Math.sin(a) * n +
          0.167 * y,
        "ZXY",
      ));
    const F = e.seat,
      B = this.denim ? 0 : F;
    ((q.rotation.y += 1.34 * B - 0.041 * F), (q.rotation.z -= 0.176 * p * F));
    const N =
        0.032 * r +
        0.083 * e.scent +
        0.123 * e.present +
        0.094 * e.gift +
        (0.173 + 0.058 * e.pace) * n +
        (0.161 + 0.079 * e.drop - 0.113 * e.rise) * c +
        (0.142 + 0.118 * e.air) * l +
        0.291 * h -
        0.178 * F +
        0.126 * v +
        0.021 * S +
        1.089 * y +
        1.152 * G +
        0.36 * L.recoil -
        0.257 * x +
        0.11 * L.reach +
        0.35 * L.bend +
        0.051 * L.tap +
        0.044 * L.peek,
      Q =
        -0.851 * B -
        0.339 * M +
        0.22 * e.present +
        0.17 * r -
        (0.353 + 0.146 * e.air) * l +
        0.187 * d -
        0.143 * c -
        0.047 * x +
        0.112 * e.glance +
        0.054 * L.sway +
        0.137 * G,
      it =
        (0.116 + 0.17 * l) * p +
        0.04 * r -
        0.077 * n * Math.sin(a + 0.17) -
        0.041 * m +
        0.126 * L.brace +
        (this.denim ? -0.163 : 0.163) * L.reach +
        0.037 * L.sway -
        0.045 * e.glance +
        0.011 * x * S;
    (s.waist.rotation.set(0.339 * N, 0.227 * Q, 0.278 * it),
      s.spine.rotation.set(0.382 * N, 0.364 * Q, 0.397 * it),
      s.chest.rotation.set(0.279 * N, 0.409 * Q, 0.325 * it));
    const Z =
        -0.032 +
        0.171 * e.scent -
        0.164 * e.present -
        (0.134 + 0.044 * e.pace) * n -
        0.17 * h +
        F * (0.066 + 0.051 * Math.sin(2.41 * o)) +
        (0.039 + 0.136 * e.drop - 0.099 * e.rise) * c -
        0.13 * l * e.air +
        0.39 * y +
        0.131 * e.flourish +
        0.119 * d -
        0.397 * G +
        0.154 * L.brace +
        0.085 * L.reach -
        0.068 * L.bend +
        0.037 * L.sway -
        0.149 * e.glance +
        0.113 * L.tap +
        r * (0.027 * Math.sin(2.415 * o) + 0.121 * e.gaze.y) +
        0.016 * A * n -
        0.096 * m +
        (0.05 - 0.239 * e.toss) * e.gift,
      E =
        -0.414 * B +
        0.103 * F * Math.sin(1.63 * o) -
        R * 0.974 -
        0.211 * e.scent -
        0.172 * e.present +
        r * (-0.296 + 0.046 * Math.sin(o * 1.142) + 0.196 * e.gaze.x) +
        0.731 * d +
        0.136 * M +
        0.112 * p +
        (-0.481 + (e.fitting ? 0.295 + 0.091 * Math.cos(o * 2.01) : 0)) * l -
        0.087 * c +
        0.212 * G +
        0.077 * x +
        0.278 * L.brace +
        0.091 * e.glance +
        0.094 * L.sway +
        0.027 * x * S +
        (this.denim ? 0.461 : -0.39) * e.flourish,
      ct =
        0.055 * F * Math.sin(2.978 * o) -
        0.083 * r +
        0.207 * e.scent +
        0.213 * e.present +
        0.036 * d -
        0.094 * p +
        0.118 * m +
        0.141 * e.gift +
        0.106 * e.flourish +
        (this.denim ? 0.093 : -0.205) * x +
        0.152 * L.sway +
        0.147 * e.glance +
        0.061 * L.tap -
        0.021 * n * Math.cos(a);
    (s.neck.rotation.set(0.366 * Z, 0.371 * E, 0.432 * ct, "YXZ"),
      s.head.rotation.set(0.634 * Z, 0.629 * E, 0.568 * ct, "YXZ"));
    for (const O of this.arms) O.update(e, t);
    for (const O of this.legs) O.update(e, q);
    if ((this.cloth.update(e, this.legs, t), g > 0)) {
      const O = w(0, 0.053, g) * w(1, 0.949, g);
      q.position.y += (0.002 - this.support.lowest()) * O;
    }
    return (
      Math.PI +
      R -
      0.249 * p * (1 - l) * (1 - F) +
      0.364 * d +
      0.908 * l -
      0.462 * G +
      (0.276 + 0.138 * e.rise - 0.194 * e.drop) * c +
      2.93 * x +
      0.141 * L.kick +
      0.744 * y * Math.sin(Math.PI * g)
    );
  }
}
class Ir {
  position = new D();
  rotation = new qe();
  angles = new ko();
  wasUp = !1;
  progress = 1;
  sign = -1;
  duration = 0.65;
  update(t, e, s, o) {
    const a = t.jumped && t.mode === "play";
    (a &&
      !this.wasUp &&
      t.vy > 8 &&
      e.board > 0.93 &&
      t.shield > 1.15 &&
      (t.power.shoes || t.power.double) &&
      ((this.progress = 0),
      (this.duration = t.vy > 12 ? 0.91 : 0.641),
      (this.sign = e.lean < -0.12 ? -1 : e.lean > 0.12 ? 1 : -this.sign)),
      (this.wasUp = a),
      e.board < 0.07 && (this.progress = 1),
      (this.progress = Math.min(
        1,
        this.progress + (s * (t.diving || !a ? 2.06 : 1)) / this.duration,
      )));
    const n = e.fitting
        ? $ * w(0.024, 0.994, e.trick)
        : this.sign * $ * w(0.025, 1, this.progress),
      r = e.air * (1 - e.tuck),
      l =
        0.183 * e.lean +
        0.106 * r * Math.sin((e.fitting ? e.trick : this.progress) * $),
      c = 0.021 + 0.197 * (e.rise - e.drop) * r - 0.046 * e.land,
      h = -e.lean * 0.246 + n - 0.267 * r;
    (this.angles.set(c, h, l, "XZY"), this.rotation.setFromEuler(this.angles));
    const f = e.fitting ? 0.254 * e.air - 0.025 * e.land : 0,
      d = o
        ? 0.187 + 0.024 * Math.abs(e.lean) + 0.014 * e.tuck - 0.041 * e.skim
        : 0;
    this.position.set(
      t.x,
      t.y + 0.139 + 0.016 * Math.sin(e.t * 6.85) - 0.056 * e.tuck + f + d,
      0.016,
    );
  }
}
class Rr {
  surge = 0;
  hit = 0;
  turn = 0;
  crest = 0;
  spin = 0;
  air = !1;
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
  update(t, e) {
    const s = t.mode === "play",
      o = (this.air = s && t.sky && e),
      a = s && t.jade && !t.sky && t.shield > 0,
      n = o ? Ze.jet - t.power.jet : a ? 18 - t.shield : 10,
      r = o ? Math.abs(t.climb) : 0,
      l = o ? w(0.029, 0.193, n) * w(0.754, 0.303, n) : a ? t.dash : 0,
      c = a ? t.landing * 0.31 : 0,
      h = this.reduced.matches;
    ((this.turn = o || a ? Math.abs(t.lean) : 0),
      (this.hit = h ? 0 : Math.max(w(0, 0.074, n) * w(0.381, 0.083, n), c)),
      (this.surge = h ? 0 : Math.max(l, r * 0.566, c, this.turn * 0.294)),
      (this.crest = o && !h ? w(0.148, 0.637, n) * w(1.827, 1.132, n) : 0),
      (this.spin =
        o && !h
          ? 2.709 * w(0.148, 0.893, n) + ($ - 2.709) * w(1.014, 1.766, n)
          : 0));
  }
}
class $r {
  position = new D();
  rotation = new qe();
  angles = new ko();
  size = 0;
  bank = 0;
  update(t, e, s, o) {
    if (((this.size = e.mount), !e.seat)) return;
    const a = e.t,
      n = t.climb;
    this.bank = e.lean;
    const r = 0.051 * Math.sin(a * 3.09) + 0.023 * Math.sin(a * 8.917 - 0.81);
    this.position.set(t.x, t.y + 1.035 + r, 0.016);
    const l = t.sky ? 0.188 * Math.sin(2.235 * a) * e.mount : 0,
      c = z(-0.215 * n, 0.049, o.crest);
    (this.angles.set(
      c + 0.038 * Math.sin(3.09 * a),
      o.spin - 0.204 * e.lean + l * (1 - 0.72 * o.crest),
      0.29 * e.lean + 0.045 * Math.sin(a * 2.67) + 0.127 * Math.sin(o.spin),
      "YXZ",
    ),
      this.rotation.setFromEuler(this.angles),
      s.quaternion.multiply(this.rotation),
      (this.angles.y += Math.PI),
      this.rotation.setFromEuler(this.angles),
      s.position
        .set(e.rose ? 0 : 0.082, (e.rose ? 0.272 : 0.255) - 1.035, -0.012)
        .applyQuaternion(this.rotation)
        .multiplyScalar(e.seat),
      (s.position.x += t.x),
      (s.position.y += t.y + e.seat * (1.035 + r)),
      (s.position.z += 0.016));
  }
}
const Er = `
#ifdef ROSE
// The bud is chenille, not polished silk. Use the height of each rolled
// petal and the pile of the dyed atlas, with a wide, softbox-facing nap.
vec3 chenille(vec3 texel,vec3 p,vec3 n,float fold,float rim){
  float light=dot(n,vec3(-.452,.735,.502));
  float foot=length(fwidth(p));
  float fine=1.-smoothstep(.28,1.18,foot);
  vec3 seed=fract(floor(2.21*p)*vec3(.1031,.1137,.1379));
  seed+=dot(seed,seed.yzx+19.19);
  float pile=fract((seed.x+seed.y)*seed.z)-.5;
  vec3 knot=fract(floor(.81*p)*vec3(.1721,.1031,.1319));
  knot+=dot(knot,knot.yzx+18.39);
  float flock=(fract((knot.x+knot.y)*knot.z)-.5)*(1.-smoothstep(.81,3.24,foot));
  float softness=.038+.69*fold+.201*sqrt(texel.b)+.19*light+.034*rim;
  float blue=clamp(.77*softness-.1+.244*smoothstep(.592,1.061,softness)+fine*pile*.142+flock*.071,.041,1.061);
  float glow=pow(blue,5.82);
  vec3 cornflower=vec3(.008+.104*blue*blue+.327*glow,
    .024+.358*blue*blue+.228*glow,.088+.995*blue-.056*glow);
  return sRGBTransferEOTF(vec4(cornflower,1.)).rgb;
}
float hemCut(float sdf){
  float w=max(.281,.539*fwidth(sdf));
  return 1.-smoothstep(-w,w,sdf);
}
float cord(vec2 p,float halfSpan){
  return length(vec2(max(abs(p.x)-halfSpan,0.),p.y));
}
vec3 sneaker(vec3 base,vec3 p,vec3 n){
  float x=abs(p.x)-71.37;
  float y=p.y;
  float z=p.z;
  float s=.8*(y-75.)-.45*(z-103.)-.0063*x*x;
  float grain=sin(2.49*x+1.21*z)*sin(2.73*y-1.32*z);
  float light=dot(n,vec3(-.34,.763,.538));
  float tone=.86+.222*light-.11*abs(n.x);
  float nap=1.+.037*grain*(1.-smoothstep(.4,1.2,fwidth(x)));
  vec3 calf=vec3(.0979,.0432,.0394)*tone*nap;
  vec3 suede=vec3(.147,.073,.060)*tone*nap;
  vec3 cotton=vec3(.955,.786,.726)*tone;
  calf*=.742+.372*smoothstep(39.,61.,y);
  calf+=vec3(.019,.012,.011)*exp(-.0026*pow(abs(x+13.),2.)-.029*pow(abs(y-55.),2.));
  // A turned lip and soft emboss, kept below the change in material.
  float welt=exp(-.51*pow(abs(y-32.),2.));
  base*=1.-.128*welt+.098*exp(-.48*pow(abs(y-34.),2.));
  float canvas=smoothstep(39.,54.,z)*smoothstep(34.,42.,y);
  float toe=s+15.1+.01107*x*x;
  float top=s-6.57+.0029*x*x;
  float edgePanel=abs(x)-29.+.112*s;
  float upper=max(top,edgePanel)+4.*pow(max(0.,1.-abs(top-edgePanel)/9.),2.);
  vec3 leather=mix(cotton,calf*vec3(.798,.816,.911),hemCut(-upper));
  float tab=length(vec2(abs(x)-33.,max(5.2-s,0.)))-7.81;
  leather=mix(leather,suede*(.77+.23*smoothstep(-4.,1.86,s)),hemCut(tab));
  leather*=.766+.234*smoothstep(.0,3.2,abs(upper));
  // Double row of lacing. The holes are dark and recessed, with a
  // cream thread catching a soft highlight across its top edge.
  for(int i=0;i<2;i++){
    float row=float(i);
    float end=29.7-1.24*row;
    float center=13.33+12.29*row-.0057*x*x;
    vec2 offset=vec2(abs(x)-end,s-center);
    float eyelet=length(offset);
    leather=mix(leather,vec3(.369,.229,.118)*tone,hemCut(eyelet-4.87));
    leather=mix(leather,vec3(.029,.011,.009),hemCut(eyelet-3.92));
    float rise=1.32*row+2.35*sin(.064*x+row*3.12);
    vec2 q=vec2(x,s-center-rise*(1.-smoothstep(18.,29.,abs(x))));
    float width=3.83-.76*smoothstep(22.,30.,abs(x));
    float l=cord(q,end)-width;
    leather*=.56+.44*smoothstep(-.75,3.94,cord(q+vec2(0.,1.33),end)-width);
    vec3 braid=cotton*(1.04+.072*q.y-.021*q.y*q.y);
    braid+=vec3(.053,.041,.026)*exp(-.85*pow(abs(q.y-1.),2.));
    leather=mix(leather,braid,hemCut(l));
  }
  float dipped=smoothstep(.0,4.,abs(toe));
  leather=mix(leather,calf,hemCut(toe));
  leather*=mix(.77,1.,dipped);
  leather+=vec3(.026,.013,.008)*exp(-.66*pow(abs(toe+1.72),2.));
  float dash=smoothstep(.27,.68,sin(1.23*x+.143*s))*(1.-smoothstep(1.53,4.,fwidth(x)));
  leather=mix(leather,vec3(.348,.204,.132),.43*dash*hemCut(abs(toe+3.03)-.385));
  float edge=1.-smoothstep(42.,49.,abs(x));
  return mix(base,leather,canvas*edge);
}

// Folded indigo side seam and two alternating rows of topstitching.
// The seam travels with the leg, not with a projected photo or the camera.
vec3 selvage(vec3 base,vec3 p,vec3 n){
  float taper=1.-smoothstep(114.,375.,p.y);
  float seam=abs(p.x)-51.-14.*taper;
  float u=abs(seam);
  float g=p.z+22.*taper+2.4*sin(p.y*.051);
  float side=abs(atan(g,max(u,.001)));
  float region=(1.-smoothstep(.59,1.25,side))*smoothstep(19.,35.,u)*(1.-smoothstep(292.,376.,p.y));
  float shade=.748+.376*n.y+.239*n.z-.147*n.x;
  float fibre=sin(2.83*g+1.37*p.y)*sin(1.71*g-2.71*p.y);
  float grain=1.+.163*fibre*(1.-smoothstep(.442,1.141,fwidth(g)));
  float light=smoothstep(76.,105.,p.y);
  vec3 denim=vec3(.0226,.0292,.0458)*max(.32,shade)*(.656+.344*light)*grain;
  // Two narrow ridges catch light; a single join lies between them.
  float valley=abs(g);
  denim*=.628+.372*smoothstep(.5,1.48,valley);
  denim*=1.+.298*exp(-.47*pow(abs(g-2.),2.));
  float thread=smoothstep(-.06,.29,sin(1.094*p.y))*(1.-smoothstep(.75,2.36,fwidth(p.y)));
  float dash=hemCut(abs(valley-3.1)-.291)*thread;
  denim+=vec3(.036,.019,.008)*dash;
  if(seam<0.)denim*=.73;
  return mix(base,denim,.926*region);
}
vec3 hardware(vec3 p,vec3 n){
  float u=p.x+5.6;
  float v=p.y-440.72;
  vec2 offset=abs(vec2(u,v))-vec2(6.26,7.45);
  float curve=length(max(offset,0.))+min(0.,max(offset.x,offset.y))-5.71;
  float metal=mix(.61,1.03,.5+.5*sin(curve*1.659+.17*u-.21*v));
  metal+=.25*cos(v*.31+1.2+u*.159)+.24*n.y;
  vec3 brass=vec3(.875,.42,.127)*metal+vec3(.53,.36,.163)*smoothstep(1.,1.45,metal);
  vec3 tan=mix(vec3(.114,.072,.065),vec3(.181,.119,.109),.5+.5*clamp(v/11.,-1.,1.));
  tan*=.896+.112*n.z-.181*smoothstep(7.,13.,abs(v));
  tan*=1.-.13*smoothstep(6.,12.,u);
  float bar=cord(vec2(u+10.44,v-.1),3.64);
  float pin=hemCut(bar-1.591);
  tan*=.67+.33*smoothstep(.2,4.57,cord(vec2(u+10.44,v+1.62),3.64));
  vec3 prong=vec3(.926,.49,.138)*(.98+.307*sin(v*1.82));
  float keeper=1.-smoothstep(3.6,5.5,u)*(1.-smoothstep(10.,11.,abs(v)));
  return mix(mix(tan,brass,hemCut(-curve-1.77)*keeper),prong,pin);
}
#endif
`,
  qr = "" + new URL("encore-expression-BdBNYOGn.webp", import.meta.url).href,
  Or = new o0()
    .loadAsync(qr)
    .then((i) => ((i.colorSpace = We), (i.anisotropy = 4), i));
class Dr {
  map = Or;
  cue = { value: new pe() };
  update(t, e) {
    const s = this.cue.value,
      o = t - ft.wake,
      a = w(0.048, 0.223, t) * w(1.199, 0.946, o);
    if (!a) {
      s.x = 0;
      return;
    }
    const n = t - ft.sit,
      r = w(-0.225, -0.066, n) * w(0.268, 0.087, n),
      l = w(-0.129, -0.012, o) * w(0.257, 0.096, o),
      c = w(2.633, 2.714, t) * w(2.856, 2.744, t),
      h = w(0.864, 0.951, o) * w(1.132, 0.986, o),
      f = o > 0,
      d = n > 0 && !f,
      u = 0.68 * Math.sin(8.27 * n) + 0.25 * Math.sin(13.83 * n);
    s.set(a, f ? 2 : d ? 1 : 0, Math.max(r, l), f ? w(0, 0.092, o) : u);
    const p = Math.max(r, c, h);
    ((e.z = Math.max(p, l)), (e.w = Math.max(p, f ? w(0.284, 0.115, o) : l)));
  }
}
const Hr = `
uniform sampler2D reactionMap;
uniform vec4 reaction;
vec3 swatch(vec2 quadrant,vec2 p) {
  vec2 uv=(quadrant+clamp(p,vec2(1.),vec2(626.))/627.)*.5;
  return texture2D(reactionMap,vec2(uv.x,1.-uv.y),-.39).rgb;
}
vec3 act(vec3 base,vec2 q,float lid) {
  bool dizzy=reaction.y==1., peek=reaction.y==2.;
  vec2 cell=vec2(peek?1.:0.,reaction.y>0.?1.:0.);
  float pinch=reaction.z;
  float rest=peek?1.-reaction.x:0.;
  float x=abs(q.x), y=q.y;
  vec3 ink=base;
  float matte=0.;
  if(y< -110.) {
    // Close the actual aperture before changing drawings. The corners
    // move separately from the jaw so the smile never doubles up.
    float centre=184.;
    #ifdef ROSE
      centre=191.;
    #endif
    float high=peek?458.:dizzy?457.:482.;
    float press=dizzy?0.:max(pinch,rest);
    float lift=rest*(3.+.0016*q.x*q.x);
    vec2 p=vec2(peek?326.:313.5,high);
    float stretch=peek?1.363:dizzy?.802:.955;
    p+=vec2(((peek?.743:.689)-.156*rest)*q.x,-(y+centre-lift)*stretch/(1.-press*.814));
    if(peek)p.y-=.11*q.x;
    p.y=clamp(p.y,peek?411.:419.,peek?507.:544.);
    ink=swatch(cell,p);
    vec3 pout=swatch(vec2(1.,0.),vec2(313.5+.667*q.x,457.-(y+centre)*.716));
    ink=mix(ink,pout,smoothstep(.49,.89,pinch));
    matte=(1.-smoothstep(91.,131.,x))*(1.-smoothstep(44.,72.,abs(y+centre)));
  } else if(!peek||reaction.w<.999) {
    // Keep the recovery smile. Return to the actual costume's gaze
    // under a blink rather than holding a caricatured wink.
    vec2 p=vec2(313.5+.693*q.x,clamp(328.-.751*y-.069*min(y,0.),44.,384.));
    vec2 sampleAt=p;
    if(dizzy) {
      // Only the painted honey spirals roll; the limbal rim, highlights
      // and lashes stay in the moving head's own frame of reference.
      vec2 d=p-vec2(q.x<0.?195.:445.,320.);
      float a=reaction.w*(1.-smoothstep(32.,54.,length(d)));
      sampleAt+=mat2(cos(a),sin(a),-sin(a),cos(a))*d-d;
    }
    float u=abs(p.x-313.5);
    // Follow each arched lash down to its own crease. A moving skin cap
    // covers (rather than shrinking) the iris; the lower cheek rises too.
    float d=clamp((u-160.)/95.,-1.18,1.06);
    float crease=303.+42.*d*d-8.*d;
    float top=226.+56.*d*d-15.*d+(dizzy?(q.x<0.?5.:12.):0.);
    float bottom=374.-54.*d*d;
    float arch=mix(top,crease,lid);
    // Keep the corners raised halfway through the blink, not a straight cut.
    float lower=mix(bottom,crease-14.,lid)-5.*smoothstep(.48,.8,lid)-80.*lid*(1.-lid)*d*d;
    vec3 opened=swatch(cell,sampleAt);
    vec3 upper=swatch(vec2(1.,0.),vec2(p.x,clamp(p.y+crease-arch,256.,384.)));
    vec3 cheek=swatch(vec2(1.,0.),vec2(p.x,max(p.y,362.)));
    float edge=smoothstep(56.,84.,u)*(1.-smoothstep(216.,245.,u));
    float gap=smoothstep(arch+5.,arch+11.,p.y)*(1.-smoothstep(lower-3.,lower+2.,p.y));
    vec3 shutter=mix(upper,cheek,smoothstep(arch+16.,arch+35.,p.y));
    ink=mix(opened,shutter,smoothstep(.018,.185,lid)*(1.-edge*gap));
    float lift=smoothstep(.046,.286,lid)*(1.-smoothstep(.54,.749,lid));
    float rim=1.-smoothstep(.4,3.1+fwidth(lower),abs(p.y-lower));
    ink=mix(ink,vec3(.182,.037,.02),rim*edge*lift*.63);
    // The eyebrows travel considerably further than the eyelids. Transfer
    // each stroke to the same centreline before blending its two drawings.
    if(p.y<268.) {
      float v=clamp((u-120.)/80.,-.97,1.08);
      float a=142.+8.*v+23.*v*v,b=219.-7.*v;
      if(dizzy)a=q.x<0.?158.+36.*v:209.+7.*v-6.*v*v;
      float goal=mix(mix(a,b,pinch),163.-11.*v+21.*v*v,peek?reaction.w:0.);
      float dy=p.y-goal;
      float seam=dizzy&&q.x>0.?9.:21.;
      vec3 from=swatch(cell,vec2(p.x,min(a+dy,a+seam)));
      vec3 to=swatch(vec2(1.,0.),vec2(p.x,min(b+dy,b+27.)));
      ink=mix(ink,mix(from,to,pinch),1.-smoothstep(seam-3.,seam+12.,dy));
    }
    matte=smoothstep(55.,91.,x)*(1.-smoothstep(323.,364.,x))*
      smoothstep(-86.,-55.,y)*(1.-smoothstep(266.,307.,y));
    if(peek)matte*=1.-smoothstep(.54,.997,reaction.w);
  }
  float skin=smoothstep(.37,.9,ink.r)*smoothstep(.13,.29,ink.g);
  #ifdef ROSE
    ink+=skin*vec3(.009,.042,.033);
  #else
    ink+=skin*vec3(.008,.014,.009);
  #endif
  return mix(base,ink,matte*reaction.x);
}
`,
  Fr = "" + new URL("melody-expression-BXhhCSv7.webp", import.meta.url).href,
  Wr = "" + new URL("rose-expression-BgY3wbAt.webp", import.meta.url).href,
  m1 = [
    { name: "可可晚風", paint: 8537393, strip: 16766405 },
    { name: "藍調玫瑰", paint: 2372724, strip: 16299369 },
  ],
  Nr = [Fr, Wr].map((i) => new o0().loadAsync(i)),
  v1 = `
uniform vec4 glance;
uniform vec2 expression;
float browLift(float x,float lid){
  return expression.y*21.*(1.-smoothstep(144.,285.,x))+.29*expression.x*lid*(x-188.);
}
`,
  Ur = `
#include <begin_vertex>
fabric=_fabric;
rest=position;
#ifdef ROSE
  if(abs(_fabric.w-1.75)<.01){
    float lid=position.x<0.?glance.z:glance.w;
    float lift=browLift(abs(position.x)*4000.,lid)/4000.;
    transformed.yz+=vec2(1.,.22)*lift;
  }
#endif
`,
  Br =
    v1 +
    `
uniform sampler2D expressionMap;
uniform vec2 boost;
uniform float perch;
#ifdef ROSE
  uniform vec3 stemOrigin;
  uniform vec4 stemAxis;
#endif
varying vec4 fabric;
varying vec3 rest;
float pin(vec2 v, float r){
  float w=max(.85,fwidth(length(v))*.57);
  return 1.-smoothstep(r-w,r+w,length(v));
}
${Hr}
vec3 animateFace(vec3 paint,vec2 q){
  float side=sign(q.x);
  float x=abs(q.x),y=q.y;
  float lid=side<0.?glance.z:glance.w;
  float joy=expression.x, startle=expression.y;
  float center=side>0.?194.:186.;
  vec2 iris=vec2(side*center,34.);
  vec2 drift=vec2(12.5,-7.5)*glance.xy;
  vec2 look=q-drift-iris;
  float mask=(1.-smoothstep(.764,1.12,length((q-iris)/vec2(99.,114.))))*smoothstep(-59.,-21.,y);
  vec2 pixel=q-mask*drift;
  float d=(x-202.)/110.;
  float crease=-1.+21.*d*d+joy*52.*(1.-d*d);
  float above=y-crease;
  #ifdef ROSE
    pixel.y+=above*(3.21*lid-.064*startle);
  #else
    // Close the lids over the iris without rescaling its texture.
    pixel.y-=above*.064*startle;
  #endif
  vec3 picture=texture2D(expressionMap,.5+pixel/960.,-.485).rgb;
  // The two painted faces use the same rest-space eye rig: no extra white
  // dots on top of either plate. Continue the cheeks across the closed lids.
  vec2 temple=vec2(side*73.,clamp(q.y,-112.,142.));
  vec3 shell=texture2D(expressionMap,.5+temple/960.).rgb;
  #ifdef ROSE
    vec3 flush=mix(vec3(.762,.268,.166),vec3(.978,.44,.282),smoothstep(-65.,96.,q.y));
    vec3 skin=mix(shell,flush,smoothstep(63.,358.,x)*.83);
    skin*=1.-.23*smoothstep(201.,373.,x);
    skin+=.072*vec3(.65,.43,.26)*pin(vec2(above,26.*d),27.);
    float orbit=smoothstep(66.,111.,x)*(1.-smoothstep(294.,354.,x))*
      smoothstep(-108.,-53.,y)*(1.-smoothstep(136.,176.,y));
  #else
    // Higher upper lashes and a little more room over the apricot blush.
    float orbit=smoothstep(68.,108.,x)*(1.-smoothstep(319.,363.,x))*
      smoothstep(-93.,-56.,y)*(1.-smoothstep(138.,172.,y));
    vec3 skin=mix(shell,vec3(.92,.423,.302),.74*smoothstep(70.,327.,x));
    skin*=1.-.263*smoothstep(199.,373.,x);
    skin+=.039*vec3(1.,.66,.44)*pin(vec2(above,26.*d),31.);
  #endif
  skin*=1.-.078*(1.-smoothstep(4.,26.,abs(above)));
  #ifdef ROSE
    float border=smoothstep(-62.,-51.,pixel.y)*(1.-smoothstep(143.,161.,pixel.y));
    float closure=smoothstep(.005,.079,lid);
    vec3 opened=mix(skin,picture,mix(1.,border*(1.-smoothstep(.35,.795,lid)),closure));
    float drawLash=smoothstep(.324,.796,lid);
    const float lidWidth=6.94;
  #else
    float socket=(x-214.)/115.;
    float arc=sqrt(max(0.,1.-socket*socket));
    float edge=mix(31.+103.*arc+socket*13.,crease,lid);
    float lower=mix(21.-74.*arc,crease,lid*.85+.15*lid*lid);
    float cover=smoothstep(.004,.145,lid);
    float open=smoothstep(lower-2.8,lower+2.8,y)*(1.-smoothstep(edge-2.8,edge+2.8,y));
    open*=1.-smoothstep(.95,1.,abs(socket));
    open*=1.-smoothstep(.85,.985,lid);
    float pencil=1.-smoothstep(0.,4.8,abs(y-edge-18.));
    skin*=1.-.089*pencil*arc;
    picture*=1.-.23*cover*(1.-smoothstep(1.,22.,abs(y-edge)));
    vec3 opened=mix(picture,skin,cover*(1.-open));
    float lowerInk=pin(vec2(0.,y-lower),2.59)*arc;
    opened=mix(opened,vec3(.21,.045,.026),lowerInk*.735*cover*(1.-smoothstep(.61,.92,lid)));
    above=y-edge;
    d=mix(socket,d,lid);
    float drawLash=cover;
    float lidWidth=mix(10.4,7.25,lid);
  #endif
  float honey=1.-smoothstep(.45,1.,length((look+vec2(4.,57.))/vec2(49.,20.)));
  opened+=vec3(.117,.034,.009)*honey*.61*(1.-smoothstep(.0,.36,lid));
  float line=pin(vec2(0.,above),lidWidth+1.66*d-1.71*d*d)*smoothstep(-1.,-.64,d)*(1.-smoothstep(.73,1.08,d));
  float lash=pin(vec2(0.,above-51.*(d-.594)),4.27)*smoothstep(.48,.73,d)*(1.-smoothstep(.765,.928,d));
  lash+=pin(vec2(0.,above-55.*(d-.734)),3.35)*smoothstep(.69,.81,d)*(1.-smoothstep(.9,1.02,d));
  vec3 closed=mix(opened,vec3(.043,.01,.008),min(1.,max(line,lash))*drawLash);
  paint=mix(paint,closed,orbit);
  // Raise the inside of each brow at the tram bell; keep the original
  // hand-painted depth gradient and the trailing edge of the brow.
  float arch=browLift(x,lid);
  vec2 brow=vec2(q.x,y-arch);
  float archMask=smoothstep(164.,183.,y)*(1.-smoothstep(265.,303.,y))*
    smoothstep(73.,95.,x)*(1.-smoothstep(224.,303.,x));
  paint=mix(paint,texture2D(expressionMap,.5+brow/960.).rgb,archMask);
  float lips=(1.-smoothstep(92.,117.,x))*(1.-smoothstep(36.,57.,abs(y+177.)));
  vec2 smile=q;
  smile.y-=joy*18.*smoothstep(21.,90.,x);
  smile.x*=1.-.104*joy;
  vec3 mouth=texture2D(expressionMap,.5+smile/960.,-.41).rgb;
  float grin=smoothstep(.31,.95,joy);
  float spread=mix(57.,26.,startle);
  float lidHeight=12.*grin+22.*startle;
  #ifdef ROSE
    lidHeight=7.5*grin+21.*startle;
  #endif
  float openLip=length(vec2(x/spread,(y+183.-.0019*x*x)/max(1.,lidHeight)));
  float width=max(fwidth(openLip)*.57,.06);
  float aperture=(1.-smoothstep(1.-width,1.+width,openLip))*smoothstep(.1,6.,lidHeight);
  vec3 lipTone=mix(vec3(.34,.052,.042),vec3(.827,.176,.136),1.-smoothstep(-191.,-177.,y));
  mouth=mix(mouth,lipTone,aperture);
  paint=mix(paint,mouth,lips);
  if(reaction.x>.001)paint=act(paint,q,lid);
  float cheek=1.-smoothstep(.06,1.,length((vec2(x,y)-vec2(229.,-101.))/vec2(95.,49.)));
  return paint*mix(vec3(1.),vec3(1.041,.803,.839),cheek*(.345+.655*joy));
}
// Masks and texture coordinates live on the unposed mesh. This keeps
// the tiny heart and herringbone tread attached through toe flexion.
float heelPad(vec2 p,vec2 size,float r){
  vec2 d=abs(p)-size+r;
  float sd=length(max(d,0.))+min(max(d.x,d.y),0.)-r;
  float width=max(.36,.58*fwidth(sd));
  return 1.-smoothstep(-width,width,sd);
}
vec3 rubber(vec3 base,vec2 p){
  float heel=heelPad(p+vec2(0.,53.),vec2(37.,42.),26.);
  float toe=heelPad(p-vec2(0.,54.),vec2(42.,43.),29.);
  float pad=heel+toe;
  float v=abs(p.y)+.62*abs(p.x);
  float groove=abs(fract((v+6.)/14.)-.5);
  float width=clamp(fwidth(v)*.047,.021,.49);
  float seam=1.-smoothstep(.105-width,.105+width,groove);
  vec3 caramel=mix(vec3(.45,.203,.088),vec3(.658,.344,.136),seam);
  base=mix(base,caramel,pad*.837);
  vec2 q=vec2(abs(p.x),-p.y+5.);
  vec2 stem=vec2(6.9,9.3);
  vec2 heart=q-stem*clamp(dot(q,stem)/dot(stem,stem),0.,1.);
  return mix(base,vec3(.825,.118,.181),pin(heart,5.8));
}
`,
  _r = `
#include <beginnormal_vertex>
if(_fabric.w>.96 && _fabric.w<1.1 && position.z>.04){
  float closed=position.x<0.?glance.z:glance.w;
  #ifdef ROSE
    const float eyeLine=.798;
  #else
    const float eyeLine=.807;
  #endif
  vec2 offset=vec2(abs(position.x)-.051,position.y-eyeLine)/vec2(.039,.04);
  float weight=1.-smoothstep(.67,1.3,length(offset));
  vec3 lidNormal=normalize(vec3(11.247*position.x,8.5*(position.y-.803),1.));
  objectNormal=normalize(mix(objectNormal,lidNormal,weight*smoothstep(.17,.719,closed)));
}
`,
  Yr = `
#include <map_fragment>
vec3 basePigment=diffuseColor.rgb;
// The alternate drawings already contain the brows and lash contours.
if(reaction.x>.48&&(reaction.y!=2.||reaction.w<.764)&&abs(fabric.w-1.625)<.14)discard;
float silk=clamp(fabric.z,0.,1.);
float hair=clamp(fabric.x,0.,1.);
#ifdef ROSE
  // The second face is slightly lower under the brim. Its sculpted
  // eyelashes close with the painted lids, not over them.
  float head=smoothstep(.66,.977,fabric.w)*(1.-smoothstep(1.11,1.32,fabric.w));
  float features=smoothstep(.037,.061,rest.z);
  if(abs(fabric.w-1.5)<.02&&(rest.x<0.?glance.z:glance.w)>.147)discard;
  vec2 pt=(rest.xy-vec2(.0,.7915))*4000.;
  silk=clamp(fabric.y,0.,1.);
#else
  float head=smoothstep(.49,.917,fabric.w)*(1.-smoothstep(1.01,1.33,fabric.w));
  float features=smoothstep(.037,.063,rest.z)*(1.-smoothstep(.111,.118,rest.z+.33*abs(rest.x)));
  if(abs(fabric.w-1.5)<.01&&(rest.x<0.?glance.z:glance.w)>.055)discard;
  vec2 pt=(rest.xy-vec2(.0,.8))*4000.;
  if(fabric.w< -1.96&&rest.y<.018){
    vec3 outsole=rubber(basePigment,1000.*vec2(abs(rest.x)-.059,rest.z-.023));
    diffuseColor.rgb=mix(outsole,basePigment,smoothstep(.0135,.018,rest.y));
  }
#endif
if(head>.01&&features>.001&&abs(pt.x)<368.&&abs(pt.y)<312.){
  vec3 makeup=animateFace(basePigment,pt);
  diffuseColor.rgb=mix(basePigment,makeup,head*features);
}

`,
  Gr = `
float rim=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
float veil=rim*rim*rim;
#ifdef ROSE
  vec3 ink=diffuseColor.rgb;
  float baked=dot(ink,printY);
  float incident=clamp(dot(outgoingLight,printY)/max(.016,baked),.32,1.7);
  float turn=abs(normal.x);
  float jaw=1.-smoothstep(.072,.118,abs(rest.x));
  float shape=clamp(.088+.142*turn+.043*hair-.043*head*jaw,.035,.28);
  ink*=1.+(incident-.868)*shape;
  float jawline=smoothstep(.736,.767,rest.y)*(1.-smoothstep(.802,.83,rest.y));
  float faceEdge=smoothstep(.044,.093,abs(rest.x));
  // Preserve the peach of the cheeks under the brim. The hairs and
  // kerchief already carry their softer occlusion in the 4K atlas.
  ink*=1.+.004*head-.084*head*jawline*faceEdge;
  ink+=head*vec3(.014,.012,.007)*jawline*faceEdge*smoothstep(.13,.46,baked);
  // Resolve the knit only when its loops are wider than a fragment.
  if(fabric.z>.04&&abs(fabric.w)<.05){
    float row=rest.y*1512.+rest.z*458.;
    float rib=rest.x*1196.+rest.z*831.;
    float resolved=1.-smoothstep(.76,3.04,max(fwidth(row),fwidth(rib)));
    float stitch=sin(row-2.5*abs(cos(rib)))*sin(rib);
    ink*=1.+fabric.z*resolved*stitch*.153;
    float sleeve=smoothstep(.069,.153,abs(rest.x))*(1.-smoothstep(.302,.341,abs(rest.x)));
    sleeve*=smoothstep(.526,.584,rest.y)*(1.-smoothstep(-.014,.027,rest.z));
    float softKey=dot(normal,normalize(vec3(-.516,.746,.521)));
    ink*=1.+sleeve*fabric.z*(.411*softKey-vec3(.083,.052,.066));
  }
  if(abs(fabric.w-.41)<.001)ink*=.938+.271*fabric.z;
  if(fabric.w>1.95)ink*=vec3(1.021,1.021,1.006);
  if(abs(fabric.w+1.)<.025)ink=selvage(ink,rest*1000.,normal);
  if(fabric.y>.8&&rest.y>.422&&rest.y<.461&&rest.z>.075)ink=hardware(rest*1000.,normal);
  if(fabric.w< -1.91&&fabric.w> -2.16){
    float toe=smoothstep(.089,.141,rest.z)*(1.-smoothstep(.049,.094,rest.y));
    ink*=1.-.089*toe*(1.-smoothstep(.16,.41,baked));
    ink=sneaker(ink,rest*1000.,normal);
    ink*=1.+.022*(1.-smoothstep(.017,.037,rest.y));
  }
  // A warm, broad moving highlight, rather than a blue plastic rim
  // crossing the hair, the denim and the felt brim alike.
  float band=normal.y-.33+.088*sin(19.*rest.y+6.*atan(rest.x,rest.z+.007));
  float weave=exp(-35.*band*band);
  ink+=hair*weave*vec3(.0042,.0027,.0024)*smoothstep(.013,.06,baked);
  ink+=mix(vec3(.017,.013,.011),vec3(.013,.019,.024),smoothstep(-.91,.83,normal.x))
    *veil*(.33+.74*hair+.27*silk);
  if(fabric.w>1.95)ink+=vec3(.046,.021,.006)*veil;
  if(abs(rest.x)>.339&&abs(fabric.w)<.03&&fabric.z<.37){
    float fingers=smoothstep(.345,.407,abs(rest.x));
    float soft=1.-smoothstep(-.4,.843,dot(normal,vec3(.152,.792,.582)));
    ink*=1.-vec3(.107,.214,.245)*soft*fingers;
    ink*=mix(vec3(1.),vec3(1.036,1.028,1.025),fingers);
  }
  if(rest.x<-.343&&abs(fabric.w)<.03&&fabric.z<.37&&stemAxis.w>.01){
    // The fingers close in animation, not on the flat reference plate.
    // Project a short, warm contact shadow from the actual held stem.
    vec3 tip=-vViewPosition-stemOrigin;
    float distanceToStem=length(tip-dot(tip,stemAxis.xyz)*stemAxis.xyz)*stemAxis.w;
    float contact=1.-smoothstep(.007,.031,distanceToStem);
    float palm=smoothstep(.34,.369,-rest.x);
    float relief=.886+.124*smoothstep(-.794,.916,dot(normal,vec3(.19,.933,.304)));
    ink*=mix(vec3(1.),vec3(1.047,.927,.838)*relief*(1.-vec3(.156,.302,.334)*contact),palm);
  }
  if(fabric.w< -3.9){
    ink=chenille(ink,rest*1000.,normal,fabric.z,rim);
  }else if(fabric.w< -2.8&&ink.b>ink.r+.029){
    float nap=pow(rim,2.1);
    ink+=ink*(.106*rim+.116*weave)+vec3(.008,.019,.071)*nap;
  }
#else
  vec3 ink=diffuseColor.rgb;
  float level=dot(ink,printY);
  float sceneKey=clamp(dot(outgoingLight,printY)/max(.016,level),.35,1.67);
  float yarn=clamp(fabric.y,0.,1.);
  float turn=abs(normal.x);
  float softbox=dot(normal,vec3(-.417,.683,.597));
  float key=smoothstep(-.637,.983,softbox);
  // The softbox and the occlusion between layers are already on the UV
  // plate. Only the residual light should move when she turns in the street.
  float lift=.103+.08*turn+.067*yarn+.071*silk-.065*head;
  ink*=1.+lift*(sceneKey-.901);
  if(head>.015){
    float cheek=smoothstep(.049,.099,abs(rest.x));
    float jaw=smoothstep(.728,.751,rest.y)*(1.-smoothstep(.793,.83,rest.y));
    float edge=cheek*jaw;
    ink*=1.+head*(.014-.073*edge+.036*(key-.5));
    ink+=vec3(.013,.006,.004)*head*edge;
  }
  if(hair>.01){
    // One broad anisotropic highlight rides the curved locks. Their fine
    // strand direction and split tips come from the three painted views.
    float angle=atan(rest.x,rest.z+.042);
    float bend=.066*sin(27.*rest.y+1.12*sin(3.*angle))+.046*sin(5.*angle);
    float band=normal.y+.173*normal.x-.352+bend;
    float gloss=exp(-26.*band*band);
    float pigment=smoothstep(.014,.133,level);
    float flow=.75+.25*cos(81.*rest.y-9.*angle);
    ink+=hair*gloss*flow*(.41+.74*pigment)*vec3(.038,.019,.012);
    ink*=1.+hair*(.146*(key-.553)-.032*turn);
  }
  if(yarn>.01){
    float rib=(rest.y+rest.z*.39)*1611.;
    float warp=(rest.x-rest.z*.67)*1341.;
    float pile=cos(rib+1.47*cos(warp))*sin(warp);
    float resolve=1.-smoothstep(.77,3.18,max(fwidth(rib),fwidth(warp)));
    ink*=1.+yarn*(.061*pile*resolve+.21*(key-.56)-.019);
    ink+=yarn*vec3(.020,.013,.009)*veil;
  }
  if(silk>.01){
    // Pearl satin: a much wider reflection than the waves, soft peach
    // return in the valleys. The double hem stays warm, not pink-grey.
    float fold=dot(normal,vec3(-.336,.408,.847));
    float lobe=smoothstep(.25,.99,fold);
    ink*=1.+silk*(.117*(key-.611)-.019);
    ink+=silk*vec3(.034,.029,.023)*lobe*lobe;
  }
  float hands=smoothstep(.33,.375,abs(rest.x));
  if(hands>.001){
    float wrap=dot(normal,vec3(-.396,.642,.661));
    float hollow=smoothstep(.06,.81,rim);
    float curve=smoothstep(-.72,.86,wrap);
    ink*=1.+hands*(.361*(curve-.636)-.29*hollow);
    ink+=hands*vec3(.054,.026,.019)*pow(max(0.,wrap),5.);
  }
  if(abs(fabric.w-1.5)<.01)ink=vec3(.029,.0081,.0057)*(.71+.37*key);
  if(fabric.w>1.95){
    float glint=pow(abs(dot(normal,normalize(vec3(-.48,.74,.63)))),8.);
    float metal=.468+.363*key+.127*normal.z+.088*sin(16.2*normal.y+5.5*normal.x);
    ink=vec3(.917,.435,.112)*metal+vec3(.566,.391,.212)*glint;
  }
  ink+=mix(vec3(.029,.019,.013),vec3(.018,.021,.028),smoothstep(-.87,.75,normal.x))
    *veil*(.39+.606*hair+.173*silk);
#endif
// A small pearl fill in linear print space. Gate the warm midtones of
// each face, not the full model: keep lashes, amber irises and lip colour.
if(head>.01){
  float warmth=smoothstep(.036,.192,ink.r-ink.b);
  float peach=smoothstep(.097,.322,ink.g)*smoothstep(.185,.39,ink.g/max(.03,ink.r));
  vec2 eye=vec2(abs(pt.x)-192.,pt.y-31.)/vec2(96.,104.);
  float eyelid=pt.x<0.?glance.z:glance.w;
  float iris=(1.-smoothstep(.89,1.23,length(eye)))*(1.-smoothstep(.14,.87,eyelid));
  float lip=1.-smoothstep(7.,30.,abs(pt.y+181.-.0017*pt.x*pt.x));
  lip*=1.-smoothstep(56.,112.,abs(pt.x));
  vec3 lift=min(vec3(.052,.069,.076),max(1.-ink,0.)*.36);
  ink+=lift*(head*warmth*peach*(1.-iris)*(1.-.71*lip));
}
// Occlusion on the crown only, in the rig's rest space. It follows the
// scalp and fades on each hop without projecting a separate shadow map.
if(perch>0.&&rest.y>.928){
  vec2 r=rest.xz*vec2(8.84,11.72);
  float cushion=1.-smoothstep(.018,1.,dot(r,r));
  ink*=1.-perch*cushion*vec3(.41,.45,.47);
}
outgoingLight=plateToScene(ink);
float sole=(1.-smoothstep(-1.99,-1.54,fabric.w))*(1.-smoothstep(.029,.047,rest.y));
float stripe=1.-smoothstep(.003,.011,abs(rest.y-.024));
outgoingLight+=sole*boost.x*(.133+.073*sin(boost.y*9.+rest.z*42.)+stripe*.863)*vec3(1.27,.192,.564);
#include <opaque_fragment>
`,
  Oo = (i) => w(0, 0.093, i) * w(0.229, 0.11, i);
function Vr(i) {
  const t = i % 6.731;
  return Math.max(Oo(t - 2.214), Oo(t - 5.94), Oo((i % 18.4) - 6.262));
}
class Qr {
  reaction = new Dr();
  glance = { value: new pe(0, 0, 0, 0) };
  express = { value: new t0() };
  boost = { value: new t0() };
  perch = { value: 0 };
  stem;
  async fit(t, e) {
    const s = t.map,
      o = s.image;
    (typeof createImageBitmap == "function" &&
      o.width > 4096 &&
      ((s.image = await createImageBitmap(o, {
        resizeWidth: 4096,
        resizeHeight: 4096,
        resizeQuality: "high",
      })),
      o.close?.(),
      (s.needsUpdate = !0)),
      (s.anisotropy = 8));
    const [a, n] = await Promise.all([Nr[e], this.reaction.map]);
    ((a.colorSpace = We), (a.anisotropy = 4), (t.roughness = 0.831));
    const r = { value: 0.93 },
      l = { value: new D() },
      c = { value: new pe(0, 0, 1, 0) },
      h = new D();
    ((t.onBeforeRender = (f, d, u) => {
      if (((r.value = f.toneMappingExposure), e !== 1 || !this.stem)) return;
      const p = this.stem.matrixWorld,
        m = u.matrixWorldInverse,
        v = l.value.setFromMatrixPosition(p).applyMatrix4(m);
      h.set(0, 0, 1).applyMatrix4(p).applyMatrix4(m).sub(v);
      const g = 1 / h.length();
      (h.multiplyScalar(g), c.value.set(h.x, h.y, h.z, g));
    }),
      (t.customProgramCacheKey = () => `melody-look-${e}`),
      (t.onBeforeCompile = (f) => {
        (Object.assign(f.uniforms, {
          portraitExposure: r,
          expressionMap: { value: a },
          stemOrigin: l,
          stemAxis: c,
          perch: this.perch,
          reactionMap: { value: n },
          reaction: this.reaction.cue,
          glance: this.glance,
          expression: this.express,
          boost: this.boost,
        }),
          (f.vertexShader =
            `attribute vec4 _fabric; varying vec4 fabric; varying vec3 rest;
` + f.vertexShader.replace("#include <begin_vertex>", Ur)),
          (f.vertexShader =
            v1 +
            `varying vec3 clipPosition;
` +
            f.vertexShader.replace(
              "#include <project_vertex>",
              `#include <project_vertex>
clipPosition=gl_Position.xyw;`,
            )),
          (f.vertexShader =
            (e === 1
              ? `#define ROSE
`
              : "") +
            f.vertexShader.replace("#include <beginnormal_vertex>", _r)),
          (f.fragmentShader =
            (e === 1
              ? `#define ROSE
`
              : "") +
            zi +
            Br +
            Er +
            f.fragmentShader
              .replace("#include <map_fragment>", Yr)
              .replace(
                "#include <roughnessmap_fragment>",
                `#include <roughnessmap_fragment>
roughnessFactor-=.297*hair+.12*silk;`,
              )
              .replace("#include <opaque_fragment>", Gr)));
      }));
  }
  update(t, e) {
    const { t: s, greet: o, gaze: a, home: n, fall: r, alert: l } = e,
      c = e.portrait ? 0 : Vr(t.mode === "result" ? t.elapsed : s),
      h = w(0.628, 0.946, e.scent),
      f = Math.max(c, e.blush, h),
      d =
        e.gift > 0 || e.blooming
          ? 0
          : w(0.849, 1.014, e.wave) * w(1.258, 1.091, e.wave) * n;
    (this.glance.value.set(
      n * (0.79 * a.x + 0.18 * Math.sin(s * 1.78) - 0.68 * e.scent) +
        0.93 * l +
        (e.rose ? 0.71 : -0.71) * e.flourish +
        0.511 * e.glance,
      n * (0.68 * a.y - 0.07 + 0.984 * e.scent) -
        0.188 * r -
        1.42 * e.glance +
        0.431 * e.flourish,
      Math.max(f, d),
      f,
    ),
      this.express.value.set(
        n * (0.173 + 0.716 * o) +
          0.224 * r +
          0.215 * e.spill.brace +
          0.326 * e.glance +
          0.681 * e.gift +
          0.237 * e.scent +
          0.705 * e.present +
          (e.fitting ? 0.418 + 0.387 * e.air : 0),
        l,
      ),
      this.reaction.update(t.finale, this.glance.value),
      this.boost.value.set(t.mode === "play" && !t.sky ? t.shoeLift : 0, s));
  }
}
const Ti =
  '"Noto Sans SC", "Microsoft JhengHei", "Microsoft YaHei", "PingFang TC", sans-serif';
function C(i, t, e, s, o, a, n, r = 900, l = Ti) {
  ((i.textAlign = "center"),
    (i.textBaseline = "middle"),
    (i.font = r + " " + o + "px " + l),
    (i.fillStyle = a),
    i.fillText(t, e, s, n));
}
function k(i, t, e, s, o, a, n) {
  (i.beginPath(), i.roundRect(t, e, s, o, a), (i.fillStyle = n), i.fill());
}
class J0 {
  constructor(t = 2048, e = 1, s = !1, o = t) {
    ((this.size = t), (this.height = o));
    const a = i0(t, o, () => {});
    ((this.c = a.getContext("2d")),
      (this.map = a0(a)),
      (this.material = new Wt({
        map: this.map,
        color: new gt(e, e, e),
        alphaTest: s ? 0.42 : 0,
        side: Ot,
      })));
  }
  map;
  material;
  c;
  x = 0;
  y = 0;
  row = 0;
  pieces = new Map();
  add(t, e, s, o) {
    if (this.pieces.has(t)) return;
    const a = 4;
    if (
      (this.x + e + 2 * a > this.size &&
        ((this.x = 0), (this.y += this.row), (this.row = 0)),
      this.y + s + a * 2 > this.height)
    )
      throw Error("Full decal atlas: " + t);
    const { c: n, size: r } = this,
      l = this.x + a,
      c = this.y + a;
    (n.save(),
      n.translate(l, c),
      n.beginPath(),
      n.rect(0, 0, e, s),
      n.clip(),
      o(n, e, s),
      n.restore());
    for (const [d, u, p, m, v, g, y, x] of [
      [l, c, e, 1, l, c - a, e, a],
      [l, c + s - 1, e, 1, l, c + s, e, a],
      [l, c, 1, s, l - a, c, a, s],
      [l + e - 1, c, 1, s, l + e, c, a, s],
    ])
      n.drawImage(n.canvas, d, u, p, m, v, g, y, x);
    const h = new Zt(),
      f = h.getAttribute("uv");
    for (let d = 0; d < 4; d++)
      f.setXY(
        d,
        (l + e * f.getX(d)) / r,
        1 - (c + s * (1 - f.getY(d))) / this.height,
      );
    (this.pieces.set(t, h),
      (this.x += e + a * 2),
      (this.row = Math.max(this.row, s + 2 * a)),
      (this.map.needsUpdate = !0));
  }
  uv(t) {
    const e = this.pieces.get(t);
    if (!e) throw Error("Missing sign " + t);
    return e.getAttribute("uv").array;
  }
  stamp(t, e, s, o, a, n, r, l = 0) {
    const c = this.pieces.get(e);
    if (!c) throw Error("Missing sign " + e);
    const h = H(t, c, this.material, s, o, a);
    return (h.scale.set(n, r, 1), (h.rotation.y = l), h);
  }
}
function Zr(i, t, e, s) {
  const o = s === 0,
    a = i.createLinearGradient(0, 0, 0, e),
    n = o
      ? ["#851833", "#e23b43", "#b51833"]
      : ["#08575c", "#069890", "#036263"];
  (a.addColorStop(0, n[0]),
    a.addColorStop(0.44, n[1]),
    a.addColorStop(1, n[2]),
    k(i, 0, 0, t, e, 0, a));
  for (let l = 6; l < e; l += 11)
    for (let c = l % 2 ? 4 : 9; c < t; c += 11)
      ((i.fillStyle = "#ffe89618"), i.fillRect(c, l, 4.1, 4.1));
  for (const l of [6, e - 12])
    (k(i, 0, l, t, 7, 0, "#2c1c28bb"), k(i, 0, l - 2, t, 2, 0, "#fff4da96"));
  (i.save(), i.translate(t * 0.5, e * 0.5), i.scale(1, o ? 1 : -1));
  const r = new Path2D("M -59 13 L0 -61 L59 13 L59 63 L0 -12 L-59 63 Z");
  for (let l = -2; l <= 2; l++) {
    (i.save(), i.translate(l * 135, 0));
    const c = 1 - Math.abs(l) * 0.098;
    (i.scale(c, c),
      (i.fillStyle = "#34232f93"),
      (i.shadowBlur = 7),
      (i.shadowColor = "#41262e8e"),
      i.fill(r),
      (i.shadowBlur = 0),
      i.translate(0, -4),
      (i.fillStyle = o ? "#fff2cd" : "#dcffee"),
      i.fill(r),
      i.restore());
  }
  i.restore();
  for (const l of [18, t - 18]) {
    k(i, l - 7, 23, 14, e - 46, 6, "#28293988");
    for (const c of [34, e - 34])
      (k(i, l - 6, c - 5, 12, 12, 6, "#273039"),
        k(i, l - 4, c - 4, 8, 8, 4, "#e9d2a4"),
        k(i, l - 3, c, 7, 1.5, 0, "#394252"));
  }
}
function Kr() {
  const i = new J0(2048, 1.23, !0),
    t = [
      ["tram", "上 環", "SHEUNG WAN", "120", "#102525", "#fff1b8"],
      ["bus", "尖沙咀", "TSIM SHA TSUI", "6X", "#160f18", "#ffab31"],
      ["train", "中 環", "CENTRAL", "港島綫", "#0a121b", "#94ffcb"],
      ["tram1", "跑馬地", "HAPPY VALLEY", "18", "#240e19", "#ffdf99"],
      ["tram2", "北 角", "NORTH POINT", "66", "#111e38", "#c4fdff"],
      ["bus1", "天星碼頭", "STAR FERRY", "8", "#171527", "#ffdc62"],
      ["bus2", "機 場", "AIRPORT", "N21", "#131927", "#ffb833"],
      ["train1", "荃 灣", "TSUEN WAN", "荃灣綫", "#171121", "#ffb2aa"],
      ["train2", "金 鐘", "ADMIRALTY", "東鐵綫", "#0f1f29", "#9df4ff"],
      ["taxi", "TAXI", "", "", "#fff7de", "#bb1423"],
    ];
  for (const [e, s, o, a, n, r] of t)
    i.add(e, 640, 150, (l, c, h) => {
      if (((l.fillStyle = n), l.fillRect(0, 0, c, h), e === "taxi")) {
        C(l, s, c * 0.5, 83, 156, r, 480, 900, "Arial");
        return;
      }
      const f = 384;
      (C(l, s, f, 52, 82, r, 386),
        C(l, o, f, 116, 38, r, 380),
        C(l, a, 99, 85, 91, r, 165),
        (l.fillStyle = "#12102444"));
      for (let d = 0; d < c; d += 6) l.fillRect(d, 0, 1, h);
      for (let d = 0; d < h; d += 6) l.fillRect(0, d, c, 1);
    });
  (i.add("area", 512, 112, (e, s, o) => {
    C(e, "的 士    T A X I", s / 2, 56, 84, "#fff7dd", 468);
  }),
    i.add("notice", 512, 112, (e, s, o) => {
      ((e.fillStyle = "#1d2f48"),
        e.fillRect(0, 0, s, o),
        C(e, "請 勿 靠 近 車 門", s / 2, 56, 60, "#ffe0bd", 476));
    }));
  for (const [e, s] of [
    ["p", "MY  0520"],
    ["p1", "DW  1314"],
    ["p2", "HK  0521"],
  ])
    i.add(e, 256, 64, (o, a, n) => {
      ((o.fillStyle = "#ffcc53"),
        o.fillRect(0, 0, a, n),
        C(o, s, 128, 34, 54, "#10111e", 226));
    });
  (i.add("ad", 960, 160, (e, s, o) => {
    const a = e.createLinearGradient(0, 0, s, o);
    (a.addColorStop(0, "#341636"),
      a.addColorStop(1, "#c92954"),
      (e.fillStyle = a),
      e.fillRect(0, 0, s, o),
      C(e, "✿", 91, 80, 130, "#ffba72", 125),
      C(e, "花好月圓", 391, 80, 112, "#fffbe6", 445),
      C(e, "MELODY", 770, 63, 58, "#ffe7a3", 272),
      C(e, "FLOWER SHOP", 771, 113, 29, "#ffcba1", 272));
  }),
    i.add("ad1", 960, 160, (e, s, o) => {
      const a = e.createLinearGradient(0, 0, s, o);
      (a.addColorStop(0, "#054346"),
        a.addColorStop(1, "#168765"),
        (e.fillStyle = a),
        e.fillRect(0, 0, s, o));
      const n = e.getTransform(),
        r = new Image();
      ((r.onload = () => {
        (e.save(),
          e.setTransform(n),
          e.drawImage(r, 5, 0, 160, 160),
          e.restore(),
          (i.map.needsUpdate = !0));
      }),
        (r.src = d1),
        C(e, "餃子快線", 391, 80, 112, "#fff9c9", 445),
        C(e, "DUMPLING", 778, 60, 51, "#ffed83", 285),
        C(e, "E X P R E S S", 778, 113, 33, "#aaffdf", 285));
    }),
    i.add("ad2", 960, 160, (e, s, o) => {
      ((e.fillStyle = "#632039"),
        e.fillRect(0, 0, s, o),
        e.beginPath(),
        e.roundRect(92, 68, 52, 48, 22),
        (e.strokeStyle = "#ffdfa7"),
        (e.lineWidth = 10),
        e.stroke(),
        (e.fillStyle = "#ffedc2"),
        e.fill(new Path2D("M33 60 H115 V97 Q110 132 74 132 Q38 132 33 97Z")),
        (e.fillStyle = "#e6415e"),
        e.fill(new Path2D("M74 112 C35 84 68 73 74 87 C84 73 112 84 74 112")),
        (e.lineWidth = 5));
      for (let a = 0; a < 3; a++) {
        const n = 49 + a * 25;
        (e.beginPath(),
          e.moveTo(n, 47),
          e.bezierCurveTo(n - 16, 37, n + 14, 26, n + 3, 16),
          e.stroke());
      }
      (C(e, "零卡拿鐵", 391, 80, 112, "#fff3dd", 445),
        C(e, "LATTE", 778, 62, 63, "#ffe286", 275),
        C(e, "0  K C A L", 778, 113, 32, "#ffd4ce", 275));
    }));
  for (const e of [0, 2])
    i.add("stripe" + e, 768, 192, (s, o, a) => Zr(s, o, a, e));
  i.add("capacity", 128, 128, (e, s, o) => {
    (k(e, 0, 0, s, o, 64, "#f2fcf1"),
      k(e, 7, 7, s - 14, o - 14, 57, "#16804b"),
      C(e, "5", 64, 52, 79, "#fefcf1", 74, 900, "Arial"),
      C(e, "SEATS", 64, 96, 23, "#f8fbea", 79, 700, "Arial"));
  });
  for (const [e, s] of ["120", "18", "66"].entries())
    i.add("car" + e, 144, 96, (o, a, n) => {
      (k(o, 0, 0, a, n, 7, "#151c21"),
        k(o, 5, 5, a - 10, n - 10, 3, "#ffe1a6"),
        C(o, s, 73, 50, 80, "#141a1f", 119, 700, "Georgia"));
    });
  for (const [e, s] of ["MY 0520", "DW 1314", "HK 0521"].entries())
    (i.add("fplate" + e, 298, 78, (o, a, n) => {
      (k(o, 0, 0, a, n, 4, "#212530"),
        k(o, 4, 4, a - 8, n - 8, 2, "#e0e1d7"),
        C(o, s, 149, 42, 67, "#121722", 258, 700, "Arial"));
    }),
      i.add("side" + e, 396, 112, (o, a, n) => {
        (k(o, 0, 0, a, n, 8, "#16181f"),
          C(o, ["6X", "8", "N21"][e], 71, 59, 77, "#ffbf55", 107),
          C(o, ["尖沙咀", "天星碼頭", "機場"][e], 259, 40, 56, "#ffbf55", 224),
          C(
            o,
            ["TSIM SHA TSUI", "STAR FERRY", "AIRPORT"][e],
            258,
            84,
            26,
            "#e0a14a",
            239,
          ));
        for (let r = 0; r < 26; r++) k(o, 0, r * 5, a, 1, 0, "#14132886");
      }));
  return i;
}
const Bt = St(16756021, 0.32, 0.29),
  co = St(16774624, 0.27, 0.08),
  ni = St(16724309, 0.34, 0.05),
  ho = St(8725695, 0.32, 0.15),
  Ms = St(13570887, 0.32, 0.15),
  W0 = _(16764736, 1.27),
  Ci = _(16771988, 1.37);
function b1(i, t, e, s) {
  const o = [],
    a = [],
    n = [16774571, 16763960, 16770403, 16552984, 16764725].map((l) =>
      new gt(l).multiplyScalar(1.43),
    );
  for (let l = 0; l < 10; l++) {
    const c = (d) => {
      const u = d % 2 ? 0.489 : 1,
        p = d * Math.PI * 0.2;
      return [t * u * Math.sin(p), t * u * Math.cos(p), e];
    };
    o.push(...c(l + 1), ...c(l), 0, 0, e + s);
    const h = n[[1, 3, 0, 2, 1, 3, 4, 0, 2, 0][l]],
      f = n[0];
    a.push(h.r, h.g, h.b, h.r, h.g, h.b, f.r, f.g, f.b);
  }
  const r = new Me();
  return (
    r.setAttribute("position", new xt(o, 3)),
    r.setAttribute("color", new xt(a, 3)),
    H(i, r, Xr)
  );
}
const Xr = new Wt({ vertexColors: !0 }),
  sa = new ve({
    color: 16753707,
    roughness: 0.39,
    metalness: 0.115,
    emissive: 9585163,
  }),
  oa = new ve({
    color: 16768629,
    roughness: 0.39,
    metalness: 0.115,
    emissive: 13401380,
  });
function ri(i) {
  const t = new X();
  for (let e = 0; e < 3; e++) {
    const s = 0.027 - e * 0.082,
      o = 0.308 - e * 0.057,
      a = s + 0.131 - e * 0.027,
      n = 0.016 + e * 0.019;
    (V0(
      t,
      sa,
      [
        [i * n, s - 0.042, 0.024, 0.038, 0.017],
        [i * (n + 0.037), s - 0.003, -0.049, 0.069, 0.051],
        [i * (n + 0.092), s + 0.012, -o * 0.641, 0.066, 0.044],
        [i * (n + 0.139), a - 0.031, -o * 0.963, 0.031, 0.026],
        [i * (n + 0.146), a, -o, 0.004, 0.005],
      ],
      [0.063 * i, 1, 0.086],
      9,
      13,
    ),
      V0(
        t,
        oa,
        [
          [i * (n + 0.031), s - 0.021, -0.028, 0.021, 0.011],
          [i * (n + 0.066), s + 0.034, -0.123, 0.037, 0.031],
          [i * (n + 0.108), s + 0.058, -o * 0.796, 0.034, 0.022],
          [i * (n + 0.151), a + 0.009, -o, 0.005, 0.006],
        ],
        [0.063 * i, 1, 0.086],
        7,
        9,
      ));
  }
  return (
    V(t, sa, i * 0.038, -0.086, -0.019, 0.075, 0.109, 0.107, !0),
    V(t, oa, i * 0.091, -0.086, -0.021, 0.049, 0.079, 0.073, !0),
    V(t, Ci, i * 0.125, -0.071, -0.018, 0.021, 0.039, 0.031, !0),
    be(t)
  );
}
function Jr(i) {
  const t = at(i, -0.017, 0.018, 0);
  t.rotation.set(0.193, -0.869, -0.059);
  const e = St(15217560, 0.32, 0.15);
  (Is(
    t,
    9508983,
    [
      [-0.307, 0.201, 0.446, 0.041],
      [-0.283, 0.235, 0.479, 0.041],
      [-0.22, 0.24, 0.492, 0.041],
    ],
    24,
  ),
    Is(
      t,
      co,
      [
        [-0.259, 0.247, 0.498, 0.041],
        [-0.212, 0.261, 0.507, 0.041],
        [-0.137, 0.257, 0.495, 0.041],
        [-0.11, 0.243, 0.489, 0.041],
      ],
      24,
    ),
    Is(
      t,
      ho,
      [
        [-0.13, 0.251, 0.497, 0.041],
        [-0.065, 0.255, 0.49, 0.033],
        [0.055, 0.235, 0.409, -0.039],
        [0.129, 0.223, 0.306, -0.136],
        [0.269, 0.233, 0.276, -0.158],
        [0.314, 0.234, 0.258, -0.156],
      ],
      24,
    ),
    Is(
      t,
      ni,
      [
        [0.209, 0.226, 0.28, -0.156],
        [0.228, 0.258, 0.303, -0.156],
        [0.31, 0.259, 0.302, -0.156],
        [0.373, 0.222, 0.266, -0.156],
        [0.357, 0.162, 0.203, -0.156],
        [0.283, 0.149, 0.18, -0.156],
      ],
      24,
    ),
    V(t, 5247817, 0, 0.279, -0.156, 0.163, 0.062, 0.199),
    V(t, e, 0, -0.062, 0.265, 0.237, 0.126, 0.277),
    (V(t, e, 0, 0.187, 0.114, 0.128, 0.169, 0.078).rotation.x = -0.529));
  for (let s = 0; s < 3; s++) {
    const o = 0.092 + s * 0.065,
      a = 0.371 - 0.066 * s;
    I(
      t,
      co,
      [
        [-0.132, o - 0.039, a - 0.021],
        [-0.036, o + 0.018, a + 0.029],
        [0.037, o + 0.026, a + 0.037],
        [0.136, o - 0.029, a - 0.029],
      ],
      0.026,
      10,
      7,
    );
  }
  for (const s of [-1, 1]) {
    const o = ri(s);
    (o.position.set(0.225 * s, 0.139, -0.139),
      (o.rotation.y = -s * 0.089),
      t.add(o),
      I(
        t,
        ni,
        [
          [0.23 * s, -0.12, -0.187],
          [0.253 * s, -0.053, 0.012],
          [0.211 * s, -0.006, 0.24],
        ],
        0.021,
        6,
      ));
    for (let a = 0; a < 3; a++)
      V(
        t,
        Bt,
        0.153 * s,
        0.047 + a * 0.068,
        0.325 - a * 0.067,
        0.037,
        0.031,
        0.033,
        !0,
      );
  }
  (t.scale.setScalar(1.125), be(t));
}
function tl(i) {
  const t = new ve({
      vertexColors: !0,
      side: Ot,
      roughness: 0.54,
      emissive: 7146279,
      emissiveIntensity: 0.58,
    }),
    e = new gt(12192332),
    s = new gt(16742062),
    o = new gt(16755651),
    a = new gt();
  for (let n = 0; n < 5; n++) {
    const r = lt(18, 14, (c, h) => {
        const f = c * 2 - 1,
          d = 0.244 * (0.53 + 0.54 * h),
          u =
            0.264 +
            0.274 * (h * 2 - 1) * Math.sqrt(1 - f * f) -
            0.045 * Math.exp(-f * f * 17) * h ** 3,
          p =
            0.091 * f * f +
            0.021 * Math.sin(9 * f) * h * h -
            0.073 * Math.sin(h * 3.4) +
            0.045 * h +
            n * 0.005,
          m = Math.exp(-195 * Math.pow(f + 0.11 * Math.sin(3 * h), 2));
        return (
          a.copy(e).lerp(s, 0.32 * h + 0.63 * h ** 3 + 0.09 * Math.sin(11 * f)),
          a.lerp(o, 0.37 * m + 0.092 * Math.sin(19 * f + h * 4) ** 4),
          [d * f, u, p, c, h, a.r, a.g, a.b]
        );
      }),
      l = H(i, r, t);
    ((l.rotation.z = ($ * n) / 5), (l.rotation.x = 0.113 * Math.cos(n * 2.77)));
  }
  for (let n = -2; n <= 2; n++) {
    const r = n * 0.067,
      l = 0.172 - n * n * 0.031;
    (I(
      i,
      W0,
      [
        [0, -0.063, 0.051],
        [r * 0.52, l * 0.41, 0.153],
        [r, l, 0.243],
      ],
      0.009,
      7,
      5,
    ),
      (V(i, Ci, r, l, 0.239, 0.022, 0.039, 0.034, !0).rotation.z = -r * 2));
  }
}
function el(i) {
  const t = at(i, 0, -0.037, 0);
  ((t.rotation.y = -0.276),
    b(t, ho, 0, -0.114, 0, 0.879, 0.439, 0.634, 0.069, 2),
    (P(t, Ms, 0, 0.091, 0, 0.305, 0.834, 24).rotation.z = Math.PI / 2));
  for (const e of [-1, 1]) {
    const s = 0.328 * e;
    ((P(t, Bt, s, 0.091, 0, 0.319, 0.097, 24).rotation.z = Math.PI / 2),
      (P(t, ho, 0.422 * e, 0.094, 0, 0.284, 0.052, 24).rotation.z =
        Math.PI / 2),
      b(t, Bt, s, -0.116, 0, 0.103, 0.457, 0.688, 0.026));
    for (const o of [-0.258, -0.054, 0.08])
      V(t, Ci, s, o, 0.351, 0.021, 0.022, 0.018, !0);
    b(t, Bt, e * 0.269, -0.352, 0.019, 0.143, 0.057, 0.448, 0.023);
  }
  P(t, Bt, 0, 0.091, 0, 0.327, 0.091, 24).rotation.z = Math.PI / 2;
  for (const e of [0.086, -0.301])
    b(t, Bt, 0, e, 0, 0.916, 0.079, 0.712, 0.026);
  (b(t, W0, 0, 0.099, 0.361, 0.882, 0.027, 0.018),
    b(t, Bt, 0, 0.026, 0.366, 0.276, 0.22, 0.072, 0.034),
    (P(t, Ms, 0, 0.023, 0.413, 0.127, 0.021).rotation.x = Math.PI / 2),
    (b1(t, 0.135, 0.428, 0.044).position.y = 0.023),
    be(t));
}
function sl(i, t) {
  i.add(t, 256, 256, (e, s, o) => {
    const a = e.createLinearGradient(0, 7, 0, 241);
    (a.addColorStop(0, "#ffe7be"),
      a.addColorStop(0.37, "#fff6e9"),
      a.addColorStop(1, "#ffd7ae"),
      (e.shadowColor = "#74341e"),
      (e.shadowOffsetY = 8),
      (e.shadowBlur = 7),
      C(e, t, s / 2, 143, 205, "#f5c324", s * 0.868, 900, "Georgia,serif"),
      (e.shadowOffsetY = 0),
      (e.shadowBlur = 0),
      (e.fillStyle = a),
      e.fillText(t, s / 2, 137, s * 0.869));
  });
}
function ol(i, t, e) {
  sl(t, e);
  const s = at(i, 0, -0.068, 0),
    o = St(15543448, 0.32, 0.15);
  (b(s, ho, 0, -0.072, -0.147, 0.932, 0.578, 0.112, 0.05),
    (b(s, Ms, 0, 0.115, -0.184, 0.651, 0.651, 0.066, 0.027).rotation.z =
      0.7854));
  const a = at(s, 0.015, 0.164, -0.022);
  ((a.rotation.z = 0.157),
    b(a, Bt, 0, 0, 0, 0.644, 0.568, 0.054, 0.025),
    b(a, _(11884838, 0.983), 0, 0, 0.029, 0.557, 0.486, 0.015));
  for (const r of [-1, 1])
    for (let l = -2; l <= 2; l++)
      V(a, W0, 0.31 * r, l * 0.107, 0.014, 0.044, 0.041, 0.016, !0);
  t.stamp(a, e, 0, 0, 0.043, 0.486, 0.479);
  for (const r of [-1, 1]) {
    const l = new so();
    (l.moveTo(-0.45 * r, -0.357),
      l.lineTo(0.454 * r, -0.357),
      l.lineTo(0.454 * r, 0.169),
      l.closePath());
    const c = H(
      s,
      new oo(l, {
        bevelSize: 0.01,
        bevelThickness: 0.016,
        depth: 0.052,
        bevelSegments: 1,
      }),
      o,
    );
    ((c.position.z = 0.077),
      I(
        s,
        W0,
        [
          [r * 0.456, 0.169, 0.157],
          [0, -0.091, 0.157],
        ],
        0.012,
        1,
        6,
      ));
  }
  const n = new so();
  (n.moveTo(-0.441, -0.349),
    n.lineTo(0, -0.05),
    n.lineTo(0.441, -0.349),
    n.closePath(),
    H(
      s,
      new oo(n, {
        bevelSize: 0.016,
        bevelThickness: 0.011,
        depth: 0.017,
        bevelSegments: 2,
      }),
      Ms,
      0,
      0,
      0.144,
    ),
    I(
      s,
      W0,
      [
        [-0.43, -0.357, 0.155],
        [0.43, -0.357, 0.155],
      ],
      0.018,
      1,
      7,
    ),
    be(s, !0));
}
function il(i, t) {
  t.add("x2", 288, 215, (s, o, a) => {
    ((s.shadowColor = "#530e27"),
      (s.shadowOffsetY = 9),
      (s.shadowBlur = 5),
      C(
        s,
        "2×",
        o / 2,
        111,
        196,
        "#d56a1f",
        o * 0.9,
        900,
        '"Outfit Variable",Arial',
      ),
      (s.shadowOffsetY = 0),
      (s.shadowBlur = 0));
    const n = s.createLinearGradient(0, 20, 0, 183);
    (n.addColorStop(0, "#fffeca"),
      n.addColorStop(0.56, "#ffdc62"),
      n.addColorStop(1, "#fea927"),
      (s.fillStyle = n),
      s.fillText("2×", o / 2, 105, o * 0.9));
  });
  const e = at(i);
  ((e.rotation.z = 0.25 * Math.PI),
    b(e, Bt, 0, 0, 0, 0.892, 0.892, 0.251, 0.122, 3),
    b(e, W0, 0, 0, 0.096, 0.808, 0.808, 0.111, 0.053, 2),
    b(e, Ms, 0, 0, 0.133, 0.768, 0.768, 0.207, 0.102, 3),
    t.stamp(i, "x2", 0, 0.018, 0.254, 0.897, 0.597));
}
const al = [Xn, Jn].map((i) => new Ka().loadAsync(i));
class nl {
  root = new X();
  mount = new X();
  deck = new Ir();
  saddle = new $r();
  rush = new Rr();
  flightPins = [ri(-1), ri(1)];
  contact = new D();
  tilt = new qe();
  feet = new jr();
  shade = this.feet.root;
  marks = this.feet.marks;
  ready;
  outfit = new Qr();
  trial = !1;
  incline = 0;
  dance;
  motion = new u1();
  rigs = [];
  selection = 0;
  constructor(t) {
    (t.add(this.root, this.shade),
      (this.root.name = "大王 · Melody"),
      this.mount.scale.setScalar(1 / Xi),
      (this.ready = Promise.all(
        al.map(async (e, s) => {
          const { scene: o } = await e,
            a = o.getObjectByName("MelodyOriginal");
          ((a.frustumCulled = !1),
            await this.outfit.fit(a.material, s),
            o.scale.setScalar(Xi),
            this.root.add(o));
          const n = new Cr(o, this.motion);
          return (n.pose(0), { model: o, dance: n });
        }),
      ).then((e) => {
        ((this.rigs = e), this.change(this.selection));
      })));
  }
  gaze(t, e) {
    this.motion.target.set(U(t, -1, 1), U(e, -1, 1));
  }
  hello(t = !1) {
    return this.motion.hello(t);
  }
  get blossom() {
    return this.dance.b.corolla;
  }
  crown(t) {
    return this.dance.b.head.localToWorld(
      t.set(0, this.denim ? 0.294 : 0.257, this.denim ? 0.011 : 0),
    );
  }
  touchedRose(t, e, s) {
    if (!this.denim || !this.dance || this.trial) return !1;
    const o = this.blossom
        .localToWorld(this.contact.set(-0.011, 0.021, 0.024))
        .project(s),
      a = (t - 0.5 - 0.5 * o.x) * innerWidth,
      n = (e - 0.5 + 0.5 * o.y) * innerHeight;
    return Math.hypot(a, n) < Math.max(32, innerHeight * 0.067);
  }
  get blooming() {
    return this.motion.blooming;
  }
  get holding() {
    return this.motion.holding;
  }
  pose() {
    return (
      this.holding
        ? (this.motion.holding = !1)
        : this.hello(this.denim) && (this.motion.holding = !0),
      this.holding
    );
  }
  get wave() {
    return this.motion.wave;
  }
  set wave(t) {
    this.motion.wave = t;
  }
  get sending() {
    return this.motion.gift > 0;
  }
  get orbit() {
    return this.motion.orbit;
  }
  get flourish() {
    return this.motion.flourish;
  }
  get wavingHand() {
    return this.dance.b[this.selection === 1 ? "fingers_l" : "fingers_r"];
  }
  get denim() {
    return this.selection === 1;
  }
  trailAnchor(t, e) {
    return this.dance.b["palm" + M0[t]].localToWorld(
      e.set(t ? 0.019 : -0.019, 0, 0),
    );
  }
  primeOutfits(t) {
    for (const { model: e } of this.rigs) e.visible = !0;
    try {
      t();
    } finally {
      this.change(this.selection);
    }
  }
  change(t) {
    if (((this.selection = t), !this.rigs.length)) return;
    for (const [s, o] of this.rigs.entries()) o.model.visible = s === t;
    const e = this.rigs[t].dance;
    if (this.dance !== e) {
      ((this.dance = e),
        this.motion.switchLook(this.denim),
        (this.outfit.stem = this.dance.b.rose),
        this.dance.b.chest.add(this.mount));
      for (const [s, o] of this.flightPins.entries())
        (this.dance.b["ankle" + M0[s]].add(o),
          o.position.set(
            s ? 0.052 : -0.052,
            this.denim ? -0.032 : -0.049,
            -0.019,
          ),
          (o.visible = !1));
      this.dance.pose(0);
    }
  }
  update(t, e, s, o, a, n, r) {
    const l = this.motion;
    ((l.portrait = o),
      l.update(t, e, this.trial, s, n, r),
      this.outfit.update(t, l));
    const c = this.dance.pose(e),
      h = t.mode === "play" && !t.sky ? t.shoeLift * (1 - 0.76 * l.tuck) : 0;
    for (let u = 0; u < 2; u++) {
      const p = this.flightPins[u];
      if (((p.visible = h > 0.028), !p.visible)) continue;
      const m = u ? 1 : -1;
      (p.scale.setScalar(
        h * (this.denim ? 0.255 + 0.057 * l.rise : 0.204 - 0.066 * l.air),
      ),
        (p.rotation.y =
          -m * (0.309 + 0.129 * l.rise + 0.125 * Math.sin(t.step * 1.52))),
        (p.rotation.x = (this.denim ? 0.067 : -0.336) - 0.283 * l.drop));
    }
    this.deck.update(t, l, e, a);
    const f = 0.012 + 0.08 * l.home + l.spill.slide,
      d = t.floorAt(f);
    ((this.incline = t.landingRamp
      ? Math.atan2(d - t.floorAt(f + 0.68), 0.68) * w(0.127, 0.533, t.finale)
      : 0),
      this.root.position.set(t.x, t.y + (d - t.ground), f),
      this.root.rotation.set(this.incline, c, 0, this.incline ? "XYZ" : "YXZ"),
      l.board > 0.001 &&
        (this.contact
          .set(0, 0.089, 0)
          .applyQuaternion(this.deck.rotation)
          .add(this.deck.position),
        this.root.position.lerp(this.contact, l.board),
        this.tilt.identity().slerp(this.deck.rotation, l.board),
        this.root.quaternion.premultiply(this.tilt)),
      this.rush.update(t, n),
      this.saddle.update(t, l, this.root, this.rush));
  }
  ground(t, e) {
    this.feet.update(
      this.dance.b,
      t,
      this.dance.motion,
      this.root.position.z,
      e,
      this.incline,
    );
  }
}
class rl {
  root;
  friend;
  dumpling = new pr();
  alert;
  marks;
  shade;
  perched = !1;
  side = 1;
  from = new D();
  landing = new D();
  oldScale = 0;
  constructor(t) {
    ((this.root = at(t)),
      (this.friend = this.dumpling.root),
      this.root.add(this.friend),
      (this.friend.rotation.y = Math.PI));
    const e = (this.alert = at(this.root)),
      s = _(16757290, 2.2);
    (P(e, s, 0, 0.207, 0, 0.087, 0.31, 9, 0.041),
      V(e, s, 0, -0.043, 0, 0.053, 0.053, 0.053, !0),
      (this.shade = Xe(this.root, 2.1, 1.08)),
      (this.marks = new br(this.root)));
  }
  touched(t, e, s) {
    if (!this.perched || !this.root.visible) return !1;
    const o = this.landing
        .copy(this.root.position)
        .applyMatrix4(s.matrixWorldInverse),
      a = (-0.5 * innerHeight * s.projectionMatrix.elements[5]) / o.z;
    o.applyMatrix4(s.projectionMatrix);
    const n = (t - 0.5 - 0.5 * o.x) * innerWidth,
      r = (e - 0.5 + 0.5 * o.y) * innerHeight;
    return (
      Math.hypot(n / Math.max(30, a * 0.331), r / Math.max(26, a * 0.254)) <= 1
    );
  }
  update(t, e, s) {
    const { mode: o, chase: a, clock: n } = t;
    if (t.finale >= 0) {
      this.victory(t, s);
      return;
    }
    if (
      (this.perched && (s.outfit.perch.value = 0),
      (this.perched = !1),
      (this.marks.root.visible = !1),
      (this.shade.visible = !0),
      (this.root.visible = o !== "menu" && a > 0.025),
      !this.root.visible)
    )
      return;
    const r = o === "intro",
      c =
        (t.lane < 0 ? 1 : -1) *
        (1.528 + 0.663 * (r ? w(1.91, 0.63, t.elapsed) : 0)),
      h = U(t.x + c, -3.94, 3.94),
      f = r ? h : K(this.root.position.x, h, 11, e);
    (this.root.position.set(f, t.ground, z(5.98, 1.24, a)),
      this.friend.scale.setScalar(2.647 * w(0.056, 0.47, a)),
      (this.friend.position.y =
        1.326 +
        0.091 * Math.sin(n * 7) +
        0.34 * (r ? Math.sin(t.elapsed * 5) : 0)));
    const d = r
      ? w(0.424, 0.606, t.elapsed) * w(1.497, 1.116, t.elapsed)
      : w(2.634, 3.255, t.stumble);
    ((this.alert.visible = d > 0.023),
      (this.alert.position.y =
        this.friend.position.y + 0.729 + 0.091 * Math.sin(n * 9.73)),
      (this.alert.rotation.z = 0.14 * Math.sin(n * 7.93)),
      this.alert.scale.setScalar(d),
      this.friend.rotation.set(
        (r ? 0.121 : -0.253) + 0.037 * Math.cos(n * 4),
        Math.PI - (r ? 0.37 : 0.072) + 0.082 * Math.sin(5.153 * n),
        0.084 + 0.122 * Math.sin(n * 6),
      ),
      this.dumpling.animate(n, 0));
  }
  victory(t, e) {
    const s = t.finale,
      o = e.denim ? 1 : -1,
      { root: a, friend: n } = this;
    if (!this.perched) {
      ((this.perched = !0),
        (this.alert.visible = this.shade.visible = !1),
        (this.oldScale = a.visible ? n.scale.x : 0),
        this.oldScale > 0.01
          ? this.from.copy(a.position).add(n.position)
          : this.from.set(t.x + o * 1.39, t.ground + 0.48, 1.28));
      const Q = this.from.x - t.x;
      this.side = Math.abs(Q) > 0.34 ? Math.sign(Q) : o;
    }
    const r = this.side,
      l = w(this.oldScale > 0.01 ? 0.041 : 0.321, 0.629, s);
    if (((a.visible = l > 0.001 || this.oldScale > 0.01), !a.visible)) return;
    const c = U((s - ft.sit) / (ft.perch - ft.sit)),
      h = 4 * c * (1 - c),
      f = w(0.043, 1, c),
      d = s - ft.perch,
      u = w(-0.082, 0.037, d) * w(0.168, 0.039, d),
      p = t.cheer,
      m = w(0, 0.057, p) * w(0.114, 0.061, p),
      v = ft.hop - ft.perch - 0.062,
      g = Math.min(s - ft.hop, p - 0.269),
      y = U(1 + g / v),
      x = 4 * y * (1 - y),
      S = w(-0.036, 0.029, g) * w(0.162, 0.032, g),
      M = w(0.1, 0.575, s) * (0.63 + 0.37 * Math.cos(4.03 * s)),
      A =
        0.19 * h -
        0.251 * u +
        0.112 * x -
        0.169 * S +
        0.03 * Math.sin(5.07 * s) -
        0.192 * m,
      j = z(this.oldScale, 1.069, l);
    (n.scale.set(j * (1 - 0.462 * A), j * (1 + A), j), (n.position.y = 0));
    const R = e.crown(this.landing),
      q = w(0.45, 0.641, s) * w(0.756, 0.684, s),
      Y = r === o ? 0.892 : 1.041;
    a.position
      .set(
        t.x + r * (Y - 0.073 * q),
        t.floorAt(0.907) + 0.838 - 0.217 * q,
        0.907,
      )
      .lerp(R, f);
    const L =
      (this.dumpling.animate(s, 1, M + 0.319 * x) - (e.denim ? 0.007 : 0.003)) *
      n.scale.y;
    ((e.outfit.perch.value = w(0.829, 0.988, c) * (1 - 0.764 * x)),
      (a.position.y += (0.462 - 0.077 * f) * h + (0.105 * x + L) * f),
      (a.position.x +=
        r * (0.054 * h + 0.03 * x + 0.012 * Math.sin(s * 5.29) * f)),
      a.position.lerp(this.from, 1 - l));
    const G = this.oldScale > 0.01 ? w(0.028, 0.411, s) : 1,
      F = z(Math.PI, -0.231 - r * 0.517 * (1 - f), G),
      B = Math.min(d, p),
      N = Math.sin(B * 8.273) * Math.exp(-Math.max(0, B) * 0.824);
    (n.rotation.set(
      -0.092 + 0.192 * q - 0.192 * h + 0.155 * u - 0.087 * x,
      F + 0.079 * Math.cos(s * 3.9) + 0.198 * N * f,
      -0.14 * r * (1 - f) +
        0.34 * h * r -
        0.157 * u +
        0.236 * x +
        0.177 * N * f +
        0.068 * Math.sin(s * 4.48),
      "YXZ",
    ),
      this.marks.update(s, R, n, e.denim, p));
  }
}
const ll = [
    [
      ["station", "旺角天桥"],
      ["flowers", "花墟拱门"],
      ["cinema", "霓虹夜映"],
    ],
    [
      ["temple", "廟街牌楼"],
      ["river", "双鱼花灯"],
      ["jordan", "佐敦天桥"],
    ],
    [
      ["beacon", "海滨灯塔"],
      ["clock", "尖沙咀钟楼"],
      ["pier", "小轮码头"],
    ],
  ],
  cl = [3, 12, 21],
  Ii = ll.flatMap((i, t) =>
    i.map(([e, s], o) => {
      const a = cl[o];
      return { id: e, name: s, zone: t, block: a, at: (t * X0 + a + 0.5) * Tt };
    }),
  );
function hl(i) {
  const t = Math.floor(i) % yt,
    e = Ii.find((s) => s.at >= t);
  return { next: e, ahead: (e?.at ?? yt) - t };
}
const Ri = { value: 0 };
function fl(i, t) {
  const e = t instanceof Wt;
  if (!e && !(t instanceof ve)) return;
  const s = i.getAttribute("normal");
  if (e) i.deleteAttribute("normal");
  else if (s?.array instanceof Float32Array) {
    const n = new Int8Array(s.count * 4);
    for (let r = 0; r < s.count; r++)
      for (let l = 0; l < 3; l++)
        n[r * 4 + l] = Math.round(s.array[r * 3 + l] * 127);
    i.setAttribute("normal", new De(n, 4, !0));
  }
  t.map || i.deleteAttribute("uv");
  const o = i.getAttribute("color");
  if (o?.itemSize === 3 && o.array instanceof Float32Array) {
    const n = new Uint16Array(o.count * 4),
      r = Ni.toHalfFloat(1);
    for (let l = 0; l < o.count; l++) {
      for (let c = 0; c < 3; c++)
        n[l * 4 + c] = Ni.toHalfFloat(o.array[l * 3 + c]);
      n[l * 4 + 3] = r;
    }
    i.setAttribute("color", new Pn(n, 4));
  }
  const a = i.getAttribute("uv");
  if (a?.array instanceof Float32Array) {
    const n = new Uint16Array(a.array.length);
    for (let r = 0; r < n.length; r++) n[r] = Math.round(a.array[r] * 65535);
    i.setAttribute("uv", new De(n, 2, !0));
  }
}
const g1 = new WeakMap(),
  v0 = [-24, 12, 32, 66];
function dl(i) {
  const t = i.getAttribute("position"),
    e = i.index,
    s = new D(),
    o = new D(),
    a = new D(),
    n = Array.from({ length: v0.length + 2 }, () => []);
  for (let c = 0; c < e.count; c += 3) {
    const h = e.getX(c),
      f = e.getX(c + 1),
      d = e.getX(c + 2);
    (s.fromBufferAttribute(t, h),
      o.fromBufferAttribute(t, f).sub(s),
      a.fromBufferAttribute(t, d).sub(s));
    const u = o.cross(a),
      p = 4 * Math.abs(u.x) - u.dot(s) + 0.02 * u.length();
    let m = v0.length;
    if (u.z <= 0) {
      for (; m > 0 && p + 9 * Math.abs(u.y) + u.z * v0[m - 1] < 0; ) m--;
      m === v0.length && u.y < 0 && p + u.y * 2.6 - 24 * u.z < 0 && m++;
    }
    n[m].push(h, f, d);
  }
  let r = 0;
  const l = n.map((c) => (e.array.set(c, r), (r += c.length), r));
  g1.set(i, l);
}
function pl(i) {
  ut(i);
  for (const t of i.children)
    t instanceof ke &&
      t.material instanceof ve &&
      t.material.side === xo &&
      !t.material.transparent &&
      t.geometry.index?.count > 6e3 &&
      dl(t.geometry);
}
function ul(i) {
  const t = i.clone();
  for (const e of t.children) {
    if (!(e instanceof ke)) continue;
    const s = g1.get(e.geometry);
    s &&
      (e.onBeforeRender = (o, a, n, r) => {
        const { x: l, y: c } = n.position,
          h = n.position.z - e.matrixWorld.elements[14];
        let f = 0;
        if (Math.abs(l) <= 4 && Math.abs(c) <= 9)
          for (let u = 0; u < v0.length && h >= v0[u]; u++) f = s[u];
        const d =
          c >= 2.6 && Math.abs(l) <= 4 && h >= -24
            ? s[v0.length]
            : r.index.count;
        r.setDrawRange(f, d - f);
      });
  }
  return t;
}
function ut(i) {
  return (be(i, !1, fl), i);
}
const ml = new kt({
  uniforms: {},
  vertexShader: `
    attribute vec2 radii;
    attribute vec3 light;
    varying vec3 tint;
    varying vec2 coord;
    void main(){
      coord=uv*2.-1.;
      vec4 p=modelViewMatrix*vec4(position,1.);
      float d=length(p.xyz);
      p.xy+=coord*radii;
      p.z+=min(radii.y*.28,.393);
      tint=light*(1.-smoothstep(39.,95.,d))*smoothstep(.21,1.7,d);
      gl_Position=projectionMatrix*p;
    }`,
  fragmentShader: `
    varying vec3 tint;
    varying vec2 coord;
    void main(){
      float q=max(.0,1.-length(coord));
      float glow=q*q*(.37+.63*q*q*q);
      gl_FragColor=vec4(tint*glow,1.);
    }`,
  transparent: !0,
  depthWrite: !1,
  blending: me,
  toneMapped: !1,
});
function Pt(i, t, e, s, o, a, n = 0.38, r = a) {
  const l = new gt(o).multiplyScalar(n),
    c = new Me();
  (c.setAttribute("position", new xt(Array(12).fill(0), 3)),
    c.setAttribute(
      "light",
      new xt(Array.from({ length: 4 }, () => l.toArray()).flat(), 3),
    ),
    c.setAttribute("radii", new xt([a, r, a, r, a, r, a, r], 2)),
    c.setAttribute("uv", new xt([0, 0, 1, 0, 0, 1, 1, 1], 2)),
    c.setIndex([0, 1, 2, 2, 1, 3]),
    H(i, c, ml, t, e, s));
}
const ps = [
    ["金龍冰室", "KAM LUNG CAFÉ", 0, "絲襪奶茶  ·  西多士"],
    ["海風花店", "SEABREEZE FLORIST", 14],
    ["德興燒味", "TAK HING ROAST", 16, "明爐燒味  ·  外賣"],
    ["霓虹唱片", "NEON RECORDS", 6],
    ["小花餅家", "BLOSSOM BAKERY", 3, "每日新鮮出爐"],
    ["永安堂", "WING ON", 5, "參茸海味  ·  藥材"],
    ["彩色印務", "COLOUR PRINT", 4],
    ["紙月書房", "PAPER MOON BOOKS", 17],
    ["星光戲院", "STAR CINEMA", 1, "午夜場  ·  今晚放映"],
    ["金魚街水族", "GOLDFISH CORNER", 10],
    ["菲林社", "SILVER GRAIN", 23],
    ["美都理髮", "MIDO BARBER", 7, "上海理髮  ·  修面"],
    ["四季果欄", "FOUR SEASONS", 8],
    ["港島電器", "ISLAND ELECTRIC", 7],
    ["三彩堂文具", "TRICOLOUR", 22],
    ["寶成鐘錶", "PO SHING WATCHES", 23, "古董鐘錶  ·  專業維修"],
    ["深夜餃子", "DUMPLING HOUSE", 8, "手包水餃  ·  香煎鍋貼"],
    ["向陽茶餐廳", "SUNRISE CAFÉ", 2, "菠蘿油  ·  凍檸茶"],
    ["添記海鮮", "TIM KEE SEAFOOD", 10],
    ["月滿樓", "MOON PALACE", 12, "茗茶  ·  點心  ·  海鮮"],
    ["余記涼茶", "YU KEE HERBAL TEA", 18, "古法煎製  ·  龜苓膏"],
    ["正記士多", "CHING KEE STORE", 17],
    ["翠湖麵家", "JADE LAKE NOODLES", 21, "鮮蝦雲吞  ·  竹昇麵"],
    ["蜜桃洋菓子", "PEACH PATISSERIE", 3],
    ["錦華戲服", "KAM WAH OPERA", 13, "粵劇戲服  ·  醒獅紮作"],
    ["花燈記", "LANTERN LANE", 9],
    ["粵瓷莊", "CANTON PORCELAIN", 4],
    ["麗華旗袍", "LAI WAH SILK", 14, "度身訂造  ·  刺繡"],
    ["小城模型", "LITTLE CITY", 7],
    ["福安大押", "FOOK ON PAWN", 12],
    ["雨晴傘行", "SUN & RAIN", 18],
    ["樂聲琴行", "MELODY MUSIC", 19, "中西樂器  ·  琴室"],
    ["小輪旅遊", "FERRY TRAVEL", 2, "九龍  ↔  港島"],
    ["紅帆船藝", "RED SAILS", 15],
    ["華都旅店", "WAH TO HOTEL", 13, "客房  ·  旅客服務"],
    ["白浪洗衣", "WHITE WAVE", 7],
    ["藍調小館", "BLUE NOTE CAFÉ", 19],
    ["海鹽雪糕", "SEA SALT ICES", 17],
    ["常樂花藝", "CHONG LOK FLORIST", 20],
    ["海灣茶座", "HARBOUR LOUNGE", 15, "臨海雅座  ·  晚茶"],
    ["星際機舖", "STAR ARCADE", 4, "街機  ·  懷舊遊戲"],
    ["抱抱公仔", "HUG & CO.", 3],
    ["飛躍波鞋", "FLY HIGH", 7],
    ["光明眼鏡", "BRIGHT OPTICAL", 22, "專業驗眼  ·  配鏡"],
    ["順風單車", "TAILWIND CYCLES", 6],
    ["永利皮具", "WING LEE LEATHER", 12],
    ["弦音結他", "SIX STRINGS", 1],
    ["老街藤器", "OLD STREET RATTAN", 21],
    ["永興五金", "WING HING METAL", 22],
    ["廣源海味", "KWONG YUEN", 16],
    ["玉緣珠寶", "JADE & CORAL", 2],
    ["童年糖果", "SUGAR BOX", 3],
    ["墨香齋", "INK STONES", 18],
    ["南山盆景", "SOUTH HILL", 14],
    ["炭香煲仔飯", "CLAY POT KITCHEN", 0, "生炒臘味  ·  窩蛋牛肉"],
    ["花好月圓", "MOONCAKES", 13],
    ["仁安藥行", "YAN ON PHARMACY", 11, "中西藥品  ·  參茸補品"],
    ["藍玫瑰花室", "BLUE ROSE", 15],
    ["零卡咖啡", "MIDNIGHT LATTE", 1],
    ["珍寶酒家", "JUMBO RESTAURANT", 13, "一盅兩件  ·  傳統茶樓"],
    ["日落畫廊", "SUNSET GALLERY", 19],
    ["海記漁具", "HOI KEE TACKLE", 10],
    ["月光郵局", "MOON MAIL", 3],
    ["星河天文社", "STARGAZERS", 23],
    ["銀幕沖印", "SILVER SCREEN", 4],
    ["巧手改衣", "FINE STITCH", 16],
    ["通達鎖業", "TUNG TAT KEYS", 2],
    ["榮記傢俬", "WING KEE", 23],
    ["紫荊絲印", "BAUHINIA PRINT", 14],
    ["鴻運船務", "HUNG WAN MARINE", 7],
    ["白鴿信社", "DOVE EXPRESS", 18],
    ["步步鞋匠", "THE COBBLER", 0],
  ],
  P0 = (i, t) => ((i % t) + t) % t,
  cs = [
    [0, 8, 5, 31, 20, 24, 16, 59, 56, 40, 34, 22],
    [17, 4, 15, 2, 27, 11, 19, 54, 43, 32, 39],
    [29, 9, 25, 38, 58, 18, 3, 57, 10, 36, 37, 50, 1],
    [12, 21, 7, 45, 51, 14, 30, 49, 41, 33, 55, 60],
    [13, 26, 44, 46, 52, 28, 23, 53, 61, 63, 42, 47, 62],
    [6, 64, 66, 68, 35, 70, 65, 71, 48, 67, 69],
  ];
function li(i, t) {
  const e = cs[t];
  return e[P0(i, e.length)];
}
const y1 = [
    [0, 4, 2, 5, 1, 3],
    [3, 1, 5, 2, 4, 0],
    [4, 2, 1, 0, 3, 5],
    [1, 3, 0, 5, 2, 4],
    [5, 0, 3, 4, 1, 2],
    [2, 4, 1, 3, 0, 5],
  ],
  vl = (i, t) => y1[i][t],
  w1 = [
    0, 1, 4, 3, 5, 2, 0, 1, 3, 4, 2, 5, 0, 3, 4, 1, 2, 5, 3, 4, 1, 0, 2, 3, 5,
  ],
  x1 = (i) => i % 2 === 0,
  k1 = w1.flatMap((i, t) => (x1(i) ? [t] : [])),
  bl = (i) => k1.indexOf(P0(i, X0));
function ci(i, t) {
  const e = P0(i, X0);
  return (w1[e] + 2 * t) % y1.length;
}
const M1 = [
    [
      ["手打魚蛋", "FISH BALLS", 15, "潮生記"],
      ["鮮蝦雲吞麵", "WONTON NOODLES", 38, "金碗麵家"],
      ["原味雞蛋仔", "EGG WAFFLES", 20, "街角小食"],
      ["冰凍奶茶", "ICED MILK TEA", 18, "金壺茶檔"],
      ["鮮蝦餃", "HAR GOW", 28, "蝦仔點心"],
      ["菠蘿油", "BUTTER BUN", 16, "晨光餅舖"],
    ],
    [
      ["咖喱雙拼", "CURRY DUO", 22, "南記咖喱"],
      ["牛腩麵", "BEEF BRISKET", 42, "三哥牛腩"],
      ["朱古力脆蛋", "COCOA WAFFLES", 26, "脆卜卜"],
      ["凍檸茶", "LEMON TEA", 16, "柑仔茶檔"],
      ["蟹籽燒賣", "SIU MAI", 24, "和味小館"],
      ["奶黃包", "CUSTARD BUNS", 19, "小麥堂"],
    ],
    [
      ["香辣魚蛋", "SPICY FISH BALLS", 18, "辣椒仔"],
      ["魚片河粉", "FISH HO FUN", 32, "好記粉麵"],
      ["芝士雞蛋仔", "CHEESE WAFFLES", 27, "街坊蛋記"],
      ["紅豆冰", "RED BEAN ICE", 23, "銀河冰檔"],
      ["灌湯餃", "SOUP DUMPLING", 30, "蒸功夫"],
      ["椰蓉包", "COCONUT BUNS", 14, "金穗包點"],
    ],
    [
      ["沙嗲魚丸", "SATAY SKEWERS", 16, "海角沙嗲"],
      ["雙丸米線", "RICE NOODLES", 35, "兩兄弟"],
      ["麻糬格仔餅", "MOCHI WAFFLES", 28, "甜格子"],
      ["凍鴛鴦", "YUEN YEUNG", 19, "一對兒"],
      ["潮州粉果", "CHIU CHOW DIM SUM", 23, "百福居"],
      ["雪山叉燒包", "BBQ PORK BUNS", 26, "炭爐老店"],
    ],
    [
      ["金黃魚蛋", "GOLDEN SKEWERS", 17, "旺記魚蛋"],
      ["蝦子撈麵", "SHRIMP ROE NOODLES", 39, "細蓉館"],
      ["紫薯雞蛋仔", "YAM WAFFLES", 25, "紫薯仔"],
      ["鮮榨橙汁", "ORANGE JUICE", 24, "果味站"],
      ["珍珠丸子", "PEARL BALLS", 25, "珍珍蒸籠"],
      ["脆皮奶油包", "CREAM BUNS", 21, "暖暖麵包"],
    ],
    [
      ["花枝魚丸", "CUTTLEFISH BALLS", 23, "阿水小食"],
      ["鮮菇湯麵", "MUSHROOM NOODLES", 31, "素心麵檔"],
      ["黑芝麻脆餅", "SESAME WAFFLES", 24, "黑白配"],
      ["青檸梳打", "LIME SODA", 21, "泡泡水吧"],
      ["鳳城蒸餃", "STEAMED GYOZA", 29, "小滿餃坊"],
      ["紅豆菠蘿包", "RED BEAN BUNS", 18, "紅豆坊"],
    ],
    [
      ["陳皮魚蛋", "CITRUS FISH BALLS", 19, "大澳仔"],
      ["叉燒湯米", "PORK VERMICELLI", 36, "得意麵館"],
      ["花生格仔餅", "PEANUT WAFFLES", 22, "鐵板餅屋"],
      ["芒果冰沙", "MANGO SLUSH", 26, "芒果妹"],
      ["帶子餃", "SCALLOP DUMPLINGS", 33, "好好味"],
      ["鹹蛋黃包", "GOLDEN BUNS", 21, "好時光"],
    ],
    [
      ["秘製雙丸", "HOUSE SPECIAL", 20, "球記熟食"],
      ["香辣魚麵", "SPICY FISH NOODLES", 38, "辣妹子"],
      ["蜜糖雞蛋仔", "HONEY WAFFLES", 23, "金蜂巢"],
      ["涼粉冰", "GRASS JELLY", 20, "沁涼甜品"],
      ["瑤柱燒賣", "CONPOY SIU MAI", 31, "蒸心記"],
      ["芝麻餐包", "SESAME ROLLS", 15, "小烤箱"],
    ],
  ],
  ia = [
    "#af2736",
    "#197e74",
    "#bd6224",
    "#235477",
    "#a43f53",
    "#b34b27",
    "#165056",
    "#9e2026",
  ],
  aa = '"STKaiti","KaiTi","Songti TC","Microsoft JhengHei",serif';
function na(i, t) {
  return 6 * P0(i + 3 * t, M1.length) + t;
}
function gl(i) {
  const t = M1.flat();
  for (const [e, [s, o, a]] of t.entries())
    i.add("food" + e, 244, 84, (n, r, l) => {
      const c = Math.floor(e / 6),
        h = e % 6,
        f = ia[(h * 3 + c) % ia.length],
        d = (h + c) % 3 === 2,
        u = d ? f : "#ffefd4",
        p = d ? "#ecd9ac" : f,
        m = (c + h) % 4 === 1,
        v = m ? 156 : 84,
        g = m ? 10 : 163;
      (k(n, 0, 0, r, l, 4, "#efcd8d"),
        k(n, 3, 3, r - 6, l - 6, 2, p),
        C(n, s, v, 33, 41, u, 141, 820, c % 2 === 1 ? aa : void 0),
        C(n, o, v, 65, 14, d ? "#502b29" : "#ffdc96", 143, 700, "Arial"));
      const y = (c + h * 3) % 3 === 0;
      (k(n, g, 9, 70, 66, y ? 34 : 5, d ? f : "#ffdc87"),
        C(
          n,
          "$" + a,
          g + 35,
          44,
          31,
          d ? "#ffeaaf" : "#591f24",
          60,
          800,
          "Arial",
        ));
    });
  for (const [e, [, , , s]] of t.entries())
    i.add("cart" + e, 120, 38, (o, a, n) => {
      const r = e % 3 === 2 ? "#612222" : "#ffdb91";
      k(
        o,
        0,
        0,
        a,
        n,
        2,
        e % 3 === 2 ? "#dfc596" : e % 2 ? "#222d32" : "#641f24",
      );
      for (const l of [3, n - 4]) k(o, 4, l, a - 8, 1, 0, r);
      C(o, s, 60, 20, 24, r, 97, 800, aa);
    });
}
const ra = _(16752434, 1.9),
  fo = _(16768914, 2.8),
  yl = 6889010,
  Mo = 13731149,
  se = 3748936,
  hi = 12265786,
  wl = new Wt({ vertexColors: !0 }),
  xl = lt(
    10,
    10,
    (i, t) => {
      const e = (t - 0.5) * 0.563,
        s = i * $,
        o = 0.156 + 0.105 * Math.sin(t * Math.PI),
        a = 0.63 + 0.39 * Math.sin(t * Math.PI) - 0.15 * Math.cos(t * $ * 5);
      return [
        Math.cos(s) * o,
        e,
        Math.sin(s) * o,
        i,
        t,
        a * 1.09,
        0.026 + Math.sin(t * Math.PI) ** 5 * 0.167,
        0.019,
      ];
    },
    !0,
    !0,
  );
function po(i, t, e, s, o = !0) {
  H(i, xl, wl, t, e, s);
  for (const a of [-1, 1])
    (P(i, yl, t, e + a * 0.281, s, 0.143, 0.074, 8),
      P(i, ra, t, e + a * 0.239, s, 0.191, 0.024, 8));
  (P(i, ra, t, e - 0.416, s, 0.043, 0.212, 5, 0.069),
    o && Pt(i, t, e, s, 16727311, 0.981, 0.321));
}
const kl = new kt({
  uniforms: { time: Ri },
  transparent: !0,
  side: Ot,
  depthWrite: !1,
  forceSinglePass: !0,
  vertexShader: `
    varying vec2 st;
    varying float origin;
    void main(){
      st=uv;
      vec4 pos=modelMatrix*vec4(position,1.);
      origin=position.z*.68+position.x;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,
  fragmentShader: `
    varying vec2 st;
    varying float origin;
    uniform float time;
    void main(){
      float y=st.y;
      float t=time*2.3+origin;
      float x=st.x-.5+.067*sin(y*6.4-t*.88)+.039*cos(y*11.+t*.5);
      float veil=0.;
      for (int j=0;j<3;j++){
        float i=float(j)-1.;
        float drift=y*10.-t+i*2.;
        float stream=x+.165*i+sin(drift+i*5.)*(.035+.067*y);
        float cloud=1.-smoothstep(.015,.11+.126*y,abs(stream));
        veil+=cloud*(.6+.4*cos(drift*1.68));
      }
      float a=.26*min(1.,veil)*smoothstep(0.,.123,y)*(1.-smoothstep(.192,1.,y));
      gl_FragColor=vec4(1.,.85,.72,a);
    }`,
});
function S1(i, t, e, s) {
  for (let o = 0; o < 2; o++)
    p1(i, kl, t, e + 0.367, s, 0.888, 0.879, o ? 1.535 : 0.158).layers.set(1);
}
function fi(i, t, e, s) {
  P(i, Mo, t, 1.02 + s * 0.091, e, 0.347, s * 0.182, 12);
  for (let n = 0; n <= s; n++)
    P(i, 16692073, t, 1.02 + n * 0.182, e, 0.353, 0.031, 12);
  const a = 1.02 + s * 0.182;
  if (s === 1) {
    P(i, 7549482, t, a + 0.032, e, 0.307, 0.049, 12);
    for (let n = 0; n < 4; n++) {
      const r = ($ * (n + 0.114)) / 4;
      P(
        i,
        16768942,
        t + Math.cos(r) * 0.176,
        a + 0.123,
        e + Math.sin(r) * 0.176,
        0.071,
        0.154,
        7,
        0.113,
      );
    }
  } else V(i, 14915158, t, a + 0.026, e, 0.34, 0.08, 0.34, !0);
}
const Ml = [
    [1, 4, -1, 0, 3, 5],
    [3, -1, 2, 5, 1, -1],
    [2, 5, 4, -1, 0, 1],
    [-1, 3, 0, 4, -1, 2],
    [5, 1, -1, 3, 2, 4],
    [4, 0, 3, 1, 5, -1],
  ],
  P1 = (i, t) => Ml[i][t],
  la = new ve({ vertexColors: !0, side: Ot, roughness: 0.92 }),
  ca = [10362674, 550485, 12679468, 1729171, 11873609, 12601893].map(
    (i) => new gt(i),
  ),
  ha = new gt(14267527);
function Sl(i, t, e, s, o, a) {
  const n = (o + a) % 2 === 1,
    r = ca[(o + a * 5) % ca.length],
    l = n ? 2.825 : 3.014,
    c = n ? 2.351 : 2.279,
    h = lt(
      4,
      42,
      (u, p) => {
        const m = p * $ * 7 + Math.sin(u * 3.1),
          v = Math.sin(m) * 0.017 + Math.cos(m * 3) * 0.011,
          g = u * 1.32,
          y = Math.sin(Math.PI * u) * (0.109 + v),
          x = l + u * (c - l) - y + v,
          S =
            (0.753 + 0.236 * u + 0.21 * Math.cos(m) + 0.15 * Math.cos(m * 3)) *
            (1 + Math.abs(p - 0.5) * 0.38),
          M = n && Math.round(p * 42) % 7 === 0 ? ha : r;
        return [
          t + s * g,
          x,
          e + (p - 0.5) * 4.222,
          u,
          p,
          M.r * S,
          M.g * S,
          M.b * S,
        ];
      },
      s === 1,
    );
  H(i, h, la);
  const f = lt(
    48,
    3,
    (u, p) => {
      const m = u * $ * 8,
        v = Math.cos(m),
        g = c + 0.045 - (1 - p) * (0.297 + (1 - v) * 0.04),
        y = t + s * (1.319 + v * 0.027),
        S = p < 0.2 || (n && Math.floor(u * 16) % 2 !== 0) ? ha : r,
        M = 0.64 + 0.27 * p + 0.15 * v;
      return [y, g, e + (u - 0.5) * 4.218, u, p, S.r * M, S.g * M, S.b * M];
    },
    s > 0,
  );
  H(i, f, la);
  const d = t + s * 1.249;
  b(i, se, d, c - 0.029, e, 0.061, 0.084, 4.208);
  for (const u of [-1, 1]) {
    const p = t + s * 1.026,
      m = e + u * 1.771;
    (P(i, 8948375, p, 1.255, m, 0.041, 2.338, 6),
      P(i, 15388057, p, 0.973, m, 0.067, 0.167, 6),
      I(
        i,
        se,
        [
          [t, l - 0.053, m],
          [d, c - 0.072, m],
        ],
        0.035,
        1,
        5,
      ),
      I(
        i,
        se,
        [
          [p, 1.861, m],
          [p - s * 0.55, 2.433, m],
        ],
        0.027,
        1,
        5,
      ));
  }
}
function Pl(i, t, e, s, o) {
  (b(i, 2761257, t, 0.125, e, 2.079, 0.024, 3.796),
    b(i, se, t, 0.589, e, 2.064, 0.754, 3.628),
    b(i, o, t - s * 1.039, 0.574, e, 0.04, 0.684, 3.47));
  for (const r of [-1, 1]) {
    const l = e + 1.841 * r;
    for (let c = -4; c <= 4; c++)
      b(
        i,
        c % 3 ? 6896428 : 8079154,
        t + c * 0.217,
        0.571,
        l,
        0.21,
        0.694,
        0.059,
      );
    for (const c of [0.269, 0.867])
      b(i, Mo, t, c, l + 0.035 * r, 2.06, 0.058, 0.05);
    for (const c of [-0.889, 0.889]) {
      const h = t + c;
      (b(i, se, h, 0.541, l + 0.062 * r, 0.078, 0.777, 0.082),
        (P(i, se, h, 0.314, l + 0.081 * r, 0.191, 0.149, 10).rotation.x =
          Math.PI / 2),
        (P(i, 9999252, h, 0.314, l + 0.17 * r, 0.088, 0.036, 8).rotation.x =
          Math.PI / 2));
    }
    for (let c = 0; c < 5; c++)
      b(
        i,
        14392429,
        t - s * 1.068,
        0.397 + c * 0.088,
        e + r * 1.322,
        0.037,
        0.03,
        0.584,
      );
  }
  (b(i, 13143641, t, 0.951, e, 2.178, 0.133, 3.821),
    b(i, 15976854, t, 0.989, e, 2.209, 0.045, 3.859),
    b(i, 10637113, t - s * 0.231, 0.853, e, 1.697, 0.112, 3.731),
    b(i, fo, t - s * 1.106, 2.039, e, 0.057, 0.049, 3.437),
    b(i, fo, t, 1.969, e, 0.113, 0.066, 2.774));
}
const Al = new S0(1, 7, 4),
  Ll = new S0(1, 5, 3);
function Je(i, t, e, s, o, a, n, r) {
  const l = H(i, a < 0.1 ? Ll : Al, t, e, s, o);
  return (l.scale.set(a, n, r), l);
}
function zl(i, t, e, s) {
  const o = t - s * 0.488;
  b(i, se, o, 1.127, e - 0.364, 0.913, 0.215, 2.057);
  for (let a = -1; a <= 1; a++) {
    const n = o + 0.043 * s,
      r = e - 0.366 + a * 0.633;
    (P(i, Mo, n, 1.391, r, 0.257, 0.413, 8, 0.14),
      P(i, 16574135, n, 1.547, r, 0.256, 0.065, 8, 0.238),
      (Je(i, 11759138, n, 1.611, r, 0.104, 0.226, 0.222).rotation.z =
        -s * 0.33));
    for (let l = 0; l < 3; l++)
      for (let c = 0; c < 4; c++) {
        const h = 1.628 + l * 0.092 - Math.abs(c - 1.5) * 0.031;
        Je(
          i,
          l === 1 ? 16755257 : 14976805,
          n + s * (0.013 + (l - 1) * 0.062),
          h,
          r + (c - 1.5) * 0.102,
          0.094,
          0.068,
          0.07,
        );
      }
  }
  for (const a of [e + 0.953, e + 1.336])
    (P(i, 3747899, o, 1.201, a, 0.195, 0.372, 9),
      P(i, 10986147, o, 1.393, a, 0.217, 0.055, 9),
      b(i, se, o - s * 0.265, 1.389, a, 0.453, 0.042, 0.054));
}
function jl(i, t, e, s) {
  const o = t - s * 0.541;
  for (let a = 0; a < 2; a++) {
    const n = 1.11 + a * 0.36,
      r = e - 0.436;
    b(i, Mo, o, n, r, 0.833, 0.073, 2.223);
    for (const l of [-1, 1])
      b(i, se, o + s * 0.351, n + 0.123, r + l * 1.027, 0.069, 0.373, 0.064);
    for (let l = -2; l <= 2; l++) {
      const c = n + 0.149,
        h = r + l * 0.395;
      (Je(i, 14979632, o, c, h, 0.208, 0.136, 0.184),
        Je(i, 16762470, o, c + 0.024, h, 0.211, 0.041, 0.187));
      for (let f = -1; f <= 1; f++)
        for (let d = -1; d <= 1; d++) {
          const u = (f + d) % 2 ? 16756280 : 15308087;
          Je(
            i,
            u,
            o + 0.102 * f,
            c + 0.137 - (f * f + d * d) * 0.023,
            h + d * 0.096,
            0.065,
            0.033,
            0.064,
          );
        }
    }
  }
  fi(i, o, e + 1.134, 2);
}
function Tl(i, t, e, s, o) {
  const a = t - s * 0.509;
  for (let n = 0; n < 2; n++) {
    const r = e + n * 1.093 - 0.957,
      l = o === 0 ? 7493959 : 5856100;
    (P(i, 6306609, a, 1.018, r, 0.401, 0.021, 12),
      P(i, l, a, 1.222, r, 0.424, 0.406, 12, 0.341),
      P(i, 10055777, a, 1.104, r, 0.369, 0.041, 12));
    for (const c of [-1, 1])
      b(i, se, a, 1.296, r + c * 0.411, 0.315, 0.046, 0.084);
    (P(i, 13214075, a, 1.441, r, 0.446, 0.045, 12),
      P(i, o === 0 ? 10107163 : 10644021, a, 1.463, r, 0.405, 0.022, 12));
    for (let c = 0; c < (o === 0 ? 6 : 3); c++) {
      const h = (c * $) / (o === 0 ? 6 : 3),
        f = a + 0.26 * Math.cos(h),
        d = r + 0.26 * Math.sin(h);
      o
        ? ((Je(i, 16765827, f, 1.49, d, 0.132, 0.069, 0.087).rotation.y = h),
          Je(i, 5875285, f + 0.041, 1.53, d, 0.047, 0.025, 0.036))
        : ((P(
            i,
            16765833,
            f - s * 0.046,
            1.605,
            d,
            0.014,
            0.373,
            4,
          ).rotation.z = s * 0.34),
          Je(i, c % 3 ? 16757846 : 15821608, f, 1.502, d, 0.113, 0.092, 0.111));
    }
    o === 1 &&
      I(
        i,
        15060421,
        [
          [a, 1.447, r - 0.206],
          [a + 0.261, 1.901, r - 0.312],
        ],
        0.022,
        1,
        5,
      );
  }
  for (let n = 0; n < 3; n++) {
    const r = e + 0.961 + n * 0.266;
    if (o === 0)
      (P(i, n % 2 ? hi : 16768685, a, 1.177, r, 0.122, 0.351, 7, 0.092),
        P(i, hi, a, 1.403, r, 0.021, 0.106, 7, 0.055));
    else
      for (let l = 0; l <= n + 1; l++)
        (P(
          i,
          16180148,
          a - s * n * 0.121,
          1.096 + l * 0.076,
          r,
          0.217,
          0.14,
          9,
          0.104,
        ),
          P(
            i,
            3041408,
            a - s * n * 0.121,
            1.155 + l * 0.076,
            r,
            0.221,
            0.021,
            9,
          ));
  }
  S1(i, a, 1.451, e - 0.864);
}
function Cl(i, t, e, s, o, a) {
  const n = Math.sign(e),
    r = [13509687, 1475192, 14909974, 2717865, 14822734, 14242346][
      (o + a * 5) % 6
    ];
  for (const c of [-1, 1]) {
    Sl(i, e, s, c, o, a);
    const h = s + 2.086 * c;
    (b(i, se, e, 2.399, h, 1.574, 0.548, 0.043),
      t.picture(
        (f) => "food" + na(f, o),
        e,
        2.399,
        h + 0.025 * c,
        1.545,
        0.524,
        c === 1 ? 0 : Math.PI,
      ));
  }
  Pl(i, e, s, n, r);
  const l = -n * Math.PI * 0.5;
  if (
    (t.picture(
      (c) => "cart" + na(c, o),
      e - n * 1.065,
      0.594,
      s - 0.17,
      1.714,
      0.569,
      l,
    ),
    o === 4)
  ) {
    for (let c = 0; c < 4; c++)
      fi(i, e - n * 0.494, s + (c - 1.5) * 0.797, 1 + [0, 2, 1, 0][c]);
    S1(i, e - n * 0.488, 1.269, s + 1.202);
  } else if (o === 5) jl(i, e, s, n);
  else if (o === 2) zl(i, e, s, n);
  else if (o <= 1) Tl(i, e, s, n, o);
  else {
    const c = e - n * 0.541;
    (b(i, se, c, 1.18, s - 0.322, 0.917, 0.387, 2.18),
      b(i, r, c - n * 0.465, 1.182, s - 0.322, 0.031, 0.248, 2.061));
    for (let h = 0; h < 6; h++) {
      const f = s + h * 0.327 - 1.16;
      (P(i, h % 3 ? 15962198 : 6604460, c, 1.54, f, 0.133, 0.364, 7, 0.111),
        P(i, 16772546, c, 1.738, f, 0.153, 0.071, 7),
        (P(i, hi, c, 1.853, f, 0.023, 0.233, 5).rotation.z = -0.253));
    }
    fi(i, c, s + 1.177, 2);
  }
  for (let c = 0; c < 3; c++) {
    const h = e + n * 0.571;
    (b(
      i,
      c % 2 ? 11941688 : 16768689,
      h,
      1.258,
      s - 1.463 + c * 0.691,
      0.196,
      0.441,
      0.313,
    ),
      P(i, fo, h, 1.519, s - 1.463 + c * 0.691, 0.096, 0.087, 6));
  }
  (I(
    i,
    se,
    [
      [e - n * 0.928, 2.421, s + 1.946],
      [e - n * 0.928, 2.109, s + 1.946],
    ],
    0.021,
    1,
    4,
  ),
    o === 0 || o === 1
      ? po(i, e - n * 0.928, 1.839, s + 1.947)
      : V(i, fo, e - n * 0.928, 2.032, s + 1.946, 0.083, 0.116, 0.083, !0),
    Pt(i, e - n * 0.564, 1.863, s, 16756044, 2.264, 0.21, 1.833));
}
const zt = 12685907,
  Ve = 1459006,
  Ce = 2630457,
  fa = 15914656,
  qt = _(16760153, 1.82),
  Ss = _(16766347, 3.16),
  $i = _(16744565, 1.34),
  Il = new S0(1, 7, 4),
  He = (i, t, e, s, o, a = Ss) => {
    H(i, Il, a, t, e, s).scale.setScalar(o);
  };
function A1(i, t, e, s, o, a) {
  for (const r of [-1, 1])
    I(
      t,
      zt,
      [
        [e, s + 1.41, o],
        [e + r * 0.442, s + 0.078, o],
        [e, s - 0.166, o - 0.288],
      ],
      0.018,
      2,
      4,
    );
  (P(t, Ve, e, s, o, 0.468, 0.343, 10, 0.316),
    P(t, zt, e, s + 0.153, o, 0.493, 0.086, 10),
    P(t, Ce, e, s - 0.159, o, 0.317, 0.067, 10));
  for (let r = 0; r < 3; r++) {
    const l = r * 2.421 + a;
    i.stamp(
      t,
      "bouquet" + ((a + r) % 2),
      e + Math.sin(l) * 0.12,
      s + 0.418 + 0.061 * (r % 2),
      o + Math.cos(l) * 0.155,
      1.395 - r * 0.13,
      0.993,
      l,
    );
  }
}
function Rl(i) {
  const t = new X();
  for (const e of [-1, 1]) {
    const s = 5.471 * e,
      o = 5.114 * e,
      a = e < 0 ? 3.384 : 3.046,
      n = s + 0.939 * e;
    (I(
      t,
      Ve,
      [
        [s, a + 0.756, o],
        [n - 0.254 * e, a + 1.316, o],
        [n + 0.158 * e, a + 1.507, o],
        [n, a + 1.439, o],
      ],
      0.059,
      7,
    ),
      I(
        t,
        zt,
        [
          [s, a + 1.411, o],
          [n, a + 1.411, o],
        ],
        0.049,
        1,
        5,
      ),
      A1(i, t, n, a, o, e < 0 ? 1 : 0),
      P(t, zt, s, a + 0.921, o, 0.112, 0.517, 8));
    for (const r of [0.673, 1.244]) P(t, qt, s, a + r, o, 0.127, 0.058, 8);
  }
  return ut(t);
}
function $l(i) {
  const t = new X(),
    e = at(t);
  e.name = "Span";
  for (const a of [-1, 1]) {
    const n = 5.903 * a;
    (P(t, Ve, n, 4.74, 0, 0.162, 9.38, 10, 0.257),
      P(t, Ce, n, 0.67, 0, 0.349, 1.192, 10, 0.422));
    for (const l of [0.34, 1.188, 1.375, 3.24, 6.834, 7.319])
      P(t, zt, n, l, 0, l < 1.2 ? 0.427 : 0.261, 0.101, 10);
    P(t, Ve, n, 1.97, 0, 0.376, 0.292, 10, 0.328);
    for (let l = 0; l < 5; l++) {
      const c = (l * $) / 5,
        h = n + Math.sin(c) * 0.324,
        f = Math.cos(c) * 0.324;
      i.stamp(t, "bouquet" + (l % 2), h, 2.29, f, 0.874, 0.873, c);
    }
    const r = [
      [n, 6.86, 0.037],
      [n - 0.68 * a, 8.571, 0.043],
      [n - 1.918 * a, 9.241, 0.09],
      [n - 2.437 * a, 8.795, 0.106],
      [n - 2.003 * a, 8.516, 0.156],
    ];
    (I(e, Ve, r, 0.118, 14),
      I(
        e,
        qt,
        r.map(([l, c, h]) => [l, c, h + 0.118]),
        0.023,
        14,
        4,
      ),
      I(
        e,
        zt,
        [
          [n, 9.131, 0],
          [a * 4.684, 9.131, 0],
          [a * 3.809, 10.441, 0],
        ],
        0.082,
        5,
      ),
      A1(i, e, a * 4.961, 7.745, 0.03, a < 0 ? 1 : 0));
  }
  const s = (a) => [a * 6.171, 11.381 - 2.194 * a * a, 0],
    o = Array.from({ length: 13 }, (a, n) => s((n - 6) / 6));
  (I(e, Ve, o, 0.169, 26, 8),
    I(
      e,
      qt,
      o.map(([a, n]) => [a, n, 0.164]),
      0.024,
      26,
      4,
    ));
  for (let a = -9; a <= 9; a++) {
    const [n, r] = s(a / 9);
    (i.stamp(
      e,
      "bouquet" + Math.abs(a % 2),
      n,
      r + 0.263,
      0.014,
      1.292,
      1.262,
      -0.42 * Math.cos(a * 3),
    ),
      He(e, n, r - 0.094, 0.29, 0.081));
  }
  for (const a of [-1, 1])
    (I(
      e,
      Ve,
      [
        [a * 1.617, 11.199, 0],
        [a * 1.617, 10.515, 0],
      ],
      0.061,
      1,
      6,
    ),
      i.stamp(
        e,
        "flowers",
        0,
        9.832,
        a * 0.171,
        5.118,
        1.591,
        a > 0 ? 0 : Math.PI,
      ));
  return (
    b(e, Ve, 0, 9.832, 0, 5.118, 1.601, 0.3, 0.071),
    Pt(e, 0, 10.728, 0.426, 16759944, 3.703, 0.095, 1.961),
    ut(e),
    ut(t)
  );
}
function El(i) {
  const t = new X(),
    e = -7.388,
    s = 7.883,
    o = 6497077,
    a = 3154745;
  for (const l of [0, 1, 2])
    (b(
      t,
      l === 1 ? zt : a,
      e,
      6.227 + l * 0.109,
      0,
      5.644 - l * 0.192,
      0.151,
      5.482 - l * 0.19,
      0.069,
    ),
      b(
        t,
        l === 1 ? qt : $i,
        e + 2.82 - l * 0.096,
        6.247 + l * 0.109,
        0,
        0.055,
        0.044,
        5.407 - l * 0.19,
      ));
  b(t, o, e, s, 0, 5.332, 2.831, 5.122, 0.103);
  for (const l of [-1, 1]) {
    const c = 2.592 * l;
    (b(t, zt, e, s, c, 5.397, 2.211, 0.139, 0.066),
      i.stamp(
        t,
        "cinema",
        e,
        s,
        c + 0.083 * l,
        5.144,
        1.783,
        l > 0 ? 0 : Math.PI,
      ));
    for (const h of [-1, 1]) {
      const f = s + 1.148 * h;
      (b(t, a, e, f, c, 5.618, 0.281, 0.315),
        b(t, qt, e, f + 0.15 * h, c + 0.138 * l, 5.596, 0.031, 0.084));
      for (let d = -10; d <= 10; d++)
        He(t, e + d * 0.257, f, c + 0.17 * l, 0.081, d % 3 ? Ss : qt);
    }
    I(
      t,
      Ce,
      [
        [-9.5, 11.4, l * 1.64],
        [-5.034, s + 1.292, l * 2.244],
      ],
      0.046,
      1,
      4,
    );
  }
  const n = e + 2.708;
  i.stamp(t, "cinema", n, s, 0, 4.986, 1.738, Math.PI / 2);
  for (let l = -3; l <= 3; l++) {
    const c = 2.611 - 0.627 * Math.abs(l);
    (b(t, o, e + l * 0.682, s + 1.352 + 0.5 * c, 2.322, 0.793, c, 0.467),
      b(t, zt, e + l * 0.682, s + 1.352 + 0.5 * c, 2.579, 0.527, c, 0.06),
      b(
        t,
        qt,
        e + l * 0.682,
        s + 1.352 + 0.5 * c,
        2.627,
        0.065,
        c * 0.96,
        0.055,
      ));
  }
  const r = s + 2.37;
  ((P(t, a, e, r, 2.676, 1.018, 0.213, 24).rotation.x = Math.PI / 2),
    At(t, qt, e, r, 2.777, 0.986, 0.054, 30),
    (P(t, zt, e, r, 2.788, 0.772, 0.031, 24).rotation.x = Math.PI / 2));
  for (let l = 0; l < 5; l++) {
    const c = (l * $) / 5;
    P(
      t,
      a,
      e + 0.481 * Math.sin(c),
      r + 0.481 * Math.cos(c),
      2.82,
      0.217,
      0.05,
      12,
    ).rotation.x = Math.PI / 2;
  }
  He(t, e, r, 2.86, 0.113);
  for (const l of [-2.154, 0, 2.154])
    (b(t, Ss, e, 6.14, l, 4.831, 0.056, 0.15),
      Pt(t, e, 6.03, l, 16757347, 2.391, 0.207, 0.816));
  return ut(t);
}
function ql() {
  const i = new X();
  for (const t of [-1, 1]) {
    const e = 5.47 * t,
      s = 5.114 * t,
      o = t === 1 ? 3.78 : 4.16,
      a = e + t * 0.762;
    (b(i, zt, e + 0.38 * t, o + 0.771, s, 0.839, 0.058, 0.1),
      b(i, Ce, a, o, s, 0.073, 1.595, 0.112));
    for (let n = -2; n <= 2; n++)
      b(
        i,
        n === 0 ? $i : qt,
        a,
        o,
        s,
        0.063,
        1.572 - 0.296 * Math.abs(n),
        0.071,
      ).rotation.z = n * 0.369;
    (At(i, zt, a, o, s, 0.454, 0.039, 14),
      He(i, a, o, s, 0.143),
      Pt(i, a, o, s, 16750456, 0.995, 0.148));
  }
  return ut(i);
}
const di = new Wt({ vertexColors: !0, side: Ot });
function Ol(i, t, e) {
  const s = -t * 2.78,
    a = at(i, s, (t === 1 ? 9.626 : 9.958) + 1.567, 0);
  ((a.name = t === 1 ? "Goldfish" : "Koi"), a.scale.setScalar(e));
  const n = -1.567 / e;
  P(a, zt, 0, (n + 0.586) * 0.5, 0, 0.023, -n - 0.586, 5);
  const r = t === 1 ? new gt(16275505) : new gt(16755779),
    l = lt(16, 20, (c, h) => {
      const f = c * $,
        d = Math.sin(h * Math.PI) ** 0.617,
        u = 0.052 + 0.72 * d * (0.758 + 0.404 * h),
        p = 1 - 0.192 * Math.cos(h * $ * 10),
        m = (0.84 - 0.34 * Math.sin(f)) * p,
        v = t === 1 ? 0.048 : 0.09;
      return [
        t * (-1.34 + 2.662 * h),
        n + u * Math.sin(f),
        u * 0.733 * Math.cos(f),
        c,
        h,
        r.r * m + 0.24 * d,
        r.g * m + 0.154 * d,
        v * m + 0.067 * d,
      ];
    });
  H(a, l, di);
  for (const c of [-1, 1]) {
    const h = c * 0.433;
    (V(a, fa, t * 0.704, n + 0.121, h, 0.231, 0.231, 0.092, !0),
      V(a, 2957362, t * 0.772, n + 0.126, h * 1.139, 0.126, 0.148, 0.066, !0),
      He(a, t * 0.795, n + 0.184, h * 1.273, 0.04));
    const f = lt(6, 4, (d, u) => {
      const p = d * 1.225,
        m = (0.684 * u + 0.202) * (1 + 0.129 * Math.cos(d * $ * 3));
      return [
        -t * (1.129 + Math.cos(p) * m),
        n + c * Math.sin(p) * m,
        0.26 * Math.sin(u * 3.37) * c,
        d,
        u,
        0.647 + 0.283 * u,
        0.06 + 0.281 * u,
        0.03 + 0.079 * u,
      ];
    });
    (H(a, f, di),
      I(
        a,
        qt,
        [
          [t * 0.389, n + 0.595, c * 0.137],
          [t * 0.217, n + 0.133, c * 0.552],
          [t * 0.342, n - 0.496, c * 0.357],
        ],
        0.037,
        7,
        4,
      ),
      I(
        a,
        fa,
        [
          [t * 1.206, n, 0],
          [t * 1.4, n - 0.092, c * 0.087],
          [t * 1.556, n + 0.092, c * 0.139],
        ],
        0.021,
        6,
        4,
      ));
  }
  ((At(a, qt, -t * 1.197, n, 0, 0.214, 0.049, 10).rotation.y = Math.PI / 2),
    P(a, qt, 0, n - 0.876, 0, 0.059, 0.319, 6),
    P(a, 10037554, 0, n - 1.174, 0, 0.092, 0.369, 7, 0.142),
    Pt(a, 0, n, 0.641, 16740919, 2.448, 0.253, 1.432),
    ut(a));
}
function Dl() {
  const i = new X(),
    t = at(i);
  ((t.name = "Span"),
    I(
      t,
      Ce,
      [
        [-10.43, 12.82, 0],
        [-2.78, 11.193, 0],
        [0, 11.008, 0],
        [2.78, 11.525, 0],
        [10.43, 12.76, 0],
      ],
      0.061,
      24,
      5,
    ));
  for (const s of [1, -1]) {
    Ol(t, s, s > 0 ? 1 : 0.872);
    for (let o = 0; o < 4; o++) {
      const a = 1.328 + o * 0.462,
        n = -s * (5.12 + o * 0.87),
        r = 11.23 + a * 0.5;
      (P(t, zt, n, r - a * 0.5, 0, 0.028, a, 5),
        He(t, n, r - a, 0, o % 2 ? 0.138 : 0.205, o % 2 ? $i : Ss));
    }
  }
  return (ut(t), i);
}
function Hl() {
  const i = new X();
  ((i.rotation.y = -0.374), (i.name = "Terrace"));
  for (const t of [-1, 1]) {
    const e = t * 2.331;
    (b(i, Ce, e, 2.447, 0, 0.223, 4.894, 0.228),
      I(
        i,
        zt,
        [
          [e, 4.593, 0],
          [e, 0, -2.221],
        ],
        0.092,
        1,
        5,
      ),
      I(
        i,
        zt,
        [
          [e, 3.68, 0],
          [0, 1.17, 0],
        ],
        0.077,
        1,
        5,
      ),
      b(i, zt, 4.294 * t, 5.823, 0.042, 0.172, 5.826, 0.37),
      b(i, zt, 0, 5.823 + t * 2.866, 0.042, 8.759, 0.163, 0.37));
  }
  (b(i, 5314851, 0, 5.823, 0, 8.434, 5.608, 0.286),
    b(i, zt, 1.279, 5.823, 0.194, 0.102, 5.344, 0.079));
  for (const t of [-1, 1]) {
    for (let s = -9; s <= 9; s++)
      He(i, s * 0.452, 5.823 + t * 2.859, 0.245, 0.069, s % 3 ? Ss : qt);
    const e = t * 4.286;
    for (let s = -5; s <= 5; s++) He(i, e, 5.823 + s * 0.485, 0.241, 0.065);
    Pt(i, e, 8.658, 0.208, 16758385, 1.64, 0.27);
  }
  return ut(i);
}
function da(i) {
  const t = new X();
  t.name = "Terrace";
  const e = -i * 2.097,
    s = 1.11,
    o = i < 0 ? 10.647 : 12.345;
  (P(t, Ce, e, o * 0.5, s, 0.092, o, 7, 0.131),
    P(t, qt, e, o, s, 0.14, 0.25, 7),
    I(
      t,
      zt,
      [
        [e, o - 0.515, s],
        [e - i * 3.72, o - 0.764, s],
        [e - i * 4, o - 1.13, s],
      ],
      0.071,
      9,
      5,
    ),
    I(
      t,
      Ce,
      [
        [e, o - 3.732, s],
        [e - i * 2.48, o - 0.731, s],
      ],
      0.057,
      1,
      4,
    ));
  const a = i < 0;
  for (let n = 0; n < 2; n++) {
    const r = e - i * (1.21 + n * 2.331),
      l = o - 3.625 + (n ? 0.926 : 0),
      c = a ? (n ? 1.064 : 1.361) : n ? 1.293 : 1.61,
      h = l + c;
    P(t, Ce, r, (o - 0.636 + h) * 0.5, s, 0.034, o - 0.636 - h, 5);
    const f = lt(
      a ? 32 : 16,
      14,
      (d, u) => {
        const p = d * $,
          m = Math.cos(p * 8),
          v =
            (a
              ? 0.39 + Math.sin(u * Math.PI) ** 0.699 * 0.761
              : 0.485 + Math.min(0.47, u * 2.4, (1 - u) * 2.4)) *
            (n ? 0.854 : 1),
          g =
            (1 - 0.143 * m) *
            (0.653 + 0.679 * Math.sin(Math.PI * u)) *
            (0.94 + 0.064 * Math.cos(u * $ * 8));
        return [
          r + v * Math.cos(p),
          l + (u * 2 - 1) * c,
          s + v * Math.sin(p),
          d,
          u,
          g * (a ? 1.69 : 1.49),
          g * (a ? 0.118 : 0.642),
          g * (a ? 0.053 : 0.137),
        ];
      },
      !0,
      !0,
    );
    H(t, f, di);
    for (const d of [-1, 1])
      (P(t, a ? qt : 7150380, r, l + d * c, s, 0.461, 0.209, 10),
        P(t, a ? 9705257 : qt, r, l + d * (c - 0.137), s, 0.637, 0.085, 10));
    (P(t, qt, r, l - c - 0.272, s, 0.061, 0.444, 5),
      P(t, 10166591, r, l - c - 0.709, s, 0.104, 0.591, 8, 0.213),
      Pt(t, r, l, s + 0.818, a ? 16735542 : 16763765, 3.841, 0.221, 3.87));
  }
  return ut(t);
}
function Fl() {
  const i = new X(),
    t = at(i);
  t.name = "Span";
  const e = [11940423, 890254, 16758594, 13396035, 3765131];
  for (const s of [-1, 1]) {
    const o = s * 2.073,
      a = (n) => [n * 10.38, 9.125 + 0.428 * s + 1.496 * n * n, o + n * s];
    I(
      t,
      Ce,
      Array.from({ length: 9 }, (n, r) => a(r * 0.25 - 1)),
      0.031,
      12,
      4,
    );
    for (let n = -9; n <= 9; n++) {
      const [r, l, c] = a(n / 10);
      if ((n + s) % 3 === 0) He(t, r, l - 0.124, c, 0.128);
      else {
        const h = lt(2, 1, (f, d) => [
          r + (f - 0.5) * (0.67 * d + 0.03),
          l - 0.671 * (1 - d),
          c + 0.126 * Math.sin(f * Math.PI) + 0.11 * d,
        ]);
        H(t, h, e[(n + 11 + s) % 5]);
      }
    }
  }
  return (ut(t), i);
}
const Ht = 676684,
  L1 = 3631978,
  de = 2385754,
  w0 = 3753046,
  je = 2502721,
  te = 13276240,
  le = 11768693,
  Mt = 14665368,
  s0 = _(16777176, 2.18),
  fe = _(16760160, 1.91),
  z1 = _(7075278, 1.69);
function Ei(i, t, e, s) {
  (b(i, je, t, 0.068, 0, e, 0.417, s),
    b(i, le, t, 0.33, 0, e + 0.125, 0.163, s + 0.122));
  for (const o of [-1, 1]) {
    const a = o * (s * 0.5 - 0.24);
    for (let n = 0; n <= 3; n++) {
      const r = t - e * 0.46 + n * e * 0.308;
      (P(i, w0, r, 0.244, a, 0.17, 1.424, 8),
        P(i, te, r, 0.766, a, 0.179, 0.196, 8));
    }
    (b(i, de, t, 1.019, a, 0.97 * e, 0.065, 0.086),
      b(i, de, t, 0.626, a, 0.96 * e, 0.054, 0.075));
  }
}
function Wl(i, t) {
  const e = new kt({
      uniforms: { clock: Ri },
      transparent: !0,
      depthWrite: !1,
      side: Ot,
      forceSinglePass: !0,
      blending: me,
      vertexShader: `
      uniform float clock;
      varying vec2 v;
      void main(){
        float a=sin(clock*.873)*1.193;
        vec3 axis=vec3(cos(a),.013,sin(a));
        vec3 p=(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz;
        vec3 d=mat3(modelViewMatrix)*axis;
        vec3 r=normalize(cross(d,p));
        v=vec2(uv.x,2.*uv.y-1.);
        p+=d*(.43+24.*uv.x)+r*v.y*(.55+uv.x*2.47);
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,
      fragmentShader: `
      varying vec2 v;
      void main(){
        float rim=1.-v.y*v.y;
        float cone=rim*rim*(1.-smoothstep(.04,.998,v.x))/(1.+v.x*5.);
        gl_FragColor=vec4(vec3(.257,.348,.283)*cone,1.);
      }`,
    }),
    s = H(i, new Zt(), e, t, 6.968, 0);
  s.geometry.boundingSphere = new i1(new D(), 25);
}
function Nl() {
  const i = new X(),
    t = 14.702;
  (Ei(i, 13.192, 8.76, 5.269),
    Wl(i, t),
    P(i, je, t, 0.656, 0, 1.848, 0.53, 12, 2.021),
    P(i, Mt, t, 1.087, 0, 1.798, 0.388, 12),
    P(i, Ht, t, 3.571, 0, 1.026, 4.687, 12, 1.532));
  for (const e of [0.22, 0.68])
    P(i, Mt, t, 1.227 + 4.68 * e, 0, 1.52 - e * 0.5, 0.817, 12, 1.61 - e * 0.5);
  (P(i, te, t, 5.777, 0, 1.267, 0.188, 12, 1.097),
    P(i, je, t, 6.008, 0, 1.539, 0.268, 16),
    P(i, z1, t, 6.155, 0, 1.507, 0.045, 16));
  for (let e = 0; e < 12; e++) {
    const s = (e * $) / 12,
      o = (a, n, r) =>
        P(i, w0, t + a * Math.sin(s), n, a * Math.cos(s), 0.039, r, 5);
    (o(1.394, 6.528, 0.774), e % 2 === 0 && o(0.854, 6.897, 1.571));
  }
  return (
    (At(i, te, t, 6.914, 0, 1.402, 0.043, 18).rotation.x = Math.PI / 2),
    P(i, s0, t, 6.968, 0, 0.698, 1.319, 10),
    P(i, Ht, t, 7.868, 0, 0.146, 0.661, 14, 1.18),
    P(i, te, t, 8.381, 0, 0.062, 0.809, 7),
    V(i, fe, t, 8.799, 0, 0.126, 0.126, 0.126, !0),
    Pt(i, t - 0.593, 6.954, 0.684, 10154717, 3.759, 0.369, 2.196),
    ut(i)
  );
}
function Ul(i) {
  const t = new X(),
    e = 14.116,
    s = 10308147,
    o = 7288110;
  (Ei(t, e, 10.564, 10.808),
    b(t, le, e, 0.776, 0, 6.896, 0.729, 6.896),
    b(t, Mt, e, 1.233, 0, 6.514, 0.213, 6.514),
    b(t, s, e, 8.646, 0, 5.49, 14.627, 5.49));
  for (const [a, n, r, l] of [
    [1.841, 5.927, 0.991, le],
    [3.677, 5.798, 0.337, le],
    [6.634, 6.071, 0.324, Mt],
    [6.957, 5.923, 0.212, le],
    [7.093, 5.981, 0.091, fe],
    [13.472, 6.137, 0.298, Mt],
    [13.768, 6.496, 0.273, le],
    [13.922, 6.412, 0.054, fe],
    [16.987, 6.088, 0.346, Mt],
    [17.349, 6.48, 0.27, le],
    [17.561, 6.677, 0.15, Mt],
    [17.655, 6.47, 0.057, fe],
  ])
    b(t, l, e, a, 0, n, r, n);
  for (const a of [-1, 1])
    for (const n of [-1, 1]) {
      const r = e + 2.65 * a,
        l = 2.65 * n;
      (b(t, o, r, 10.23, l, 0.582, 6.418, 0.582),
        b(t, Mt, r, 4.374, l, 0.641, 4.514, 0.641),
        b(t, le, r, 15.332, l, 0.561, 2.822, 0.561),
        b(t, Mt, e + a * 2.12, 18.357, n * 2.12, 0.445, 1.494, 0.445),
        (P(
          t,
          de,
          e + a * 2.12,
          19.324,
          n * 2.12,
          0.071,
          0.617,
          4,
          0.413,
        ).rotation.y = Math.PI / 4));
    }
  for (let a = 0; a < 4; a++) {
    const n = (a * $) / 4,
      r = Math.sin(n),
      l = Math.cos(n),
      c = (d, u, p, m, v, g, y) => {
        b(t, y, e + d * l + p * r, u, p * l - d * r, m, v, g).rotation.y = n;
      };
    (c(0, 4.146, 2.788, 2.564, 4.901, 0.113, o),
      c(0, 4.013, 2.872, 2.148, 4.684, 0.081, je),
      c(0, 4.714, 2.929, 1.919, 2.739, 0.055, fe));
    for (let d = -2; d <= 2; d++)
      c(d * 0.379, 4.714, 2.981, 0.061, 2.79, 0.055, w0);
    for (let d = 0; d < 4; d++)
      c(0, 3.761 + d * 0.631, 2.996, 1.969, 0.064, 0.04, je);
    const h = Array.from({ length: 11 }, (d, u) => {
      const p = (u * Math.PI) / 10;
      return [
        e + 2.966 * r + 1.36 * Math.cos(p) * l,
        5.178 + 1.158 * Math.sin(p),
        2.966 * l - 1.36 * Math.cos(p) * r,
      ];
    });
    I(t, Mt, h, 0.127, 13, 6);
    for (const d of [-1, 1]) {
      (c(d * 1.37, 3.713, 2.942, 0.274, 2.993, 0.264, Mt),
        c(d * 1.65, 10.352, 2.817, 0.181, 5.434, 0.147, le),
        c(d * 0.682, 10.334, 2.831, 0.593, 3.669, 0.201, je),
        c(d * 0.682, 10.334, 2.949, 0.433, 3.405, 0.054, fe));
      for (let u = 0; u < 3; u++)
        c(d * 0.682, 9.254 + u * 1.066, 3.007, 0.49, 0.098, 0.067, w0);
    }
    c(0, 15.327, 2.796, 4.698, 2.968, 0.105, o);
    const f = At(t, Mt, e + r * 2.925, 15.34, 2.925 * l, 1.36, 0.146, 24);
    ((f.rotation.y = n),
      i.stamp(t, "dial", e + r * 2.993, 15.34, 2.993 * l, 2.645, 2.645, n));
    for (const d of [-1, 0, 1])
      c(d * 0.813, 18.683, 1.911, 0.611, 1.409, 0.15, je);
    c(0, 19.51, 1.81, 3.982, 0.196, 0.387, Mt);
  }
  return (
    b(t, le, e, 18.583, 0, 3.82, 1.921, 3.82),
    b(t, Ht, e, 19.731, 0, 4.47, 0.223, 4.47),
    (P(t, de, e, 20.974, 0, 0.481, 2.321, 4, 3.057).rotation.y = Math.PI / 4),
    P(t, te, e, 21.955, 0, 0.449, 0.188, 8),
    P(t, te, e, 23.319, 0, 0.028, 3.068, 6, 0.107),
    V(t, s0, e, 22.563, 0, 0.19, 0.206, 0.19, !0),
    ut(t)
  );
}
function Bl(i) {
  const t = new X(),
    e = 14.654;
  Ei(t, e, 11.742, 12.805);
  for (const o of [-1, 1]) {
    const a = o * 4.867;
    for (const r of [-4.134, -2.208, 2.208, 4.134])
      (b(t, Ht, e + r, 2.592, a, 0.351, 4.472, 0.37),
        b(t, Mt, e + r, 1.078, a, 0.478, 1.312, 0.517),
        b(t, te, e + r, 4.024, a, 0.478, 0.221, 0.511));
    (b(t, Ht, e, 4.311, a, 9.421, 0.999, 0.532),
      i.stamp(
        t,
        "boarding",
        e,
        4.307,
        a + o * 0.277,
        4.757,
        0.942,
        o > 0 ? 0 : Math.PI,
      ));
    for (const r of [-1, 1]) {
      b(t, Mt, e + r * 3.234, 3.052, a, 1.708, 1.563, 0.182);
      for (let l = -1; l <= 1; l++)
        b(
          t,
          Ht,
          e + r * 3.23 + l * 0.441,
          3.042,
          a + o * 0.102,
          0.072,
          1.599,
          0.064,
        );
      (b(t, s0, e + r * 3.224, 4.314, a + o * 0.274, 1.461, 0.073, 0.052),
        P(t, fe, e + r * 2.214, 3.62, a + o * 0.292, 0.183, 0.463, 8));
    }
    const n = o * 4.369;
    b(t, de, e + n, 2.397, 0, 0.188, 3.93, 9.981);
    for (let r = -4; r <= 4; r++)
      (b(t, fe, e + n + o * 0.103, 2.752, r, 0.047, 1.971, 0.818),
        b(t, Ht, e + n + o * 0.146, 2.879, r, 0.04, 0.097, 0.891));
    (b(t, Mt, e + n, 4.439, 0, 0.678, 0.347, 10.263),
      (b(t, Ht, e + 2.32 * o, 5.541, 0, 5.386, 0.362, 11.205).rotation.z =
        -o * 0.307));
    for (let r = -10; r <= 10; r++)
      b(t, L1, e + 2.32 * o, 5.761, r * 0.528, 5.512, 0.068, 0.07).rotation.z =
        -o * 0.307;
    ((b(t, Mt, e + 2.338 * o, 5.591, 5.619, 5.514, 0.196, 0.173).rotation.z =
      -o * 0.307),
      b(t, s0, e + o * 4.813, 4.543, 0, 0.216, 0.053, 10.963));
  }
  for (const o of [-1, 1]) {
    const a = 5.422 * o;
    for (let n = -6; n <= 6; n++) {
      const r = 1.384 - 0.19 * Math.abs(n);
      b(t, n % 2 ? de : Ht, e + n * 0.688, 4.915 + r * 0.5, a, 0.683, r, 0.084);
    }
    b(t, Mt, e, 4.938, a + 0.065 * o, 9.694, 0.11, 0.089);
  }
  for (const o of [-1, 1]) {
    (b(t, Ht, e + o * 3.163, 1.729, 0, 1.911, 2.678, 5.15),
      b(t, de, e + o * 3.163, 3.786, 0, 2.188, 0.286, 5.6),
      b(t, fe, e + o * 3.163, 2.665, 2.586, 1.585, 1.207, 0.069),
      b(t, Ht, e + o * 3.163, 2.736, 2.641, 0.064, 1.43, 0.055),
      b(t, te, e + o * 3.163, 1.931, 2.637, 1.858, 0.148, 0.363));
    for (let a = 0; a < 6; a++)
      b(t, te, e + o * 1.596, 1.159, -3.746 + a * 1.42, 0.084, 1.458, 0.071);
    b(t, Mt, e + o * 1.596, 1.932, 0, 0.097, 0.109, 8.228);
  }
  P(t, te, e, 7.498, 0, 0.053, 3.849, 8);
  const s = lt(8, 2, (o, a) => [
    e + 2.728 * o,
    8.199 + a * 0.963 + 0.217 * Math.sin(o * 3.6),
    Math.sin(o * 7) * 0.299,
  ]);
  H(t, s, 12069179);
  for (const o of [-1, 1])
    b(t, de, e + o * 1.596, 0.914, 0, 0.228, 0.981, 8.641);
  for (const o of [-2, 0, 2]) b(t, fe, e, 4.6, o, 3.76, 0.112, 0.258);
  return ut(t);
}
function _l() {
  const i = new X(),
    t = 8.488,
    e = 2.512;
  (P(i, Ht, t, 1.312, e, 0.079, 2.474, 8),
    P(i, te, t, 2.368, e, 0.193, 0.103, 10),
    P(i, s0, t, 2.59, e, 0.144, 0.339, 8, 0.184),
    P(i, Ht, t, 2.834, e, 0.091, 0.204, 8, 0.264),
    Pt(i, t, 2.622, e, 16770467, 1.01, 0.237));
  const s = At(i, 14764836, t - 0.113, 1.674, e + 0.143, 0.425, 0.107, 20);
  s.rotation.y = -0.688;
  for (let o = 0; o < 4; o++) {
    const a = (o * $) / 4 + 0.769,
      n = 0.427 * Math.sin(a),
      r = P(
        i,
        Mt,
        t - 0.113 + 0.772 * n,
        1.674 + 0.427 * Math.cos(a),
        e + 0.143 + 0.635 * n,
        0.112,
        0.196,
        8,
      );
    ((r.rotation.order = "YXZ"),
      (r.rotation.y = -0.688),
      (r.rotation.z = Math.PI / 2 - a));
  }
  return ut(i);
}
function Yl() {
  const i = new X(),
    t = 7.361,
    e = 3.066,
    s = 14318143,
    o = 16767916,
    a = 10961706,
    n = 2562855;
  (P(i, je, t, 0.641, e, 0.28, 1.098, 10, 0.373),
    P(i, te, t, 0.974, e, 0.334, 0.097, 10),
    P(i, Ht, t, 1.19, e, 0.474, 0.186, 12),
    P(i, L1, t, 1.294, e, 0.417, 0.044, 12),
    I(
      i,
      s,
      [
        [t + 0.147, 1.47, e - 0.11],
        [t + 0.44, 1.406, e],
        [t + 0.549, 1.342, e + 0.128],
        [t + 0.481, 1.115, e + 0.28],
        [t + 0.314, 1.198, e + 0.362],
      ],
      0.1,
      14,
      7,
    ),
    V(i, o, t + 0.316, 1.191, e + 0.361, 0.116, 0.089, 0.093, !0),
    V(i, s, t, 1.599, e, 0.322, 0.364, 0.31, !0),
    V(i, o, t - 0.074, 1.571, e + 0.132, 0.207, 0.263, 0.185, !0));
  const r = t - 0.05,
    l = 2.052;
  (V(i, s, r, l, e, 0.465, 0.393, 0.424, !0),
    V(i, o, r - 0.092, l - 0.113, e + 0.149, 0.366, 0.233, 0.279, !0));
  for (const c of [-1, 1]) {
    const h = P(i, s, r + c * 0.301, l + 0.281, e, 0.027, 0.427, 4, 0.238);
    h.rotation.z = -0.382 * c;
    const f = P(
      i,
      15637894,
      r + c * 0.307,
      l + 0.303,
      e + 0.076,
      0.018,
      0.291,
      4,
      0.144,
    );
    f.rotation.z = h.rotation.z;
    const d = r - 0.135 + c * 0.161,
      u = e + 0.369 + c * 0.056;
    (V(i, n, d, l + 0.042, u, 0.063, 0.085, 0.064, !0),
      V(i, s0, d - 0.026, l + 0.08, u + 0.046, 0.017, 0.017, 0.016, !0));
    const p = r - 0.144,
      m = e + 0.423;
    (I(
      i,
      6498589,
      [
        [p, l - 0.063, m],
        [p + c * 0.052, l - 0.12, m + c * 0.009],
        [p + c * 0.093, l - 0.087, m + c * 0.014],
      ],
      0.013,
      6,
      5,
    ),
      V(
        i,
        15435378,
        r - 0.129 + c * 0.229,
        l - 0.058,
        e + 0.338 + c * 0.083,
        0.059,
        0.026,
        0.041,
        !0,
      ),
      V(i, o, t - 0.094 + c * 0.128, 1.386, e + 0.23, 0.107, 0.086, 0.139, !0),
      (V(
        i,
        a,
        r + c * 0.133,
        l + 0.274,
        e + 0.274,
        0.045,
        0.089,
        0.037,
        !0,
      ).rotation.z = -c * 0.422));
  }
  return (
    V(i, 5907238, r - 0.144, l - 0.044, e + 0.437, 0.039, 0.031, 0.036, !0),
    V(i, a, r, l + 0.294, e + 0.252, 0.055, 0.119, 0.061, !0),
    P(i, 10824249, t, 1.782, e, 0.284, 0.078, 9),
    V(i, Gl, t - 0.095, 1.747, e + 0.274, 0.055, 0.055, 0.055, !0),
    ut(i)
  );
}
const Gl = _(16758586, 1.37);
function Vl() {
  const i = new X();
  (i.position.set(12.188, 0, Tt * 0.5 + 0.133),
    b(i, je, 0, 2.785, -0.069, 6, 5.624, 0.199),
    b(i, le, 1.28, 0.122, -0.138, 8.624, 0.676, 1.458),
    b(i, de, 1.28, 0.462, -0.119, 8.671, 0.107, 1.58),
    b(i, w0, 28.68, -0.159, -4.274, 47.46, 1.144, 8.795),
    b(i, le, 28.68, 0.438, -4.211, 47.529, 0.166, 8.661),
    b(i, de, 28.68, 0.66, 0.271, 47.51, 0.283, 0.356),
    b(i, Ht, 25.206, 2.944, -4.321, 38.932, 0.316, 3.818),
    b(i, Mt, 25.206, 2.853, -2.418, 38.932, 0.202, 0.084));
  for (let t = 0; t < 16; t++) {
    const e = 5.896 + t * 3.035;
    (b(i, je, e, 0.068, 0.479, 0.324, 0.93, 0.286),
      b(i, t % 3 ? fe : z1, e, 0.702, 0.472, 2.611, 0.069, 0.044),
      t < 14 &&
        (b(i, de, e, 1.616, -2.794, 0.273, 2.429, 0.28),
        b(i, Mt, e, 0.857, -2.794, 0.413, 0.688, 0.376),
        t < 13 && b(i, s0, e + 1.41, 2.653, -2.922, 1.33, 0.116, 0.321)),
      (t % 4 === 0 || t === 15) &&
        (P(i, w0, e, 1.651, -0.72, 0.077, 2.482, 6),
        P(i, s0, e, 3.062, -0.72, 0.164, 0.464, 8, 0.213),
        P(i, de, e, 3.394, -0.72, 0.071, 0.231, 8, 0.312)));
  }
  for (let t = -1; t <= 1; t++) {
    const e = t * 1.875;
    (I(
      i,
      w0,
      [
        [e, 5.45, 0],
        [e, 5.825, 0.224],
        [e, 5.738, 0.764],
      ],
      0.051,
      7,
      4,
    ),
      (b(i, Ht, e, 5.71, 0.821, 1.152, 0.217, 0.358).rotation.x = -0.368),
      (b(i, fe, e, 5.607, 0.79, 0.951, 0.056, 0.287).rotation.x = -0.368));
  }
  for (const t of [-1, 1]) {
    const e = t * 2.744;
    (b(i, te, e, 2.991, 0.062, 0.073, 5.021, 0.067),
      b(i, Mt, 0, 2.991 + t * 2.466, 0.071, 5.446, 0.06, 0.058));
  }
  return ut(i);
}
const Q0 =
  '"STKaiti","KaiTi","Kaiti SC","Songti TC","PMingLiU","Microsoft JhengHei",serif';
function Ql(i, t) {
  (i.add("ferryFilm", 544, 544, (e, s, o) => {
    e.drawImage(t, 0, 0, s, o);
    for (let a = 0; a < 3; a++) {
      const n = ((a + 0.5) * s) / 3,
        r = e.createRadialGradient(n, 0, 0, n, 0, 260);
      (r.addColorStop(0, "#ffdfa032"),
        r.addColorStop(1, "#ffc66e00"),
        (e.fillStyle = r),
        e.fillRect(0, 0, s, o));
    }
  }),
    i.add("ferryTitle", 274, 544, (e, s, o) => {
      k(e, 0, 0, s, o, 0, "#112e30");
      for (let a = 0; a < 2; a++) {
        const n = 9 + a * 6;
        ((e.strokeStyle = "#dba857"),
          (e.lineWidth = a ? 1 : 2),
          e.strokeRect(n, n, s - 2 * n, o - 2 * n));
      }
      C(e, "夜  場", 137, 54, 32, "#fff9cf", 138, 600, Q0);
      for (const [a, n] of [..."月滿維港"].entries())
        C(e, n, 137, 126 + a * 92, 87, "#ffca6e", 169, 800, Q0);
      (k(e, 38, 452, 198, 54, 3, "#a0392e"),
        C(e, "LAST FERRY", 137, 481, 26, "#fff7cc", 182, 800, "Georgia"));
    }));
}
function Zl(i) {
  i.add("cinema", 760, 260, (t, e, s) => {
    const o = t.createLinearGradient(0, 0, 0, s);
    (o.addColorStop(0, "#241a30"),
      o.addColorStop(0.5, "#67303c"),
      o.addColorStop(1, "#28182b"),
      k(t, 0, 0, e, s, 0, o));
    const a = "#ffcc76";
    for (let n = 0; n < 2; n++) {
      t.lineWidth = 3 - n;
      const r = n * 9 + 11;
      ((t.strokeStyle = a), t.strokeRect(r, r, e - 2 * r, s - 2 * r));
    }
    for (const n of [-1, 1])
      (t.save(),
        t.translate(380 + n * 246, 130),
        t.scale(n, 1),
        (t.fillStyle = "#ae583a"),
        t.fill(
          new Path2D(
            "M18 0 L92 -82 L67 -16 L100 -26 L83 0 L100 26 L67 16 L92 82 Z",
          ),
        ),
        (t.strokeStyle = a),
        (t.lineWidth = 4),
        t.stroke(
          new Path2D("M53 0 L96 -53 L72 0 L96 53 Z M20 0 L96 -84 M20 0 L96 84"),
        ),
        C(t, "✦", 35, 0, 73, "#fff4c5", 58),
        t.restore());
    (C(t, "香 港   •   首 映", 380, 54, 30, "#ffc078", 271, 700, Q0),
      (t.shadowBlur = 14),
      (t.shadowColor = "#ff8b48"),
      C(t, "霓 虹 夜 映", 380, 128, 91, "#fff1bf", 444, 900, Q0),
      (t.shadowBlur = 0),
      C(t, "M I D N I G H T    S H O W", 380, 210, 27, a, 396, 700, "Georgia"));
  });
}
function Kl(i) {
  i.add("boarding", 534, 106, (t, e, s) => {
    (k(t, 0, 0, e, s, 0, "#e9dfbf"),
      k(t, 5, 5, e - 10, s - 10, 0, "#0d4a43"),
      C(t, "往 中 環", 208, 54, 57, "#ffefc4", 216, 800, Q0),
      C(t, "CENTRAL", 420, 55, 33, "#ffdf95", 173, 700, "Georgia"),
      C(t, "★", 54, 54, 55, "#ffdc7b", 67));
  });
}
function Xl(i) {
  i.add("flowers", 510, 158, (t, e, s) => {
    (k(t, 0, 0, e, s, 24, "#ffc098"),
      k(t, 4, 4, e - 8, s - 8, 21, "#153e3a"),
      (t.lineWidth = 2),
      (t.strokeStyle = "#f3c897"),
      t.beginPath(),
      t.roundRect(11, 11, e - 22, s - 22, 16),
      t.stroke());
    for (const o of [-1, 1]) {
      (t.save(), t.translate(255 + o * 179, 72), t.rotate(0.3 * o));
      for (let a = 0; a < 5; a++)
        (t.rotate($ / 5),
          (t.fillStyle = a % 2 ? "#ff9d9c" : "#ffccc6"),
          t.fill(
            new Path2D("M0 -6 Q-28 -29 -10 -37 Q11 -49 14 -32 Q17 -25 0 -6"),
          ));
      (k(t, -7, -7, 14, 14, 7, "#ffd67e"), t.restore());
    }
    (C(t, "花  墟", 255, 63, 85, "#ffe9ca", 216, 800, Q0),
      C(
        t,
        "F L O W E R    M A R K E T",
        255,
        126,
        20,
        "#ffba8f",
        294,
        700,
        "Georgia",
      ));
  });
}
function pa(i, t, e, s, o, a, n) {
  (i.save(), i.translate(t, e), i.rotate(n), (i.fillStyle = o));
  for (let r = 0; r < 5; r++)
    (i.rotate($ / 5),
      i.beginPath(),
      i.ellipse(0, -s * 0.59, s * 0.448, s * 0.61, 0, 0, $),
      i.fill());
  i.fillStyle = a;
  for (let r = 0; r < 5; r++)
    (i.rotate($ / 5),
      i.beginPath(),
      i.ellipse(s * 0.11, -s * 0.59, s * 0.19, s * 0.47, 0.28, 0, $),
      i.fill());
  (k(i, -s * 0.22, -s * 0.22, s * 0.44, s * 0.44, s * 0.22, "#ffdd65"),
    i.restore());
}
function Jl(i) {
  for (const t of [0, 1])
    i.add("bouquet" + t, 250, 211, (e) => {
      const s = Ct(520 + 304 * t),
        o = t
          ? [
              ["#ba324b", "#ff9891"],
              ["#ff893d", "#ffcb76"],
              ["#e99579", "#fff3c0"],
            ]
          : [
              ["#a22b5b", "#ff9ebe"],
              ["#f0889a", "#ffe0d6"],
              ["#a478ba", "#eec6ff"],
            ],
        a = Array.from({ length: 34 }, () => {
          const n = 32 + s() * 186,
            r = 24 + s() * 93 + Math.abs(125 - n) * 0.442;
          return { x: n, y: r, t: s() * $ };
        }).sort((n, r) => n.y - r.y);
      for (const { x: n, y: r } of a) {
        ((e.strokeStyle = "#387554"),
          (e.lineWidth = 3),
          e.beginPath(),
          e.moveTo(125, 209),
          e.lineTo(n, r),
          e.stroke());
        for (let l = 0; l < 5; l++) {
          const c = l * 0.128 + s() * 0.26;
          (e.save(),
            e.translate(n + (125 - n) * c, r + (209 - r) * c),
            e.rotate(-0.88 + s() * 0.61 + (l % 2) * 1.546),
            (e.fillStyle = ["#163535", "#1f5946", "#467c52", "#6e9758"][
              Math.floor(s() * 4)
            ]),
            e.beginPath(),
            e.ellipse(0, -15, 6 + s() * 4, 20 + s() * 14, 0, 0, $),
            e.fill(),
            e.restore());
        }
      }
      for (const { x: n, y: r, t: l } of a) {
        const [c, h] = o[Math.floor(s() * 3)];
        (pa(e, n, r, 6 + s() * 13, c, h, l),
          s() > 0.55 && pa(e, n + 7, r + 14, 5, "#ffdcaa", "#fffad0", l));
      }
    });
}
function t2(i) {
  i.add("dial", 208, 208, (t) => {
    t.translate(104, 104);
    const e = t.createRadialGradient(0, 0, 8, 0, 0, 102);
    (e.addColorStop(0, "#fff1cd"),
      e.addColorStop(0.79, "#ffdb91"),
      e.addColorStop(1, "#bc603c"),
      k(t, -104, -104, 208, 208, 104, e));
    for (let s = 0; s < 60; s++) {
      t.rotate($ / 60);
      const o = s % 5 === 0,
        a = o ? 7 : 2.5;
      k(t, -a * 0.5, -94, a, o ? 18 : 7, 1, "#361e23");
    }
    for (const [s, o, a] of [
      [($ * 10) / 12, 51, 10],
      [($ * 2) / 12, 71, 6],
    ])
      (t.save(),
        t.rotate(s),
        k(t, -a * 0.5, -o, a, o + 13, 3, "#2b1921"),
        t.restore());
    k(t, -8, -8, 16, 16, 8, "#582b21");
  });
  for (const t of [0, 1])
    i.add("direction" + t, 146, 211, (e, s, o) => {
      (k(e, 0, 0, s, o, 5, t ? "#104545" : "#203858"),
        k(e, 6, 6, s - 12, o - 12, 3, "#dacad1"),
        k(e, 10, 10, s - 20, o - 20, 1, "#112637"),
        (e.strokeStyle = "#f3c974"),
        (e.lineWidth = 11),
        e.stroke(new Path2D("M40 101 L104 37 V88 M104 37 H52")),
        C(e, t ? "車站入口" : "行人天橋", 73, 141, 29, "#fff2d5", 110),
        C(
          e,
          t ? "STATION" : "FOOTBRIDGE",
          73,
          177,
          16,
          "#ffe4bc",
          109,
          700,
          "Arial",
        ));
    });
}
const Do = 11408937,
  hs = 6362161,
  fs = 8858151,
  Zs = 1279097,
  ua = 1462870,
  as = 1254974,
  D0 = _(16760135, 1.94),
  Ks = _(16745008, 2.6),
  ye = 14985532,
  $0 = 4413562,
  e2 = 546423,
  Ho = _(7334655, 2.45);
function s2() {
  const i = new J0(1536, 1.64, !0, 1024);
  (i.add("temple", 742, 274, (t, e, s) => {
    (k(t, 0, 0, e, s, 0, "#341429"),
      k(t, 10, 10, e - 20, s - 20, 4, "#c77625"),
      k(t, 16, 16, e - 32, s - 32, 4, "#4d1021"));
    const o = t.createRadialGradient(
      e * 0.5,
      s * 0.44,
      54,
      e * 0.5,
      s * 0.5,
      390,
    );
    (o.addColorStop(0, "#bb221a"),
      o.addColorStop(0.74, "#981120"),
      o.addColorStop(1, "#611428"),
      k(t, 24, 23, e - 48, s - 46, 4, o));
    for (const a of [-1, 1])
      for (const n of [-1, 1])
        (t.save(),
          t.translate(a < 0 ? 30 : e - 30, n < 0 ? 30 : s - 30),
          t.scale(-a, -n),
          (t.lineWidth = 5),
          (t.strokeStyle = "#ffaf38"),
          t.stroke(
            new Path2D(
              "M0 66 V28 H28 V0 H91 M0 0 H14 V14 H0 V0 M33 14 H61 V27 H45 V50 H31 V36 H10",
            ),
          ),
          t.restore());
    (t.save(),
      (t.shadowColor = "#5e0d15"),
      (t.shadowOffsetY = 8),
      (t.shadowBlur = 3),
      C(
        t,
        "廟 街",
        e * 0.5,
        108,
        160,
        "#ffe491",
        445,
        900,
        '"STKaiti","KaiTi","Microsoft JhengHei",serif',
      ),
      C(t, "T E M P L E    S T R E E T", e * 0.5, 211, 37, "#ffde8d", 492),
      t.restore());
    for (const a of [92, e - 92]) {
      (t.translate(a, 126), (t.lineWidth = 5), (t.strokeStyle = "#f7b24c"));
      for (let n = 0; n < 5; n++)
        (t.stroke(new Path2D("M0 -5 C-37 -44 38 -44 0 -5")),
          t.rotate(Math.PI * 0.4));
      t.translate(-a, -126);
    }
  }),
    Zl(i),
    i.add("border", 964, 108, (t, e, s) => {
      (k(t, 0, 0, e, s, 0, "#5d131d"), k(t, 0, 7, e, s - 14, 0, "#a9151d"));
      for (let o = 0; o < 12; o++)
        (t.save(),
          t.translate(o * 80, 1),
          (t.lineWidth = 6),
          (t.strokeStyle = "#ffb942"),
          t.stroke(new Path2D("M-4 12 H69 V75 H31 V43 H51 M14 31 V94 H95")),
          t.restore());
    }),
    Kl(i),
    i.add("windows", 1008, 158, (t, e, s) => {
      const o = t.createLinearGradient(0, 0, 0, s);
      (o.addColorStop(0, "#141942"),
        o.addColorStop(0.225, "#9bd5dc"),
        o.addColorStop(0.35, "#7d8fae"),
        o.addColorStop(1, "#173969"),
        (t.fillStyle = o),
        t.fillRect(0, 0, e, s));
      const a = Ct(7129);
      for (let n = 0; n < 16; n++) {
        const r = 67 * n + 29 * a(),
          l = 0.85 + 0.21 * a(),
          c = ["#212042", "#1f3353", "#291b39", "#6e253f", "#645370"][n % 5];
        (t.save(),
          t.translate(r, 159),
          t.scale(l, l),
          k(t, -11, -105, 21, 27, 10, "#211d36"),
          k(t, -16, -80, 32, 61, 11, c),
          k(t, -23, -67, 17, 42, 8, c),
          k(t, -12, -45, 9, 48, 3, "#211d36"),
          k(t, 0, -45, 10, 52, 3, "#211d36"),
          t.restore());
      }
      for (let n = 0; n < 18; n++) {
        ((t.fillStyle = "#bbffff28"), t.beginPath());
        const r = n * 72;
        (t.moveTo(r, 0),
          t.lineTo(r + 14, 0),
          t.lineTo(r - 37, s),
          t.lineTo(r - 49, s),
          t.fill());
      }
    }),
    Xl(i));
  for (const [t, e, s, o] of [
    ["0", "旺 角", "Mong Kok", "A1"],
    ["1", "佐 敦", "Jordan", "B2"],
  ])
    (i.add("subway" + t, 806, 174, (a, n, r) => {
      (k(a, 0, 0, n, r, 0, "#102237"),
        k(a, 4, 5, n - 8, r - 10, 8, "#b6dfd9"),
        k(a, 10, 10, n - 20, r - 20, 6, "#123347"),
        k(a, 29, 25, 154, 124, 15, t === "0" ? "#ad1931" : "#06756c"),
        C(a, o, 103, 92, 82, "#fffedb", 138),
        C(a, e, 332, 89, 81, "#fffbed", 214),
        C(a, s, 571, 93, 54, "#f4fffb", 211),
        (a.lineWidth = 14),
        (a.strokeStyle = "#fcfce4"),
        a.stroke(new Path2D("M702 116 L763 54 V112 M763 54 H706")));
    }),
      i.add("area" + t, 146, 211, (a, n, r) => {
        const l = t === "0" ? "#93203e" : "#085c5d";
        (k(a, 0, 0, n, r, 4, "#22344a"),
          k(a, 5, 5, n - 10, r - 10, 2, "#adb7b5"),
          k(a, 6, 6, n - 12, 42, 0, l),
          C(a, e, 73, 27, 28, "#ffedd1", 120),
          a.save(),
          a.beginPath(),
          a.rect(10, 51, 126, 121),
          a.clip(),
          a.translate(74, 115),
          a.rotate(t === "0" ? -0.251 : 0.328));
        for (let c = -6; c < 7; c++)
          for (let h = -3; h < 3; h++) {
            const f = (c + 12 * h + 20) % 7 === 0;
            k(
              a,
              h * 33 + 2,
              c * 14 + 1.5,
              30,
              11,
              1.5,
              f ? "#649674" : "#7b827e",
            );
          }
        (k(a, -5, -124, 10, 240, 0, "#e0ae61"),
          k(a, -114, -3, 240, 6, 0, "#eed8ac"),
          k(a, -2, -86, 4, 104, 0, l));
        for (let c = -3; c <= 1; c++) k(a, -4, 27 * c - 5, 8, 8, 4, "#eee7d3");
        (k(a, -10, -10, 20, 20, 10, l),
          k(a, -4, -4, 8, 8, 4, "#ffecd2"),
          a.restore(),
          k(a, 5, 173, n - 10, 34, 0, "#20334a"),
          C(a, o + "  ↗", 72, 189, 25, "#eee1c8", 105));
      }),
      t === "0" ? Jl(i) : t2(i));
  return i;
}
function ma(i, t, e, s, o, a, n = !1) {
  const r = n ? 10 : 37;
  for (const l of [-1, 1]) {
    const c = (d, u) => {
        const p = d ** 6;
        return [
          t + s * d * (0.91 + 0.09 * u),
          e + a * ((1 - u) ** 1.67 + p * (0.42 + 0.22 * u)),
          l * o * u * (1 + 0.156 * p),
        ];
      },
      h = (d, u) => c(d * 2 - 1, u);
    (H(i, lt(r * 2, 6, h, l > 0), Zs),
      H(
        i,
        lt(
          r,
          4,
          (d, u) => {
            const [p, m, v] = h(d, u);
            return [p, m - 0.117, v];
          },
          l < 0,
        ),
        hs,
      ));
    for (let d = 0; d <= r; d++) {
      const u = (2 * d) / r - 1,
        p = c(u, 1);
      (I(i, d % 2 ? ua : 2657922, [c(u, 0), c(u, 0.47), p], 0.054, 5, 5),
        V(
          i,
          d % 2 ? ye : D0,
          p[0],
          p[1] - 0.026,
          p[2],
          0.064,
          0.064,
          0.061,
          !0,
        ));
    }
    const f = Array.from({ length: 17 }, (d, u) => c(u * 0.125 - 1, 1));
    (I(
      i,
      fs,
      f.map(([d, u, p]) => [d, u - 0.132, p]),
      0.103,
      30,
      6,
    ),
      I(
        i,
        Ks,
        f.map(([d, u, p]) => [d, u - 0.195, p + l * 0.062]),
        0.027,
        30,
        5,
      ));
  }
  (b(i, ua, t, e + a, 0.01, s * 1.61, 0.153, 0.195),
    b(i, ye, t, e + a + 0.084, 0.01, s * 1.568, 0.055, 0.212));
  for (const l of [-1, 1]) {
    const c = t + s * l;
    (I(
      i,
      ye,
      [
        [t + l * s * 0.711, e + a, 0],
        [t + l * s * 0.858, e + 1.14 * a, 0],
        [c, e + 1.679 * a, 0],
        [c - 0.019 * l, e + 2.041 * a, 0.02],
      ],
      0.071,
      9,
      6,
    ),
      V(i, D0, c, e + 1.97 * a, 0, 0.094, 0.128, 0.094, !0));
    for (const h of [-1, 1]) {
      const f = [c, e + 0.68 * a, h * o * 1.171];
      I(
        i,
        ye,
        [
          [t + 0.885 * s * l, e + 1.36 * a, 0],
          f,
          [c + 0.17 * l, e + 1.061 * a, h * o * 1.204],
        ],
        0.069,
        8,
      );
    }
  }
}
function o2(i) {
  const t = new X(),
    e = at(t);
  e.name = "Span";
  for (const s of [-1, 1]) {
    const o = s * 5.82;
    (Xe(t, 2.169, 2.134, 0.872).position.set(o, 0.11, 0),
      b(t, 4998229, o, 0.465, 0, 1.058, 0.93, 1.22, 0.086),
      b(t, 9717054, o, 0.96, 0, 1.092, 0.231, 1.16, 0.041),
      P(t, 6373709, o, 1.194, 0, 0.448, 0.288, 10, 0.539),
      P(t, Do, o, 4.86, 0, 0.301, 7.33, 14, 0.39),
      P(t, hs, o, 1.42, 0, 0.419, 0.247, 14));
    for (const l of [1.54, 1.714, 6.891, 7.113, 7.492, 8.159])
      P(t, l > 7.5 ? Ks : ye, o, l, 0, l < 2 ? 0.412 : 0.37, 0.093, 14);
    const n = o - 0.187 * s;
    P(t, Ks, n, 4.313, 0.299, 0.033, 5.046, 6);
    for (let l = 0; l < 4; l++)
      (b(
        e,
        l % 2 === 0 ? fs : Zs,
        o,
        7.357 + l * 0.247,
        0,
        1.134 + l * 0.52,
        0.223,
        0.829 + 0.21 * l,
      ),
        b(
          e,
          l % 2 === 0 ? ye : D0,
          o,
          7.477 + l * 0.247,
          0,
          1.241 + l * 0.54,
          0.055,
          0.831 + 0.21 * l,
        ));
    for (let l = 0; l < 6; l++) {
      const c = o - s * (l * 0.397 + 0.15),
        h = 7.087 + 0.234 * l - 0.018 * l * l;
      (b(e, Do, c, (h + 8.48) * 0.5, 0.09, 0.177, 8.48 - h, 0.231),
        b(e, ye, c, h, 0.09, 0.316, 0.122, 0.319));
    }
    const r = [
      [o, 6.883, 0.22],
      [o - 0.634 * s, 7.253, 0.28],
      [o - 1.623 * s, 7.553, 0.28],
      [o - 2.442 * s, 8.311, 0.22],
    ];
    (I(e, fs, r, 0.145, 13),
      I(
        e,
        D0,
        r.map(([l, c, h]) => [l, c, h + 0.14]),
        0.034,
        13,
        5,
      ),
      b(e, hs, o, 9.16, 0, 3.824, 0.635, 0.902),
      b(e, ye, o, 9.363, 0, 4.275, 0.145, 1.049),
      ma(e, o, 9.696, 2.412, 1.148, 0.677, !0));
    for (let l = 0; l < 2; l++) {
      const c = s * (4.138 + l * 0.988);
      (P(e, ye, c, 7.692, 1.127, 0.024, 0.86, 6),
        po(e, c, 7.013 + l * 0.154, 1.129));
    }
    for (let l = 0; l < 2; l++) {
      const c = s * (2.41 + 0.944 * l);
      (b(e, Zs, c, 9.699, 0, 0.289, 2.694, 0.637),
        b(e, D0, c, 9.789, 0.387, 0.044, 2.479, 0.072),
        P(e, hs, c, 10.717, 0, 0.311, 0.432, 8, 0.195),
        P(e, ye, c, 10.488, 0, 0.25, 0.046, 8));
    }
  }
  (b(e, hs, 0, 8.626, 0, 13.11, 0.896, 1.52),
    b(e, fs, 0, 9.047, 0, 13.377, 0.207, 1.816));
  for (const s of [-1, 1]) {
    for (const o of [8.226, 8.944])
      b(e, D0, 0, o, s * 0.793, 13.268, 0.054, 0.085);
    for (const o of [-1, 1])
      i.stamp(
        e,
        "border",
        o * 3.18,
        8.563,
        s * 0.767,
        6.34,
        0.536,
        s > 0 ? 0 : Math.PI,
      );
    b(e, Ks, 0, 8.142, s * 0.406, 10.897, 0.047, 0.123);
  }
  b(e, Zs, 0, 10.604, 0, 8.276, 0.158, 1.928);
  for (let s = -10; s <= 10; s++)
    b(e, s % 2 ? ye : Do, 0.38 * s, 10.739, 0, 0.182, 0.318, 2.062);
  (ma(e, 0, 11.083, 4.86, 1.546, 1.138),
    b(e, fs, 0, 9.829, 0, 5.264, 2.122, 2.071, 0.126));
  for (const s of [-1, 1])
    (i.stamp(
      e,
      "temple",
      0,
      9.828,
      s * 1.049,
      5.149,
      1.96,
      s > 0 ? 0 : Math.PI,
    ),
      Pt(e, 0, 9.856, s * 1.186, 16756780, 3.331, 0.214, 1.481));
  return (ut(e), ut(t));
}
function va(i, t) {
  const e = new X(),
    s = at(e);
  s.name = "Span";
  const o = t ? 1732457 : e2;
  for (const a of [-1, 1]) {
    const n = 5.988 * a;
    (b(e, $0, n, 4.774, 0, 0.657, 9.424, 1.382),
      Xe(e, 1.83, 3.06, 0.849).position.set(n, 0.11, 0),
      b(e, 5857893, n, 0.207, 0, 1.018, 0.264, 1.833, 0.044),
      b(e, 10329487, n, 0.359, 0, 0.974, 0.056, 1.792, 0.017),
      b(e, 3557971, n, 1.133, 0, 0.864, 1.571, 1.706, 0.066),
      b(e, $0, n, 1.809, 0, 0.903, 0.076, 1.746),
      b(e, 1516854, n, 1.105, 0.864, 0.729, 1.087, 0.073, 0.035),
      i.stamp(
        e,
        (a < 0 ? "area" : "direction") + t,
        n,
        1.105,
        0.903,
        0.678,
        1.006,
      ));
    for (let l = -1; l <= 1; l++)
      b(e, 2438205, n - 0.439 * a, 0.778 + 0.085 * l, 0, 0.025, 0.046, 0.842);
    for (const l of [-1, 1])
      b(e, 13538890, n - 0.436 * a, 1.612, l * 0.681, 0.021, 0.135, 0.28);
    (b(e, o, n, 2.149, 0, 0.908, 0.443, 1.706),
      b(e, as, n, 7.269, 0, 0.799, 4.241, 1.598));
    for (const l of [-1, 1])
      (b(e, $0, n + l * 0.26, 4.501, 0.712, 0.072, 5.184, 0.119),
        b(e, Ho, n, 4.179, l * 0.712, 0.078, 3.278, 0.055));
    b(s, $0, n - 0.77 * a, 8.911, 0, 2.721, 0.31, 1.112).rotation.z = -a * 0.66;
    for (const l of [-1, 1])
      (b(s, as, n, 10.336, l * 1.445, 3.253, 1.723, 0.147),
        i.stamp(
          s,
          "windows",
          n,
          10.393,
          l * 1.546,
          3.614,
          1.742,
          l > 0 ? 0 : Math.PI,
        ));
  }
  (b(s, as, 0, 9.676, 0, 18.611, 0.557, 3.438),
    b(s, o, 0, 9.989, 0, 18.451, 0.858, 3.571),
    b(s, $0, 0, 12.133, 0, 18.468, 0.242, 3.481));
  for (const a of [-1, 1]) {
    const n = a * 1.732;
    (b(s, Ho, 0, 9.524, n, 18.21, 0.034, 0.068),
      b(s, Ho, 0, 12.006, n, 18.371, 0.059, 0.074),
      b(s, $0, 0, 10.47, n, 18.456, 0.114, 0.136));
    for (const r of [-1, 1])
      i.stamp(
        s,
        "windows",
        r * 4.373,
        11.08,
        n * 0.661,
        8.714,
        1.787,
        a > 0 ? 0 : Math.PI,
      );
    for (let r = -7; r <= 7; r++) {
      const l = r * 1.188;
      (b(s, as, l, 11.21, n, 0.11, 1.642, 0.142),
        r < 7 &&
          (b(
            s,
            o,
            l + 0.587,
            11.21,
            n + 0.017,
            0.103,
            1.971,
            0.121,
          ).rotation.z = r % 2 ? 0.614 : -0.614));
    }
    (b(s, as, 0, 10.147, n * 1.067, 5.631, 1.297, 0.164),
      i.stamp(
        s,
        "subway" + t,
        0,
        10.147,
        a * 1.941,
        5.529,
        1.204,
        a > 0 ? 0 : Math.PI,
      ),
      b(s, _(16776140, 3.21), 0, 9.367, n * 0.51, 10.909, 0.055, 0.126));
    for (let r = -1; r <= 1; r++)
      Pt(s, r * 3.765, 9.274, n * 0.51, 7731967, 3.172, 0.228, 1.175);
  }
  return (ut(s), ut(e));
}
function i2() {
  const i = s2();
  return {
    station: va(i, 0),
    flowers: $l(i),
    cinema: El(i),
    temple: o2(i),
    river: Dl(),
    jordan: va(i, 1),
    beacon: Nl(),
    clock: Ul(i),
    pier: Bl(i),
    basket: Rl(i),
    premiere: ql(),
    flags: Fl(),
    lamp: _l(),
    cat: Yl(),
    mural: Vl(),
    screen: Hl(),
    crimson: da(-1),
    amber: da(1),
  };
}
const j1 = [
    {
      8: "basket",
      10: "basket",
      13: "basket",
      15: "basket",
      17: "premiere",
      19: "premiere",
      23: "premiere",
    },
    { 8: "flags", 10: "flags", 14: "flags", 16: "flags" },
    {
      1: "lamp",
      6: "lamp",
      10: "lamp",
      14: "lamp",
      17: "lamp",
      19: "cat",
      23: "lamp",
    },
  ],
  T1 = [
    { zone: 0, block: 20, slot: 5, id: "screen" },
    { zone: 1, block: 18, slot: 0, id: "crimson" },
    { zone: 1, block: 19, slot: 3, id: "amber" },
  ];
for (const { id: i, zone: t, block: e } of [...Ii, ...T1]) j1[t][e] = i;
const a2 = (i, t) => j1[i][t],
  n2 = "" + new URL("hk-windows-2d95j4Kb.webp", import.meta.url).href,
  r2 = "" + new URL("last-ferry-Ci455etS.webp", import.meta.url).href;
function l2(i, t, e, s, o, a, n) {
  (i.save(),
    (i.lineJoin = "round"),
    (i.lineWidth = o * 0.086),
    (i.font = "900 " + o + "px " + Ti),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    (i.shadowColor = n),
    (i.shadowBlur = o * 0.18),
    (i.strokeStyle = n),
    i.strokeText(t, e, s, a),
    i.strokeText(t, e, s, a),
    (i.shadowBlur = 0),
    (i.lineWidth = o * 0.024),
    (i.strokeStyle = "#fff3ec"),
    i.strokeText(t, e, s, a),
    (i.fillStyle = n),
    i.fillText(t, e, s, a),
    i.restore());
}
const pi = [
    ["#8c3025", "#eeddb6", "#d9b078"],
    ["#311f1b", "#ecc481", "#d65f31"],
    ["#155348", "#f8efcf", "#e7b158"],
    ["#bca78c", "#5a271f", "#7c2930"],
    ["#243d53", "#d1d9d6", "#bc994f"],
    ["#ccba91", "#7a2421", "#28362a"],
    ["#1a3c45", "#e6cba8", "#9cb9ad"],
    ["#314661", "#c8d2cb", "#dc8d54"],
    ["#862e22", "#ffeece", "#d9a759"],
    ["#282630", "#ecc988", "#c59763"],
    ["#146371", "#f6e3ab", "#ffb655"],
    ["#d6c8aa", "#862a24", "#53352d"],
    ["#381916", "#d7ae65", "#bb8456"],
    ["#592827", "#f6c459", "#e5ba68"],
    ["#32483d", "#ffdbb1", "#dca89b"],
    ["#112b35", "#e9d7ae", "#a5885f"],
    ["#79291b", "#ffdc86", "#c9854c"],
    ["#416c68", "#edecdb", "#c0ccaf"],
    ["#b59969", "#611e1b", "#752c24"],
    ["#503342", "#eddbc6", "#9f8b7c"],
    ["#344345", "#dfc3a3", "#9e7064"],
    ["#6b8254", "#ece3b8", "#d8cb92"],
    ["#b8b8ac", "#113e48", "#777c69"],
    ["#22222b", "#ebc67e", "#d29d52"],
  ],
  ui =
    '"STKaiti","KaiTi","Kaiti SC","Songti TC","PMingLiU","Microsoft JhengHei",serif',
  ba = (i) => ([0, 3, 5, 8, 10, 11, 12, 13].includes(i) ? ui : Ti);
function ga(i, t, e, s) {
  const [o, a, n] = pi[ps[s][2]];
  k(i, 0, 0, t, e, 0, o);
  const r = i.createLinearGradient(0, 0, 0, e);
  (r.addColorStop(0, "#140b1760"),
    r.addColorStop(0.15, "#1d0f171e"),
    r.addColorStop(0.57, "#ffffff02"),
    r.addColorStop(1, "#0e0c2025"),
    k(i, 0, 0, t, e, 0, r),
    s % 3 !== 1 &&
      ((i.strokeStyle = n),
      (i.lineWidth = s % 3 ? 1.25 : 2),
      i.strokeRect(7.5, 7.5, t - 15, e - 15)));
  for (const l of [4, t - 4])
    for (const c of [4, e - 4])
      ((i.fillStyle = "#0e1116a0"),
        i.fillRect(l - 1.1, c, 2.5, 2.52),
        (i.fillStyle = "#fff6e67a"),
        i.fillRect(l - 1.1, c - 1.1, 2.5, 1.28));
  return a;
}
const c2 = {
  0: "#ff7449",
  8: "#ffbd62",
  16: "#ff6e51",
  59: "#ff6276",
  40: "#5cdbc1",
};
function h2() {
  const i = new J0(2048, 0.93);
  i.material.side = xo;
  for (const t of cs[0]) {
    const [e, s, o] = ps[t];
    i.add("v" + t, 160, 556, (a, n, r) => {
      const l = n / 2,
        c = Math.min(112, 456 / e.length),
        h = c2[t];
      if (h) {
        (k(a, 0, 0, n, r, 0, t === 40 ? "#111f32" : "#311426"),
          (a.shadowBlur = 8),
          (a.shadowColor = h),
          (a.strokeStyle = h),
          (a.lineWidth = 4.2),
          a.beginPath(),
          a.roundRect(9, 8, n - 18, r - 16, t === 8 ? 54 : 7),
          a.stroke(),
          (a.shadowBlur = 0));
        for (const [f, d] of [...e].entries())
          l2(a, d, l, 253 + (f - (e.length - 1) * 0.5) * c, c * 0.865, 118, h);
        C(
          a,
          t === 8 ? "✦" : s.split(" ")[0],
          l,
          505,
          t === 8 ? 40 : 24,
          "#ffe5a1",
          118,
        );
      } else {
        const f = ga(a, n, r, t);
        for (const [d, u] of [...e].entries())
          C(
            a,
            u,
            l,
            244 + (d - (e.length - 1) * 0.5) * c,
            c * 0.88,
            f,
            117,
            800,
            ba(o),
          );
        (k(a, 24, 477, n - 48, 2, 0, pi[o][2]),
          C(a, s.split(" ")[0], l, 509, 24, f, 119, 600));
      }
    });
  }
  for (const [t, [e, s, o]] of ps.entries())
    cs[0].includes(t) ||
      i.add("h" + t, 400, 101, (a) => {
        a.scale(400 / 470, 101 / 128);
        const n = ga(a, 470, 128, t),
          [r, , l] = pi[o],
          c = ba(o),
          h = (t + o * 3) % 7;
        if (h === 0 || h === 3) {
          const f = h === 3;
          k(a, 19, 19, 89, 89, f ? 46 : 5, l);
          const d = f ? s[0] : e[0];
          (C(a, d, 63.5, 65, f ? 72 : 58, r, 70, 900, f ? "Georgia" : ui),
            C(a, e, 284, 48, 56, n, 320, 800, c),
            C(a, s, 284, 94, 23, n, 302, 600, "Arial"));
        } else if (h === 2) {
          const f = s.split(" "),
            d = f.pop();
          (k(a, 277, 16, 175, 96, 3, l),
            C(a, e, 144, 67, 64, n, 232, 800, c),
            f.length && C(a, f.join(" "), 364, 46, 29, r, 155, 700, "Arial"),
            C(a, d, 364, f.length ? 82 : 67, 37, r, 151, 900, "Arial"));
        } else if (h === 4) {
          for (const [f, d] of [...e].entries()) {
            const u = 407 / e.length,
              p = 31.5 + u * (f + 0.5);
            (k(a, p - u * 0.45, 17, u * 0.9, 68, 4, f % 2 ? l : n),
              C(a, d, p, 52, 59, r, u * 0.76, 800, c));
          }
          C(a, s, 235, 103, 20, n, 360, 700, "Georgia");
        } else {
          const f = [...e].join(" ");
          ((a.shadowColor = "#100c1773"),
            (a.shadowOffsetY = 2.7),
            C(a, f, 235, 51, 68, n, 418, 800, c),
            (a.shadowOffsetY = 0));
          const d = [...s].join(" ");
          for (const u of [29, 381]) k(a, u, 97, 60, 1.5, 0, l);
          C(a, d, 235, 98, 20, n, 274, 600, "Georgia");
        }
      });
  for (const t of [...cs[0], ...cs[1]])
    i.add("f" + t, 248, 50, (e, s, o) => {
      const a = t % 4 === 1,
        n = t % 2 === 0,
        r = a ? "#c4b89d" : n ? "#392422" : "#182c2a",
        l = a ? "#632e27" : n ? "#eac382" : "#d0cca9";
      if ((k(e, 0, 0, s, o, 0, r), !a))
        for (let c = 0; c < s; c += n ? 10 : 18)
          (k(e, c, 0, 1.3, o, 0, "#120c1699"),
            k(e, c + 1.4, 0, 1, o, 0, "#ffd49335"));
      for (const c of [4, 45]) k(e, 6, c, s - 12, 1, 0, l);
      ((e.shadowColor = "#0c090e"),
        (e.shadowOffsetY = a ? 0 : 1.6),
        C(e, ps[t][3], s / 2, o / 2, 24, l, s - 35, 600, ui));
      for (const c of [12, s - 12]) k(e, c - 2, o / 2 - 2, 4, 4, 2, l);
    });
  return i;
}
function f2() {
  const i = new J0(1744, 0.511, !1, 1520);
  i.material.side = xo;
  for (let t = 0; t < 4; t++)
    i.add("flats" + t, 428, 952, (e, s, o) => {
      const a = Ct(t * 108 + 67),
        n = ["#41464b", "#364a4f", "#37404b", "#4c4243"][t];
      k(e, 0, 0, s, o, 0, n);
      for (let r = 0; r < o; r += 136) {
        ((e.fillStyle = "#0a1123a9"),
          e.fillRect(0, r, s, 9),
          (e.fillStyle = "#dbb7ba70"),
          e.fillRect(0, r + 10, s, 5));
        for (let l = 0; l < s; l += 107) {
          const c = [
            "#15232d",
            "#12212b",
            "#273034",
            "#29363b",
            "#ce995c",
            "#1a2530",
            "#606e72",
            "#141e29",
            "#a6b9a5",
            "#242b33",
            "#182533",
            "#141e2d",
          ][Math.floor(a() * 12)];
          (k(e, l + 7, r + 24, 92, 93, 3, "#1c1f32"),
            k(e, l + 10, r + 28, 86, 84, 1, c),
            k(e, l + 12, r + 31, 81, 12, 1, "#11122655"));
          for (const h of [35, 68]) k(e, l + h, r + 24, 4, 88, 1, "#24283d");
          if (
            (k(e, l + 9, r + 54, 89, 6, 1, "#1d2337"),
            a() > 0.56 && k(e, l + 11, r + 55, 82 * a(), 51, 1, "#171c37a3"),
            a() > 0.49)
          ) {
            (k(e, l + 48, r + 92, 55, 36, 3, "#363448"),
              k(e, l + 48, r + 90, 52, 32, 2, "#a2a2a3"),
              k(e, l + 52, r + 93, 27, 27, 11, "#4c5968"));
            for (let h = 0; h < 5; h++)
              k(e, l + 81, r + 95 + h * 4, 12, 2, 0, "#4b4257");
          }
        }
        if (t % 2) {
          for (let l = 0; l < 28; l++)
            k(e, l * 16, r + 98, 3, 38, 0, "#1b1d33");
          k(e, 0, r + 97, s, 5, 0, "#1b1d33");
        }
      }
      for (let r = 0; r < 12e3; r++)
        ((e.fillStyle = a() > 0.5 ? "#dcd0a210" : "#0708260f"),
          e.fillRect(a() * s, a() * o, 1 + a() * 3, 1 + a() * 4));
    });
  for (let t = 0; t < 3; t++)
    i.add("lobby" + t, 286, 551, (e, s, o) => {
      const a = Ct(833 + t * 71);
      k(e, 0, 0, s, o, 0, ["#54686b", "#706557", "#796c69"][t]);
      for (let n = 0; n < s; n += 14)
        for (let r = 0; r < o; r += 21)
          k(e, n, r, 12, 19, 1, a() > 0.48 ? "#b8dfbe34" : "#30242624");
      (k(e, 18, 96, 249, 459, 0, "#171c23"),
        k(e, 27, 103, 233, 451, 0, "#344446"));
      for (let n = 0; n < 6; n++)
        k(e, 31, 119 + 62 * n, 225, 47, 0, n % 2 ? "#383f42" : "#364343");
      for (let n = 0; n < 15; n++) {
        const r = 28 + n * 15.5;
        (k(e, r, 105, 6, 446, 0, "#9b9f91"),
          k(e, r + 5, 105, 2, 446, 0, "#252937"));
      }
      for (const n of [109, 171, 405, 539]) k(e, 27, n, 233, 6, 1, "#9b9f8c");
      (k(e, 136, 107, 14, 444, 0, "#a09b88"),
        k(e, 118, 276, 48, 66, 2, "#444945"),
        k(e, 135, 296, 8, 14, 4, "#eec27a"),
        k(e, 4, 222, 74, 153, 0, "#464847"));
      for (let n = 0; n < 6; n++)
        for (let r = 0; r < 2; r++) {
          const l = 8 + r * 34,
            c = 225 + 25 * n;
          (k(e, l, c, 32, 22, 1, "#858378"),
            k(e, l + 4, c + 5, 24, 4, 1, "#332a25"),
            k(e, l + 4, c + 11, 14, 8, 0, a() > 0.32 ? "#d3cec0" : "#ad5446"));
        }
      (k(e, 15, 12, 256, 62, 2, "#162128"),
        k(e, 56, 88, 173, 9, 3, t === 1 ? "#ede3c0" : "#b6dccf"));
    });
  return i;
}
const mi = new Wt({ color: new gt(0.84, 0.82, 0.795) }),
  d2 = Promise.all([new o0().loadAsync(n2), new An().loadAsync(r2)]).then(
    ([i, t]) => (
      (i.colorSpace = We),
      (i.anisotropy = 8),
      (mi.map = i),
      (mi.needsUpdate = !0),
      t
    ),
  ),
  p2 = ps.map((i, t) => {
    const e = Math.floor(t / 8),
      s = (e % 3) * 2 + (t % 2),
      o = Math.floor(e / 3) * 4 + Math.floor((t % 8) / 2),
      a = (s + 0.017) / 6,
      n = (s + 0.983) / 6,
      r = 1 - (o + 0.034) / 12,
      l = 1 - (o + 0.966) / 12;
    return new Float32Array([a, r, n, r, a, l, n, l]);
  });
function Es(i, [t, e, s, o, a, n = 0]) {
  const r = o * 0.5 * Math.cos(n),
    l = o * 0.5 * Math.sin(n);
  return {
    getUV: i,
    corners: new Float32Array([
      t - r,
      e + a * 0.5,
      s + l,
      t + r,
      e + a * 0.5,
      s - l,
      t - r,
      e - a * 0.5,
      s + l,
      t + r,
      e - a * 0.5,
      s - l,
    ]),
  };
}
class u2 {
  constructor(t, e) {
    ((this.signs = t), (this.estate = e));
  }
  boards = [];
  street = [];
  panes = [];
  roofs = [];
  board(t, e, ...s) {
    this.boards.push(Es((o) => this.signs.uv(t + li(o, e)), s));
  }
  picture(t, ...e) {
    this.street.push(Es((s) => this.estate.uv(t(s)), e));
  }
  skyline(t, ...e) {
    this.roofs.push(Es((s) => this.estate.uv(t(s)), e));
  }
  window(t, ...e) {
    this.panes.push(Es((s) => p2[li(s, t)], e));
  }
}
class ya {
  node;
  positions;
  uvs;
  count = 0;
  constructor(t, e, s, o) {
    const a = new Me();
    ((this.positions = new De(new Float32Array(s * 12), 3).setUsage(Nt)),
      (this.uvs = new De(new Float32Array(s * 8), 2).setUsage(Nt)),
      a.setAttribute("position", this.positions),
      a.setAttribute("uv", this.uvs));
    const n = [];
    for (let r = 0; r < s * 4; r += 4)
      n.push(r, r + 2, r + 1, r + 2, r + 3, r + 1);
    (a.setIndex(n),
      (this.node = H(t, a, e)),
      this.node.layers.set(o),
      (this.node.renderOrder = -1),
      (this.node.frustumCulled = !1));
  }
  add(t, e, s) {
    const o = this.positions.array;
    for (const { corners: a, getUV: n } of t) {
      const r = 12 * this.count;
      o.set(a, r);
      for (let l = r + 2; l < r + 12; l += 3) o[l] += s;
      this.uvs.array.set(n(e), 8 * this.count++);
    }
  }
  show() {
    const t = this.count;
    ((this.node.visible = t > 0),
      t &&
        (this.node.geometry.setDrawRange(0, t * 6),
        (this.positions.needsUpdate = this.uvs.needsUpdate = !0),
        (this.count = 0)));
  }
}
class m2 {
  root;
  sheets = [];
  origin = 0;
  constructor(t, e, s, o, a) {
    this.root = at(t);
    const n = { boards: e.material, street: s.material, panes: mi };
    for (const r of ["boards", "street", "panes"]) {
      const l =
          a *
          Math.max(
            ...o.map(
              (h) => h[r].length + (r === "street" ? h.roofs.length : 0),
            ),
          ),
        c = n[r];
      this.sheets.push({
        key: r,
        near: new ya(this.root, c, l, 0),
        far: new ya(this.root, c, l, 1),
      });
    }
  }
  update(t, e, s, o) {
    if (e) {
      this.origin = Math.floor(t / Tt);
      for (const { key: a, near: n, far: r } of this.sheets) {
        for (const l of s)
          if (l.root.visible && l.line) {
            const c = l.reflect ? n : r,
              h = (this.origin - l.index) * Tt;
            (c.add(l.line[a], l.index, h),
              o && a === "street" && c.add(l.line.roofs, l.index, h));
          }
        (n.show(), r.show());
      }
    }
    this.root.position.z = t - (this.origin + 0.5) * Tt;
  }
}
function v2(i) {
  for (let t = 0; t < 2; t++)
    i.add("bough" + t, 400, 400, (e) => {
      const s = Ct(19941 + t * 553),
        o = t
          ? ["#0b2124", "#11312c", "#19453c", "#386347", "#6f8444"]
          : ["#091922", "#0b292d", "#113b36", "#255740", "#518049"],
        a = Array.from({ length: 34 }, (r, l) => {
          const c = l * 2.398,
            h = Math.sqrt(l / 34) * (0.76 + 0.24 * s());
          return {
            x: 198 + Math.cos(c) * h * 155,
            y: 207 + Math.sin(c) * h * 135,
            s: 0.82 + s() * 0.38,
          };
        }).sort((r, l) => r.y - l.y),
        n = new Path2D("M-12 0 Q-3 -11 15 -1 Q3 9 -12 0");
      for (const r of a)
        for (let l = 0; l < 59; l++) {
          const c = $ * s(),
            h = Math.sqrt(s()) * 51 * r.s,
            f = r.x + Math.sin(c) * h,
            d = r.y + Math.cos(c) * h * 0.73,
            u = (r.y - d) * 0.041 + (0.5 - r.y / 400) * 1.1 + 1.41 + s() * 1.27,
            p = Math.min(4, Math.max(0, Math.floor(u)));
          (e.save(), e.translate(f, d), e.rotate(-c + (s() - 0.5) * 1.38));
          const m = r.s * (0.53 + 0.54 * s());
          (e.scale(m, m),
            (e.fillStyle = o[p]),
            e.fill(n),
            p >= 3 &&
              l % 3 === 1 &&
              ((e.strokeStyle = t ? "#ddb9669c" : "#81afa57a"),
              (e.lineWidth = 1.8),
              e.beginPath(),
              e.moveTo(-9, 0),
              e.quadraticCurveTo(-3, -7, 12, -1),
              e.stroke()),
            e.restore());
        }
    });
}
function C1(i, t, e, s) {
  (b(i, 5658984, e, 0.355, s, 0.749, 0.466, 2.117, 0.044),
    b(i, 13473906, e, 0.565, s, 0.813, 0.096, 2.191),
    b(i, 1975333, e, 0.619, s, 0.692, 0.051, 2.042));
  for (let o = 0; o < 6; o++) {
    const a = s + o * 0.326 - 0.855,
      n = e + 0.122 * Math.cos(o * 7.63);
    (t.stamp(
      i,
      "bough" + (o % 2),
      n,
      0.709 + Math.sin(o * 3.8) * 0.092,
      a,
      0.853,
      0.721,
      o * 1.83,
    ),
      (t.stamp(
        i,
        "bough1",
        n,
        0.768,
        a,
        0.764,
        0.599,
        o * 1.83 + 1.46,
      ).rotation.x = 0.39));
  }
}
function b2(i, t, e, s, o) {
  const a = Math.sign(e),
    n = Ct(o * 67871 + 45708),
    r = 3.27 + n() * 0.87,
    l = 4799284,
    c = 3419947;
  b(i, 2369844, e, 0.114, s, 0.942, 0.051, 1.231);
  for (let h = 0; h < 7; h++)
    b(i, 5264224, e, 0.142, s + (h - 3) * 0.163, 0.856, 0.024, 0.073);
  (P(i, l, e, 0.396, s, 0.154, 0.51, 8, 0.306),
    V0(
      i,
      l,
      [
        [e, 0.17, s, 0.198],
        [e + 0.079, 0.874, s - 0.056, 0.146],
        [e - 0.065, 1.988, s + 0.105, 0.109],
        [e + 0.121, r * 0.71, s + 0.216, 0.085],
        [e - 0.071, r, s - 0.195, 0.029],
      ],
      [1, 0, 0],
      7,
      8,
    ));
  for (let h = 0; h < 7; h++) {
    const f = h * 2.398 + o,
      d = 0.66 + n() * 0.51,
      u = Math.sin(f) * d,
      p = Math.cos(f) * d,
      m = e + u * 0.76,
      v = r + (h % 3) * 0.321 + n() * 0.29,
      g = s + p * 1.31;
    (V0(
      i,
      h % 2 ? l : c,
      [
        [e - 0.041, 1.71 + h * 0.14, s + 0.117, 0.09 - h * 0.005],
        [e + u * 0.32, v - 0.875, s + p * 0.58, 0.055],
        [m, v - 0.259, g, 0.021],
      ],
      [1, 0, 0],
      5,
      4,
    ),
      h % 2 === 0 &&
        I(
          i,
          c,
          [
            [e + u * 0.32, v - 0.865, s + p * 0.58],
            [m - u, v - 0.143, s + p * 1.165],
          ],
          0.032,
          1,
          4,
        ));
    const y = 1.815 + 0.591 * n(),
      x = 1.33 + 0.547 * n();
    for (let S = 0; S < 2; S++) {
      const M = t.stamp(
        i,
        "bough" + ((h + S + o) % 3 === 0 ? 1 : 0),
        m,
        v + 0.15 * S,
        g,
        y,
        x,
        f + S * 1.53,
      );
      ((M.rotation.order = "YXZ"),
        (M.rotation.x = S ? -0.447 : 0.14),
        (M.rotation.z = n() * 0.66 - 0.333));
    }
  }
  for (let h = 0; h < 5; h++) {
    const f = e - a * (0.485 + 0.42 * n()),
      d = s + 0.691 + n() * 0.47;
    I(
      i,
      c,
      [
        [f, r - 0.035, d],
        [f + 0.026 * n(), r - 0.583 - 0.639 * n(), d - 0.05],
      ],
      0.011,
      1,
      3,
    );
  }
}
const g2 = [
  ["夜香港", "MIDNIGHT", "#294059", "#c7414b"],
  ["長洲", "ISLAND TIME", "#1c6c78", "#e5a556"],
  ["粵劇", "CANTONESE OPERA", "#771e24", "#d37a41"],
  ["留聲", "ON AIR", "#423047", "#6c889c"],
  ["藍花市", "IN BLOOM", "#172e55", "#537bb7"],
  ["星河", "OBSERVATORY", "#19354f", "#47998e"],
  ["唐樓", "OLD TOWN", "#6c3932", "#d05b40"],
  ["私房菜", "SUPPER CLUB", "#3c5340", "#c16343"],
  ["菲林", "ANALOG", "#76374c", "#455b7b"],
];
function y2(i) {
  const t = (e, s) => {
    i.add("print" + e, 142, 238, (o) => {
      (o.scale(0.6454545454545455, 0.6449864498644986), s(o, 220, 369));
    });
  };
  for (const [e, [s, o, a, n]] of g2.entries())
    t(e + 3, (r, l, c) => {
      const h = "#ffdc98";
      if (
        (k(r, 0, 0, l, c, 0, h),
        k(r, 6, 6, l - 12, c - 12, 2, a),
        C(r, s, 110, 64, 56, h, 168, 800),
        C(r, o, 110, 112, 18, "#fff0c8", 178, 600, "Georgia"),
        k(r, 19, 135, 182, 187, 91, n),
        r.save(),
        r.translate(110, 223),
        e === 4)
      ) {
        for (let f = 0; f < 6; f++)
          (r.rotate(Math.PI / 3),
            k(r, -20, 3, 40, 72, 23, f % 2 ? h : "#ffeac5"));
        k(r, -17, -17, 34, 34, 17, a);
      } else if (e === 2 || e === 5 || e === 8) {
        r.rotate(e === 5 ? 0.44 : -0.3);
        for (let f = 0; f < 7 + e; f++)
          (r.rotate($ / (7 + e)), k(r, -6, 23, 12, 51, f % 3 ? 5 : 0, h));
        k(r, -17, -17, 34, 34, 17, a);
      } else {
        k(r, -21, -71, 81, 82, 42, h);
        for (let f = 0; f < 6; f++) {
          const d = e === 1 ? 14 + f * 9 : (f % 3) * 17 - 25;
          k(r, -79 + f * 27, d, 24, 68 - d, 1, a);
          for (let u = 0; u < 3; u++)
            k(r, -74 + f * 27, d + 6 + u * 10, 12, 4, 1, h);
        }
        k(r, -80, 68, 162, 28, 0, a);
      }
      (r.restore(), C(r, "H K    /    0 " + (e + 1), 110, 337, 15, h, 166));
    });
  (t(0, (e, s, o) => {
    (k(e, 0, 0, s, o, 0, "#d6cba7"), k(e, 7, 7, s - 14, o - 14, 0, "#0c3843"));
    const a = "#efc57e";
    (C(e, "渡 海", 110, 49, 53, a, 168),
      C(e, "S T A R    P I E R", 110, 92, 17, "#ebedcf", 176),
      (e.fillStyle = a),
      e.beginPath(),
      e.arc(142, 167, 51, 0, $),
      e.fill());
    for (let n = 0; n < 9; n++) {
      const r = [126, 170, 144, 183, 161, 201, 187, 168, 148][n];
      k(e, n * 21 + 15, r, 21, 94, 0, "#18585d");
      for (let l = 0; l < 4; l++)
        k(e, n * 21 + 19, r + 6 + 12 * l, 5, 3, 0, "#c5dac4");
    }
    ((e.fillStyle = "#f3dfad"),
      e.fill(
        new Path2D(
          "M18 230 L201 230 L180 264 L37 264 Z M29 223 L34 200 H180 L189 223 Z M45 194 L53 174 H161 L169 194 Z",
        ),
      ));
    for (let n = 0; n < 9; n++)
      (k(e, 40 + 15.6 * n, 205, 10, 14, 1, "#124640"),
        n < 7 && k(e, 57 + 15.6 * n, 179, 9, 11, 0, "#16524b"));
    for (let n = 0; n < 3; n++)
      k(e, 21 + n * 17, 269 + n * 9, 178 - 34 * n, 3, 1, a);
    C(e, "尖沙咀 • 中環", 110, 323, 24, "#f6e0b4", 176);
  }),
    t(1, (e, s, o) => {
      (k(e, 0, 0, s, o, 0, "#dfad76"),
        k(e, 7, 7, s - 14, o - 14, 0, "#823739"),
        C(e, "黑 膠 之 夜", 110, 50, 38, "#eccb96", 183),
        C(e, "T H E   V I N Y L   C L U B", 110, 86, 13, "#f8e9c3", 179),
        (e.fillStyle = "#241a27"),
        e.beginPath(),
        e.arc(109, 199, 96, 0, $),
        e.fill());
      for (let a = 0; a < 12; a++)
        ((e.strokeStyle = a % 3 ? "#7e585968" : "#ce9e6d88"),
          (e.lineWidth = 1.5),
          e.beginPath(),
          e.arc(109, 199, 37 + a * 4.8, 0, $),
          e.stroke());
      ((e.fillStyle = "#e48e43"),
        e.beginPath(),
        e.arc(109, 199, 34, 0, $),
        e.fill(),
        k(e, 104, 194, 10, 10, 5, "#391127"),
        k(e, 188, 114, 7, 96, 3, "#ffe0b7"),
        (e.strokeStyle = "#f4d9b8"),
        (e.lineWidth = 6),
        e.beginPath(),
        e.moveTo(192, 207),
        e.lineTo(153, 249),
        e.stroke(),
        C(e, "33 ⅓  •  SIDE A", 110, 329, 22, "#f2d69e", 174));
    }),
    t(2, (e, s, o) => {
      (k(e, 0, 0, s, o, 0, "#112b2f"),
        k(e, 6, 6, s - 12, o - 12, 0, "#388063"),
        C(e, "冰涼一夏", 110, 58, 46, "#ffdf9c", 184));
      for (let a = 0; a < 11; a++)
        (e.save(),
          e.translate(110, 202),
          e.rotate(($ * a) / 11),
          k(e, -3, 82, 6, 18, 2, "#dacf90"),
          e.restore());
      ((e.fillStyle = "#efd8be"),
        e.fill(new Path2D("M49 140 H171 L155 277 H68 Z")),
        (e.fillStyle = "#aa5931"),
        e.fill(new Path2D("M56 148 H163 L148 267 H76 Z")),
        (e.fillStyle = "#dd9452"),
        e.fill(new Path2D("M62 155 L157 160 L145 257 L80 257 Z")));
      for (let a = 0; a < 3; a++)
        k(e, 70 + 29 * a, 154 + a * 9, 23, 22, 5, "#ffe8c3b4");
      (k(e, 43, 134, 134, 13, 5, "#f2dfbd"),
        k(e, 131, 97, 10, 39, 3, "#953c33"),
        C(e, "港 式 奶 茶", 110, 329, 27, "#f8e4bf", 181));
    }));
}
function w2(i) {
  i.add("drinks", 192, 351, (t, e, s) => {
    (k(t, 0, 0, e, s, 0, "#202630"),
      k(t, 5, 4, e - 10, s - 10, 0, "#74403a"),
      k(t, 12, 8, e - 24, 220, 2, "#c6c9aa"));
    for (let o = 0; o < 3; o++) {
      const a = 19 + o * 72;
      for (let n = 0; n < 6; n++) x2(t, 18 + n * 27, a, (n + 2 * o) % 7);
      k(t, 12, a + 48, e - 24, 7, 1, "#fcebb7");
      for (let n = 0; n < 6; n++)
        k(t, 20 + 27 * n, a + 58, 12, 4, 1, "#14233d");
    }
    (k(t, 127, 236, 53, 36, 3, "#1c2533"),
      k(t, 136, 242, 24, 8, 1, "#6ea697"),
      k(t, 138, 259, 34, 3, 0, "#d8c29a"),
      k(t, 18, 289, 158, 40, 4, "#1c2533"),
      k(t, 22, 294, 151, 17, 4, "#394452"),
      C(t, "冷 飲", 65, 255, 26, "#f9dec1", 78));
  });
}
function x2(i, t, e, s) {
  const o = [
    "#be4d35",
    "#357755",
    "#b6752c",
    "#e2b844",
    "#3763a7",
    "#bc5244",
    "#d7cbaa",
  ][s];
  (k(i, t, e + 8, 21, 39, 5, o),
    k(i, t + 5, e, 11, 12, 2, o),
    k(i, t + 3, e, 15, 5, 2, "#f5d295"),
    k(i, t, e + 17, 21, 17, 2, "#efddb3"),
    k(i, t + 3, e + 21, 14, 6, 3, o),
    k(i, t + 3, e + 10, 3, 31, 1, "#ffffff47"));
}
const ce = 4937078,
  Ge = 2635090,
  ee = 1316912,
  Qe = 10064280,
  uo = _(16765049, 2.98),
  I1 = _(15741253, 2.66),
  k2 = _(7527931, 1.93),
  M2 = 13803086,
  wa = 9129789;
function Ue(i, t, e, s = 11) {
  const o = new Path2D(t);
  (i.save(),
    (i.shadowColor = e),
    (i.lineCap = "round"),
    (i.lineJoin = "round"),
    (i.strokeStyle = e),
    (i.shadowBlur = 17),
    (i.lineWidth = s),
    i.stroke(o),
    (i.lineWidth = s * 0.31),
    (i.strokeStyle = "#fff3de"),
    (i.shadowBlur = 0),
    i.stroke(o),
    i.restore());
}
const S2 = [
  [
    3,
    "#3d263a",
    "#ffbe83",
    "VINYL",
    "M190 153 V62 L280 46 V133 M190 149 C94 112 102 231 182 185 Q190 178 190 153 M280 126 C198 102 192 213 269 168 Q280 156 280 126",
  ],
  [
    25,
    "#83232d",
    "#ffd578",
    "花燈",
    "M136 85 Q191 67 242 85 M180 57 H202 M154 86 C53 120 116 226 190 209 C276 220 315 111 227 86 M190 83 V214 M155 91 Q133 138 161 202 M224 91 Q244 138 218 202 M167 222 H212",
  ],
  [
    38,
    "#1a5245",
    "#ffc48c",
    "FLORA",
    "M186 157 C156 95 169 61 190 48 C218 72 226 99 192 157 M201 152 Q232 77 284 97 Q272 151 201 152 M182 152 Q109 148 99 94 Q149 82 182 152 M188 222 Q117 236 89 178 Q151 156 188 222 M196 222 Q220 164 293 177 Q268 237 196 222 M190 148 V222",
  ],
  [
    10,
    "#243147",
    "#edbb6e",
    "FILM",
    "M84 96 H137 L159 69 H222 L241 96 H295 V217 H84 Z M145 154 A44 44 0 1 1 234 154 A44 44 0 1 1 145 154 M257 117 H276",
  ],
  [
    36,
    "#23364d",
    "#9bded4",
    "JAZZ",
    "M69 159 H129 L171 119 V199 L129 159 M171 119 Q197 71 253 71 L297 231 Q202 228 171 199 M127 167 L111 221 H83 L94 166",
  ],
  [
    37,
    "#954f4e",
    "#fff0c6",
    "ICES",
    "M118 132 Q105 86 160 89 Q190 22 228 90 Q276 84 265 135 Z M134 145 L190 226 L250 144 M160 145 L214 188 M205 145 L168 188",
  ],
  [
    57,
    "#182848",
    "#8fb9ff",
    "BLUE ROSE",
    "M188 208 Q87 158 120 100 Q146 44 199 72 C239 32 305 118 250 155 Q220 188 188 151 Q149 121 191 100 Q222 94 226 122 M188 203 Q248 171 270 193 Q238 236 193 213",
  ],
  [
    50,
    "#16554e",
    "#fce595",
    "JADE",
    "M121 141 A68 68 0 1 1 257 141 A68 68 0 1 1 121 141 M158 141 A31 31 0 1 1 220 141 A31 31 0 1 1 158 141 M190 80 V43",
  ],
];
function P2(i) {
  for (const [t, e, s, o, a] of S2)
    i.add("crest" + t, 144, 144, (n) => {
      (n.scale(144 / 378, 144 / 378),
        k(n, 6, 6, 366, 366, 183, e),
        (n.strokeStyle = s),
        (n.lineWidth = 6),
        n.beginPath(),
        n.arc(189, 189, 166, 0, $),
        n.stroke(),
        (n.lineCap = "round"),
        (n.lineJoin = "round"),
        (n.lineWidth = 13),
        n.stroke(new Path2D(a)),
        C(n, o, 189, 273, 42, s, 205, 700));
    });
}
const A2 = [
    ["彌敦道", "Nathan Road"],
    ["西洋菜南街", "Sai Yeung Choi St. South"],
    ["亞皆老街", "Argyle Street"],
    ["通菜街", "Tung Choi Street"],
    ["花園街", "Fa Yuen Street"],
    ["花墟道", "Flower Market Road"],
    ["太子道西", "Prince Edward Road West"],
    ["洗衣街", "Sai Yee Street"],
    ["水渠道", "Nullah Road"],
    ["旺角道", "Mong Kok Road"],
    ["奶路臣街", "Nelson Street"],
    ["豉油街", "Soy Street"],
    ["眾坊街", "Public Square Street"],
    ["廟街", "Temple Street"],
    ["上海街", "Shanghai Street"],
    ["甘肅街", "Kansu Street"],
    ["北海街", "Pak Hoi Street"],
    ["吳松街", "Woosung Street"],
    ["寧波街", "Ning Po Street"],
    ["新填地街", "Reclamation Street"],
    ["西貢街", "Saigon Street"],
    ["南京街", "Nanking Street"],
    ["佐敦道", "Jordan Road"],
    ["寶靈街", "Bowring Street"],
    ["梳士巴利道", "Salisbury Road"],
    ["星光大道", "Avenue of Stars"],
    ["中間道", "Middle Road"],
    ["太空館", "Space Museum"],
    ["文化中心", "Cultural Centre"],
    ["鐘樓", "Clock Tower"],
    ["漢口道", "Hankow Road"],
    ["北京道", "Peking Road"],
    ["海防道", "Haiphong Road"],
    ["天星碼頭", "Star Ferry Pier"],
    ["廣東道", "Canton Road"],
    ["九龍公園徑", "Kowloon Park Drive"],
  ],
  L2 = [
    "美華大廈",
    "德安樓",
    "永盛樓",
    "安怡閣",
    "明月居",
    "昌榮大廈",
    "利昌樓",
    "永泰樓",
    "青松樓",
    "新興閣",
    "好景大廈",
    "富明樓",
    "金星樓",
    "萬安閣",
    "紫荊樓",
    "雙福大廈",
    "景和樓",
    "和豐樓",
    "疊翠居",
    "寶麗樓",
    "樂天大廈",
    "榮安樓",
    "常悅樓",
    "碧天閣",
  ],
  z2 = [
    ["飛越香港", "HONG KONG AFTER DARK", "#942442", "#ffd09e"],
    ["今晚見", "MEET ME AT MIDNIGHT", "#18426a", "#9fead7"],
    ["花開半島", "KOWLOON IN BLOOM", "#6b2338", "#ffb798"],
    ["風從海上來", "OCEAN BREEZE", "#1b555c", "#ede5b9"],
    ["電台之夜", "MIDNIGHT ON AIR", "#773628", "#ffcb85"],
    ["一杯半糖", "HALF SUGAR", "#80343e", "#ffe0c5"],
    ["維港夜航", "NIGHT FERRY", "#182953", "#a7eced"],
    ["霓虹夜跑", "MIDNIGHT MELODY", "#503365", "#ffcb75"],
  ];
function j2() {
  const i = new J0(2048, 1.024, !0);
  (P2(i),
    i.add("crest29", 152, 216, (t) => {
      (t.translate(18, 0), t.scale(116 / 380, 216 / 529));
      const e =
        "M190 26 L243 61 Q318 41 356 91 L307 105 L320 123 L298 154 Q348 227 301 344 Q278 415 213 448 L212 495 L166 495 L166 448 Q85 404 68 335 Q37 229 84 154 L59 123 L71 105 L23 91 Q76 39 137 61 Z";
      ((t.fillStyle = "#421829"),
        t.fill(new Path2D(e)),
        Ue(t, e, "#ffcf56", 14),
        Ue(
          t,
          "M75 103 L111 85 L136 101 L191 64 L243 101 L270 85 L306 100 M85 154 Q190 112 298 154",
          "#50ff97",
        ),
        Ue(
          t,
          "M97 180 Q190 135 282 180 Q341 336 190 430 Q35 336 97 180",
          "#fd374b",
          14,
        ),
        C(t, "押", 192, 290, 188, "#ffd578", 195));
    }));
  for (const [t, e] of [18, 58, 1, 9].entries())
    i.add("crest" + e, 144, 144, (s) => {
      s.scale(144 / 378, 144 / 378);
      const n = 378 / 2,
        r = ["#ffc845", "#3ef3d7", "#fc4f89", "#74dcff"][t];
      k(s, 7, 7, 364, 364, n, ["#58193a", "#113834", "#3f1a4d", "#122954"][t]);
      for (const l of [165, 177])
        (s.beginPath(),
          s.arc(n, n, l, 0, $),
          (s.strokeStyle = l === 165 ? "#fdefc3" : r),
          (s.lineWidth = l === 165 ? 3.2 : 11),
          s.stroke());
      if (!t)
        (Ue(
          s,
          "M74 192 Q190 159 303 192 Q190 222 74 192 Q108 282 189 289 Q267 280 303 192 M151 293 L228 293",
          "#ff7331",
          13,
        ),
          Ue(
            s,
            "M135 158 C166 126 95 123 141 82 M193 158 C222 119 156 123 197 72 M261 189 L318 98 M238 185 L288 85",
            "#ffe077",
            10,
          ));
      else if (t === 1)
        (Ue(
          s,
          "M85 136 H244 V183 Q232 240 164 234 Q94 237 85 181 Z M247 148 C331 121 313 203 248 200 M124 114 Q97 90 129 67 M170 114 Q143 90 173 67",
          "#f7df94",
          12,
        ),
          C(s, "LATTE", 188, 278, 39, r, 215));
      else if (t === 2) {
        for (let l = 0; l < 5; l++)
          (s.save(),
            s.translate(n, n - 16),
            s.rotate((l * $) / 5),
            Ue(s, "M0 -15 C-150 -155 150 -155 0 -15", r, 10),
            s.restore());
        C(s, "BLOOM", 188, 310, 31, "#ffdb74", 182);
      } else
        (Ue(
          s,
          "M71 193 Q110 119 236 186 L294 117 L291 238 L236 210 Q110 278 71 193 M154 145 Q173 103 197 135 M128 176 L120 196 L129 214",
          r,
        ),
          C(s, "鮮", 180, 286, 60, "#ff9f6e", 86));
    });
  for (const [t, [e, s]] of A2.entries())
    i.add("road" + t, 216, 58, (o) => {
      (o.scale(216 / 456, 58 / 122),
        k(o, 0, 0, 456, 122, 12, "#edeee7"),
        k(o, 4, 4, 448, 114, 8, "#1b3248"),
        k(o, 9, 9, 438, 104, 5, "#fbf4d9"));
      const r = [25, 27, 28, 29, 33].includes(t);
      ((o.fillStyle = "#212e48"),
        o.fill(
          new Path2D(
            r ? "M423 62 L368 31 L368 94 Z" : "M33 62 L88 31 L88 94 Z",
          ),
        ),
        C(o, e, r ? 199 : 257, 40, 54, "#14223d", 299),
        C(o, s, r ? 199 : 257, 89, 34, "#162039", 309));
    });
  gl(i);
  for (const [t, e] of L2.entries())
    i.add("flat" + t, 160, 34, (s, o, a) => {
      (k(s, 0, 0, o, a, 0, "#142128"),
        C(s, e, 80, 18, 27, "#c6a57c", 139, 600));
    });
  for (const [t, [e, s, o, a]] of z2.entries())
    i.add("roof" + t, 246, 94, (n, r, l) => {
      const c = n.createLinearGradient(0, 0, r, l);
      (c.addColorStop(0, o),
        c.addColorStop(1, a),
        k(n, 0, 0, r, l, 0, c),
        k(n, 3, 3, r - 6, l - 6, 0, o),
        C(n, [...e].join(" "), 123, 36, 42, a, 212, 900),
        C(n, s, 123, 74, 15, "#ffefcf", 212, 700, "Arial"));
    });
  return (y2(i), v2(i), w2(i), i);
}
function T2(i, t, e, s, o, a, n, r) {
  const l = Math.sign(s),
    c = s + l * 2.96,
    h = 4739435;
  for (const d of [-1, 1])
    (b(i, h, c + l * 2.879 * d, o + 0.241, a, 0.145, 0.49, 7.91),
      b(i, Ge, c, o + 0.247, a + d * 3.861, 5.703, 0.512, 0.148));
  const f = c + l * 1.078;
  (b(i, Ge, f, o + 0.713, a - 1.321, 2.766, 1.438, 2.712),
    b(i, h, f, o + 1.455, a - 1.321, 2.886, 0.16, 2.918),
    b(i, ce, f - l * 1.396, o + 0.603, a - 1.336, 0.041, 1.164, 0.862));
  for (let d = 0; d < 2; d++) {
    const u = c - l * 1.641,
      p = a - 1.478 + d * 1.479;
    (b(i, Qe, u, o + 0.35, p, 1.158, 0.741, 1.285),
      P(i, ee, u, o + 0.731, p, 0.444, 0.058, 10));
    for (let m = 0; m < 4; m++)
      b(i, ce, u, o + 0.783, p - 0.27 + m * 0.178, 0.718, 0.04, 0.045);
  }
  if (
    (b(i, n % 4 === 1 ? uo : ee, f, o + 0.909, a + 0.061, 0.988, 0.429, 0.04),
    b(i, Qe, f, o + 0.931, a + 0.096, 0.061, 0.479, 0.038),
    !r && n % 3 === 0)
  ) {
    (P(i, ce, c, o + 0.581, a + 1.94, 0.68, 1.14, 9),
      P(i, Qe, c, o + 1.495, a + 1.94, 0.998, 1.65, 12),
      P(i, Ge, c, o + 2.418, a + 1.94, 0.417, 0.289, 12, 1.153));
    for (let d = 0; d < 3; d++)
      P(i, Ge, c, o + 0.76 + d * 0.706, a + 1.94, 1.015, 0.064, 12);
    P(i, ce, f, o + 2.549, a - 1.804, 0.059, 3.766, 6);
    for (let d = 0; d < 3; d++)
      b(i, Qe, f, o + 3.61 + d * 0.246, a - 1.804, 1.292, 0.047, 0.033);
    V(i, I1, f, o + 4.433, a - 1.804, 0.104, 0.131, 0.104, !0);
  } else if (r) {
    for (let d = -1; d <= 1; d++)
      (b(i, Ge, c + d * 2.172, o + 1.978, a + 2.55, 0.152, 3.911, 0.144),
        I(
          i,
          ce,
          [
            [c + d * 2.172, o, a + 0.777],
            [c + d * 2.172, o + 2.427, a + 2.56],
          ],
          0.079,
          1,
          4,
        ));
    (b(i, ee, c, o + 2.663, a + 2.71, 5.826, 2.262, 0.178),
      b(i, n % 2 ? k2 : uo, c, o + 1.496, a + 2.752, 5.816, 0.076, 0.127),
      e.skyline((d) => "roof" + P0(d, 8), c, o + 2.663, a + 2.81, 5.741, 2.19));
  } else if (n % 3 === 1) {
    for (const d of [-1, 1])
      (P(i, ce, c + 1.85 * d, o + 1.181, a + 1.88, 0.04, 2.35, 6),
        b(i, ee, c + d * 1.85, o + 0.142, a + 1.88, 0.379, 0.212, 0.532));
    I(
      i,
      ce,
      [
        [c - 1.85, o + 2.31, a + 1.88],
        [c, o + 2.166, a + 1.89],
        [c + 1.85, o + 2.31, a + 1.88],
      ],
      0.029,
      6,
      4,
    );
    for (let d = 0; d < 4; d++) {
      const u = c - 1.224 + d * 0.786,
        p = 0.765 + 0.221 * Math.sin(d * 1.872 + n),
        m = o + 2.161 + 0.061 * Math.abs(d - 1.51),
        v = [11648710, 4487559, 10640460, 15386249][(n + d) % 4];
      ((b(i, v, u, m - p * 0.477, a + 1.962, 0.647, p, 0.053).rotation.x =
        -0.16),
        b(i, 6652586, u, m - 0.065, a + 1.856, 0.632, 0.156, 0.044));
    }
    for (let d = 0; d < 3; d++)
      t.stamp(
        i,
        "bough0",
        c + 0.95 * d - 1,
        o + 0.792,
        a + 2.898,
        1.615,
        1.312,
        d * 2.16,
      );
  } else {
    b(i, Qe, c + 0.521, o + 0.277, a + 1.751, 1.49, 0.616, 2.44);
    for (let d = 0; d < 5; d++)
      b(i, Ge, c + 0.521, o + 0.611, a + 0.786 + d * 0.467, 1.25, 0.047, 0.181);
    for (let d = -1; d <= 1; d += 2)
      (P(i, Qe, f, o + 2.241, a - 1.321 + 0.72 * d, 0.221, 1.71, 8),
        P(i, Ge, f, o + 3.168, a - 1.321 + 0.72 * d, 0.288, 0.143, 8));
  }
}
function C2(i, t, e, s, o, a) {
  const n = e - Math.sign(e) * 1.224;
  for (const r of [-1, 1])
    b(i, ee, (e + n) * 0.5, s + r * 0.469, o, 1.312, 0.084, 0.116);
  for (const r of [-1, 1])
    t.picture(
      (l) => "crest" + li(l, a),
      n,
      s,
      o + r * 0.066,
      1.948,
      1.948,
      r === 1 ? 0 : Math.PI,
    );
}
const I2 = [
  [9645122, 14269845, 9, 1.3, 0.105],
  [1661264, 1661264, 7, 1.19, 0],
  [10244653, 14204557, 7, 1.427, 0],
  [2373209, 2373209, 9, 1.1, 0.088],
  [7618640, 12755856, 13, 1.17, 0.075],
  [11166261, 11166261, 5, 1.49, 0],
  [1855306, 11907989, 11, 1.259, 0.11],
  [3631235, 11911353, 7, 1.431, 0.081],
  [8530228, 8530228, 9, 1.27, 0.103],
];
function xa(i, t, e, s, o, a) {
  const [n, r, l, c, h] = I2[s],
    f = Math.sign(t),
    d = t - f * c,
    u = a - 0.126,
    p = (o * (s < 6 ? 0.872 : 0.766)) / l,
    m = 0.263,
    v = n === r ? 1 : l;
  for (let g = 0; g < v; g++) {
    const y = (l * p) / v,
      x = e + (g - (v - 1) * 0.5) * y;
    b(
      i,
      g % 2 ? r : n,
      (t + d) * 0.5,
      u + 0.134 * c,
      x,
      c / Math.cos(m),
      0.061,
      y,
    ).rotation.z = f * m;
  }
  if (h > 0)
    for (let g = 0; g < l; g++) {
      const y = lt(
        6,
        1,
        (x, S) => [
          d - f * 0.025,
          u + 0.029 - (1 - S) * (0.206 + h * Math.sin(Math.PI * x)),
          e + (g + x - l * 0.5) * p,
        ],
        f < 0,
      );
      H(i, y, g % 2 ? r : n);
    }
  else
    (b(i, n, d, u - 0.103, e, 0.068, 0.263, p * l),
      b(i, bi, d - f * 0.033, u - 0.184, e, 0.013, 0.034, p * l));
  for (const g of [-1, 1]) {
    const y = e + g * (p * l * 0.5 - 0.143);
    I(
      i,
      ce,
      [
        [t, a - 0.576, y],
        [d, u - 0.031, y],
      ],
      0.044,
      1,
      4,
    );
  }
}
function R2(i, t, e) {
  for (let s = 0; s < 3; s++)
    (b(i, wa, t + s * 0.203, 0.58, e, 0.181, 0.102, 2.374),
      b(i, wa, t + 0.501, 0.764 + s * 0.154, e, 0.093, 0.131, 2.374));
  for (const s of [-1, 1])
    (b(i, ee, t + 0.19, 0.361, e + s * 0.967, 0.657, 0.523, 0.082),
      b(i, ee, t + 0.549, 0.8, e + s * 0.967, 0.085, 0.693, 0.077));
}
function R1(i, t, e) {
  (P(i, 15626532, t, 0.528, e, 0.296, 0.834, 10, 0.246),
    P(i, 16223270, t, 1.036, e, 0.237, 0.183, 10, 0.319),
    P(i, ee, t, 0.927, e, 0.308, 0.086, 10),
    P(i, ee, t, 1.137, e, 0.133, 0.041, 10),
    P(i, 15722191, t, 0.774, e, 0.307, 0.082, 10));
}
const vi = (i) => "print" + P0(i, 12);
function $2(i, t, e, s, o) {
  o % 3 === 0
    ? (R2(i, 7.966 - 0.477, s - 0.551), R1(i, 7.966 - 0.761, s - 2.465))
    : o % 3 === 1
      ? C1(i, t, 7.966, s)
      : (b(i, ee, 7.966, 1.442, s, 0.229, 2.692, 0.219),
        b(i, ce, 7.966, 1.775, s, 0.329, 1.863, 1.195),
        e.picture(vi, 7.966 - 0.171, 1.763, s, 1.051, 1.763, -Math.PI / 2),
        b(i, uo, 7.966, 2.736, s, 0.527, 0.082, 1.213),
        P(i, ce, 7.966, 0.179, s, 0.461, 0.179, 8));
}
function E2(i, t, e, s, o, a) {
  const n = Math.sign(s);
  if (a === "poster") {
    const r = s - n * 0.781;
    (b(i, ee, r, 0.747, o, 1, 0.962, 0.171),
      b(i, ce, r, 0.313, o, 1.123, 0.183, 0.621),
      e.picture(vi, r, 0.766, o + 0.096, 0.619, 0.891),
      R1(i, s - n * 0.626, o + 1.464));
  } else if (a === "planter") C1(i, t, s - n * 0.698, o);
  else if (a === "drinks") {
    const r = s - n * 0.675;
    (b(i, 8726582, r, 1.252, o, 1.129, 2.277, 1.671, 0.062),
      b(i, bi, r, 2.396, o, 1.249, 0.123, 1.754),
      t.stamp(
        i,
        "drinks",
        r - n * 0.574,
        1.209,
        o,
        1.427,
        2.119,
        -n * Math.PI * 0.5,
      ),
      b(i, uo, r - n * 0.573, 2.312, o, 0.053, 0.053, 1.41),
      e.picture(vi, r, 1.286, o + 0.843, 0.937, 1.706));
  } else if (a === "cabinet") {
    const r = s - n * 1.066;
    (b(i, Ge, r, 0.602, o, 0.659, 1.071, 0.777),
      b(i, M2, r, 1.136, o, 0.735, 0.142, 0.861));
    for (let l = 0; l < 4; l++)
      b(i, Qe, r - n * 0.336, 0.874 - l * 0.113, o, 0.027, 0.048, 0.574);
    P(i, ce, r, 1.366, o, 0.069, 0.538, 6);
  } else if (a === "postbox") {
    const r = s - n * 0.94,
      l = 1532241;
    (b(i, ee, r, 0.216, o, 0.612, 0.206, 0.839),
      b(i, l, r, 0.858, o, 0.567, 1.193, 0.793, 0.046),
      b(i, 2326637, r, 1.481, o, 0.674, 0.121, 0.884, 0.046));
    for (const c of [-1, 1])
      (b(i, ee, r - n * 0.286, 1.237, o + c * 0.184, 0.038, 0.068, 0.315),
        b(
          i,
          c > 0 ? 15848867 : 9354949,
          r - n * 0.287,
          1.079,
          o + c * 0.184,
          0.03,
          0.147,
          0.226,
        ));
    b(i, 11912346, r, 0.526, o, 0.578, 0.041, 0.809);
  } else if (a === "rack")
    for (const r of [-1, 1]) {
      const l = o + r * 0.435;
      I(
        i,
        Qe,
        [
          [s - n * 0.476, 0.112, l],
          [s - n * 0.476, 0.754, l],
          [s - n * 0.601, 0.891, l],
          [s - n * 1.247, 0.891, l],
          [s - n * 1.38, 0.754, l],
          [s - n * 1.38, 0.112, l],
        ],
        0.039,
        9,
        5,
      );
    }
  else
    for (const r of [-1, 1])
      (P(i, I1, s - n * 0.71, 0.521, o + r * 0.53, 0.111, 0.842, 8),
        P(i, bi, s - n * 0.71, 0.726, o + r * 0.53, 0.119, 0.127, 8));
}
const bi = 15851453,
  Vt = 2634562,
  x0 = 5792352,
  Ke = 1448996,
  q2 = _(16774842, 4.2),
  O2 = _(16394056, 2.5),
  D2 = _(5306308, 2),
  ka = _(16766620, 1.53),
  Xs = _(14345950, 1.14),
  Js = new Wt({
    color: 1515825,
    transparent: !0,
    depthWrite: !1,
    opacity: 0.892,
  });
Js.onBeforeCompile = (i) => {
  i.fragmentShader = i.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
    diffuseColor.a*=smoothstep(3.43,11.,1./gl_FragCoord.w);
    #include <opaque_fragment>
  `,
  );
};
function H2(i, t, e) {
  const s = Math.sign(t);
  (P(i, Vt, t, 3.196, e, 0.055, 6.4, 8, 0.102),
    P(i, x0, t, 0.427, e, 0.133, 0.85, 8, 0.163),
    I(
      i,
      x0,
      [
        [t, 5.944, e],
        [t, 6.41, e],
        [t - s * 0.37, 6.71, e],
        [t - s * 1.55, 6.753, e],
      ],
      0.056,
      9,
      5,
    ),
    b(i, Vt, t - s * 1.51, 6.73, e, 0.837, 0.177, 0.367, 0.049),
    b(i, q2, t - s * 1.51, 6.627, e, 0.709, 0.067, 0.306),
    Pt(i, t - s * 1.51, 6.573, e, 16768422, 1.819, 0.5, 1.523));
}
function F2(i, t, e, s, o, a, n) {
  const r = Math.sign(e);
  (P(i, Vt, e, 1.915, s, 0.083, 3.83, 8),
    b(i, Ke, e, 3.37, s, 0.576, 1.589, 0.591, 0.077));
  for (let l = 0; l < 3; l++) {
    const c = l === (o ? 0 : 2);
    (c &&
      Pt(
        i,
        e,
        2.898 + l * 0.468,
        s + 0.354,
        o ? 2942380 : 16721459,
        1.611,
        0.78,
      ),
      (P(
        i,
        c ? (o ? D2 : O2) : 2303800,
        e,
        2.898 + l * 0.468,
        s + 0.31,
        0.183,
        0.042,
        10,
      ).rotation.x = Math.PI / 2),
      b(i, Ke, e, 3.128 + l * 0.468, s + 0.38, 0.363, 0.041, 0.226));
  }
  if (n) {
    b(i, Ke, e + r * 0.888, 2.316, s, 1.993, 0.552, 0.111);
    for (const l of [-1, 1])
      t.picture(
        (c) => "road" + (a * 12 + bl(c)),
        e + r * 0.888,
        2.313,
        s + l * 0.059,
        1.927,
        0.513,
        l === 1 ? 0 : Math.PI,
      );
  }
}
const W2 = ["planter", "cabinet", "postbox", "rack", "bollards"];
function N2(i, t, e, s, o, a, n, r, l, c) {
  const h = Math.sign(r),
    f = c === 1,
    d = vl(a, n),
    u = d === 5,
    p = d === 0,
    m = d === 1 && a !== 1 && a !== 4,
    v = p || m,
    g = (-h * Math.PI) / 2,
    y = a * 6 + n,
    x = Ct(y * 173 + d * 735 + c * 309),
    S = (d + c * 3 + a + n) % 4,
    M = [3227711, 4473668, 5259833, 2965321][S],
    A = 15 + x() * 12 + 2.05 * Math.cos(n * 3.79),
    j = new D(r + h * 2.96, A, l);
  (b(i, M, r + h * 3.03, A / 2, l, 6, A, 7.968),
    T2(
      t,
      o,
      e,
      r,
      A,
      l,
      y,
      (a === 0 && n === 1) || (a === 3 && n === 5) || (a === 5 && n === 2),
    ));
  for (const et of [-1, 1])
    s.stamp(
      i,
      "flats" + ((S + 1) % 4),
      r + h * 3.03,
      A * 0.5 + 2.687,
      l + et * 3.986,
      5.756,
      A - 5.713,
      et > 0 ? 0 : Math.PI,
    );
  s.stamp(i, "flats" + S, r, A * 0.5 + 2.13, l, 7.939, A - 4.12, g);
  const q = d === 0 || d === 4,
    Y = (n + a) % 2 ? -1 : 1,
    T = q ? 1.74 + x() * 0.631 : 0,
    L = 7.831 - T,
    G = (u ? 2.577 : 2.695) + x() * 0.622,
    F = l + Y * T * 0.5,
    B = l - Y * L * 0.5;
  if (
    (q &&
      (s.stamp(i, "lobby" + ((n + a) % 3), r - h * 0.069, 2.411, B, T, 4.64, g),
      e.picture(
        (et) => "flat" + (P0(et, 12) * 2 + (d === 0 ? 0 : 1)),
        r - h * 0.08,
        4.364,
        B,
        T * 0.855,
        0.485,
        g,
      ),
      b(i, M, r - h * 0.231, 2.307, B + Y * T * 0.5, 0.446, 4.59, 0.157),
      b(i, x0, r - h * 0.17, 0.162, B, 0.542, 0.121, T),
      b(i, Xs, r - h * 0.191, 3.994, B, 0.162, 0.066, 1.083)),
    e.window(d, r - h * 0.023, 0.117 + G * 0.5, F, L, G, g),
    !u)
  ) {
    const et = [
      [-0.39, 0.215],
      [-0.29, 0, 0.297],
      [-0.354, 0.132, 0.315],
      [-0.218, 0.218],
    ][S];
    for (const oe of et)
      b(i, Vt, r - h * 0.082, 0.12 + G * 0.5, F + L * oe, 0.129, G, 0.069);
    const Rt = n % 3 === 1 ? Xs : ka;
    for (const oe of [-0.26, 0.25])
      b(
        i,
        Rt,
        r - h * 0.442,
        G + 0.119,
        F + L * oe,
        0.102,
        0.036,
        L * (n % 3 === 0 ? 0.38 : 0.244),
      );
  }
  const N = G + 0.229,
    Q = [0.532, 0.784, 1.263, 0.496][n % 4];
  (b(i, Ke, r - h * Q * 0.462, N, F, Q, 0.186, L),
    n % 4 === 2 && b(i, x0, r - h * Q * 0.954, N, F, 0.086, 0.112, L));
  const it = L * (u ? 0.732 : v ? 0.918 : 0.908 + 0.078 * x()),
    Z = Math.min(4.89 - N, v ? 0.675 + x() * 0.327 : 0.836 + x() * 0.742),
    E = N + 0.085 + Z * 0.5;
  (b(i, M, r - h * 0.069, (N + 4.88) * 0.5, F, 0.196, 4.88 - N, L),
    b(i, Ke, r - h * 0.181, E, F, 0.157, Z + 0.062, it + 0.077),
    e.board(v ? "f" : "h", d, r - h * 0.273, E, F, it, Z, g));
  const ct = 4.82 - E - Z * 0.5;
  if (ct > 0.262 && v)
    for (let et = 0; et < 4; et++)
      b(
        i,
        et % 2 === 0 ? Vt : Ke,
        r - h * 0.231,
        4.806 - ct * (et + 0.42) * 0.249,
        F,
        0.125,
        0.094,
        it * 0.994,
      );
  if ((b(i, Vt, r - h * 0.226, 4.867, l, 0.754, 0.17, 7.836), n % 3 === 2))
    for (const et of [-0.325, 0.325]) {
      const Rt = F + et * it;
      (I(
        i,
        Ke,
        [
          [r - h * 0.22, E + Z * 0.481, Rt],
          [r - h * 0.726, E + Z * 0.55, Rt],
        ],
        0.032,
        1,
        4,
      ),
        (b(
          i,
          Vt,
          r - h * 0.741,
          E + Z * 0.564,
          Rt,
          0.268,
          0.101,
          0.417,
        ).rotation.z = h * 0.401),
        (b(
          i,
          Xs,
          r - h * 0.723,
          E + Z * 0.519,
          Rt,
          0.186,
          0.034,
          0.296,
        ).rotation.z = h * 0.392));
    }
  for (const et of [-1, 1])
    (b(i, M, r - h * 0.187, 1.507, l + et * 3.881, 0.468, 2.95, 0.229),
      b(i, Vt, r - h * 0.071, 12.11, l + et * 3.883, 0.141, 15.1, 0.093));
  for (let et = 0; et < 4; et++) {
    const Rt = 5.17 + et * 2.662;
    if ((b(i, M, r - h * 0.16, Rt, l, 0.66, 0.16, 7.89), (et + y) % 2)) {
      const oe = (x() - 0.5) * 6;
      (b(i, 9668736, r - h * 0.22, Rt + 0.458, l + oe, 0.518, 0.705, 1.047),
        b(i, Vt, r - h * 0.487, Rt + 0.461, l + oe, 0.019, 0.509, 0.842));
      for (let Se = 0; Se < 4; Se++)
        b(
          i,
          x0,
          r - h * 0.507,
          Rt + 0.265 + Se * 0.117,
          l + oe,
          0.025,
          0.023,
          0.849,
        );
    }
  }
  if (!f) {
    const et =
      d === 5 ? (c === 0 ? (a % 2 ? "poster" : "drinks") : "planter") : W2[d];
    (E2(i, o, e, r, l - 2.092, et),
      d === 3 && xa(i, r, F, a, L, G),
      d === 2 && a % 2 === 1 && xa(i, r, F, 6 + (a - 1) / 2, L, G));
  }
  if ((d === 2 && a !== 3 && a !== 5 && C2(i, e, r, 5.853, l + 2.154, d), !v))
    return j;
  const O = p && (a === 0 || a === 4),
    ht = m ? 3.391 + x() * 0.83 : O ? 1.074 + x() * 0.311 : 0.916 + x() * 0.21,
    bt = m ? 1.009 : ht * 3.733,
    It = r - h * (ht / 2 + (m ? 0.252 : 0.893 + x() * 1.248)),
    pt = 5.341 + bt * 0.488 + x() * 1.456,
    jt = l + x() * 4 - 1.882;
  for (const et of [-1, 1])
    (b(
      i,
      Vt,
      (r + It) / 2,
      pt + et * bt * 0.376,
      jt,
      Math.abs(It - r),
      0.088,
      0.099,
    ),
      I(
        i,
        Vt,
        [
          [r, pt + bt * 0.5 + 1.261, jt + et * 0.711],
          [It - h * 0.33 * ht, pt + bt * 0.401, jt + et * 0.09],
        ],
        0.016,
        1,
        4,
      ));
  (b(i, Ke, It, pt, jt, ht + 0.105, bt + 0.103, 0.276),
    O && Pt(i, It, pt, jt, 16757861, ht * 1.219, 0.072, bt * 0.73));
  for (const et of [-1, 1])
    (e.board(
      m ? "h" : "v",
      d,
      It,
      pt,
      jt + et * 0.146,
      ht,
      bt,
      et > 0 ? 0 : Math.PI,
    ),
      O && b(i, ka, It + et * (ht * 0.5 + 0.053), pt, jt, 0.017, bt, 0.046));
  return j;
}
function U2(i, t, e, s, o) {
  const a = new X(),
    n = Ct(317 * s + o * 862),
    r = new u2(i, e),
    l = [],
    c = at(a, 0, 3.62, 0);
  c.name = "Overhead";
  const h = at(a);
  h.name = "Rooftops";
  const f = s === 1,
    d = s === 2;
  for (const u of [-1, 1]) {
    const p = d && u === 1;
    b(
      a,
      p ? 2503243 : 4542572,
      u * (p ? 7.023 : 8.636),
      -0.102,
      0,
      p ? 3.989 : 7.216,
      0.411,
      Tt,
    );
    for (let m = 0; m < 20; m++)
      b(
        a,
        m % 4 ? 6644857 : 8223879,
        u * 5.125,
        0.065,
        (m - 9.5) * 1.2,
        0.271,
        0.215,
        1.186,
      );
    for (let m = 0; m < 3; m++) {
      const v = (m - 1) * 8,
        g = m + (u > 0 ? 3 : 0);
      p
        ? $2(a, e, r, v, (m + o) % 3)
        : (l[g] = N2(
            a,
            h,
            r,
            t,
            e,
            o,
            g,
            u * (f ? 10.31 : 8.741 + n() * 0.721),
            v,
            s,
          ));
      const y = f ? P1(o, g) : -1;
      y !== -1 && Cl(a, r, u * 7.516, v + u * 1.214, y, o);
      const x = (o * 3 + 19 - m) % 18,
        S = f
          ? y === -1 && x % 3 === 2
          : p
            ? [1, 5, 13].includes(x)
            : u > 0
              ? [0, 4, 12, 15].includes(x)
              : [2, 6, 10, 14, 16].includes(x);
      if (
        (S && b2(a, e, u * (p ? 6.82 : 6.044), v - 1.179, g + s * 31),
        f && y === -1 && !S)
      ) {
        const A = u * 7.287;
        for (const j of [-1, 1]) {
          const R = v + j * 0.496;
          (I(
            a,
            Vt,
            [
              [u * 10.19, 3.194, R],
              [A, 3.137, R],
              [A, 3.018, R],
            ],
            0.028,
            3,
            4,
          ),
            po(a, A, 2.722, R));
        }
      }
      const M = u * (p ? 8.776 : 5.414);
      if (m !== 1 || p) {
        for (let A = 0; A < 6; A++)
          P(a, x0, M, 0.647, v - 3.894 + A * 1.5, 0.047, 1.098, 6);
        (b(a, x0, M, 1.165, v, 0.096, 0.099, 7.997),
          b(a, Vt, M, 0.373, v, 0.081, 0.063, 7.885),
          p && m === 2 && b(a, Xs, M, 0.952, v, 0.043, 0.031, 2.711));
      }
    }
    if (
      (H2(a, u * 5.471, u * 5.114),
      x1(o) && F2(a, r, u * 5.358, -u * 2.571, u > 0, s, u > 0 == (o === 2)),
      s === 0 && u === 1)
    )
      for (let m = 0; m < 2; m++) {
        const v = -9 + m * 12;
        I(
          c,
          Js,
          [
            [-9.6, 5.247, v],
            [0, 4.258, v],
            [9.6, 5.247, v],
          ],
          0.022,
          12,
          4,
        );
        for (const g of [-3.05, 0, 3.05]) {
          const y = g ? 0.198 : 0.119;
          (P(c, Js, g, 4.041 + y, v, 0.024, y * 2, 5),
            m || b(c, Js, g, 4.067, 0, 0.029, 0.026, Tt));
        }
      }
  }
  if (f && o % 3 !== 1) {
    const u = o % 3 === 2 ? -3 : 3;
    I(
      c,
      Vt,
      [
        [-9.6, 7.742, u],
        [0, 6.513, u],
        [9.6, 7.742, u],
      ],
      0.023,
      8,
      4,
    );
    for (let p = -4; p <= 4; p++) {
      const m = p * 1.79,
        v = 6.182 + p * p * 0.041;
      po(c, m, v, u, p % 2 === 0);
    }
  }
  return (ut(c), ut(h), pl(a), { g: a, print: r, roofs: l });
}
class B2 {
  ready;
  crossings = i2();
  patterns = [];
  plans = [];
  ledger;
  sky = !1;
  instances = new Map();
  take(t) {
    let e = this.instances.get(t);
    e || this.instances.set(t, (e = []));
    for (const o of e) if (!o.parent) return o;
    const s = ul(t);
    return (e.push(s), s);
  }
  pool = [];
  constructor(t) {
    const e = h2(),
      s = f2(),
      o = j2();
    for (let a = 0; a < 3; a++) {
      const n = Array.from({ length: 6 }, (r, l) => U2(e, s, o, a, l));
      (this.patterns.push(n.map((r) => r.g)),
        this.plans.push(n.map((r) => r.print)));
      for (const r of T1)
        r.zone === a &&
          this.crossings[r.id].position.copy(n[ci(r.block, a)].roofs[r.slot]);
    }
    this.ready = d2.then((a) => {
      (Ql(s, a),
        s.stamp(
          this.crossings.mural,
          "ferryFilm",
          0,
          2.991,
          0.063,
          5.384,
          4.877,
        ),
        s.stamp(
          this.crossings.screen,
          "ferryFilm",
          -1.384,
          5.823,
          0.168,
          5.193,
          5.322,
        ),
        s.stamp(
          this.crossings.screen,
          "ferryTitle",
          2.715,
          5.823,
          0.168,
          2.74,
          5.322,
        ));
    });
    for (let a = 0; a < 13; a++) {
      const n = at(t);
      ((n.visible = !1), this.pool.push({ root: n, index: NaN }));
    }
    this.ledger = new m2(t, e, o, this.plans.flat(), this.pool.length);
  }
  update(t, e, s, o = 0) {
    Ri.value = o;
    const a = Math.floor(t / Tt);
    let n = this.sky !== s > 7;
    this.sky = s > 7;
    for (let r = a - 6; r <= a + 6; r++) {
      const l = this.pool[((r % 13) + 13) % 13],
        c = t - (r + 0.5) * Tt,
        h = (e || c < Tt) && (Math.abs(c) < 123 || s > 11);
      if (
        (l.root.visible !== h && (n = !0),
        l.root.visible &&
          (!h || l.index !== r) &&
          (l.marker?.removeFromParent(),
          (l.marker = void 0),
          l.root.clear(),
          (l.index = NaN)),
        (l.root.visible = h),
        !h)
      )
        continue;
      if (l.index !== r) {
        ((n = !0), (l.index = r), (l.reflect = void 0));
        const d = e0(r * Tt),
          u = ci(r, d);
        l.line = this.plans[d][u];
        const p = this.take(this.patterns[d][u]);
        ((l.roof = p.getObjectByName("Rooftops")),
          (l.bridge = p.getObjectByName("Overhead")),
          l.root.add(p));
        const m = r % X0,
          v = r > 0 && d === 0 && m === 0 ? "mural" : a2(d, m);
        if (((l.span = l.fish = l.carp = void 0), v)) {
          const g = (l.marker = this.take(this.crossings[v]));
          ((l.span = g.getObjectByName("Span")),
            v === "river" &&
              ((l.fish = g.getObjectByName("Goldfish")),
              (l.carp = g.getObjectByName("Koi"))),
            g.name === "Terrace" ? l.roof.add(g) : l.root.add(g));
        }
      }
      const f = s < 17 && Math.abs(c) < 58;
      (l.reflect !== f &&
        (l.root.traverse((d) => {
          d instanceof ke && d.layers.set(f ? 0 : 1);
        }),
        (n = !0),
        (l.reflect = f)),
        (l.roof.visible = this.sky),
        (l.bridge.visible =
          !(l.span && e0(r * Tt) === 1) &&
          !(s > 5.85 && s < 11.4 && Math.abs(c) < 15)),
        l.span &&
          (l.span.visible = !(s > 5.75 && s < 13.54 && Math.abs(c) < 10)),
        l.fish &&
          l.carp &&
          ((l.fish.rotation.z = 0.072 * Math.sin(o * 1.78)),
          (l.carp.rotation.z = -0.068 * Math.sin(o * 1.61 + 1.12))),
        (l.root.position.z = c));
    }
    this.ledger.update(t, n, this.pool, this.sky);
  }
}
const _2 = "" + new URL("hk-transit-D58iSbyo.png", import.meta.url).href,
  qi = new o0().load(_2);
qi.colorSpace = We;
qi.anisotropy = 8;
const $1 = new Wt({ map: qi, color: new gt(1.38, 1.37, 1.54), side: Ot });
$1.onBeforeCompile = (i) => {
  const t = `varying vec3 vGlass; varying vec3 vAngle;
`;
  ((i.vertexShader =
    t +
    i.vertexShader.replace(
      "#include <project_vertex>",
      `
    #include <project_vertex>
    vGlass=(modelMatrix*vec4(transformed,1.)).xyz;
    vAngle=normalize(mat3(modelMatrix)*normal);
  `,
    )),
    (i.fragmentShader =
      t +
      i.fragmentShader.replace(
        "#include <map_fragment>",
        `
    #include <map_fragment>
    vec3 ray=normalize(cameraPosition-vGlass);
    float side=pow(max(0.,1.-abs(dot(ray,normalize(vAngle)))),3.);
    float gloss=sin(dot(vGlass,vec3(1.475,-.482,.225))+ray.z*1.15+ray.x*2.21);
    float spot=smoothstep(.71,.991,gloss);
    vec3 reflection=mix(vec3(.049,.124,.25),vec3(.32,.047,.109),.5+.5*sin(vGlass.z*.68+vGlass.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.018,.043),.26+side*.373);
    diffuseColor.rgb+=reflection*(.059+.23*spot+side*.38);
  `,
      )));
};
const wt = {
  tram: 0,
  passengers: 1,
  bus: 2,
  cat: 3,
  metroSide: 4,
  tramSide: 5,
  metro: 6,
  taxi: 7,
};
function N0(i, t, e, s = [0, 0, 1, 1], o = 1) {
  const [a, n, r, l] = s,
    c = lt(o, o, (h, f) => {
      const d = (t % 2) * 0.5 + 0.006 + z(a, r, h) * 0.488,
        u = (3 - Math.floor(t / 2)) * 0.25 + 0.004 + z(n, l, f) * 0.242;
      return [...e(h, f), d, u];
    });
  return H(i, c, $1);
}
function us(i, t, e, s, o, a, n, r = 0, l) {
  const c = N0(i, t, (h, f) => [(h - 0.5) * a, (f - 0.5) * n, 0], l);
  return ((c.rotation.y = r), c.position.set(e, s, o), c);
}
const E1 = 9016735,
  b0 = 2700358,
  to = 11978188;
function g0(i, t, e, s = 4) {
  (i.beginPath(),
    i.arc(t, e + 1, s * 1.3, 0, $),
    (i.fillStyle = "#41485b"),
    i.fill(),
    i.beginPath(),
    i.arc(t, e, s, 0, $),
    (i.fillStyle = "#d2d4cf"),
    i.fill(),
    (i.fillStyle = "#6a7579"),
    i.fillRect(t - s * 0.777, e - 0.704, s * 1.55, 1.41));
}
function eo(i, t, e, s, o, a = "across") {
  const n = i.createLinearGradient(
    0,
    0,
    a === "across" ? t : 0,
    a === "across" ? 0 : e,
  );
  (n.addColorStop(0, s),
    n.addColorStop(0.033, o),
    n.addColorStop(0.37, s),
    n.addColorStop(0.69, o),
    n.addColorStop(1, s),
    (i.fillStyle = n),
    i.fillRect(0, 0, t, e));
  const r = Ct(249581);
  for (let l = 0; l < t * 6; l++)
    ((i.fillStyle = l % 2 ? "#0e24470c" : "#fffbe310"),
      i.fillRect(t * r(), (r() - 0.38) * e, 1, e * (0.11 + r())));
}
function Y2(i, t, e, s, o) {
  (k(i, t - 2, e - 2, s + 4, o + 4, 11, "#e2e8e4"),
    k(i, t, e, s, o, 9, "#444b52"),
    k(i, t + 3, e + 3, s - 6, o - 6, 7, "#7b8991"));
  for (const a of [12, s - 12])
    for (const n of [12, o - 12]) g0(i, t + a, e + n, 3.4);
}
function Ma(i, t, e, s) {
  const o = (r, l, c) => {
    (i.beginPath(),
      i.arc(0, 0, r, 0, $),
      (i.strokeStyle = l),
      (i.lineWidth = c),
      i.stroke());
  };
  (i.save(), i.translate(t, e), i.scale(s / 100, s / 100));
  const a = i.createRadialGradient(0, 0, 10, 0, 0, 102);
  (a.addColorStop(0, "#2f4051"),
    a.addColorStop(1, "#101927"),
    i.beginPath(),
    i.arc(0, 0, 100, 0, $),
    (i.fillStyle = a),
    i.fill());
  const n = new Path2D(
    "M-6 -11 C-18 -37 -9 -79 27 -88 Q46 -83 59 -65 Q22 -61 9 -11 Z",
  );
  i.fillStyle = "#4d606e";
  for (let r = 0; r < 8; r++)
    (i.rotate($ / 8),
      i.fill(n),
      (i.strokeStyle = "#81929a"),
      (i.lineWidth = 2.6),
      i.stroke(n));
  (o(103, "#d9e0de", 6), o(99, "#2f3b4b", 6));
  for (let r = 14; r < 100; r += 8)
    (o(r, "#162436", 3.51), o(r - 1, "#687c86", 1.66));
  for (let r = 0; r < 8; r++)
    (i.rotate($ / 8),
      k(i, -1, -100, 4, 98, 2, "#182837"),
      k(i, -2, -100, 2, 98, 2, "#90a1aa"),
      g0(i, 0, -101, 3.5));
  (o(13, "#96a2a8", 5),
    i.beginPath(),
    i.arc(0, 0, 11, 0, $),
    (i.fillStyle = "#3c4a51"),
    i.fill(),
    i.restore());
}
function Fo(i, t, e, s, o, a) {
  k(i, t - 5, e - 6, s + 10, o * a + 7, 7, "#8d999c");
  for (let n = 0; n < o; n++) {
    const r = e + n * a;
    (k(i, t, r, s, a * 0.582, 4, "#263241"),
      k(i, t + 1, r + a * 0.548, s - 2, a * 0.229, 3, "#cdd9d6"),
      k(i, t, r + a * 0.7, s, 2, 0, "#626960"));
  }
}
function Sa(i, t, e, s, o) {
  Y2(i, t, e, s, o);
  const a = t + s * 0.5;
  (k(i, a - 42, e + 17, 84, 33, 3, "#3b424b"),
    k(i, a - 35, e + 24, 70, 8, 2, "#c3c8c2"));
  for (let r = 0; r < 3; r++)
    k(i, a - 34, e + 36 + 3 * r, 47 - r * 7, 1, 0, "#bfbfb4");
  (i.save(),
    i.translate(a, e + o - 69),
    (i.fillStyle = "#f2c563"),
    (i.strokeStyle = "#253137"),
    (i.lineWidth = 3.7));
  const n = new Path2D("M0 -26 L28 22 H-28 Z");
  (i.fill(n),
    i.stroke(n),
    (i.fillStyle = "#262d33"),
    i.fill(new Path2D("M-2 -13 L6 -13 L1 -3 H9 L-6 16 L-2 3 H-10 Z")),
    i.restore());
}
function G2(i) {
  (i.save(),
    i.beginPath(),
    i.rect(0, 0, 312, 2048),
    i.clip(),
    eo(i, 312, 2048, "#727e89", "#9da9ae"));
  for (let e = 0; e < 18; e++) {
    const s = e * 116;
    (k(i, 0, s, 312, 3, 0, "#414e5a"), k(i, 0, s + 3, 312, 1.5, 0, "#ccd4d3"));
    for (const o of [11, 46, 266, 301]) g0(i, o, s + 8, 1.85);
  }
  for (const e of [9, 299]) {
    (k(i, e, 0, 5, 2048, 0, "#303b4b"),
      k(i, e + 1.7, 0, 2.29, 2048, 0, "#dfb067"));
    for (let s = 0; s < 44; s++) k(i, e - 2, s * 47, 9, 12, 0, "#a6abad");
  }
  for (const e of [20, 31, 279, 291])
    (k(i, e - 1, 0, 5, 2048, 0, "#4b5666"), k(i, e, 0, 3, 2048, 0, "#d4d6ce"));
  for (const e of [74, 374, 740, 1056, 1450, 1810])
    (k(i, 42, e, 228, 166, 12, "#10192c61"),
      k(i, 51, e + 11, 211, 142, 7, "#798891"));
  for (const [e, s] of [156, 1893].entries()) {
    (k(i, 65, s - 39, 182, 78, 6, "#596575"),
      C(
        i,
        e ? "A 1 3 1 4" : "A 0 5 2 0",
        156,
        s,
        27,
        "#c0c7c8",
        149,
        700,
        "Arial",
      ));
    for (const o of [72, 240])
      for (const a of [-1, 1]) g0(i, o, s + a * 31, 1.99);
  }
  (i.restore(),
    i.save(),
    i.translate(320, 0),
    eo(i, 704, 1388, "#8d999f", "#c4caca", "vertical"));
  const t = "#394657";
  for (const e of [7, 691]) {
    k(i, e, 19, 5, 1347, 0, t);
    for (let s = 35; s < 1359; s += 66) g0(i, e + 2, s);
  }
  for (const e of [27, 432, 763, 1086, 1362]) {
    (k(i, 19, e, 666, 4, 0, t), k(i, 19, e + 4, 666, 3, 0, "#e1e8e2"));
    for (const s of [46, 655]) g0(i, s, e - 12);
  }
  for (const e of [178, 523]) (Ma(i, e, 230, 141), Ma(i, e, 921, 124));
  for (const e of [53, 398]) Fo(i, e, 489, 254, 11, 19);
  for (const e of [54, 425]) Sa(i, e, 1111, 225, 216);
  (Fo(i, 298, 1143, 106, 10, 16),
    i.restore(),
    i.save(),
    i.translate(320, 1396),
    eo(i, 704, 652, "#566474", "#a3afb5"));
  for (const e of [29, 401]) Sa(i, e, 37, 273, 257);
  for (const e of [46, 410]) Fo(i, e, 362, 248, 12, 18);
  (k(i, 332, 18, 40, 614, 5, "#434e5d"),
    k(i, 345, 23, 12, 604, 3, "#9ba8a9"),
    C(i, "M  •  0 5 2 0", 353, 318, 19, "#e1ddd0", 198),
    i.restore());
}
const q1 = a0(i0(1024, 2048, G2));
q1.anisotropy = 8;
const V2 = new ve({
  map: q1,
  metalness: 0.291,
  roughness: 0.429,
  polygonOffset: !0,
  polygonOffsetFactor: -1,
  polygonOffsetUnits: -2,
});
function ms(i, t, e, s, o, a, n) {
  const [r, l, c, h] = n,
    f = lt(1, 1, (d, u) => [
      (d - 0.5) * o,
      0,
      (0.5 - u) * a,
      (r + (c - r) * d) / 1024,
      1 - (l + (1 - u) * (h - l)) / 2048,
    ]);
  return H(i, f, V2, t, e, s);
}
function Q2(i, t, e, s) {
  const o = t - 0.44;
  (b(i, b0, 0, e - 0.104, 0, o + 0.061, 0.042, s - 0.764, 0.016),
    ms(i, 0, e - 0.079, 0, o, s - 0.834, [2, 2, 309, 2045]));
  for (const a of [-1, 1]) {
    (b(
      i,
      E1,
      a * (o * 0.5 + 0.047),
      e - 0.114,
      0,
      0.086,
      0.099,
      s - 0.797,
      0.029,
    ),
      b(i, to, a * (o * 0.5 + 0.025), e - 0.066, 0, 0.022, 0.01, s - 0.84));
    const n = a * 5.378;
    (b(i, b0, 0, e - 0.069, n, 1.884, 0.024, 3.917, 0.011),
      b(i, to, 0, e - 0.039, n, 1.802, 0.068, 3.851, 0.032),
      (ms(i, 0, e - 0.002, n, 1.755, 3.778, [322, 2, 1021, 1386]).rotation.y =
        a < 0 ? Math.PI : 0));
    for (const r of [-0.97, 0.97]) {
      b(i, b0, r, e - 0.057, a * 4.52, 0.041, 0.049, 8.961, 0.016);
      for (let l = 0; l < 7; l++)
        b(i, to, r, e - 0.034, n * 0.76 + (l - 3) * 1.241, 0.089, 0.042, 0.121);
    }
  }
  for (let a = -1; a <= 1; a++)
    (b(i, b0, 0, e - 0.061, a * 2.134, 1.859, 0.062, 1.991, 0.027),
      ms(i, 0, e - 0.027, a * 2.134, 1.784, 1.913, [322, 1398, 1021, 2045]));
}
function Z2() {
  const i = a0(
    i0(512, 2048, (t) => {
      eo(t, 512, 2048, "#35465a", "#6e818c");
      const e = Ct(63174);
      for (let s = 0; s < 118; s++) {
        const o = s * 18 - 4;
        for (let a = 0; a < 26; a++) {
          const n = 8 + a * 20 + (s % 2) * 10;
          (t.save(),
            t.translate(n, o),
            t.rotate(a % 2 ? 0.66 : -0.66),
            k(t, -3, -6, 6, 17, 3, "#16253889"),
            k(t, -2, -6, 3, 14, 2, "#cfdfd654"),
            t.restore());
        }
      }
      for (const s of [16, 452]) {
        k(t, s, 0, 44, 2048, 0, "#192837");
        for (let o = 0; o < 38; o++) {
          const a = o * 55;
          (t.save(),
            t.translate(s, a),
            (t.fillStyle = "#df9735"),
            t.fill(new Path2D("M0 0 L44 -22 L44 5 L0 27 Z")),
            t.restore());
        }
      }
      for (const s of [72, 434])
        for (let o = 0; o < 22; o++) g0(t, s, o * 94 + 20, 4.97);
      for (let s = 0; s < 12; s++)
        (k(t, 76, s * 176 + 56, 352, 6, 1, "#203044"),
          k(t, 76, s * 176 + 62, 352, 3, 1, "#c3cbd5"));
      for (let s = 0; s < 3; s++) {
        const o = 238 + 634 * s;
        (t.save(), t.translate(256, o));
        const a = new Path2D(
          "M-126 7 L0 -124 L126 7 L126 85 L0 -42 L-126 85 Z",
        );
        ((t.fillStyle = "#f1b040"),
          t.fill(a),
          t.translate(0, 135),
          (t.fillStyle = "#fff2c3"),
          t.fill(a),
          t.restore());
      }
      for (let s = 0; s < 1823; s++)
        k(
          t,
          12 + e() * 482,
          e() * 2048,
          2 + e() * 13,
          1 + e() * 4,
          0,
          "#17213736",
        );
    }),
  );
  return (
    (i.anisotropy = 8),
    new ve({ map: i, roughness: 0.512, metalness: 0.226 })
  );
}
function K2(i, t, e) {
  const s = lt(1, 1, (o, a) => [(o - 0.5) * t, 0.018, (0.5 - a) * e]);
  H(i, s, Z2());
}
function X2(i, t) {
  (b(i, b0, 0, t + 0.022, -2.047, 1.662, 0.1, 4.21, 0.044),
    b(i, E1, 0, t + 0.093, -2.047, 1.586, 0.181, 4.119, 0.082, 2),
    ms(i, 0, t + 0.189, -2.047, 1.432, 3.898, [322, 2, 1021, 1386]));
  for (const e of [-1, 1])
    (b(i, to, e * 0.984, t + 0.018, -2.047, 0.051, 0.036, 5.38),
      b(i, b0, e * 0.751, t + 0.033, 2.371, 0.048, 0.042, 2.894));
  (b(i, b0, 0, t + 0.026, 2.29, 1.212, 0.046, 1.116, 0.019),
    ms(i, 0, t + 0.054, 2.29, 1.173, 1.073, [322, 1398, 1021, 2045]));
}
const Pa = new Map();
function Z0(i, t = 0.319, e = 0.274) {
  const s = [i, t, e].join(":"),
    o = Pa.get(s);
  if (o) return o;
  const a = new ve({ color: i, roughness: t, metalness: e });
  return (
    (a.userData.unique = !0),
    (a.onBeforeCompile = (n) => {
      const r = `varying vec3 finishWorld; varying vec3 finishPoint;
`;
      ((n.vertexShader =
        r +
        n.vertexShader.replace(
          "#include <project_vertex>",
          `
      #include <project_vertex>
      finishWorld=(modelMatrix*vec4(transformed,1.)).xyz;
      finishPoint=position;
    `,
        )),
        (n.fragmentShader =
          r +
          n.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
      vec3 dir=normalize(cameraPosition-finishWorld);
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      vec3 ref=reflect(-dir,n);
      float rim=1.-max(0.,dot(dir,n));
      float rayZ=finishWorld.z+ref.z*(.85+abs(ref.y)*3.2);
      float beam=pow(max(0.,cos(.68*rayZ+ref.y*2.1+finishWorld.x*.51)),8.);
      float floorLine=abs(sin(finishWorld.y*.87+ref.y*1.94));
      float lightBand=1.-smoothstep(.09,.38,floorLine);
      float blue=sin(rayZ*.203+n.x*1.6)*.5+.5;
      vec3 street=mix(vec3(.51,.223,.076),vec3(.109,.378,.69),blue);
      outgoingLight+=street*(.014+beam*.094+lightBand*.129)*(.73+rim)*(.62+.38*n.y);
      outgoingLight+=pow(rim,4.)*vec3(.044,.066,.097);
      outgoingLight*=.979+.02*cos(finishPoint.y*182.)+.014*cos(finishPoint.y*63.);
      #include <opaque_fragment>
    `,
          )));
    }),
    Pa.set(s, a),
    a
  );
}
function O1(i, t, e, s, o) {
  const a = Math.sign(t),
    n = (h) => t + o * a * h,
    r = 1513504,
    l = St(12174793, 0.312, 0.281);
  for (const [h, f, d, u] of [
    [1, 0.513, 0, r],
    [0.714, 0.051, 0.259, 3289670],
    [0.625, 0.041, 0.293, l],
    [0.425, 0.031, 0.323, 3753033],
    [0.28, 0.047, 0.353, l],
  ])
    P(i, u, n(d), e, s, o * h, o * f, 18).rotation.z = Math.PI / 2;
  At(i, l, n(0.323), e, s, 0.474 * o, 0.027 * o, 18).rotation.y = Math.PI / 2;
  const c = lt(
    16,
    1,
    (h, f) => {
      const d = Math.PI * h,
        u = (1.002 + f * 0.117) * o;
      return [n(0.217), e + u * Math.sin(d), s + u * Math.cos(d)];
    },
    a < 0,
  );
  H(i, c, 2500662);
}
function H0(i, t, e, s = 6) {
  const o = 4 * (s + 1);
  return H(
    i,
    lt(
      o,
      e.length - 1,
      (a, n) => {
        const [r, l, c, h, f = 0] = e[Math.round(n * (e.length - 1))],
          d = Math.round(a * o) % o,
          u = Math.floor(d / (s + 1)),
          p = d % (s + 1),
          m = (u + p / s) * Math.PI * 0.5,
          v = u < 2 ? l - h : h - l,
          g = u === 1 || u === 2 ? h - c : c - h;
        return [v + h * Math.sin(m), r, f + g + h * Math.cos(m)];
      },
      !1,
      !0,
    ),
    t,
  );
}
const Oe = 1252134,
  y0 = 790556,
  Oi = Z0(12241107, 0.461, 0.361),
  Yt = St(6451068, 0.36, 0.24),
  U0 = St(12832991, 0.258, 0.42),
  mo = _(16768395, 2.03),
  J2 = _(14874623, 4.21),
  Aa = _(16718355, 2.619),
  La = 16035659;
function Pe(i, t) {
  return (
    0.158 -
    0.051 * (t - 1.172) ** 2 -
    0.092 * (i / 1.26) ** 2 -
    0.146 * (Math.abs(i) / 1.304) ** 7
  );
}
function Wo(i, t, e, s) {
  const o = e.length - 1;
  return H(
    i,
    lt(24, o * 3, (a, n) => {
      const r = Math.min(o - 1, Math.floor(n * o)),
        l = n * o - r,
        [c, h] = e[r],
        [f, d] = e[r + 1],
        u = c + l * (f - c),
        p = (a * 2 - 1) * (h + l * (d - h));
      return [p, u, Pe(p, u) + s];
    }),
    t,
  );
}
function tc(i, t, e) {
  const s = t * 0.939,
    o = 0.806,
    a = Pe(s, o),
    n = e ? J2 : Aa,
    r = at(i, s, o, a + 0.028);
  ((r.rotation.y = 0.256 * t),
    b(r, Yt, 0, 0, 0, 0.598, 0.353, 0.104, 0.049),
    b(r, Oe, 0, 0, 0.036, 0.552, 0.307, 0.103, 0.046));
  for (let l = 0; l < 2; l++) {
    const c = l ? 0.068 : 0.103,
      h = (l ? 0.129 : -0.087) * t;
    (At(r, U0, h, 0, 0.091, c, 0.013, 14),
      (P(
        r,
        l ? (e ? mo : Aa) : n,
        h,
        0,
        0.098,
        c * 0.844,
        0.023,
        14,
      ).rotation.x = Math.PI / 2));
  }
  (b(r, n, t * 0.022, 0.128, 0.101, 0.388, 0.022, 0.019),
    Pt(
      r,
      -0.051 * t,
      0.014,
      0.114,
      e ? 12577535 : 16716855,
      0.868,
      e ? 0.651 : 0.29,
      0.556,
    ));
  for (const l of [...r.children]) i.attach(l);
  i.remove(r);
}
function ec(i, t, e, s, o) {
  const a = at(i, 0, 0, o * rt.train.d * 0.5);
  (o < 0 && (a.rotation.y = Math.PI),
    Wo(
      a,
      Oi,
      [
        [0.314, 0.872],
        [0.383, 1.128],
        [0.531, 1.292],
        [0.688, 1.311],
        [0.904, 1.317],
        [1.123, 1.316],
        [1.593, 1.32],
        [2.441, 1.317],
        [2.819, 1.296],
        [3.023, 1.253],
        [3.164, 1.128],
        [3.213, 0.897],
      ],
      0,
    ),
    Wo(
      a,
      s,
      [
        [0.946, 1.326],
        [1.089, 1.321],
        [1.438, 1.306],
        [2.748, 1.282],
        [2.916, 1.243],
        [3.073, 1.131],
        [3.132, 0.991],
        [3.158, 0.801],
      ],
      0.017,
    ),
    Wo(
      a,
      y0,
      [
        [1.007, 0.66],
        [1.041, 0.948],
        [1.117, 1.117],
        [1.247, 1.2],
        [1.435, 1.229],
        [2.639, 1.197],
        [2.83, 1.137],
        [2.94, 1.037],
        [3.019, 0.748],
      ],
      0.034,
    ));
  const n = (c, h) => {
    const f =
        (c * 2 - 1) *
        (1.13 - 0.028 * h - 0.116 * Math.pow(Math.abs(h * 2 - 1), 11)),
      d = 1.27 + 1.09 * h + 0.046 * f * f * (1 - h);
    return [f, d, Pe(f, d) + 0.052];
  };
  N0(a, wt.metro, n, [0.015, 0.127, 0.985, 0.988], 16);
  for (const c of [-1, 1]) {
    tc(a, c, o === 1);
    const h = (u, p, m, v = 0) => {
      I(
        a,
        m,
        u.map(([g, y]) => [c * g, y, Pe(g, y) + 0.062 + v]),
        p,
        u.length * 2,
        5,
      );
    };
    (h(
      [
        [0.032, 2.374],
        [0.71, 2.374],
        [1.046, 2.361],
      ],
      0.012,
      Yt,
    ),
      h(
        [
          [0.201, 1.197],
          [0.58, 1.25],
          [0.956, 1.678],
        ],
        0.019,
        y0,
        0.014,
      ),
      h(
        [
          [0.713, 1.376],
          [0.966, 1.723],
          [1.073, 1.99],
        ],
        0.021,
        Oe,
        0.027,
      ),
      h(
        [
          [0.421, 1.131],
          [0.963, 1.186],
          [1.076, 1.214],
        ],
        0.011,
        U0,
      ),
      h(
        [
          [0.424, 0.351],
          [0.981, 0.354],
          [1.176, 0.396],
        ],
        0.031,
        Yt,
        -0.038,
      ),
      (b(
        a,
        Yt,
        0.682 * c,
        0.48,
        Pe(0.682, 0.48) + 0.016,
        0.535,
        0.064,
        0.067,
        0.022,
      ).rotation.y = c * 0.086));
    const f = c * 1.166,
      d = 2.953;
    P(a, mo, f, d, Pe(f, d) + 0.026, 0.043, 0.027, 9).rotation.x = Math.PI / 2;
  }
  I(
    a,
    Oe,
    [
      [0, 1.237, Pe(0, 1.237) + 0.071],
      [0, 1.819, Pe(0, 1.819) + 0.071],
      [0, 2.385, Pe(0, 2.385) + 0.071],
    ],
    0.026,
    6,
    6,
  );
  const r = t.stamp(a, "train" + (e || ""), 0, 0, 0, 1, 1),
    l = r.geometry.getAttribute("uv");
  ((r.geometry = lt(20, 3, (c, h) => {
    const f = 1.96 * (c - 0.5),
      d = 2.438 + 0.459 * h;
    return [
      f,
      d,
      Pe(f, d) + 0.048,
      l.getX(0) + (l.getX(1) - l.getX(0)) * c,
      l.getY(2) + (l.getY(0) - l.getY(2)) * h,
    ];
  })),
    b(a, y0, 0, 0.491, 0.118, 1.096, 0.418, 0.224, 0.089, 2),
    b(a, Yt, 0, 0.461, 0.236, 0.556, 0.264, 0.163, 0.044),
    b(a, Oe, 0, 0.466, 0.322, 0.374, 0.144, 0.045, 0.018));
  for (const c of [-1, 1])
    P(a, U0, 0.39 * c, 0.491, 0.224, 0.043, 0.038, 8).rotation.x = Math.PI / 2;
  for (const c of [...a.children]) i.attach(c);
  i.remove(a);
}
function sc(i, t, e, s, o) {
  const { w: a, d: n } = rt.train,
    r = a * 0.5,
    l = n * 0.5,
    c = (h, f, d, u, p, m, v = 0.015, g = 0) =>
      b(i, h, e * (r + m), f, d, v, u, p, g);
  for (let h = 0; h < 7; h++) {
    const f = (h - 3) * 2.512;
    if (h % 2 === 0) {
      c(Oe, 1.555, f, 2.376, 1.665, 0.002, 0.025);
      for (const d of [-1, 1]) {
        const u = f + d * 0.394;
        (c(Oi, 1.556, u, 2.284, 0.754, 0.019, 0.019),
          c(Oe, 1.999, u, 1.121, 0.568, 0.028, 0.026, 0.013));
        const p = 0.329 + 0.156 * d;
        (us(
          i,
          wt.metroSide,
          e * (r + 0.044),
          2.001,
          u,
          0.511,
          1.032,
          e * Math.PI * 0.5,
          [p, 0.151, p + 0.287, 0.971],
        ),
          c(mo, 2.502, u, 0.026, 0.502, 0.046),
          c(s, 1.057, u, 0.184, 0.762, 0.035),
          c(Yt, 0.528, u, 0.029, 0.734, 0.032),
          c(La, 1.304, u, 0.041, 0.628, 0.033),
          c(Yt, 1.852, u - d * 0.33, 0.31, 0.022, 0.033));
      }
      (t.stamp(
        i,
        "notice",
        e * (r + 0.051),
        1.314,
        f,
        0.73,
        0.122,
        e * Math.PI * 0.5,
      ),
        c(Yt, 0.367, f, 0.076, 1.708, 0.027, 0.078),
        c(La, 0.387, f, 0.023, 1.681, 0.068),
        c(y0, 2.799, f, 0.129, 1.59, 0.009, 0.021));
      for (let d = 0; d < 3; d++)
        c(Yt, 2.749 + d * 0.047, f, 0.018, 1.519, 0.026);
      c(mo, 2.84, f + 0.94, 0.042, 0.145, 0.031);
    } else {
      c(y0, 1.996, f, 1.205, 2.372, 0.004, 0.039, 0.018);
      const d = h === 3 ? wt.tramSide : wt.metroSide,
        u = h === 5 ? 0.098 : 0.005;
      (us(i, d, e * (r + 0.027), 2.004, f, 2.264, 1.107, e * Math.PI * 0.5, [
        u,
        0.141,
        0.91 + u,
        0.999,
      ]),
        c(U0, 2.532, f, 0.027, 2.248, 0.037),
        c(Oe, 2.013, f, 1.154, 0.054, 0.038),
        c(Yt, 1.381, f, 0.027, 2.378, 0.022));
      for (let p = 0; p < 3; p++)
        c(Yt, 0.499 + p * 0.061, f, 0.019, 3.27, 0.012);
    }
  }
  for (const h of [-1, 1]) {
    const f = (l - 0.743) * h;
    (c(y0, 1.962, f, 1.312, 0.792, 0.005, 0.026),
      us(
        i,
        wt.metro,
        e * (r + 0.026),
        1.966,
        f,
        0.701,
        1.214,
        e * Math.PI * 0.5,
        [0.068, 0.159, 0.394, 0.966],
      ),
      c(Yt, 1.531, f - h * 0.451, 2.191, 0.017, 0.019),
      c(U0, 1.596, f - h * 0.387, 0.171, 0.026, 0.036),
      c(y0, 0.698, f, 0.184, 0.561, 0.012, 0.013));
    for (let d = 0; d < 3; d++)
      c(Yt, 0.628 + d * 0.055, f, 0.023, 0.532, 0.018);
  }
  (c(U0, 2.946, 0, 0.056, n - 1.144, 0.007, 0.039),
    c(Yt, 2.895, 0, 0.047, n - 1.144, 0.009),
    c(Oe, 0.313, 0, 0.114, n - 1.732, -0.064, 0.082),
    t.stamp(
      i,
      "train" + (o || ""),
      e * (r + 0.049),
      2.789,
      0,
      1.319,
      0.246,
      e * Math.PI * 0.5,
    ));
}
function oc(i, t) {
  const e = new X(),
    { w: s, h: o, d: a } = rt.train,
    n = Z0([14686257, 12129841, 2203078][t]),
    r = s * 0.5,
    l = a * 0.5;
  (b(e, Oe, 0, 0.346, 0, s - 0.226, 0.523, a - 0.421, 0.129),
    H0(e, Oi, [
      [0.291, r - 0.073, l - 0.122, 0.281],
      [0.35, r - 0.012, l - 0.073, 0.264],
      [0.581, r, l - 0.052, 0.261],
      [1.38, r, l - 0.051, 0.251],
      [2.69, r, l - 0.134, 0.244],
      [2.946, r - 0.011, l - 0.217, 0.261],
      [3.062, r - 0.042, l - 0.256, 0.263],
      [3.167, r - 0.082, l - 0.296, 0.269],
      [3.226, r - 0.181, l - 0.359, 0.277],
      [3.249, r - 0.307, l - 0.462, 0.201],
      [3.251, 0.001, l - 0.512, 0.001],
    ]),
    H0(e, n, [
      [0.96, r + 0.011, l - 0.031, 0.256],
      [1.153, r + 0.011, l - 0.031, 0.256],
    ]));
  for (const c of [-1, 1]) (sc(e, i, c, n, t), ec(e, i, t, n, c));
  return (Q2(e, s, o, a), e);
}
const ae = St(12963800, 0.29, 0.467),
  za = _(16773075, 3.941),
  ja = _(16748830, 1.82),
  ic = _(14423090, 2.036),
  ne = 1448743,
  Ta = Z0(12831952, 0.286, 0.411),
  qs = Z0(12651804, 0.239, 0.174);
function ac(i, t) {
  const e = new X();
  (b(e, ne, 0, 0.311, 0, 1.905, 0.278, 4.306, 0.112),
    H0(e, qs, [
      [0.254, 0.876, 2.137, 0.183],
      [0.314, 0.976, 2.218, 0.214],
      [0.402, 0.995, 2.274, 0.198],
      [0.558, 1.017, 2.267, 0.186],
      [0.783, 1.022, 2.24, 0.196],
      [0.836, 1.02, 2.186, 0.235],
      [0.878, 0.983, 2.095, 0.261],
      [0.927, 0.965, 1.729, 0.205, -0.109],
      [0.951, 0.946, 1.46, 0.151, -0.226],
      [0.953, 0.001, 1.379, 0.001, -0.238],
    ]),
    H0(e, ne, [
      [0.433, 1.023, 2.288, 0.191],
      [0.503, 1.024, 2.28, 0.195],
    ]),
    H0(e, ae, [
      [0.506, 1.024, 2.278, 0.195],
      [0.524, 1.024, 2.277, 0.195],
    ]));
  const s = (r) => 0.97 - 0.161 * r + 0.024 * Math.sin(r * Math.PI),
    o = (r) => 1.269 - 0.574 * r,
    a = (r) => -1.713 + 0.487 * r,
    n = (r) => 0.908 + r * 0.517;
  (N0(
    e,
    wt.taxi,
    (r, l) => [(r * 2 - 1) * s(l), n(l), o(l) + Math.sin(Math.PI * r) * 0.085],
    [0, 0.106, 1, 1],
    9,
  ),
    N0(
      e,
      wt.taxi,
      (r, l) => [
        (1 - r * 2) * s(l),
        n(l),
        a(l) - Math.sin(Math.PI * r) * 0.044,
      ],
      [0.541, 0.15, 0.995, 0.95],
      8,
    ),
    H0(e, Ta, [
      [1.393, 0.828, 0.998, 0.121, -0.254],
      [1.428, 0.842, 1.017, 0.154, -0.241],
      [1.461, 0.812, 0.956, 0.22, -0.245],
      [1.485, 0.641, 0.791, 0.254, -0.246],
      [1.49, 0.001, 0.663, 0.001, -0.242],
    ]));
  for (const r of [-1, 1]) {
    N0(
      e,
      wt.tramSide,
      (l, c) => [r * s(c), n(c), a(c) * (1 - l) + o(c) * l],
      [0.014, 0.152, 0.964, 0.926],
      6,
    );
    for (const l of [o, a]) {
      const c = Array.from({ length: 4 }, (h, f) => {
        const d = f / 3;
        return [r * s(d), n(d), l(d)];
      });
      (I(e, ne, c, 0.052, 5, 7),
        I(
          e,
          l === o ? Ta : qs,
          c.map(([h, f, d]) => [h + r * 0.016, f, d]),
          0.043,
          5,
          7,
        ));
    }
    (I(
      e,
      ae,
      [
        [r * 0.819, 1.418, -1.188],
        [r * 0.836, 1.451, -0.25],
        [r * 0.819, 1.414, 0.679],
      ],
      0.021,
      7,
      6,
    ),
      I(
        e,
        ne,
        [
          [r * 0.973, 0.94, 0.056],
          [r * 0.92, 1.186, 0.028],
          [r * 0.823, 1.416, 0.002],
        ],
        0.048,
        5,
        7,
      ),
      I(
        e,
        ae,
        [
          [r * 0.971, 0.936, -1.45],
          [r * 0.934, 1.116, -1.329],
          [r * 0.813, 1.421, -1.126],
        ],
        0.022,
        4,
        5,
      ),
      b(e, ne, r * 0.976, 0.941, -0.211, 0.041, 0.046, 2.849),
      b(e, ae, r * 0.985, 0.934, -0.228, 0.033, 0.018, 2.874));
    for (const l of [-1.156, 0.034, 1.096])
      I(
        e,
        6100001,
        [
          [r * 0.999, 0.411, l - 0.03],
          [r * 1.027, 0.583, l],
          [r * 1.025, 0.791, l],
          [r * 0.973, 0.936, l - 0.035],
        ],
        0.007,
        5,
        4,
      );
    for (const l of [-0.995, 0.143])
      (V(e, 7607583, r * 1.023, 0.832, l, 0.012, 0.043, 0.134, !0),
        b(e, ae, r * 1.035, 0.839, l, 0.031, 0.03, 0.191, 0.011));
    (I(
      e,
      ne,
      [
        [r * 0.95, 0.994, 0.96],
        [r * 1.075, 1.016, 0.921],
      ],
      0.032,
      1,
    ),
      V(e, qs, r * 1.071, 1.054, 0.936, 0.113, 0.072, 0.108, !0),
      V(e, ae, r * 1.071, 1.059, 0.872, 0.092, 0.048, 0.046, !0));
    for (const l of [-1.437, 1.397]) O1(e, r * 0.957, 0.347, l, 0.348);
    for (const l of [-0.73, 0.731])
      b(e, ae, r * 1.018, 0.573, l, 0.032, 0.028, 1.443);
    (i.stamp(
      e,
      "area",
      1.029 * r,
      0.716,
      0.607,
      0.853,
      0.191,
      (r * Math.PI) / 2,
    ),
      I(
        e,
        ne,
        [
          [r * 0.856, 0.971, 1.23],
          [r * 0.62, 0.989, 1.253],
          [r * 0.173, 1.059, 1.192],
        ],
        0.014,
        4,
        5,
      ),
      I(
        e,
        qs,
        [
          [r * 0.541, 0.935, 1.375],
          [r * 0.541, 0.901, 1.841],
          [r * 0.51, 0.862, 2.144],
        ],
        0.014,
        5,
        5,
      ),
      b(e, ae, r * 0.734, 0.69, 2.239, 0.491, 0.239, 0.066, 0.028),
      b(e, ne, r * 0.718, 0.688, 2.264, 0.442, 0.224, 0.054, 0.021),
      b(e, za, r * 0.71, 0.704, 2.289, 0.381, 0.138, 0.021, 0.01));
    for (let l = 0; l < 5; l++)
      b(e, ae, r * (0.574 + 0.068 * l), 0.704, 2.304, 0.008, 0.125, 0.009);
    (b(e, ja, r * 0.945, 0.688, 2.228, 0.077, 0.14, 0.126, 0.029),
      b(e, za, r * 0.786, 0.375, 2.258, 0.172, 0.064, 0.038, 0.014),
      Pt(e, 0.739 * r, 0.694, 2.334, 16764039, 0.821, 0.513, 0.541),
      b(e, ne, r * 0.689, 0.698, -2.234, 0.492, 0.191, 0.076, 0.034),
      b(e, ic, r * 0.702, 0.731, -2.266, 0.429, 0.096, 0.024),
      b(e, ja, r * 0.894, 0.672, -2.257, 0.084, 0.047, 0.033),
      Pt(e, 0.71 * r, 0.721, -2.294, 16721442, 0.498, 0.326));
  }
  (b(e, ae, 0, 0.684, 2.262, 1.035, 0.285, 0.062, 0.029),
    b(e, ne, 0, 0.684, 2.29, 0.968, 0.246, 0.047, 0.015));
  for (let r = 0; r < 5; r++)
    b(e, ae, 0, 0.583 + r * 0.048, 2.32, 0.948, 0.017, 0.021);
  (V(e, ae, 0, 0.707, 2.338, 0.078, 0.063, 0.017, !0),
    b(e, ne, 0, 0.357, 2.255, 1.26, 0.159, 0.053, 0.022),
    i.stamp(e, "fplate" + t, 0, 0.414, 2.31, 0.529, 0.137),
    i.stamp(e, "p" + (t || ""), 0, 0.502, -2.301, 0.529, 0.146, Math.PI),
    i.stamp(e, "capacity", 0.473, 0.425, 2.301, 0.176, 0.176),
    b(e, ne, 0, 1.492, -0.054, 0.774, 0.046, 0.295, 0.019),
    b(e, 16640455, 0, 1.583, -0.054, 0.717, 0.192, 0.277, 0.046, 2));
  for (const r of [-1, 1])
    i.stamp(
      e,
      "taxi",
      0,
      1.583,
      -0.054 + 0.141 * r,
      0.68,
      0.175,
      r === 1 ? 0 : Math.PI,
    );
  return (Pt(e, 0, 1.583, 0.094, 16756836, 0.563, 0.117, 0.261), e);
}
const nt = 1513257,
  vs = 15898425,
  Ca = 16771004,
  Dt = St(12111595, 0.31, 0.41),
  No = St(1718099, 0.22, 0.23),
  gi = _(16773078, 3.87),
  D1 = _(16720667, 3.2),
  bs = _(16757817, 3.4),
  nc = _(16767647, 1.93),
  H1 = _(7920127, 1.85),
  rc = _(16762232, 2.1);
function Ia(i, t, e, s, o, a = !1) {
  ((P(i, nt, t, e, s, o * 1.3, 0.08).rotation.x = Math.PI / 2),
    At(i, Dt, t, e, s + 0.045, o * 1.09, o * 0.126, 16),
    V(i, a ? D1 : gi, t, e, s + 0.06, o, o, o * 0.26, !0));
}
function Ra(i, t, e) {
  const s = t ? "bus" : "tram",
    o = new X(),
    { w: a, h: n, d: r } = rt[s],
    l = e || "",
    c = Z0(
      (t ? [13243687, 1852038, 10892098] : [553307, 10040903, 2510733])[e],
      0.381,
      0.179,
    ),
    h = Z0(
      (t ? [14429737, 16169531, 15721171] : [15652261, 16764541, 9887464])[e],
      0.409,
      0.123,
    ),
    f = a * 0.5,
    d = r * 0.5,
    u = t ? nt : 4338476;
  (b(o, nt, 0, 0.407, 0, a - 0.27, 0.52, r - 0.295, 0.16),
    b(o, u, 0, n * 0.534, 0, a - 0.147, n - 0.547, r - 0.134, 0.088),
    b(o, c, 0, 0.905, 0, a, 0.991, r, 0.115, 2),
    b(o, No, 0, 1.906, 0, a - 0.034, 1.387, r - 0.044, 0.138, 2),
    b(o, h, 0, 2.864, 0, a, 0.69, r, 0.099, 2),
    b(o, No, 0, n - 0.838, 0, a - 0.041, 1.39, r - 0.035, 0.127),
    b(o, h, 0, n - 0.102, 0, a, 0.227, r, 0.087, 2),
    t ||
      (b(o, c, 0, 3.228, 0, a - 0.011, 0.18, r - 0.011, 0.046),
      b(o, 13277783, 0, 3.182, 0, a + 0.019, 0.041, r + 0.041, 0.018)));
  for (const p of [1.227, 2.53, n - 1.43, n - 0.226])
    b(o, t ? nt : c, 0, p, 0, a + 0.018, 0.072, r + 0.024, 0.02);
  for (const p of [-1, 1]) {
    for (const m of [1.88, n - 0.847]) {
      const v = p * (d - 0.01),
        g = m > 2.5,
        y = t && g,
        x = g
          ? (t
              ? [wt.cat, wt.passengers, wt.tramSide]
              : [wt.passengers, wt.cat, wt.metroSide])[e]
          : t
            ? wt.bus
            : wt.tram;
      b(o, nt, 0, m, v, a - 0.17, 1.17, 0.031, 0.012);
      const S = e === 2 ? 0.108 : e === 1 ? 0.031 : 0;
      N0(
        o,
        x,
        (M, A) => {
          const j = t ? 0.103 : 0.038,
            R = (1 - (M * 2 - 1) ** 2) * j;
          return [
            (M - 0.5) * (a - 0.274) * p,
            m + (y ? 0.061 : 0) + (A - 0.5) * (y ? 1.007 : 1.082),
            v + p * (0.034 + R),
          ];
        },
        [S, 0.02, 1 - S, 0.982],
        6,
      );
      for (const M of [-1, 1])
        if (
          (b(
            o,
            t ? nt : h,
            f * M * 0.896,
            m,
            v + p * 0.053,
            0.065,
            1.169,
            0.075,
          ),
          b(o, c, f * M * 0.953, m, v - p * 0.061, 0.123, 1.2, 0.134, 0.02),
          g &&
            !t &&
            (b(o, 10840116, 0.605 * M, m, v + p * 0.074, 0.047, 1.093, 0.041),
            b(o, 16371591, 0.614 * M, m, v + p * 0.098, 0.013, 1.077, 0.013)),
          !g)
        ) {
          const A = p * (t ? 0.155 : 0.096);
          (I(
            o,
            nt,
            [
              [M * 0.121, m - 0.537, v + A],
              [M * 0.59, m - 0.138, v + A],
            ],
            0.016,
            1,
            4,
          ),
            I(
              o,
              nt,
              [
                [M * 0.446, m - 0.461, v + A],
                [M * 0.783, m + 0.211, v + A],
              ],
              0.022,
              1,
              4,
            ));
        }
      if (
        ((!t || !g) &&
          b(
            o,
            t ? nt : c,
            0,
            m,
            v + p * (t ? 0.146 : 0.077),
            0.046,
            1.137,
            0.037,
          ),
        b(
          o,
          t ? nt : h,
          0,
          m - (y ? 0.452 : 0.547),
          v + p * 0.047,
          a - 0.16,
          0.063,
          0.064,
        ),
        t || b(o, c, 0, m + 0.364, v + p * 0.086, a - 0.243, 0.037, 0.031),
        b(o, u, 0, m + 0.514, v + p * 0.094, a - 0.177, 0.029, 0.097),
        g)
      )
        for (const M of [-1, 1])
          b(
            o,
            rc,
            M * f * 0.818,
            n - 0.121,
            v + p * 0.013,
            0.206,
            0.049,
            0.047,
            0.017,
          );
    }
    if (
      (b(o, nt, 0, 2.857, d * p, a - 0.127, 0.631, 0.062, 0.026),
      b(o, t ? nt : c, 0, 3.152, d * p, a - 0.05, 0.068, 0.126, 0.022),
      !t)
    ) {
      (b(o, c, 0, n + 0.167, (d - 0.315) * p, 0.621, 0.365, 0.155, 0.061),
        i.stamp(
          o,
          "car" + e,
          0,
          n + 0.176,
          (d - 0.23) * p,
          0.53,
          0.312,
          p === 1 ? 0 : Math.PI,
        ));
      for (const m of [-1, 1])
        I(
          o,
          Dt,
          [
            [m * 0.261, n - 0.057, (d - 0.32) * p],
            [m * 0.261, n + 0.21, (d - 0.31) * p],
          ],
          0.019,
          1,
          4,
        );
    }
    i.stamp(
      o,
      s + l,
      0,
      2.858,
      (d + 0.035) * p,
      a - 0.22,
      0.49,
      p === 1 ? 0 : Math.PI,
    );
  }
  for (const p of [-1, 1]) {
    const m = f * p;
    for (const v of [1.88, n - 0.84]) {
      const g = t ? 8 : 9,
        y = (r - 0.31) / g;
      for (let x = 0; x < g; x++) {
        const S = -d + 0.155 + (x + 0.5) * y;
        b(o, nt, m, v, S, 0.055, 1.16, y - 0.036);
        const M = (x + e * 3 + (v > 2.5 ? 3 : 0) + (p > 0 ? 1 : 0)) % 8,
          A = [
            wt.tramSide,
            wt.tramSide,
            wt.metroSide,
            wt.metroSide,
            wt.cat,
            wt.passengers,
            wt.tramSide,
            wt.metroSide,
          ][M],
          j = (M % 2) * 0.461;
        (us(
          o,
          A,
          m + p * 0.042,
          v + 0.018,
          S,
          y - 0.125,
          1.022,
          p * Math.PI * 0.5,
          [0.023 + j, 0.148, 0.513 + j, 0.961],
        ),
          b(o, c, m + 0.055 * p, v + 0.319, S, 0.014, 0.039, y - 0.12),
          b(o, h, m + 0.05 * p, v, S - y / 2, 0.039, 1.221, 0.06));
      }
    }
    for (const v of [d - 1.135, t ? -0.698 : -d + 1.123]) {
      b(o, nt, m + p * 0.076, 1.39, v, 0.053, 2.489, 1.235);
      for (const g of [-1, 1])
        (b(o, No, m + p * 0.119, 1.46, v + g * 0.287, 0.044, 2.099, 0.493),
          us(
            o,
            wt.metroSide,
            m + p * 0.151,
            1.708,
            v + g * 0.287,
            0.464,
            1.367,
            p * Math.PI * 0.5,
            [0.511 + g * 0.107, 0.048, 0.718 + g * 0.107, 0.943],
          ),
          b(o, vs, m + p * 0.157, 1.373, v + g * 0.102, 0.014, 0.621, 0.036),
          b(o, nc, m + p * 0.167, 2.411, v + g * 0.287, 0.017, 0.061, 0.443));
    }
    (b(o, t ? 12234628 : 14268785, m, 0.58, 0, 0.08, 0.062, r - 0.21),
      b(o, u, m, 0.425, 0, 0.087, 0.106, r - 0.236));
    for (const v of [-1, 1]) {
      const g = v * (d - 0.966);
      if ((b(o, nt, m + p * 0.034, 2.873, g, 0.127, 0.414, 1.466, 0.051), t))
        i.stamp(
          o,
          "side" + e,
          m + p * 0.104,
          2.872,
          g,
          1.404,
          0.379,
          p * Math.PI * 0.5,
        );
      else {
        i.stamp(
          o,
          "car" + e,
          m + p * 0.103,
          2.878,
          g,
          0.55,
          0.345,
          p * Math.PI * 0.5,
        );
        for (const y of [-1, 1])
          b(
            o,
            11898199,
            m + p * 0.107,
            2.856,
            g + y * 0.521,
            0.017,
            0.043,
            0.279,
          );
      }
      b(o, bs, m + p * 0.051, 0.722, g, 0.043, 0.056, 0.164);
    }
    i.stamp(
      o,
      "ad" + l,
      p * (f + 0.065),
      2.835,
      0,
      5.88,
      0.546,
      (p * Math.PI) / 2,
    );
    for (const v of t ? [2.6, -2.18, -3.35] : [2.52, -2.52])
      O1(o, p * (f - 0.071), 0.47, v, 0.452);
    for (const v of [1, -1]) {
      if (
        (p < 0 && b(o, Dt, 0, 0.46, d * v, a + 0.035, 0.146, 0.193, 0.055),
        b(o, nt, 0.8 * p, 0.892, d * v, 0.541, 0.312, 0.102, 0.044),
        v > 0 && t)
      ) {
        (b(o, Dt, 0.792 * p, 0.916, d + 0.056, 0.497, 0.257, 0.063, 0.028),
          b(o, nt, 0.781 * p, 0.912, d + 0.088, 0.477, 0.221, 0.044, 0.021));
        for (let g = 0; g < 2; g++) {
          const y = (0.679 + 0.171 * g) * p;
          ((P(o, gi, y, 0.908, d + 0.123, 0.072, 0.019, 12).rotation.x =
            Math.PI / 2),
            At(o, Dt, y, 0.908, d + 0.135, 0.077, 0.011, 13));
        }
        b(o, gi, 0.793 * p, 1.012, d + 0.127, 0.433, 0.023, 0.019);
      } else
        v > 0
          ? Ia(o, 0.729 * p, 0.897, d + 0.041, 0.119)
          : b(o, D1, 0.792 * p, 0.894, -d - 0.062, 0.346, 0.156, 0.034, 0.012);
      (b(
        o,
        bs,
        p * 0.988,
        0.899,
        v * (d + (t ? 0.123 : 0.059)),
        0.087,
        0.155,
        0.044,
      ),
        Pt(
          o,
          0.741 * p,
          0.898,
          v * (d + 0.115),
          v > 0 ? 16767627 : 16717341,
          v > 0 ? 1.078 : 0.701,
          v > 0 ? 0.427 : 0.421,
        ),
        b(
          o,
          t ? Dt : Ca,
          p * 0.968,
          0.661,
          v * (d + 0.012),
          0.08,
          0.144,
          0.036,
        ));
    }
    (I(
      o,
      nt,
      [
        [p * f, 2.33, d - 0.088],
        [p * (f + 0.21), 2.312, d + 0.09],
        [p * (f + 0.187), 2.033, d + 0.233],
      ],
      0.034,
      6,
    ),
      b(o, c, p * (f + 0.178), 2.039, d + 0.225, 0.122, 0.29, 0.105, 0.05));
  }
  if (
    (i.stamp(o, "fplate" + e, 0, 0.723, d + 0.039, 0.595, 0.154),
    i.stamp(o, "p" + l, 0, 0.758, -d - 0.038, 0.595, 0.154, Math.PI),
    t)
  ) {
    b(o, nt, 0, 1.164, d, 1.085, 0.099, 0.045);
    for (let p = 0; p < 3; p++)
      b(o, nt, 0, 0.947 + p * 0.066, d + 0.012, 1.009, 0.033, 0.046);
    (b(o, Dt, 0, 0.558, d + 0.013, a * 0.925, 0.09, 0.038), X2(o, n));
    for (let p = 0; p < 7; p++)
      b(o, nt, 0, 0.931 + p * 0.046, -d - 0.024, 1.002, 0.022, 0.058);
    b(o, nt, 0, 0.565, d + 0.047, 0.954, 0.051, 0.086, 0.02);
  } else {
    (Ia(o, 0, 1.024, d + 0.027, 0.164),
      Pt(o, 0, 1.024, d + 0.149, 16771802, 1.083, 0.645));
    for (const m of [-1, 1])
      (I(
        o,
        Dt,
        [
          [0.98 * m, 0.567, d + 0.062],
          [0.855 * m, 0.548, d + 0.079],
          [0.331 * m, 0.546, d + 0.077],
          [0.287 * m, 0.696, d + 0.082],
        ],
        0.021,
        4,
        5,
      ),
        b(o, Ca, f * m, 0.708, 0, 0.09, 0.045, r - 0.403),
        b(o, c, f * m, n - 0.222, 0, 0.086, 0.071, r - 0.352));
    const p = 6640449;
    b(o, 12696488, 0, n + 0.014, 0, 2.113, 0.039, 9.728, 0.018);
    for (const m of [-1, 1]) {
      (b(o, p, m * 0.748, n + 0.051, -0.064, 0.096, 0.06, 9.265),
        b(o, c, m * f, n - 0.277, 0, 0.053, 0.079, r - 0.264));
      for (let v = 0; v < 4; v++) {
        const g = v * 1.96 - 2.912;
        (b(o, p, m * 0.749, n + 0.076, g, 0.169, 0.089, 0.218),
          b(o, Dt, m * 0.746, n + 0.126, g, 0.07, 0.036, 0.083));
      }
      I(
        o,
        nt,
        [
          [m * 0.224, n + 0.095, 0.529],
          [m * 0.092, n + 0.561, -0.46],
          [0, n + 0.647, -0.584],
        ],
        0.028,
        4,
        4,
      );
    }
    b(o, nt, 0, n + 0.141, 0.065, 0.402, 0.168, 1.031, 0.052);
    for (let m = 0; m < 4; m++)
      b(o, p, 0, n + 0.041, -3.55 + m * 2.23, 2.022, 0.04, 0.094);
    (I(
      o,
      nt,
      [
        [0, n + 0.181, 0.314],
        [0, n + 0.652, -0.543],
        [0, n + 2.781, -3.811],
      ],
      0.032,
      5,
      6,
    ),
      b(o, Dt, 0, n + 2.78, -3.826, 0.411, 0.073, 0.192, 0.023));
  }
  return o;
}
function $a(i, t) {
  const e = new X(),
    s = t ? 0.633 : 1.911,
    o = t ? e : at(e);
  t || (o.name = "clearance");
  for (const a of [-1, 1]) {
    const n = 1.158 * a;
    (b(e, nt, n, 0.076, 0, 0.401, 0.141, 0.67, 0.043),
      b(e, vs, n, s * 0.5, 0, 0.135, s, 0.142),
      t || b(o, Dt, n, s - 0.477, 0, 0.088, 0.714, 0.09),
      b(o, nt, n, s + 0.363, 0, 0.187, 0.095, 0.131),
      P(o, Dt, n, s + 0.421, 0, 0.104, 0.046, 12),
      P(o, bs, n, s + 0.493, 0, 0.082, 0.143, 12, 0.091),
      V(o, bs, n, s + 0.566, 0, 0.081, 0.047, 0.081, !0));
    for (let r = 0; r < 3; r++)
      P(o, 15696673, n, s + 0.457 + r * 0.039, 0, 0.092, 0.011, 12);
    (Pt(o, n, s + 0.501, 0.072, 16752168, 0.873, 0.962),
      P(e, Dt, n, 0.172, 0, 0.129, 0.077, 8));
    for (const r of [-1, 1]) P(e, 7171458, n, 0.154, 0.226 * r, 0.03, 0.04, 6);
    if (!t)
      for (let r = 0; r < 5; r++)
        b(e, nt, n, 0.235 + r * 0.282, 0, 0.144, 0.128, 0.15);
  }
  if (
    (b(o, nt, 0, s, 0, 2.595, 0.729, 0.196, 0.061, 2),
    b(o, Dt, 0, s + 0.329, 0, 2.514, 0.041, 0.208, 0.018),
    b(o, 4730664, 0, s - 0.304, 0.093, 2.478, 0.077, 0.039, 0.015),
    i.stamp(o, t ? "stripe0" : "stripe2", 0, s, 0.109, 2.52, 0.58),
    b(o, t ? bs : H1, 0, s - 0.337, 0.121, 2.398, 0.039, 0.043, 0.017),
    !t)
  ) {
    b(o, vs, 0, s + 0.768, 0, 2.375, 0.094, 0.155);
    for (const a of [-1, 1])
      b(o, vs, a * 0.934, s + 0.576, 0, 0.081, 0.389, 0.082);
    (b(o, nt, 0, s + 0.741, 0, 1.182, 0.367, 0.205),
      i.add("duck", 512, 128, (a, n, r) => {
        ((a.fillStyle = "#1e243f"),
          a.fillRect(0, 0, n, r),
          (a.font = "bold 89px sans-serif"),
          (a.textAlign = "center"),
          (a.fillStyle = "#59ffff"),
          a.fillText("↓ 低 頭 ↓", 256, 95));
      }),
      i.stamp(o, "duck", 0, s + 0.738, 0.11, 1.094, 0.316));
  }
  return e;
}
function lc() {
  const i = new X(),
    { w: t, h: e, d: s } = rt.ramp,
    o = Math.atan2(e, s),
    a = Math.hypot(e, s),
    n = at(i, 0, e / 2, 0);
  ((n.rotation.x = o), b(n, 3492190, 0, -0.072, 0, t, 0.153, a), K2(n, t, a));
  for (const r of [-1, 1]) {
    b(n, Dt, r * (t * 0.5 - 0.043), 0.033, 0, 0.094, 0.129, a);
    for (let l = 0; l < 7; l++)
      b(
        n,
        H1,
        r * (t * 0.5 - 0.039),
        0.096,
        ((l - 3) * a) / 7,
        0.059,
        0.027,
        a / 7 - 0.116,
      );
    for (let l = 0; l < 6; l++) {
      const c = e * (1 - l / 6);
      (b(i, nt, r * 1.15, c / 2, (l / 6 - 0.5) * s, 0.106, c, 0.115),
        b(i, vs, r * 1.15, c - 0.127, (l / 6 - 0.5) * s, 0.111, 0.188, 0.142),
        I(
          i,
          6514544,
          [
            [r * 1.15, c - 0.13, (l / 6 - 0.5) * s],
            [r * 1.15, 0.064, ((l + 1) / 6 - 0.5) * s],
          ],
          0.036,
          1,
          4,
        ));
    }
    I(
      i,
      Dt,
      [
        [r * 1.14, 0, -s / 2],
        [r * 1.14, 0, s / 2],
      ],
      0.055,
      1,
    );
  }
  return i;
}
function cc() {
  const i = Kr(),
    t = [0, 1, 2],
    e = {
      jump: [$a(i, !0)],
      slide: [$a(i, !1)],
      ramp: [lc()],
      tram: t.map((s) => Ra(i, !1, s)),
      bus: t.map((s) => Ra(i, !0, s)),
      train: t.map((s) => oc(i, s)),
      taxi: t.map((s) => ac(i, s)),
    };
  for (const [s, o] of Object.entries(e))
    for (const a of o) {
      ((a.name = s), be(a, !0));
      const { w: n, d: r } = rt[s];
      Xe(a, n * 1.78, r * 1.37 + 0.73, 0.97);
    }
  return e;
}
const hc = `
  uniform float time;
  varying vec2 chart;
  varying vec3 emission;
  varying float key;
  varying vec3 world;
  varying float direction;
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float pane(vec2 coord,vec2 w){
    vec2 aa=min(fwidth(coord)*.65,vec2(.42));
    vec2 light=1.-smoothstep(w-aa,w+aa,abs(fract(coord)-.5));
    return light.x*light.y;
  }
  void main(){
    float r=fract(floor(key+.5)*1.55);
    float q=fract(floor(key+.5)*7.17);
    float dist=length(cameraPosition-world);
    vec3 ink=emission;
    if(key>0.){

      // The address is constant across a wall. Quantising the interpolant
      // keeps the small office lights from changing tenants as we move.
      float id=floor(key+.5);
      vec2 tile=chart*vec2(1.24+.659*r,1.12-r*.174);
      vec2 cell=floor(tile)+id*23.;
      float floorID=hash(vec2(id,cell.y));
      float chance=hash(cell);
      float block=hash(floor(tile*vec2(.26,.125))+id*4.);
      float shared=hash(vec2(floor(tile.x*.31)+id*1.8,cell.y));
      float office=step(.289,r);
      float activity=step(.577+(floorID-.5)*.29,chance*.55+block*.17+shared*.28);
      float service=1.-step(.938,floorID)*.826;
      vec2 span=vec2(.412+.015*q,.306+.079*q);
      float wall=pane(tile,span);
      float shine=smoothstep(.38,.995,sin(id+.126*world.x+world.y*.089+world.z*.039));
      vec3 glass=mix(vec3(.009,.015,.042),vec3(.019,.049,.081),q);
      glass*=.37+.31*direction+.43*block;
      glass+=vec3(.011,.018,.047)*smoothstep(20.,64.,world.y);
      glass+=vec3(.018,.03,.062)*direction*shine;
      glass+=emission*.034*(1.-smoothstep(2.,21.,world.y));
      vec3 daylight=vec3(.648,.889,1.23);
      vec3 tungsten=vec3(1.17,.68,.246);
      float warm=step(.57+.064*office,shared*.31+floorID*.39+block*.3);
      vec3 light=mix(daylight,tungsten,warm);
      light=mix(light,emission,.122+.181*step(.782,chance));
      float flicker=.894+.106*sin(time*(.16+floorID)+id*31.+cell.y);
      float value=activity*service*(.137+.693*chance*chance)*flicker*(.53+.38*block+.12*shared);
      value*=.333+.667*smoothstep(1.,15.,world.y);
      float detail=1.-smoothstep(29.,87.,dist);
      // The bright ceiling, drawn blinds, sill and mullions only resolve
      // on close passes. Filter them away in the far harbour miniature.
      vec2 local=fract(tile)-.5;
      float ceiling=pane(tile-vec2(0.,span.y-.094),vec2(.353,.033));
      float blind=step(.79,shared)*smoothstep(.093,.183,local.y);
      float screen=pane(tile,vec2(.029,.42))*step(.687,id/350.+r*.777);
      float facade=(.64+.41*smoothstep(-.12,.15,local.y)+.096*ceiling);
      facade*=1.-.494*blind-.58*screen;
      float highlights=value*(1.+detail*(facade-1.));
      float bands=step(.984,floorID)*.241;
      vec3 mullion=mix(vec3(.003,.005,.012),glass*.793,r);
      ink=mix(mullion,glass+highlights*light+bands*emission,wall);
      ink+=detail*ceiling*activity*light*.171*service;
      ink+=office*emission*.061*pane(tile*vec2(.125,.1666),vec2(.037,.5));
      float streak=pow(max(0.,sin(id*.614+world.x*.73+world.z*.6)),11.);
      ink+=glass*.78*streak*detail;
      if(r<.18){
        float runner=sin(time*.88+chart.y*.1+id);
        ink+=emission*wall*.125*pow(max(0.,runner),7.);
      }
      ink*=.777+.283*direction;
    }
    float fog=smoothstep(34.,251.,dist)*.831;
    float focus=1.-smoothstep(.047,.29,abs(world.x)/dist);
    float horizon=1.-smoothstep(12.,50.,abs(cameraPosition.y));
    fog+=focus*smoothstep(91.,142.,dist)*horizon*.26;
    fog+=.06*(1.-smoothstep(1.,32.,world.y));
    vec3 mist=mix(vec3(.067,.058,.18),vec3(.032,.047,.139),smoothstep(12.,61.,world.y));
    mist+=vec3(.031,.001,.007)*(1.-smoothstep(0.,27.,world.y))*horizon;
    mist=mix(mist,vec3(.033,.047,.158),focus*horizon);
    ink=mix(ink,mist,clamp(fog,0.,.969));
    gl_FragColor=vec4(ink,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
  Re = [
    [0.05, 0.61, 1.3],
    [1.3, 0.09, 0.32],
    [0.9, 0.26, 0.93],
    [0.26, 0.52, 1.65],
    [1.27, 0.81, 0.36],
    [0.12, 1.14, 0.99],
    [0.79, 0.79, 1.18],
  ],
  ns = [1.96, 1.79, 1.31],
  c0 = [1.15, 2.05, 2.53],
  Os = [2.59, 0.07, 0.035];
function Be(i, t) {
  return [i[0] * t, i[1] * t, i[2] * t];
}
class Uo {
  position = [];
  color = [];
  uv = [];
  keys = [];
  sides = [];
  faces = [];
  depth = [];
  r;
  constructor(t) {
    this.r = Ct(t);
  }
  face(t, e, s, o, a, n = 0, r = 1, l = 1, c = 1) {
    const h = this.keys.length;
    this.position.push(...t, ...e, ...s, ...o);
    for (let f = 0; f < 4; f++)
      (this.color.push(...a), this.keys.push(n), this.sides.push(c));
    (this.uv.push(0, 0, r, 0, r, l, 0, l),
      this.faces.push(h),
      this.depth.push((t[0] + s[0]) ** 2 + (t[2] + s[2]) ** 2));
  }
  bar(t, e, s, o) {
    const a = new D(...t),
      n = new D(...e),
      r = n.clone().sub(a).normalize(),
      c = (Math.abs(r.z) < 0.95 ? new D(0, 0, 1) : new D(1, 0, 0))
        .cross(r)
        .normalize(),
      h = c.clone().cross(r).normalize();
    for (const f of [c, h]) {
      const d = a.clone().addScaledVector(f, -s * 0.5),
        u = n.clone().addScaledVector(f, -s * 0.5),
        p = a.clone().addScaledVector(f, s * 0.5),
        m = n.clone().addScaledVector(f, s * 0.5);
      this.face(d.toArray(), u.toArray(), m.toArray(), p.toArray(), o);
    }
  }
  box(t, e, s, o, a, n, r, l = 0, c = 1) {
    const h = t - o / 2,
      f = t + o / 2,
      d = s + n / 2,
      u = s - n / 2,
      p = e + a,
      m = t - (o * c) / 2,
      v = t + (o * c) / 2,
      g = s + (n * c) / 2,
      y = s - (n * c) / 2;
    (this.face([h, e, d], [f, e, d], [v, p, g], [m, p, g], r, l, o, a, 1),
      this.face([h, e, u], [f, e, u], [v, p, y], [m, p, y], r, l, o, a, 0.18),
      this.face([h, e, d], [h, e, u], [m, p, y], [m, p, g], r, l, n, a, 0.42),
      this.face([f, e, d], [f, e, u], [v, p, y], [v, p, g], r, l, n, a, 0.61),
      this.face(
        [m, p, g],
        [v, p, g],
        [v, p, y],
        [m, p, y],
        l ? [0.022, 0.039, 0.098] : r,
      ));
  }
  rise(t, e, s, o, a, n, r) {
    const l = Math.min(s, a) * 0.174,
      c = t - s * 0.5,
      h = t + s * 0.5,
      f = e + a * 0.5,
      d = e - a * 0.5,
      u = [
        [c + l, f],
        [h - l, f],
        [h, f - l],
        [h, d + l],
        [h - l, d],
        [c + l, d],
        [c, d + l],
        [c, f - l],
      ],
      p = [0.014, 0.026, 0.061];
    for (const [m, [v, g]] of u.entries()) {
      const [y, x] = u[(m + 1) % 8],
        S = Math.hypot(y - v, x - g),
        M = o - ((m === 7 || m === 1) && n % 2 ? 0.011 : 0),
        A = [0.97, 0.778, 0.62, 0.37, 0.27, 0.344, 0.486, 0.647][m];
      (this.face(
        [v, -1, g],
        [y, -1, x],
        [y, M, x],
        [v, M, g],
        r,
        n + (m % 3),
        S,
        o + 1,
        A,
      ),
        this.face([v, M, g], [y, M, x], [t, M, e], [t, M, e], p),
        m % 2 === 1 && this.bar([v, 0.2, g], [v, M, g], 0.052, Be(r, 0.15)),
        this.bar([v, o, g], [y, o, x], 0.081, Be(r, n % 3 ? 0.76 : 1.27)));
    }
  }
  plant(t, e, s, o, a, n) {
    const r = [0.033, 0.061, 0.109],
      l = [0.009, 0.018, 0.044];
    (this.box(t - 0.123 * o, e, s, o * 0.407, 0.882, a * 0.406, r),
      this.box(t - 0.123 * o, e + 0.883, s, o * 0.421, 0.114, a * 0.432, l));
    for (const c of [-1, 1]) {
      const h = t + 0.231 * o,
        f = s + c * 0.156 * a;
      this.box(h, e, f, o * 0.15, 0.386, a * 0.221, r);
      for (let d = -1; d <= 1; d++)
        this.box(
          h,
          e + 0.387,
          f + d * a * 0.068,
          o * 0.133,
          0.026,
          a * 0.041,
          l,
        );
    }
    n % 4 === 1 &&
      (this.bar([t, e, s], [t, e + 2.841, s], 0.057, r),
      this.box(t, e + 2.84, s, 0.108, 0.143, 0.107, Os));
  }
  tower(t, e, s, o, a, n) {
    const r = this.r,
      l = Re[Math.floor(r() * Re.length)],
      c = 1 + Math.floor(220 * r()),
      h = c % 6 === 2 || c % 8 === 3;
    h ? this.rise(t, e, s, o, a, c, l) : this.box(t, -1, e, s, o + 1, a, l, c);
    const f = o > 33 && r() > 0.49,
      d = Be(l, 1.083);
    if (
      (f && !h
        ? (this.box(t, o - 0.083, e, s + 0.072, 0.142, a + 0.072, d),
          this.box(
            t,
            o + 0.062,
            e,
            s + 0.116,
            0.091,
            a + 0.116,
            [0.027, 0.053, 0.091],
          ),
          this.box(t, o + 0.154, e, s * 0.852, 1.434, a * 0.825, l, c + 1),
          this.box(t, o + 1.59, e, s * 0.861, 0.115, a * 0.836, d),
          this.box(
            t,
            o + 1.705,
            e,
            s * 0.873,
            0.093,
            a * 0.843,
            [0.011, 0.026, 0.075],
          ),
          this.plant(t, o + 1.799, e, s * 0.829, a * 0.8, c),
          r() > 0.44 &&
            (this.bar([t, o + 1.62, e], [t, o + 6, e], 0.133, ns),
            this.box(t, o + 6, e, 0.33, 0.44, 0.33, Os)))
        : this.plant(t, o, e, s, a, c),
      !h)
    ) {
      if (c % 4 === 1)
        for (const u of [-1, 1])
          this.box(t + s * u * 0.498, 1, e + a * 0.49, 0.083, o, 0.117, d);
      else if (c % 4 === 0) {
        const u = t + n * s * 0.502;
        for (let p = 0; p < 3; p++)
          this.bar(
            [u, o * 0.3, e + 0.85 * p],
            [u, o - 0.2, e + 0.85 * p],
            0.07,
            Be(l, 0.581),
          );
      }
      if (c % 6 === 1)
        for (let u = 0; u < 6; u++)
          this.box(t, o * 0.51 + 1.83 * u, e, s + 0.078, 0.107, a + 0.078, l);
    }
  }
  bank(t, e, s) {
    const o = 6.6 * s,
      a = [
        [
          [-1, 1],
          [0, 0],
          [1, 1],
        ],
        [
          [1, 1],
          [0, 0],
          [1, -1],
        ],
        [
          [1, -1],
          [0, 0],
          [-1, -1],
        ],
        [
          [-1, -1],
          [0, 0],
          [-1, 1],
        ],
      ];
    for (let n = 0; n < 4; n++) {
      const r = a[n],
        l = [48, 62, 83, 72][n] * s,
        c = (d, u) => [t + r[d][0] * o, u, e + r[d][1] * o],
        h = l + o * 1.34;
      for (let d = 0; d < 3; d++) {
        const u = (d + 1) % 3;
        (this.face(
          c(d, 0),
          c(u, 0),
          c(u, u === 1 ? h : l),
          c(d, d === 1 ? h : l),
          [0.23, 0.49, 1.74],
          54 + n,
          o * 1.51,
          l,
          0.78,
        ),
          this.bar(c(d, 0), c(d, d === 1 ? h : l), 0.164 * s, c0),
          this.bar(
            c(d, d === 1 ? h : l),
            c(u, u === 1 ? h : l),
            0.181 * s,
            c0,
          ));
      }
      const f = Math.floor(l / (o * 2));
      for (let d = 0; d < f; d++) {
        const u = (l * d) / f,
          p = (l * (d + 1)) / f;
        (this.bar(c(0, u), c(2, p), 0.192 * s, c0),
          this.bar(c(2, u), c(0, p), 0.192 * s, c0));
      }
      if (n === 2)
        for (const d of [-1, 1])
          (this.bar(
            [t + 0.83 * d, h - 0.5, e],
            [t + 0.83 * d, h + 7 * s, e],
            0.143,
            c0,
          ),
            this.box(t + 0.83 * d, h + 7 * s, e, 0.226, 0.369, 0.227, Os));
    }
  }
  ifc(t, e, s) {
    const o = 92 * s,
      a = 22,
      n = (r, l, c) => [
        t + 10 * s * c * Math.sin(r),
        o * l,
        e + 8 * s * c * Math.cos(r),
      ];
    for (let r = 0; r < a; r++) {
      const l = (r * $) / a,
        c = ((r + 1) * $) / a;
      (this.face(
        n(l, 0, 1),
        n(c, 0, 1),
        n(c, 0.91, 0.761),
        n(l, 0.91, 0.761),
        [0.32, 0.58, 1.62],
        152,
        2.86 * s,
        o,
        0.58 + 0.4 * Math.cos(l),
      ),
        this.bar(n(l, 0, 1), n(l, 0.91, 0.761), 0.144, [0.11, 0.46, 0.98]));
      const h = 0.967 + Math.sin(l * 2) ** 2 * 0.039;
      this.bar(n(l, 0.898, 0.762), n(l, h, 0.598), 0.235, c0);
      for (const f of [0.31, 0.57, 0.766, 0.892, 0.905])
        this.bar(
          n(l, f, 1.01 - f * 0.266),
          n(c, f, 1.01 - f * 0.266),
          0.225,
          c0,
        );
    }
    this.box(t, o * 0.88, e, 7 * s, o * 0.087, 5 * s, Re[0], 106);
  }
  spire(t, e, s) {
    (this.box(t, 0, e, 12, s - 13, 12, Re[0], 74),
      this.box(t, s - 13, e, 12, 7, 12, Re[4], 26, 0.16));
    for (const a of [-1, 1])
      for (const n of [-1, 1])
        (this.bar(
          [t + a * 6, 1, e + n * 6],
          [t + a * 6, s - 13, e + n * 6],
          0.196,
          ns,
        ),
          this.bar(
            [t + a * 6, s - 13, e + n * 6],
            [t + a * 0.85, s - 6, e + n * 0.85],
            0.272,
            ns,
          ));
    for (let a = 0; a < 4; a++)
      this.box(
        t,
        s - 13.22 - a * 0.936,
        e,
        12 + 0.29,
        0.38,
        12 + 0.29,
        Be(Re[a + 1], 1.82),
      );
    (this.bar([t, s - 6, e], [t, s + 7, e], 0.252, ns),
      this.box(t, s + 7, e, 0.3, 0.47, 0.3, Os));
  }
  far() {
    const t = this.r;
    for (let e = 0; e < 3; e++) {
      let s = -232;
      const o = -213 + e * 22;
      for (; s < 232; ) {
        const a = 5 + t() * 13,
          n = 13 + t() * (e === 0 ? 72 : e === 1 ? 44 : 18);
        (this.tower(
          s + a / 2,
          o + t() * 6,
          a,
          Math.abs(s + a * 0.5) < 11 ? n * 0.475 : n,
          9 + t() * 6,
          -Math.sign(s),
        ),
          (s += a + t() * 4 + 0.31));
      }
    }
    (this.ifc(-86, -178, 0.934),
      this.bank(38, -161, 1.036),
      this.spire(95, -171, 77),
      this.ifc(148, -174, 0.835),
      this.spire(-27, -164, 70));
    for (let e = -15; e <= 15; e++) {
      const s = e * 14,
        o = -160 - 6.5 * Math.sin(e * 0.42);
      (this.box(s, -1.37, o, 14.06, 3.4, 12, [0.015, 0.024, 0.064]),
        this.box(
          s,
          0.85,
          o + 5.996,
          13.88,
          0.254,
          0.53,
          Be(Re[(e + 21) % 7], 1.72),
        ));
      for (let a = -1; a <= 1; a++)
        (this.bar(
          [s + 4 * a, 1, o + 5],
          [s + 4 * a, 3.33, o + 5],
          0.145,
          Re[6],
        ),
          this.box(s + a * 4, 3.3, o + 5, 0.49, 0.38, 0.45, Be(ns, 3)));
    }
    return this;
  }
  bankSide(t) {
    const e = this.r;
    for (let s = 0; s < 3; s++) {
      const o = t * (108 + s * 22);
      let a = -164;
      for (; a < 168; ) {
        const n = 6 + e() * 12,
          r = 9 + e() * (s === 2 ? 73 : s === 1 ? 40 : 16);
        (this.tower(
          o + t * (e() * 8 + (a + 137) * 0.151),
          a + n * 0.5,
          8 + e() * 6,
          r,
          n,
          -t,
        ),
          (a += n + 0.49 + 2 * e()));
      }
    }
    for (let s = -13; s <= 13; s++) {
      const o = t * (106 + Math.sin(s * 0.38) * 5.31 + (s * 12 + 137) * 0.151),
        a = s * 12;
      (this.box(o, -1, a, 17.3, 2.44, 12.15, [0.016, 0.021, 0.062]),
        this.box(
          o - t * 8.661,
          1.2,
          a,
          0.18,
          0.257,
          11.94,
          [0.273, 0.54, 0.731],
        ));
      for (let n = 0; n < 4; n++)
        this.box(
          o - t * 8.69,
          0.685,
          a + n * 3 - 4.5,
          0.237,
          0.227,
          2.42,
          Be(Re[(s + 21) % 7], 2.3),
        );
    }
    return (
      t > 0 && (this.bank(131, 19, 0.865), this.spire(123, -51, 73)),
      this
    );
  }
  near(t, e) {
    const s = this.r;
    t > 0 &&
      (this.box(39.5, -0.82, 0, 50, 1.145, 88.02, [0.017, 0.034, 0.063]),
      this.box(64.47, 0.251, 0, 0.152, 0.293, 88.02, [0.032, 0.088, 0.162]));
    let o = -44;
    for (; o < 41; ) {
      const a = 5.1 + s() * 9;
      (this.tower(
        t * (21 + s() * 14),
        o + a * 0.5,
        9 + s() * 3,
        17 + s() * 26,
        a,
        -t,
      ),
        (o += a + 1 + s() * 2));
    }
    for (let a = 0; a < 5; a++)
      this.tower(
        t * (44 + s() * 15),
        a * 18 - 35,
        11 + s() * 5,
        21 + s() * 46,
        9 + s() * 5,
        -t,
      );
    return (!e && t < 0 && this.spire(-37, 13, 68), this);
  }
  build(t, e = !1) {
    const s = new Me();
    (s.setAttribute("position", new xt(this.position, 3)),
      s.setAttribute("uv", new xt(this.uv, 2)),
      s.setAttribute("hue", new xt(this.color, 3)),
      s.setAttribute("code", new xt(this.keys, 1)),
      s.setAttribute("orientation", new xt(this.sides, 1)));
    const o = e ? 0 : 2,
      a = (h) =>
        Math.floor(
          (this.position[h * 3 + o] + this.position[(h + 2) * 3 + o]) / 36,
        );
    this.faces.sort(
      (h, f) => a(f) - a(h) || this.depth[h / 4] - this.depth[f / 4],
    );
    const n = [],
      r = new D(),
      l = [];
    let c = NaN;
    for (const h of this.faces) {
      const f = a(h);
      c !== f && (l.push({ box: new zn(), start: n.length }), (c = f));
      const d = l[l.length - 1].box;
      for (let u = h; u < h + 4; u++)
        d.expandByPoint(r.fromArray(this.position, u * 3));
      n.push(h, h + 1, h + 2, h, h + 2, h + 3);
    }
    return (s.setIndex(n), fc(s, t, l));
  }
}
const Ea = new Ps(),
  Bo = new Ln();
function fc(i, t, e) {
  const s = new ke(i, t),
    o = i.index.count;
  return (
    (s.onBeforeRender = (a, n, r) => {
      (Ea.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse).multiply(
        s.matrixWorld,
      ),
        Bo.setFromProjectionMatrix(Ea));
      let l = 0,
        c = e.length;
      for (; l < c && !Bo.intersectsBox(e[l].box); ) l++;
      for (; c > l && !Bo.intersectsBox(e[c - 1].box); ) c--;
      const h = e[l]?.start ?? o;
      i.setDrawRange(h, (e[c]?.start ?? o) - h);
    }),
    s
  );
}
class dc {
  material = new kt({
    side: Ot,
    uniforms: { time: { value: 0 } },
    vertexShader: `
      attribute float code,orientation;
      attribute vec3 hue;
      varying vec2 chart;
      varying vec3 emission;
      varying float key;
      varying vec3 world;
      varying float direction;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        chart=uv;emission=hue;key=code;direction=orientation;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader: hc,
  });
  distant;
  edges = [];
  constructor(t) {
    const e = this.material;
    ((this.distant = new X()),
      this.distant.add(new Uo(678).far().build(e, !0)));
    for (const s of [-1, 1]) {
      this.distant.add(new Uo(s * 731).bankSide(s).build(e));
      const o = [];
      for (let a = 0; a < 3; a++) {
        const n = new Uo(s * 318 + a * 55).near(s, a).build(e);
        (t.add(n), o.push(n));
      }
      this.edges.push(o);
    }
    for (const s of this.edges) for (const o of s) o.renderOrder = 6;
    for (const s of this.distant.children) s.renderOrder = 7;
    ((this.distant.name = "香江之夜"), t.add(this.distant));
  }
  update(t, e, s) {
    ((this.material.uniforms.time.value = e),
      (this.distant.position.z = Math.sin(t * 0.0026) * 9),
      (this.distant.scale.y = 0.805 + w(1.2, 35, s) * 0.195));
    const o = ((t + 264) % yt) - 264,
      a = Math.floor((t + 43) / 88),
      n = Math.max(-1, Math.floor((o + 56) / 88));
    for (let r = -1; r <= 1; r++) {
      const l = a + r,
        c = n + r;
      this.edges[0][(l + 3) % 3].position.z = t - l * 88;
      const h = this.edges[1][(c + 6) % 3],
        f = c * 88,
        d = f + 88;
      ((h.position.z = o - f - 52),
        (h.visible = f >= 0 && d <= ue && (d < we - 212 || f > we + 55)));
    }
  }
}
const yi = 384,
  _e = 7795711,
  E0 = 16755739,
  h0 = 16725379,
  f0 = 16772497,
  _o = 15660543,
  pc = `
  attribute vec4 where, shape, tint;
  varying vec4 color;
  varying vec3 uvw;
  void main(){
    float age=clamp(where.w,0.,1.);
    float a=shape.z+shape.w*age;
    vec2 v=position.xy;
    mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
    float size=shape.x;
    float mode=shape.y;
    if(mode==5.)size*=smoothstep(0.,.172,age)*(1.+.1*sin(13.*age))*(1.-smoothstep(.65,1.,age));
    else if(mode==2.||mode==4.)size*=1.-pow(1.-age,3.);
    else size*=1.-age*age;
    vec4 p=modelViewMatrix*vec4(where.xyz,1.);
    if(mode==4.) {
      p+=viewMatrix*vec4(size*v.x,-shape.z*size*v.y,size*v.y,0.);
    }else{
      if(mode==3.)v.x*=.184;
      p.xy+=turn*v*size;
    }
    color=tint;
    color.a*=1.-smoothstep(.22,1.,age);
    uvw=vec3(position.xy,mode);
    gl_Position=projectionMatrix*p;
  }`,
  uc = `
  varying vec4 color;
  varying vec3 uvw;
  void main(){
    vec2 c=abs(uvw.xy);
    float d=length(c);
    float mask=0.;
    float white=.0;
    if(uvw.z<.5){
      float beam=pow(max(0.,1.-min(c.x,c.y)*8.),1.58)*max(.0,1.-max(c.x,c.y));
      float flare=length(sqrt(c));
      mask=1.2*beam+.65*(1.-smoothstep(.22,.68,flare))+.11*max(.0,1.-d);
      white=1.-smoothstep(.033,.118,d);
    }else if(uvw.z<1.5){
      mask=1.-smoothstep(.041,.717,d);
      white=1.-smoothstep(.0,.292,d);
    }else if(uvw.z>4.5){
      float heart=length(vec2(c.x*1.055,uvw.y+.221-.711*sqrt(c.x)));
      float rim=abs(heart-.589);
      mask=.73*(1.-smoothstep(.571,.662,heart))+.39*(1.-smoothstep(.02,.215,rim));
      float shine=length((uvw.xy-vec2(-.287,.367))*vec2(.85,1.33));
      white=.43*(1.-smoothstep(.023,.128,shine))+.168*(1.-smoothstep(.01,.077,rim));
    }else if(uvw.z==3.){
      float diamond=c.x+c.y;
      mask=1.-smoothstep(.621,.96,diamond);
      white=(1.-smoothstep(.143,.586,diamond))*.47;
    }else{
      float r=abs(d-.835);
      mask=1.-smoothstep(.004,.03,r)+.29*(1.-smoothstep(.016,.103,r));
    }
    gl_FragColor=vec4(mix(color.rgb,vec3(3.),white),color.a*mask);
  }`,
  mc = () => ({
    life: 0,
    ttl: 0,
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    wind: 0,
    gravity: 0,
    scale: 0,
    alpha: 0,
    shape: 0,
    angle: 0,
    twist: 0,
    color: new gt(),
  });
function Yo() {
  return new k0(new Float32Array(yi * 4), 4).setUsage(Nt);
}
class vc {
  pulse = new gt(0);
  particles = Array.from({ length: yi }, mc);
  cursor = 0;
  where = Yo();
  shape = Yo();
  tint = Yo();
  geometry = new G0();
  r = Ct(851);
  heel = -1;
  trail = 0;
  magnet = 0;
  lastStep = 0;
  active = 0;
  wasHome = !1;
  wave = 0;
  palm = new D();
  glow;
  constructor(t) {
    const e = this.geometry;
    (e.setAttribute(
      "position",
      new xt([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3),
    ),
      e.setIndex([0, 1, 2, 2, 1, 3]),
      e.setAttribute("where", this.where),
      e.setAttribute("shape", this.shape),
      e.setAttribute("tint", this.tint),
      (e.instanceCount = 0));
    const s = H(
      t,
      e,
      new kt({
        vertexShader: pc,
        fragmentShader: uc,
        transparent: !0,
        depthWrite: !1,
        blending: me,
        side: Ot,
        toneMapped: !1,
        forceSinglePass: !0,
      }),
    );
    ((s.frustumCulled = !1),
      s.layers.set(1),
      (s.renderOrder = 14),
      (this.glow = new oi(E0, 0, 3.75, 2)),
      t.add(this.glow));
  }
  spawn(t, e, s, o, a, n, r) {
    const l = this.particles[this.cursor++ % yi];
    return (
      (l.x = t),
      (l.y = e),
      (l.z = s),
      (l.vx = l.vy = l.vz = l.life = l.gravity = l.wind = 0),
      (l.shape = a),
      l.color.set(o).multiplyScalar(a === 1 ? 1.07 : 1.75),
      (l.scale = n),
      (l.ttl = r),
      (l.alpha = 0.765),
      (l.angle = 0),
      (l.twist = 0),
      l
    );
  }
  burst(t, e, s, o, a, n, r) {
    const l = this.r;
    for (let c = 0; c < s; c++) {
      const h = ((c + l() * 0.87) * $) / s,
        f = r * (0.645 + l() * 0.683),
        d = Math.cos(h),
        u = Math.sin(h),
        p = this.spawn(
          t + d * n,
          e + u * n,
          0.252 + l() * 0.343,
          c % 3 === 0 ? a : o,
          c % 3 === 2 ? 3 : c % 3,
          (0.073 + 0.127 * l()) * (c % 3 === 1 ? 0.523 : 1),
          0.257 + 0.236 * l(),
        );
      ((p.vx = f * d),
        (p.vy = f * u + 0.62),
        (p.vz = l() * 1.127),
        (p.gravity = 2.71),
        (p.angle = p.shape === 3 ? h - Math.PI * 0.5 : h * 0.02),
        (p.twist = p.shape === 3 ? 0 : l() * 0.83 - 0.35),
        (p.wind = 0.108));
    }
  }
  splash(t, e, s, o, a, n = 0.11, r = 0) {
    const l = this.r;
    for (let c = 0; c < s; c++) {
      const h = c % 2 === 0 ? -1 : 1,
        f = this.spawn(
          t + h * l() * 0.16,
          e + 0.051,
          n + l() * 0.131,
          a,
          c % 3 === 1 ? 3 : 1,
          (0.029 + 0.076 * l()) * o,
          0.149 + l() * 0.205,
        );
      ((f.vx = h * (0.48 + l() * 1.74) * o),
        (f.vy = (0.394 + l() * 1.571) * o),
        (f.vz = l() * 1.296),
        (f.angle = -h * (0.566 + l() * 0.931)),
        (f.gravity = 12.47),
        (f.alpha = 0.535),
        (f.wind = 0.302));
    }
    if (s > 6) {
      const c = this.spawn(t, e + 0.062, n - 0.08, a, 4, 0.93 * o, 0.238);
      ((c.angle = r), (c.alpha = 0.449), (c.wind = 0.35));
    }
  }
  flash(t, e, s) {
    (this.pulse.set(t).multiplyScalar(e * 0.337),
      this.glow.color.set(t),
      (this.glow.intensity = s));
  }
  cue(t, e, s) {
    const o = t.x,
      a = t.y,
      n = a + (t.sliding ? 0.55 : 1.136);
    switch (e) {
      case "go":
        this.clear();
        break;
      case "coin": {
        const r = !!t.power.double,
          l = r ? 16737944 : E0;
        this.burst(o, n, 6, l, f0, 0.239, 1.647);
        const c = this.spawn(o, n, 0.276, f0, 0, 0.224, 0.152);
        ((c.vy = 0.778),
          (c.alpha = 0.548),
          t.streak > 1 &&
            t.streak % 10 === 0 &&
            this.burst(o, n + 0.16, 9, f0, h0, 0.334, 2.32),
          this.glow.color.set(r ? h0 : E0),
          (this.glow.intensity = Math.max(0.736, this.glow.intensity)));
        break;
      }
      case "up":
        this.splash(
          o,
          a,
          t.power.shoes > 0 ? 16 : 9,
          1.12,
          t.power.shoes > 0 ? h0 : _o,
        );
        break;
      case "land":
        this.splash(o, a, t.diving ? 24 : 13, t.diving ? 1.51 : 1.25, 8964345);
        break;
      case "left":
      case "right":
        !t.sky && !t.airborne && this.splash(o, a, 6, 0.827, _e);
        break;
      case "down":
        this.splash(o, a, 6, 0.771, t.shield ? s : _o);
        break;
      case "skim":
        this.burst(
          o - Math.sign(t.lean) * 0.558,
          n - 0.23,
          12,
          _e,
          f0,
          0.352,
          1.97,
        );
        break;
      case "beat":
        for (const r of [-1, 1])
          this.burst(o + r * 0.73, n - 0.24, 6, _e, f0, 0.173, 1.44);
        break;
      case "stumble":
        (this.flash(16738089, 0.294, 3.77),
          this.burst(o, n, 19, E0, h0, 0.372, 2.773));
        break;
      case "bump":
        (this.burst(o, n, 33, h0, E0, 0.35, 3.46),
          this.flash(16717627, 0.972, 5.4));
        break;
      case "sit": {
        const r = t.floorAt(0.911),
          l = r - t.floorAt(1.911);
        this.splash(o, r, 22, 1.48, 10214655, 0.941, l);
        const c = this.spawn(o, r + 0.043, 0.911, 16769459, 4, 1.826, 0.447);
        ((c.angle = l), (c.alpha = 0.259));
        break;
      }
      case "break": {
        (this.burst(o, n, 43, s, _o, 0.6, 3.737),
          this.spawn(o, n + 0.19, 0, s, 2, 1.44, 0.351),
          this.flash(s, 0.821, 7.32));
        break;
      }
      case "board":
        (this.flash(s, 0.168, 3.3),
          this.splash(o, a, 22, 1.4, s),
          (this.spawn(o, a + 0.1, 0, s, 4, 1.88, 0.425).wind = 0.17));
        break;
      case "jet":
      case "magnet":
      case "double":
      case "box":
      case "shoes":
      case "letter":
      case "stamp":
      case "flower": {
        const r =
          e === "magnet" || e === "double" || e === "stamp" || e === "flower"
            ? h0
            : e === "box"
              ? E0
              : _e;
        (this.flash(r, 0.29, 4.385),
          (this.spawn(o, a + 1.201, 0, r, 2, 1.286, 0.363).alpha = 0.482),
          this.burst(o, n, 24, r, f0, 0.323, 3.017));
        break;
      }
      case "endJet":
        (this.splash(o, 0.074, 23, 1.53, _e), this.flash(_e, 0.468, 4.81));
        break;
    }
  }
  clear() {
    for (const t of this.particles) t.ttl = 0;
    ((this.heel = -1),
      (this.trail = this.magnet = this.lastStep = 0),
      this.pulse.set(0),
      (this.glow.intensity = 0));
  }
  greeting(t) {
    const e = t.blooming,
      s = t.wave + (t.sending ? 0.183 : 0);
    if (!t.trial && t.root.visible && s > 0)
      for (let o = 0; o < 3; o++) {
        const a = (e ? 1.286 : 1.157) - o * 0.166;
        if (s > a || this.wave <= a) continue;
        const n = (e ? t.blossom : t.wavingHand).getWorldPosition(this.palm),
          r = e || !t.denim ? 1 : -1,
          l = n.x + r * (e ? 0.166 : t.sending ? 0.125 : 0.047),
          c = n.y + (e ? 0.082 : t.sending ? 0.061 : 0.096),
          h = n.z - 0.128,
          f = e ? (o === 1 ? 8711679 : 4418815) : o === 1 ? 16746648 : 16722278,
          d = this.spawn(
            l,
            c,
            h,
            f,
            5,
            e ? (o === 0 ? 0.115 : 0.084) : o === 0 ? 0.148 : 0.101,
            0.952 - o * 0.054,
          );
        ((d.vx =
          r *
          ((e ? 0.37 : t.sending ? 0.328 : 0) +
            (o === 1 ? 0.481 : o === 0 ? 0.096 : -0.193))),
          (d.vy = 0.621 - o * 0.036),
          (d.gravity = 0.303),
          (d.angle = o === 1 ? 0.233 : -0.16),
          (d.twist = o === 1 ? 0.286 : -0.25),
          (d.alpha = 0.941));
        for (let u = 0; u < 4; u++) {
          const p = this.spawn(
            l,
            c,
            h,
            u === 1 ? (e ? _e : h0) : f0,
            0,
            0.039 + this.r() * 0.049,
            0.478 + this.r() * 0.439,
          );
          (e && ((p.alpha = 0.73), (p.scale *= 0.628)),
            (p.vx = r * (this.r() - 0.33) * 0.971),
            (p.vy = this.r() * 0.618 + 0.153),
            (p.twist = this.r() - 0.44));
        }
      }
    this.wave = s;
  }
  update(t, e, s, o) {
    (this.pulse.multiplyScalar(Math.exp(-e * 7.392)),
      (this.glow.intensity *= Math.exp(-e * 11.652)),
      this.glow.position.set(t.x + 0.102, t.y + 1.335, 0.774),
      t.mode === "menu"
        ? (!this.wasHome && this.active && this.clear(),
          this.greeting(o),
          (this.wasHome = !0))
        : (this.wasHome = !1));
    const a = this.r,
      { x: n, y: r, step: l } = t;
    if (t.mode === "play") {
      if (t.sky || t.shield > 0) {
        (t.sky ? o.rush.air : t.jade) || (this.trail += e * (t.sky ? 56 : 38));
        const f = t.sky ? 1.075 : 0.135;
        for (; this.trail >= 1; ) {
          this.trail--;
          const d = a() < 0.5 ? -1 : 1,
            u = this.spawn(
              n + d * (0.122 + a() * 0.285),
              r + f,
              0.58,
              t.sky ? _e : s,
              a() > 0.49 ? 1 : 0,
              0.034 + a() * 0.093,
              0.133 + 0.191 * a(),
            );
          ((u.wind = 0.574),
            (u.vx = d * (0.39 + 0.708 * a())),
            (u.vy = t.sky ? -1.113 - a() * 3.16 : 1.096 * a()),
            (u.twist = a() * 1.88));
        }
      } else if (!t.airborne && !t.sliding) {
        const f = Math.floor((l - 0.198) / Math.PI);
        if (f !== this.heel && this.lastStep < l) {
          this.heel = f;
          const d = o.marks[f % 2 ? 1 : 0];
          this.splash(
            d.x,
            r,
            5,
            0.841,
            t.power.shoes > 0 ? 16757067 : 9687039,
            d.z,
          );
        }
      }
      if (t.power.magnet > 0 && ((this.magnet += e), this.magnet > 0.467)) {
        this.magnet -= 0.467;
        const f = this.spawn(n, r + 0.13, 0.062, 16728153, 4, 1.81, 0.554);
        f.alpha = 0.35;
      }
    }
    this.lastStep = l;
    let c = 0;
    const h = t.playing ? t.speed : 0;
    for (const f of this.particles)
      f.life >= f.ttl ||
        ((f.life += e),
        (f.x += f.vx * e),
        (f.y += f.vy * e),
        (f.z += (f.vz + f.wind * h) * e),
        (f.vy -= f.gravity * e),
        !(f.y < -0.02 || f.z > 4.48) &&
          (this.where.setXYZW(c, f.x, f.y, f.z, U(f.life / f.ttl)),
          this.shape.setXYZW(c, f.scale, f.shape, f.angle, f.twist),
          this.tint.setXYZW(c, f.color.r, f.color.g, f.color.b, f.alpha),
          c++));
    ((this.geometry.instanceCount = this.active = c),
      c > 0 &&
        (this.where.needsUpdate =
          this.shape.needsUpdate =
          this.tint.needsUpdate =
            !0));
  }
}
const Di = `
  uniform vec4 lamps[4];
  vec3 bulbTint(float gap){
    if(gap>.85)return vec3(.555,.789,1.);
    return gap>.76?vec3(1.,.674,.341):vec3(1.,.823,.579);
  }
  float bulbHeight(float gap){
    return gap>.85?.811:gap>.76?.702:.901;
  }
`,
  F1 =
    Di +
    `
  vec3 scatter(vec3 p,float travel){
    float cycle=mod(p.z-travel-sign(p.x)*5.114,24.)-12.;
    vec2 d=vec2(abs(p.x)-3.961,cycle);
    float shaft=max(0.,6.6-p.y);
    float width=.68+shaft*.382;
    float key=exp(-1.48*dot(d,d)/(width*width))*(1.-smoothstep(6.36,6.96,p.y));
    vec3 lit=key*vec3(1.,.719,.415);
    for(int i=0;i<4;i++){
      vec4 pair=lamps[i];
      float z=(p.z-pair.y)*sign(pair.w);
      if(pair.w==0.||z<0.||z>8.)continue;
      vec2 r=vec2(abs(p.x-pair.x)-pair.z,p.y-bulbHeight(pair.z)+.076*z);
      r/=vec2(.29,.194)+vec2(.233,.147)*z;
      float cone=exp(-1.58*dot(r,r))*(1.-smoothstep(1.2,8.,z));
      lit+=bulbTint(pair.z)*(2.15*abs(pair.w)*cone);
    }
    return lit;
  }
`,
  bc =
    Di +
    `
  uniform vec4 progress;
  varying vec2 v;
  varying vec3 tone;
  varying vec2 source;
  void main(){
    float t=progress.x;
    float travel=progress.y;
    int id=gl_InstanceID;
    float hand=mod(float(id),2.)*2.-1.;
    v=vec2(position.x,position.y*.5+.5);
    float along=v.y;
    vec3 p;
    if(id<8){
      vec4 pair=lamps[id/2];
      if(pair.w==0.){gl_Position=vec4(0.,0.,2.,1.);return;}
      float lead=sign(pair.w);
      vec3 start=vec3(pair.x+hand*pair.z,bulbHeight(pair.z),pair.y+lead*.065);
      vec3 ray=normalize(vec3(hand*.057,-.081,lead));
      vec3 eye=cameraPosition-start;
      vec3 across=normalize(cross(ray,eye)+vec3(.00001));
      float len=pair.z>.85?7.447:5.816;
      p=start+ray*(along*len)+across*(v.x*(.215+along*1.18));
      float visible=smoothstep(.37,2.1,length(p-cameraPosition));
      float edge=1.-smoothstep(.76,.995,abs(dot(normalize(eye),ray)));
      tone=bulbTint(pair.z)*abs(pair.w)*(.078+.099*edge)*visible;
      source=vec2(t*.7+pair.x*13.,.0);
    }else{
      float z=mod(travel+hand*5.114+float((id-8)/2)*24.+48.,120.)-60.;
      vec3 start=vec3(hand*3.961,6.596,z);
      vec2 towards=cameraPosition.xz-start.xz;
      vec2 across=normalize(vec2(-towards.y,towards.x)+.0001);
      p=start-vec3(.537*hand,6.517,0.)*along;
      p.xz+=across*(v.x*(.621+along*2.449));
      float d=length(cameraPosition-p);
      float visibility=smoothstep(.69,2.5,d)*(1.-smoothstep(29.,53.,d));
      float district=mod(max(0.,travel-z),${yt}.);
      vec3 tint=district<${we}.?vec3(1.,.738,.457):district<${ue}.?vec3(1.,.564,.32):vec3(.688,.827,1.);
      tone=tint*.073*visibility;
      source=vec2(t*.412+hand*4.3,1.);
    }
    tone*=1.-smoothstep(3.7,7.,progress.z);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,
  gc = `
  varying vec2 v;
  varying vec3 tone;
  varying vec2 source;
  void main(){
    float x=v.x;
    float rise=v.y;
    float haze=(1.-smoothstep(.03,1.,rise))/(1.+rise*(2.42+source.y*.973));
    float plume=1.-smoothstep(0.,1.,abs(x));
    float veil=.842+.076*sin(21.*rise+source.x+2.*x)+.061*cos(14.*x-source.x+rise*3.);
    gl_FragColor=vec4(tone*haze*plume*plume*veil,1.);
  }
`,
  yc =
    F1 +
    `
  attribute vec4 phase;
  uniform vec4 progress;
  uniform vec4 frame;
  uniform float rush;
  varying vec2 v;
  varying vec3 tone;
  varying float soft;
  void main(){
    float t=progress.x,s=progress.y;
    float air=progress.w;
    vec2 focal=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    float aspect=focal.y/focal.x;
    float scale=clamp(aspect,.72,1.8);
    float relative=phase.w;
    float fall=.84+.71*relative;
    float f=phase.y+t*fall+s*(.011+relative*.013);
    float cycle=floor(f);
    float age=f-cycle;
    float depth=3.2-2.63*relative;
    float seed=fract(phase.x+cycle*.618034);
    float hand=seed-.5;
    float rushScale=clamp(rush*.045,0.,1.24);
    float wind=-.198+.073*sin(.765*t+phase.x*2.)-.056*cos(.373*t);
    float pitch=1.34;
    float slew=wind*viewMatrix[0][0]-frame.y*.246+hand*rushScale*.9;
    vec2 uv=vec2(hand*1.27+(age-.5)*slew/scale,.667-age*pitch);
    vec2 ndc=2.*uv;
    vec2 point=(ndc+projectionMatrix[2].xy)/focal;
    vec3 pos=cameraPosition+vec3(point,-1.)*depth*mat3(viewMatrix);
    vec4 centre=projectionMatrix*viewMatrix*vec4(frame.x,progress.z+1.2,.0,1.);
    vec2 a=(ndc*centre.w-centre.xy)/focal;
    float protect=smoothstep(.78,1.43,length(a*vec2(1.21,.689)));
    float open=mix(.19,1.,smoothstep(.086,.351,abs(uv.x)));
    float clear=mix(1.,open,frame.z)*protect;
    float fade=smoothstep(.07,.187,age)*(1.-smoothstep(.78,.944,age));
    float caustic=sin(t*6.83+cycle+phase.z*48.);
    float catchSun=pow(max(.0,caustic),6.);
    vec3 silver=mix(vec3(.329,.561,.796),vec3(.842,.695,.576),phase.z);
    vec3 lamp=scatter(pos,s);
    float glint=.645+.21*phase.y+.73*catchSun;
    float gust=.907+.164*sin(.613*t+uv.x*.7);
    tone=(silver*.476+min(lamp,vec3(1.))*.317)*clear*glint*fade*frame.w*gust*(1.-.91*air);
    vec2 dir=normalize(vec2(slew,-pitch));
    soft=smoothstep(.56,1.,relative);
    float exposure=.012+phase.z*.009+relative*.0083+rushScale*.003;
    float width=.00104+.00033*phase.y+.00341*soft;
    v=position.xy;
    vec2 shape=dir*(v.y*exposure)+vec2(dir.y,-dir.x)*v.x*width;
    gl_Position=vec4(ndc+2.*shape/vec2(aspect,1.),-.97,1.);
  }
`,
  wc = `
  varying vec2 v;
  varying vec3 tone;
  varying float soft;
  void main(){
    float span=1.-abs(v.y);
    float ridge=1.-smoothstep(0.,.865+.135*soft,abs(v.x));
    float bead=1.-smoothstep(.0,.23,abs(v.y-.531));
    float film=span*(.737+v.y*.39)+bead*.365;
    float halo=1.-smoothstep(.0,1.,length(vec2(v.x,(v.y-.52)*3.6)));
    gl_FragColor=vec4(tone*(ridge*film*(1.-soft*.69)+halo*soft*.455),1.);
  }
`;
function Ds(i, t) {
  const e = new G0(),
    s = Ct(t),
    o = new Float32Array(i * 4);
  for (let a = 0; a < o.length; a++) o[a] = s();
  return (
    e.setAttribute(
      "position",
      new xt([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3),
    ),
    e.setAttribute("phase", new k0(o, 4)),
    e.setIndex([0, 1, 2, 2, 1, 3]),
    (e.instanceCount = i),
    e
  );
}
const xc =
    F1 +
    `
  attribute vec4 phase;
  uniform vec4 progress;
  uniform float rush;
  varying vec2 v;
  varying vec3 tone;
  varying float dust;
  void main(){
    v=position.xy;
    float t=progress.x;
    float s=progress.y;
    float y=progress.z;
    float flight=progress.w;
    float drift=phase.w;
    dust=step(.824,drift);
    float fall=mix(7.8+drift*4.4,.135,dust);
    float u=fract(phase.y-t*fall/15.);
    float x=phase.x*22.-11.;
    float z=mod(phase.z*52.+s,52.)-38.;
    vec3 p=vec3(x+u*1.99-1.,u*15.+max(0.,y-5.7),z);
    p.x+=dust*.39*sin(t*.72+phase.y*28.);
    vec4 q=viewMatrix*vec4(p,1.);
    float d=length(q.xyz);
    float road=smoothstep(.84,3.16,abs(x));
    float fading=smoothstep(1.,3.9,d)*(1.-smoothstep(19.,35.,d));
    float dim=(.18+.82*road)*fading;
    float glow=sin(t*(2.+phase.x)+phase.y*58.);
    vec3 raindrop=mix(vec3(.43,.61,.85),vec3(1.,.52,.71),phase.y);
    float temp=mix(.204+.231*phase.x,.043,flight);
    vec3 catchLight=scatter(p,s);
    tone=(raindrop*temp+catchLight*.887)*dim;
    vec3 fleck=mix(vec3(.54,.79,1.),vec3(1.,.53,.21),step(.43,phase.z));
    tone=mix(tone,(fleck+catchLight*.31)*dim*(.54+glow*.36)*1.66,dust);
    vec3 motion=mat3(viewMatrix)*vec3(1.55,10.13,-rush*.71);
    vec2 dir=normalize(motion.xy+q.xy*motion.z/max(.28,-q.z));
    float width=mix(.00471+.00067*d,.022+.049*phase.x,dust);
    float len=mix(.069+drift*.114,.022+.049*phase.x,dust);
    q.xy+=v.x*width*vec2(dir.y,-dir.x)+v.y*len*dir;
    gl_Position=projectionMatrix*q;
  }
`,
  kc = `
  varying vec2 v;
  varying vec3 tone;
  varying float dust;
  void main(){
    float mask=(1.-abs(v.x))*(1.-abs(v.y));
    float orb=1.-smoothstep(.02,.331,length(v))+.25*(1.-smoothstep(.08,1.,length(v)));
    gl_FragColor=vec4(tone*mix(mask,orb,dust),1.);
  }
`,
  Mc = `
  attribute vec4 phase;
  uniform vec4 progress;
  varying vec2 v;
  varying vec3 tint;
  varying float angle;
  void main(){
    float t=progress.x;
    float s=progress.y;
    float age=fract(phase.x+t*(.365+phase.y*.07));
    float drift=phase.w;
    float groupID=floor(phase.z*9.);
    float side=mod(groupID,2.)*2.-1.;
    float z=mod(groupID*12.+s,108.)-96.;
    float district=mod(max(0.,s-z),${yt}.);
    float market=step(${we}.,district)*(1.-step(${ue}.,district));
    float window=smoothstep(.0,.21,age)*(1.-smoothstep(.28,.964,age));
    vec3 p=vec3(side*(5.52+1.389*market)+age*(drift-.5)*2.,
      .03+age*(1.74-.628*market)+1.33*market,z+phase.w*1.02);
    p.x+=.288*sin(phase.x*31.+t*.69);
    float d=length(p-cameraPosition);
    vec4 q=viewMatrix*vec4(p,1.);
    float size=(.351+age*1.117)*(1.-market*.49);
    q.xy+=position.xy*size;
    tint=mix(vec3(.053,.064,.102),vec3(.195,.121,.089),market)*window;
    tint*=smoothstep(2.,6.,d)*(1.-smoothstep(16.,47.,d));
    angle=phase.x*39.+t*.39;
    v=position.xy;
    gl_Position=projectionMatrix*q;
  }
`,
  Sc = `
  varying vec2 v;
  varying vec3 tint;
  varying float angle;
  void main(){
    float wind=sin(angle+v.x*5.)+cos(angle*.53+v.y*7.);
    vec2 p=v+vec2(wind*.088);
    float plume=pow(max(0.,1.-length(p)),1.71);
    gl_FragColor=vec4(tint*plume,1.);
  }
`;
class Pc {
  progress = new pe();
  rush = { value: 0 };
  rain = Ds(2390, 1568);
  steam = Ds(96, 540);
  mist = Ds(18, 63);
  curtain = Ds(112, 134);
  glass = new a1();
  frame = new pe();
  still = matchMedia("(prefers-reduced-motion:reduce)");
  constructor(t, e) {
    const s = {
        progress: { value: this.progress },
        rush: this.rush,
        lamps: { value: e },
        frame: { value: this.frame },
      },
      o = (r, l, c, h = t) => {
        const f = new kt({
            vertexShader: l,
            fragmentShader: c,
            uniforms: s,
            transparent: !0,
            blending: me,
            depthWrite: !1,
            toneMapped: !1,
          }),
          d = H(h, r, f);
        return (d.layers.set(1), (d.frustumCulled = !1), d);
      };
    (o(this.rain, xc, kc), o(this.steam, Mc, Sc));
    const a = o(this.mist, bc, gc);
    ((a.material.side = Ot), (a.material.forceSinglePass = !0));
    const n = o(this.curtain, yc, wc, this.glass);
    n.material.depthTest = !1;
  }
  expose(t, e) {
    if (!this.curtain.instanceCount) return;
    const s = t.autoClear;
    ((t.autoClear = !1), t.render(this.glass, e), (t.autoClear = s));
  }
  update(t, e, s, o) {
    (this.progress.set(t.clock, t.distance % 140400, t.y, t.flightMix),
      (this.rush.value = t.playing ? t.speed : 0));
    const a = w(3, 14, this.rush.value);
    (this.frame.set(t.x, t.lean, a, o ? 0.41 : 1 - a * 0.39),
      (this.curtain.instanceCount = s || this.still.matches ? 0 : e ? 112 : 67),
      (this.mist.instanceCount = t.y > 7 ? 0 : 18),
      (this.rain.instanceCount = e ? 2390 : 1080),
      (this.steam.instanceCount = t.y < 6 ? (e ? 96 : 51) : 0));
  }
}
const Ac = "" + new URL("neighbours-DoDnNklN.png", import.meta.url).href,
  Lc = "" + new URL("street-cast-CjJ8Ov_R.png", import.meta.url).href,
  zc = `
  attribute vec4 base;
  attribute vec4 crop;
  attribute vec4 fit;
  uniform vec2 travel;
  varying vec2 v;
  varying vec3 light;
  varying float extras;
  varying float fog;
  void main(){
    float x=position.x;
    float h=position.y;
    float z=base.z+travel.x;
    vec3 p=vec3(base.x,base.y,z);
    vec2 toEye=normalize(cameraPosition.xz-p.xz);
    vec2 axis=vec2(toEye.y,-toEye.x);
    float phase=base.w+travel.y*(1.78+fract(base.w)*.42);
    float breath=sin(phase)*smoothstep(.28,.71,h);
    float shift=sin(phase*.38)*h*h*.025+sin(phase*.589)*h*.014;
    p.xz+=axis*(fit.x*x+shift)-toEye*x*x*.25;
    p.y+=fit.y*h+breath*.008;
    v=crop.xy+crop.zw*vec2(.5+x*fit.z,h);
    extras=floor(fit.w*.5);
    float street=fit.w-2.*extras;
    float lit=.12*cos(phase*.41)+.13*abs(sin(z*.29));
    light=mix(vec3(.77,.67,.92)+lit,vec3(1.34,.94,.86)+lit,street);
    light+=vec3(.17,.014,.079)*smoothstep(.42,1.,h)*max(0.,-x*2.);
    light*=.51+.49*smoothstep(0.,.59,h);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    fog=1.-exp(-.000247*gl_Position.w*gl_Position.w);
  }
`,
  jc = `
  uniform sampler2D atlas,locals;
  varying float extras;
  varying vec2 v;
  varying vec3 light;
  varying float fog;
  void main(){
    vec4 color=extras>.5?texture2D(locals,v):texture2D(atlas,v);
    if(color.a<.46)discard;
    gl_FragColor=vec4(mix(color.rgb*light,vec3(.022,.037,.059),fog),1.);
  }
`,
  Tc = `
  attribute vec4 base;
  attribute vec4 fit;
  uniform vec2 travel;
  varying vec2 local;
  void main(){
    local=position.xy*2.;
    vec3 p=vec3(base.x,.114,base.z+travel.x);
    p.xz+=local*vec2(.397,.492);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,
  Cc = `
  varying vec2 local;
  void main(){
    gl_FragColor=vec4(.013,.009,.027,(1.-smoothstep(.2,1.,length(local)))*.59);
  }
`,
  Ic = [
    [73, 4, 335, 502, 2.09],
    [479, 4, 662, 501, 1.811],
    [807, 4, 1082, 503, 2.12],
    [1218, 14, 1457, 502, 1.76],
    [98, 524, 347, 1017, 1.691],
    [443, 514, 711, 1018, 1.91],
    [818, 514, 1093, 1014, 2.111],
    [1220, 514, 1440, 1017, 1.83],
    [76, 10, 320, 510, 1.863],
    [470, 22, 661, 509, 1.672],
    [817, 2, 1088, 505, 2.052],
    [1199, 23, 1458, 507, 1.662],
    [97, 518, 317, 1020, 1.826],
    [468, 529, 694, 1019, 1.707],
    [855, 518, 1048, 1016, 1.819],
    [1251, 513, 1443, 1022, 1.748],
  ],
  Rc = [
    10, 8, 11, 6, 1, 2, 9, 3, 0, 7, 14, 15, 8, 10, 6, 11, 2, 1, 3, 9, 7, 0, 15,
    14,
  ],
  $c = [12, 4, 13, 5, 4, 12, 5, 13],
  qa = (i, t) => i[((t % i.length) + i.length) % i.length],
  Ec = 96;
function Go() {
  return new k0(new Float32Array(Ec * 4), 4).setUsage(Nt);
}
class qc {
  base = Go();
  crop = Go();
  fit = Go();
  geo = new G0();
  motion = new t0();
  tile = NaN;
  crowd;
  shadows;
  floor = new G0();
  loaded = 0;
  constructor(t) {
    const e = new Zt(1, 1, 4, 8).translate(0, 0.5, 0);
    (this.geo.setAttribute("position", e.getAttribute("position")),
      this.geo.setIndex(e.index),
      this.geo.setAttribute("base", this.base),
      this.geo.setAttribute("crop", this.crop),
      this.geo.setAttribute("fit", this.fit));
    const s = new o0(),
      o = (r) => {
        const l = s.load(r, () => this.loaded++);
        return ((l.colorSpace = We), { value: l });
      },
      a = new kt({
        vertexShader: zc,
        fragmentShader: jc,
        uniforms: {
          atlas: o(Ac),
          locals: o(Lc),
          travel: { value: this.motion },
        },
      });
    ((this.crowd = H(t, this.geo, a)), (this.crowd.frustumCulled = !1));
    const n = new Zt(1, 1);
    (this.floor.setAttribute("position", n.getAttribute("position")),
      this.floor.setAttribute("base", this.base),
      this.floor.setIndex(n.index),
      (this.shadows = H(
        t,
        this.floor,
        new kt({
          vertexShader: Tc,
          fragmentShader: Cc,
          uniforms: a.uniforms,
          transparent: !0,
          side: Ot,
          depthWrite: !1,
        }),
      )),
      (this.shadows.frustumCulled = !1),
      this.shadows.layers.set(1));
  }
  stage(t) {
    this.tile = t;
    let e = 0;
    for (let s = t - 3; s <= t + 4; s++) {
      const o = e0(s * Tt),
        a = Ct(48195 + s * 189135),
        n = (r, l, c, h, f = !1) => {
          const [d, u, p, m, v] = Ic[r],
            g = (0.963 + 0.067 * a()) * v;
          (this.base.setXYZW(e, l, 0.117, (t - s) * Tt + c, a() * 121),
            this.crop.setXYZW(
              e,
              d / 1536,
              1 - m / 1024,
              (p - d) / 1536,
              (m - u) / 1024,
            ),
            this.fit.setXYZW(
              e,
              (g * (p - d)) / (m - u),
              g,
              h,
              (f ? 1 : 0) + (r >= 8 ? 2 : 0),
            ),
            e++);
        };
      for (const r of [-1, 1])
        for (let l = -1; l <= 1; l++) {
          const c = l * 8,
            h = s * 3 - l,
            f = h * 2 + (r > 0 ? 1 : 0),
            d = qa(Rc, f),
            u = d === 7 || d === 14 ? -r : a() > 0.53 ? -1 : 1;
          if (o === 1) {
            if (P1(ci(s, o), l + 1 + (r > 0 ? 3 : 0)) !== -1 && a() < 0.869) {
              const m = (h + r) % 3 === 0,
                v = r * (m ? 7.906 : 6.988),
                g = m ? 0.183 : 2.693;
              n(qa($c, f), v, c + r * 1.214 + g, -r, !0);
            }
            a() < 0.562 &&
              n(
                d,
                r * (6.226 + a() * 0.584),
                c + r * 1.214 - 3.831 + 0.61 * a(),
                u,
              );
          } else if (a() < (o === 2 ? 0.613 : 0.642)) {
            const p = o === 2 && r > 0,
              m = p ? 6.056 + a() * 0.437 : 6.21 + a() * 0.94,
              v = p ? 0.27 + a() * 1.894 : 0.096 + a() * 2.487;
            n(d, m * r, c + v, d === 10 && p ? 1 : u);
          }
        }
    }
    ((this.geo.instanceCount = this.floor.instanceCount = e),
      (this.fit.needsUpdate =
        this.crop.needsUpdate =
        this.base.needsUpdate =
          !0));
  }
  update(t, e, s) {
    if (
      ((this.crowd.visible = this.shadows.visible =
        this.loaded === 2 && s < 14.25),
      !this.crowd.visible)
    )
      return;
    const o = Math.floor(t / Tt);
    (o !== this.tile && this.stage(o), this.motion.set(t - (o + 0.5) * Tt, e));
  }
}
const rs = [
  [0, 0, 0, 1],
  [2.86, -1.13, 2.76, 0.87],
  [3.54, 0.677, -3.12, 0.935],
  [6.21, -0.691, 5.44, 0.766],
  [7.77, 1.262, -5.329, 0.813],
  [11.41, 1.937, -3.224, 0.945],
  [11.18, -1.313, 3.057, 0.753],
];
function Oc(i) {
  const t = [],
    e = [],
    s = [],
    l = (g, y, x, S) => {
      const M = new gt(S);
      return (e.push(M.r, M.g, M.b), t.push([g, y, x]), t.length - 1);
    },
    c = l(0, 0.076, -0.448, 16772825),
    h = l(0, 0.019, -0.623, 15247683),
    f = l(0, 0.132, -0.082, 16772825),
    d = l(0, -0.121, 0, 9283005),
    u = l(0, 0.012, 0.426, 15199990);
  for (const g of [-1, 1]) {
    const y = l(g * 0.074, 0.007, -0.35, 16772825),
      x = l(g * 0.139, 0, 0, 15199990),
      S = l(g * 0.214, 0.074, 0.633, 16772825);
    s.push(
      c,
      h,
      y,
      h,
      d,
      y,
      y,
      c,
      f,
      y,
      f,
      x,
      y,
      x,
      d,
      f,
      x,
      u,
      d,
      u,
      x,
      x,
      u,
      S,
    );
    let M = f,
      A = x;
    for (const [j, R, q, Y, T, L] of [
      [0.282, 0.087, -0.224, 0.163, 16772825, 9283005],
      [0.59, 0.239, -0.19, 0.125, 16772825, 9283005],
      [0.883, 0.197, -0.057, 0.196, 15199990, 9283005],
      [1.2, 0.116, 0.135, 0.269, 9283005, 3491432],
      [1.421, 0.091, 0.319, 0.335, 3491432, 3491432],
    ]) {
      const G = l(g * j, R, q, T),
        F = l(g * j, R - 0.068, Y, L);
      (s.push(M, A, F, M, F, G), (M = G), (A = F));
    }
  }
  const p = new Me(),
    m = new De(new Float32Array(t.length * 3 * rs.length), 3).setUsage(Nt);
  (p.setAttribute("position", m),
    p.setAttribute(
      "color",
      new xt(
        rs.flatMap(() => e),
        3,
      ),
    ),
    p.setIndex(rs.flatMap((g, y) => s.map((x) => x + t.length * y))));
  const v = H(i, p, new Wt({ vertexColors: !0, side: Ot }));
  return (
    (v.name = "海燕"),
    v.layers.set(1),
    (v.frustumCulled = !1),
    (g, y, x) => {
      if (((v.visible = x > 8 && g > ue + 178 && g < yt - 20), !v.visible))
        return;
      const S = g - (yt - 150);
      v.position.set(
        10.939 + Math.min(27, 0.00107 * S * S),
        35.187,
        -37 + S * 0.575,
      );
      const M = U(S * 0.012, -0.816, 0.993);
      let A = 0;
      for (let j = 0; j < rs.length; j++) {
        const [R, q, Y, T] = rs[j],
          L = y * (5.16 + 0.19 * j) + j * 3.671,
          G = 0.361 * Math.sin(y * 1.3 + j * 5.51),
          F = Math.sin(L) * (0.28 + 0.161 * Math.cos(y * 1.11 + j)),
          B = 0.131 * Math.cos(L * 0.239) + 0.275 * M,
          N = M + 0.169 * Math.cos(L * 0.203),
          Q = Math.cos(N),
          it = Math.sin(N);
        for (let Z = 0; Z < t.length; Z++) {
          const E = t[Z],
            ct = Math.max(0, Math.abs(E[0]) - 0.13),
            O = E[0] * (1 - 0.462 * F * F);
          m.setXYZ(
            A++,
            R + T * (O * Q - E[2] * it),
            q + G + T * (E[1] + F * ct + B * O),
            Y + T * (O * it + E[2] * Q),
          );
        }
      }
      m.needsUpdate = !0;
    }
  );
}
const Vo = 864320,
  ds = 5055282,
  Ae = 16772024,
  Hs = 1471592,
  Xt = _(16762213, 4.8),
  B0 = _(16730694, 3.2),
  Fs = _(5496319, 3.7),
  Qo = _(923953),
  Ws = _(16523890, 3.3),
  Oa = _(16736568, 1.82);
function W1(i, t, e, s, o) {
  const a = (n, r) => {
    const l = n * 2 - 1,
      c = r * 1.1 + Math.pow(Math.abs(l), 3) * 0.63 - 0.36;
    return [
      l * t * (0.926 + 0.074 * r),
      c,
      (0.645 + 0.355 * r) * e * (1 - Math.pow(Math.abs(l), 4)),
    ];
  };
  for (const n of [-1, 1]) {
    H(
      i,
      lt(
        18,
        3,
        (r, l) => {
          const [c, h, f] = a(r, l);
          return [c, h, f * n];
        },
        n < 0,
      ),
      s,
    );
    for (const r of [0.43, 0.94]) {
      const l = Array.from({ length: 19 }, (c, h) => {
        const [f, d, u] = a(h / 18, r);
        return [f, d, u * n];
      });
      I(i, r > 0.5 ? o : 10822958, l, 0.061, 18, 4);
    }
  }
  H(
    i,
    lt(18, 1, (n, r) => {
      const [l, c, h] = a(n, 1);
      return [l, c, h * (1 - r * 2)];
    }),
    ds,
  );
  for (const n of [-1, 1])
    for (let r = 0; r < 4; r++) {
      const l = n * (e + 0.2 + r * 0.3),
        c = [
          [-t, 0.063, 0.22 * n],
          [-t * 0.59, 0.101, l * 0.87],
          [0.1, 0.072, l],
          [t * 0.81, 0.057, l * 1.23],
          [t * 1.45, 0.037, l * 1.33],
        ];
      I(
        i,
        _(r % 2 ? 2248826 : 5280175, 0.69 - r * 0.084),
        c,
        0.037 - r * 0.002,
        13,
        3,
      );
    }
}
function Dc() {
  const i = new X();
  (W1(i, 7.08, 1.764, 4200744, Xt),
    b(i, ds, 1.61, 1.171, 0, 5.65, 1.1, 2.851),
    b(i, 2365750, 1.833, 1.734, 0, 5.98, 0.272, 2.95));
  for (const s of [-1, 1]) {
    for (let o = 0; o < 9; o++) {
      const a = -0.7 + o * 0.623;
      (b(i, Xt, a, 1.252, s * 1.442, 0.424, 0.543, 0.071),
        V(i, B0, a, 1.95, s * 1.473, 0.145, 0.22, 0.145, !0));
    }
    I(
      i,
      ds,
      [
        [s * 4, 1, 0],
        [s * 7.9, 1.916, 0],
      ],
      0.069,
      1,
      6,
    );
  }
  const t = _(8982820, 1.16),
    e = new Wt({ color: new gt(13834009).multiplyScalar(1.87), side: Ot });
  for (const [s, o, a, n] of [
    [-4.32, 1.91, 3.108, 7.913],
    [-0.84, 2.345, 4.06, 11.65],
    [3.68, 2.369, 2.679, 6.134],
  ]) {
    (P(i, ds, s, o + n * 0.435, 0, 0.071, n * 1.241, 6, 0.112),
      V(i, Xt, s, o + n * 1.065, 0, 0.104, 0.158, 0.104, !0));
    const r = (l, c) => {
      const h = Math.sin(Math.PI * c),
        f = a * (0.71 + h * 0.27 + 0.13 * c),
        d = s + f * (l - 0.327) + a * 0.09 * (c * c * c - h),
        u = o + n * (c * (1 - l * 0.153) - 0.063 * (1 - l) * h) + 0.99 * l,
        p =
          -0.471 * Math.sin(Math.PI * l) * (0.78 + 0.22 * h) -
          l * 0.38 +
          0.136 * Math.cos(c * Math.PI * 16);
      return [d, u, p];
    };
    H(i, lt(10, 32, r), e);
    for (let l = 0; l <= 8; l++) {
      I(
        i,
        l === 8 || l === 0 ? Oa : t,
        Array.from({ length: 5 }, (d, u) => r(u / 4, l / 8)),
        0.046,
        7,
        4,
      );
      const [c, h, f] = r(1, l / 8);
      V(i, Xt, c, h, f, 0.056, 0.056, 0.056, !0);
    }
    for (let l = 0; l <= 1; l++)
      I(
        i,
        Oa,
        Array.from({ length: 9 }, (c, h) => r(l, h / 8)),
        0.041,
        12,
        4,
      );
    I(
      i,
      ds,
      [
        [6.74, 1.571, 0],
        [s, o + n, 0],
        [-6.79, 1.65, 0],
      ],
      0.027,
      4,
      3,
    );
  }
  return ut(i);
}
function Hc() {
  const i = new X();
  (W1(i, 10.4, 2.25, Hs, Ae),
    b(i, Hs, 0, 0.982, 0, 16.6, 0.49, 4.312, 0.159),
    b(i, Ae, 0, 1.857, 0, 15.88, 1.349, 4.107, 0.21),
    b(i, Vo, 0, 2.575, 0, 17.76, 0.203, 4.53, 0.084),
    b(i, Ae, 0, 3.237, 0, 14.426, 1.165, 3.857, 0.193),
    b(i, Ae, 0, 3.959, 0, 16.13, 0.293, 4.326, 0.116),
    b(i, Hs, 0, 4.136, 0, 14.9, 0.121, 3.974));
  for (const t of [-1, 1]) {
    for (let e = -8; e <= 8; e++)
      (b(
        i,
        e % 3 ? Xt : _(16504484, 1.66),
        e * 0.914,
        1.879,
        2.061 * t,
        0.721,
        0.788,
        0.067,
      ),
        Math.abs(e) < 8 &&
          b(
            i,
            e % 3 ? Qo : _(16039024, 1.65),
            e * 0.926,
            3.247,
            1.936 * t,
            0.798,
            0.833,
            0.081,
          ),
        e % 4 === 0 &&
          V(i, Qo, e * 0.987, 1.087, 2.171 * t, 0.297, 0.466, 0.181, !0));
    (b(i, Xt, 0, 3.886, 2.17 * t, 15.75, 0.079, 0.081),
      b(i, Ae, 0, 2.555, 2.267 * t, 17.34, 0.119, 0.078));
    for (let e = -1; e <= 1; e++)
      At(i, B0, e * 5.64, 2.682, t * 2.296, 0.275, 0.074, 10);
    b(i, Ae, t * 5.751, 4.554, 0, 2.14, 1.061, 2.613, 0.185);
    for (const e of [-1, 1])
      b(i, Qo, t * 5.751, 4.616, 1.311 * e, 1.961, 0.612, 0.069);
    (b(i, Hs, t * 5.751, 5.113, 0, 2.427, 0.145, 2.84, 0.071),
      V(i, t === 1 ? B0 : Xt, t * 6.46, 5.273, 0, 0.142, 0.185, 0.142, !0),
      P(i, Vo, t * 2.218, 5.117, 0, 0.041, 2.116, 6),
      b(i, Ae, t * 2.218, 5.832, 0, 1.216, 0.06, 0.067));
  }
  return (
    P(i, Ae, 0, 4.881, 0, 0.576, 1.638, 10),
    P(i, Vo, 0, 5.632, 0, 0.607, 0.395, 10),
    ut(i)
  );
}
function Fc(i) {
  const t = at(i),
    e = at(t);
  ((e.rotation.y = -0.38), b(t, 3618384, -9.727, 0, 0, 12.816, 1.16, 3.26));
  for (const h of [-1, 1]) {
    (b(t, 7825784, -9.727, 0.991, h * 1.5, 12.724, 0.092, 0.098),
      b(t, Fs, -9.727, 0.445, h * 1.658, 12.712, 0.073, 0.069));
    for (let f = 0; f < 6; f++)
      (b(t, 5518931, -16 + f * 2, 0.735, h * 1.511, 0.105, 0.71, 0.095),
        b(t, Xt, -16 + f * 2, 1.14, h * 1.511, 0.132, 0.199, 0.142));
  }
  ut(t);
  const s = at(e),
    o = 6054784;
  (b(s, 3291217, 0, 0.091, 0, 17.7, 1.226, 7.327),
    b(s, Fs, 0, 0.386, 3.722, 17.57, 0.095, 0.126));
  for (let h = -4; h <= 4; h++)
    (b(s, o, h * 1.973, 0.12, 3.787, 0.29, 1.37, 0.36),
      b(s, Xt, h * 1.973, 0.85, 3.798, 0.254, 0.214, 0.284));
  for (const h of [-1, 1]) {
    for (const f of [-1, 1]) {
      const d = [h * 5.103, 0.529, f * 2.466],
        u = [0, 12.211, f * 1.236];
      (I(s, o, [d, u], 0.237, 1, 7),
        I(s, Fs, [[d[0] - h * 0.235, d[1], d[2]], u], 0.089, 1, 4));
    }
    (b(s, Ae, h * 6.633, 1.617, 1.947, 3.1, 1.82, 2.86, 0.176),
      b(s, Xt, h * 6.633, 1.75, 3.404, 2.731, 0.856, 0.074),
      b(s, 12004161, h * 6.633, 2.641, 1.947, 3.452, 0.222, 3.042));
  }
  const n = at(e, 0, 12.23, 0);
  for (let h = 0; h < 3; h++)
    At(
      n,
      h === 0 ? Ws : h === 1 ? B0 : Fs,
      0,
      0,
      h === 0 ? -0.47 : 0.47,
      10.537 - h * 0.29,
      0.085,
      80,
    );
  for (let h = 0; h < 24; h++) {
    const f = ($ * h) / 24;
    for (const d of [-1, 1]) {
      const u = [Math.cos(f) * 10.38, Math.sin(f) * 10.38, 0.46 * d];
      I(n, h % 3 === 0 ? Xt : Ws, [[0, 0, d * 0.71], u], 0.043, 1, 4);
      const p = f + $ / 48;
      I(
        n,
        B0,
        [u, [Math.cos(p) * 8.901, Math.sin(p) * 8.901, 0.46 * d]],
        0.051,
        1,
        4,
      );
    }
  }
  ((P(n, Ae, 0, 0, 0, 1.124, 2.712, 22).rotation.x = Math.PI / 2),
    At(n, Ws, 0, 0, 1.41, 1.13, 0.146, 31));
  for (let h = 0; h < 5; h++) {
    const f = (h * $) / 5;
    V(
      n,
      Ws,
      Math.sin(f) * 0.472,
      Math.cos(f) * 0.472,
      1.439,
      0.211,
      0.379,
      0.077,
      !0,
    ).rotation.z = -f;
  }
  V(n, Xt, 0, 0, 1.55, 0.279, 0.279, 0.096, !0);
  const r = new X();
  (b(r, 8985148, 0, -0.124, 0, 1.139, 1.125, 1.122, 0.241),
    b(r, Xt, 0, -0.085, 0, 1.153, 0.554, 1.135, 0.146),
    b(r, B0, 0, 0.41, 0, 1.25, 0.19, 1.228, 0.076));
  const l = [];
  be(r);
  for (const h of r.children) {
    h.updateMatrix();
    const f = Jt(
      new Y0(h.geometry.clone().applyMatrix4(h.matrix), h.material, 24),
      e,
    );
    ((f.boundingSphere = new i1(new D(0, 12.23, 0), 11.72)),
      f.instanceMatrix.setUsage(Nt),
      l.push(f));
  }
  (ut(n), ut(s));
  const c = new Ps();
  return {
    root: t,
    move(h) {
      const f = (n.rotation.z = h * 0.067);
      for (let d = 0; d < 24; d++) {
        const u = ($ * d) / 24 + f;
        c.makeTranslation(10.46 * Math.cos(u), 12.23 + 10.46 * Math.sin(u), 0);
        for (const p of l) p.setMatrixAt(d, c);
      }
      for (const d of l) d.instanceMatrix.needsUpdate = !0;
    },
  };
}
class Wc {
  junk = Dc();
  ferry = Hc();
  wheel;
  birds;
  constructor(t) {
    ((this.wheel = Fc(t)),
      (this.birds = Oc(t)),
      (this.junk.name = "紅帆"),
      (this.ferry.name = "渡海小輪"),
      (this.wheel.root.name = "中環之眼"),
      t.add(this.junk, this.ferry));
  }
  update(t, e, s) {
    const o = t % yt;
    this.birds(o, e, s);
    const a = o > ue - 151,
      n = s > 8 && o > we * 0.46 && o < we + 130,
      { root: r, move: l } = this.wheel;
    if (
      ((r.visible = a),
      (this.junk.visible = this.ferry.visible = a || n),
      !this.junk.visible)
    )
      return;
    const c = o - ue,
      h = n ? o - (we - 125) : c * 0.75 - 70;
    if (a) {
      const v = o - ue - 228,
        g = Math.max(0, Math.abs(v) - 19),
        y = v - (Math.sign(v) * 0.626 * g * g) / (g + 8);
      ((r.visible = y < 29),
        r.visible && (r.position.set(24.9, -0.073, y), l(e)));
    }
    const f = Math.max(0, c - 127),
      d = n ? -57 + h * 0.326 : -46 + h * 0.325 + (0.577 * f * f) / (f + 24);
    ((this.junk.visible = d < 23),
      this.junk.position.set(
        (n ? 44 : 28.1) + Math.sin(e * 0.122) * 3.71,
        0.081 * Math.sin(e * 2.11) - 0.098,
        d,
      ),
      this.junk.rotation.set(
        0.032 * Math.sin(e * 1.59),
        -0.31 - 0.224 * Math.sin(e * 0.183),
        0.036 * Math.sin(e * 1.411),
      ));
    const u = n ? 64 : 58 - 13 * w(67, 295, c),
      p = Math.max(0, o - (n ? we - 37 : yt - 128)),
      m =
        (n ? -81 + h * 0.11 : -103 + c * 0.106) +
        ((n ? 0.91 : 0.62) * p * p) / (p + 19);
    ((this.ferry.visible = m < 24),
      this.ferry.position.set(
        u + Math.cos(e * 0.145) * 5.52,
        0.073 * Math.sin(e * 1.81) - 0.1,
        m,
      ),
      this.ferry.rotation.set(
        0.017 * Math.sin(e * 2.19),
        z(-0.46, 0.51, 0.5 + 0.5 * Math.sin(e * 0.145)),
        0.013 * Math.sin(e * 1.771),
      ));
  }
}
const Nc = `
  uniform float age;
  uniform float height;
  uniform float intensity;
  uniform float altitude;
  attribute vec4 flight;
  attribute vec4 base;
  attribute vec3 ink;
  varying vec4 pigment;
  void main(){
    float stage=age-base.w;
    float tail=flight.x;
    float life=flight.y;
    float t=stage-tail*.133;
    vec3 centre=base.xyz;
    centre.y+=altitude;
    float spark=0.;
    vec3 offset;
    if(t<0.){
      float fuse=clamp(-t/.676,0.,1.);
      offset=vec3(sin(centre.x)*fuse+sin(t*11.)*.239,-13.*fuse-5.3*fuse*fuse,.0);
      spark=flight.w<.09?1.-smoothstep(.815,1.,fuse):0.;
    }else{
      float outward=1.-exp(-t*3.92);
      float fall=2.67*t*t;
      offset=position*outward;
      offset.y-=fall;
      offset.x+=t*t*.87;
      float glitter=.78+.22*sin(t*29.+flight.z*628.);
      spark=glitter*(1.-smoothstep(life*.53,life,t));
    }
    float alpha=spark*intensity*(1.-smoothstep(.033,1.01,tail));
    float core=(1.-smoothstep(.0,.219,tail))*(.48+1.35*flight.w);
    float flash=1.-smoothstep(.0,.167,abs(t));
    vec4 p=modelViewMatrix*vec4(centre+offset,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(height*(.167+.139*core+.137*flash)/max(-p.z,13.),1.32,14.);
    pigment=vec4(mix(ink,vec3(2.87,2.04,1.63),flash*.85)*(1.+core),alpha);
  }`,
  Uc = `
  varying vec4 pigment;
  void main(){
    vec2 a=gl_PointCoord*2.-1.;
    float d=dot(a,a);
    float hot=1.-smoothstep(.005,.16,d);
    float fade=1.-smoothstep(.0,.96,d);
    gl_FragColor=vec4(pigment.rgb*(hot+fade*.37),pigment.a);
  }`,
  gs = 16762740,
  wi = 16726643,
  ys = 4844287,
  N1 = 16749013,
  U1 = 8551167,
  Bc = [
    [1.93, -29, 51, -53, 5.24, gs, "willow"],
    [2.33, 29, 46, -58, 5.75, ys],
    [3.21, 17.6, 51.3, -55, 7.91, wi, "heart"],
    [3.91, -18.4, 48.9, -58, 4.54, ys],
    [4.31, -25, 51.4, -54, 5.83, N1, "flower"],
    [5.06, 27.4, 50, -48, 5.34, gs, "willow"],
    [5.93, -19.4, 47, -52, 6.673, wi, "heart"],
    [6.19, 15.7, 50.36, -46, 4.28, ys, "flower"],
    [6.49, 21.82, 49, -46, 3.74, U1],
    [7.03, 36.3, 54, -56, 5.86, gs, "willow"],
  ],
  _c = [
    [0.51, 30, 13, -52, 4.53, ys],
    [0.79, 19.4, 15, -64, 5.296, wi, "flower"],
    [1.66, 23.14, 13.75, -55, 6.36, gs, "willow"],
    [2.63, 30, 15, -62, 5.23, U1],
    [3.51, 17.59, 12.67, -57, 5.58, N1, "heart"],
    [4.74, 37.82, 13.4, -60, 5.78, ys, "willow"],
  ],
  Ns = Ct(61073);
function Da(i, t) {
  const e = [],
    s = [],
    o = [],
    a = [];
  for (const [l, c, h, f, d, u, p] of i) {
    const m = p === "heart" ? 216 : 148,
      v = new gt(u),
      g = new gt(gs);
    for (let y = 0; y < m; y++) {
      const x = Ns(),
        S = Ns(),
        M = Ns(),
        A = ((y + x * 0.28) * $) / m,
        j = Math.sin(A),
        R = Math.cos(A),
        q = v.clone().lerp(g, p === "heart" ? 0.027 : Ns() ** 4 * 0.82);
      let Y = j,
        T = R,
        L = 0,
        G = d;
      p === "heart"
        ? ((Y = j ** 3),
          (T =
            (13 * R -
              5 * Math.cos(2 * A) -
              2 * Math.cos(3 * A) -
              Math.cos(4 * A) +
              2) /
            16),
          (L = (S - 0.5) * 0.19),
          (G *= 0.93 + 0.093 * M))
        : p === "flower"
          ? ((G *=
              y % 6 === 0
                ? S * 0.48
                : (0.707 + 0.22 * Math.cos(5 * A)) * (0.948 + 0.12 * M)),
            y % 12 === 0 && q.copy(g))
          : ((L = x * 2 - 1),
            p === "willow" && (T = 0.49 + 0.48 * R),
            (G *= Math.sqrt(1 - L * L) * (0.83 + 0.26 * M)));
      const F = p === "willow" ? 14 : 8,
        B = (p === "heart" ? 1.5 : 1.22) * (0.74 + 0.39 * S);
      for (let N = 0; N < F; N++)
        (e.push(Y * G, T * G, L * G),
          s.push(c, h, f, l + x * 0.035),
          o.push(N / (F - 1), B, M, S),
          a.push(q.r * 2.42, q.g * 2.42, q.b * 2.42));
    }
  }
  const n = new Me();
  (n.setAttribute("position", new xt(e, 3)),
    n.setAttribute("base", new xt(s, 4)),
    n.setAttribute("flight", new xt(o, 4)),
    n.setAttribute("ink", new xt(a, 3)));
  const r = new jn(n, t);
  return ((r.frustumCulled = !1), (r.renderOrder = 7), r);
}
class Yc {
  shader = new kt({
    uniforms: {
      age: { value: 0 },
      intensity: { value: 0 },
      altitude: { value: 0 },
      height: { value: 960 },
    },
    vertexShader: Nc,
    fragmentShader: Uc,
    blending: me,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
  });
  aerial = Da(Bc, this.shader);
  pier = Da(_c, this.shader);
  constructor(t) {
    ((this.aerial.name = "給大王的煙花"),
      (this.pier.name = "維港煙花"),
      t.add(this.aerial, this.pier));
  }
  update(t, e) {
    const s = t.sky && t.y > 20,
      o = t.distance % yt,
      a = w(ue - 29, ue + 19, o) * w(yt, yt - 26, o);
    if (
      ((this.aerial.visible = s),
      (this.pier.visible = !s && a > 0 && t.y < 8),
      !this.pier.visible && !s)
    )
      return;
    const n = this.shader.uniforms;
    ((n.height.value = e),
      (n.age.value = s ? 9.6 - t.power.jet : t.clock % 6.46),
      (n.intensity.value = s ? w(25, 36, t.y) : a * w(8, 4, t.y)),
      (n.altitude.value = s ? t.y - 37 : 0));
  }
}
const Gc = k1.reduce((i, t) => i | (1 << t), 0);
function B1() {
  const t = new Uint8Array(262144),
    e = Ct(614);
  for (let o = 0; o < t.length; o++) t[o] = e() * 255;
  const s = new Cn(t, 256, 256, In);
  return (
    (s.generateMipmaps = !0),
    (s.magFilter = Rn),
    (s.minFilter = $n),
    (s.wrapS = s.wrapT = e1),
    (s.needsUpdate = !0),
    s
  );
}
const Zo = `
  uniform mat4 reflected;
  varying vec4 mirror;
  varying vec3 pos;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    pos=p.xyz;
    mirror=reflected*p;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,
  Vc =
    Di +
    `
  uniform sampler2D source;
  uniform sampler2D grit;
  uniform float travel;
  uniform float time;
  uniform float wet;
  varying vec4 mirror;
  varying vec3 pos;
  float strip(float x,float center,float w){ float aa = max(.001,fwidth(x)*.68);return 1.-smoothstep(w-aa,w+aa,abs(x-center)); }
  void main(){
    vec2 p=vec2(pos.x,pos.z-travel);
    float ax=abs(p.x);
    vec4 dirt=texture2D(grit,p*.21);
    float patchy=texture2D(grit,p*.004).x*.49+texture2D(grit,p*.017).y*.33+texture2D(grit,p*.061).w*.18;
    float puddle=smoothstep(.41,.69,patchy);
    float rough=mix(1.,.15,puddle);
    vec2 grain=texture2D(grit,p*vec2(.033,.28)).xy-.5;
    vec2 streak=texture2D(grit,p*vec2(.008,.049)+vec2(0.,.001*time)).rg-.5;
    float d=distance(cameraPosition,pos);
    vec2 shift=(grain*.15+streak*.064+(dirt.xz-.5)*.046)*vec2(.27,1.);
    vec2 uv=mirror.xy/mirror.w*.5+.5;
    uv+=shift*(.19+rough)*clamp(4./d,.16,1.);
    float ring=0.;
    if(d<16.){
      vec2 cell=p*1.386;
      vec4 seed=texture2D(grit,(floor(cell)+.5)/256.);
      float age=fract(time*(.334+seed.x*.623)+seed.y);
      vec2 local=fract(cell)-.5-.439*(seed.zw-.5);
      // The impact throws a small second wave. Let the wet patches catch
      // only parts of the rim instead of drawing identical blue circles.
      float radius=length(local)+.0062*(dirt.w-.5);
      float wave=radius-sqrt(age)*.344;
      float rim=1.-smoothstep(.003,.027,abs(wave));
      float edge=1.-smoothstep(.0,.017,abs(wave+.047));
      float splash=1.-smoothstep(.014,.046,radius);
      float force=puddle*(1.-smoothstep(6.,15.,d));
      float dissipate=1.-smoothstep(.033,.629,age);
      float skim=.23+.77*smoothstep(.061,.57,.1+local.y*3.41+.28*dirt.w);
      ring=force*((rim+.375*edge)*skim*dissipate+splash*(1.-smoothstep(.0,.114,age)));
      uv+=local*ring*.21;
    }
    vec3 direct=texture2D(source,uv).rgb;
    vec3 spec=texture2D(source,uv+vec2(0.,.014)*rough).rgb + texture2D(source,uv-vec2(0.,.013)*rough).rgb;
    spec=spec*.265+direct*.47;
    spec=mix(spec,vec3(dot(spec,vec3(.23,.67,.1))),.12);
    float haze=1.-exp(-d*d*.00029);
    float block=floor(-p.y/${Tt}.);
    int local=int(mod(block,${X0}.));
    float signal=float((${Gc} >> local) & 1);
    float gap=abs(p.y+(block+.5)*${Tt}.);
    float zebra=(1.-smoothstep(2.49,2.51,gap))*strip(fract(gap*1.2),.5,.215);
    float crossing=strip(gap,2.75,.069);
    float line=strip(abs(ax-4.715),.115,.052);
    float dashed=strip(ax,1.524,.042)*(1.-smoothstep(.48,.5,fract(p.y/5.5)));
    float paint=max(line,signal*max(crossing,zebra*step(ax,4.45)));
    vec3 base=vec3(.022,.029,.034)*(.61+.58*dirt.x+.28*patchy);
    // The two warm gradients travel with the actual lamp posts. Leave
    // the space between them in shadow instead of tinting the whole road.
    vec2 stripLight=vec2(p.x-3.94,mod(p.y-5.114,24.)-12.);
    vec2 curbLight=vec2(p.x+3.94,mod(p.y+5.114,24.)-12.);
    float pools=exp(-.084*dot(stripLight,stripLight))+exp(-.084*dot(curbLight,curbLight));
    base+=vec3(.123,.074,.038)*pools*(.37+.48*dirt.x);
    base*=1.-.143*puddle;
    vec3 headlight=vec3(0.);
    vec3 runner=vec3(0.);
    for(int i=0;i<4;i++){
      vec4 pair=lamps[i];
      float dz=(pos.z-pair.y)*sign(pair.w);
      if(dz<-.2||dz>9.7||pair.w==.0)continue;
      float dx=abs(pos.x-pair.x)-pair.z;
      float beam=dx/max(.163,.263+.187*dz);
      float halo=1.-smoothstep(.68,8.13,dz);
      float lineLight=exp(-beam*beam*2.);
      float crossFade=smoothstep(-.2,.91,dz);
      vec3 beamTint=bulbTint(pair.z)*abs(pair.w)*halo*crossFade;
      headlight+=beamTint*(lineLight+.29*exp(-.31*beam*beam));
      float core=dx/(.152+.055*dz);
      runner+=beamTint*exp(-core*core);
    }
    base+=.286*headlight*(.44+.537*dirt.x);
    // Tiny aggregate in the tarmac breaks up the line of light.
    float ripple=fract(p.y*32.7+.53*dirt.z);
    spec+=headlight*.153*ripple;
    spec+=runner*(.074+.335*puddle)*smoothstep(.12,.63,dirt.z);
    base+=vec3(.026,.014,.006)*pools*(1.-rough*.5);
    base=mix(base,vec3(.747,.407,.066)*(.44+.49*dirt.b),paint*.465);
    base=mix(base,vec3(.291,.321,.351),dashed*.57);
    float rail=abs(mod(p.x+1.525,3.05)-1.525);
    float r=strip(rail,.731,.077)*step(ax,4.288);
    float groove=strip(rail,.731,.112)*step(ax,4.288);
    float bright=strip(rail,.766,.019)*step(ax,4.288);
    base=mix(base,vec3(.002,.005,.013),groove);
    base=mix(base,vec3(.112,.132,.163)*(.7+.52*patchy),r);
    base+=vec3(.132,.146,.153)*bright;
    float shade=1.-smoothstep(3.5,5.6,ax)*.61;
    float fres=pow(1.-max(0.,normalize(cameraPosition-pos).y),2.);
    vec3 color=base*shade + spec*wet*(.055+.128*fres+.111*puddle+.191*r)*(.449+.598*dirt.y)*(.92-.43*paint);
    color+=vec3(.019,.008,.01)*(1.-smoothstep(.1,3.6,d));
    color+=runner*r*(.114+.311*bright)*(.68+.41*dirt.r);
    vec3 silver=mix(vec3(.076,.142,.209),vec3(.224,.147,.082),min(1.,pools));
    color+=(silver+.25*headlight)*ring;
    color=mix(color,vec3(.022,.037,.059),haze);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
  Qc = `
  uniform sampler2D source;
  uniform sampler2D grit;
  uniform float travel;
  varying vec4 mirror;
  varying vec3 pos;
  float grad(float x,float center,float w){
    float aa=clamp(fwidth(x)*.64,.001,.072);return 1.-smoothstep(w-aa,w+aa,abs(x-center));
  }
  void main(){
    vec2 p=vec2(abs(pos.x)-5.1,pos.z-travel);
    float d=distance(cameraPosition,pos);
    float edge=step(0.,pos.x);
    // Keep the arcade tiled all the way to the recessed market doors.
    // Along the open promenade it stops at the actual harbour railing.
    float district=mod(max(0.,-p.y),${yt}.);
    if(edge>.5&&district>=${ue}.&&p.x>3.915)discard;
    vec4 tiny=texture2D(grit,p*.074);
    vec4 large=texture2D(grit,p*.011);
    vec2 uv=p*vec2(3.92,2.21);
    uv.y+=step(.5,fract(uv.x*.5))*.5;
    vec2 block=floor(uv);
    vec2 c=fract(uv)-.5;
    vec4 tile=texture2D(grit,(block+.5+edge*71.)/256.);
    vec3 brick=mix(vec3(.067,.05,.051),vec3(.045,.054,.059),tile.g);
    vec2 lines=smoothstep(vec2(.389,.436),vec2(.484,.511),abs(c));
    float seam=max(lines.x,lines.y);
    float grain=clamp(1.36-d*.068,.0,1.);
    vec3 stone=brick*(.61+.56*tile.y+.19*tiny.z)*(1.-.633*seam*grain);
    stone+=vec3(.091,.061,.062)*grad(c.y,-.446,.027)*grain;
    float access=grad(p.x,1.131,.17);
    float spots=length(fract(p*18.3)-.5);
    float tactile=step(.08,fract(3.131*p.y))*(.42+.26*smoothstep(.15,.312,spots));
    vec3 yellow=vec3(.372,.184,.044)*tactile;
    stone=mix(stone,yellow,access*.79);
    vec2 lid=vec2(p.x-.482,mod(p.y+edge*3.147,6.)-.66);
    float drain=grad(lid.x,0.,.154)*grad(lid.y,0.,.372);
    float grate=grad(lid.x,0.,.106)*grad(lid.y,0.,.34)*grad(fract(lid.y*12.),.5,.274);
    stone=mix(stone,vec3(.06,.07,.097)*(1.-.93*grate),drain);
    vec2 coord=mirror.xy/mirror.w*.5+.5;
    vec2 smear=vec2(.052,.131)*(tiny.xy-.5)+.063*(tile.rg-.5);
    vec3 refl=texture2D(source,coord+smear*clamp(4./d,.22,1.)).rgb;
    float fresnel=pow(1.-max(.0,normalize(cameraPosition-pos).y),2.);
    float sheen=(.21+.43*large.z+.29*tiny.x+.09*tile.x)*(1.-.41*seam*grain);
    float bay=smoothstep(${ue - 2}.,${ue + 4}.,district)*edge;
    float pool=1.-smoothstep(.11,3.44,abs(mod(p.y+4.,8.)-4.));
    vec3 tint=mix(vec3(.092,.049,.026),vec3(.019,.063,.084),bay);
    vec3 neon=(.16+pool*.89)*tint*smoothstep(.632,3.231,p.x)*(.42+.54*large.y);
    stone+=neon;
    stone+=refl*(.041+.081*fresnel)*sheen;
    stone*=.56+.45*smoothstep(.159,.672,p.x);
    stone*=1.-.67*smoothstep(2.81,4.113,p.x);
    gl_FragColor=vec4(mix(stone,vec3(.022,.037,.059),1.-exp(-d*d*.00029)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
  Zc = `
  uniform sampler2D source;
  uniform sampler2D grit;
  uniform float travel;
  uniform float time;
  varying vec4 mirror;
  varying vec3 pos;
  void main(){
    vec2 p=vec2(pos.x,pos.z-travel);
    float t=time*.27;
    float d=distance(pos,cameraPosition);
    vec2 ripples=texture2D(grit,p*vec2(.015,.086)+vec2(.012*t,.022*t)).xy;
    vec2 rough=texture2D(grit,p*vec2(.034,.118)-vec2(-.026*t,.015*t)).zw;
    vec2 broad=texture2D(grit,p*vec2(.002,.013)+vec2(-.005*t,.004*t)).xy;
    vec2 wander=(ripples-.5)*.36+(rough-.5)*.38+(broad-.5)*.26;
    vec2 uv=mirror.xy/mirror.w*.5+.5;
    vec2 n=wander*vec2(.051,.28)*clamp(19./d,.24,.93);
    vec3 col=texture2D(source,uv+n).rgb;
    vec3 longLight=texture2D(source,uv+n*.61+vec2(0.,.044)).rgb;
    vec3 tint=mix(vec3(.006,.016,.061),vec3(.019,.068,.137),broad.x*.56);
    float chop=(.28+rough.x*.81+smoothstep(.65,.99,ripples.y)*.43);
    col=tint+mix(col,longLight,.3)*chop*.91;
    col+=vec3(.154,.147,.239)*smoothstep(.61,.92,ripples.y)*broad.x*.22;
    col=mix(col,vec3(.05,.076,.179),smoothstep(89.,181.,d));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
class Kc {
  target = new si(640, 360, { type: Ja });
  reflected = new ii();
  params = {
    source: { value: this.target.texture },
    grit: { value: B1() },
    reflected: { value: new Ps() },
    time: { value: 0 },
    travel: { value: 0 },
    wet: { value: 1 },
    lamps: { value: [] },
  };
  road;
  water;
  paving = new X();
  constructor(t) {
    const e = new kt({
      uniforms: this.params,
      vertexShader: Zo,
      fragmentShader: Vc,
    });
    ((this.road = H(t, new Zt(10.24, 306), e)),
      (this.road.rotation.x = -Math.PI / 2),
      (this.road.name = "雨後軌道"),
      (this.road.renderOrder = 3));
    const s = new Zt(5.262, 306),
      o = new kt({
        uniforms: this.params,
        vertexShader: Zo,
        fragmentShader: Qc,
      });
    for (const a of [-1, 1])
      H(this.paving, s, o, a * 7.827, 0.106, 0).rotation.x = -Math.PI * 0.5;
    for (const a of this.paving.children) a.renderOrder = 3;
    (t.add(this.paving),
      (this.water = H(
        t,
        new Zt(190, 361),
        new kt({ uniforms: this.params, vertexShader: Zo, fragmentShader: Zc }),
        100,
        -0.118,
        -11,
      )),
      (this.water.rotation.x = -Math.PI / 2),
      (this.water.name = "維港潮汐"),
      (this.water.renderOrder = 4));
  }
  size(t, e, s) {
    this.target.setSize(Math.round(t * s), Math.round(e * s));
  }
  update(t, e, s) {
    ((this.params.lamps.value = s),
      (this.params.time.value = t),
      (this.params.travel.value = e < yt ? e : yt + ((e - yt) % 10800)));
  }
  reflect(t, e, s) {
    const o = this.reflected;
    (s.updateMatrixWorld(),
      o.projectionMatrix.copy(s.projectionMatrix),
      o.position.copy(s.position),
      (o.position.y *= -1),
      o.quaternion.set(
        -s.quaternion.x,
        s.quaternion.y,
        -s.quaternion.z,
        s.quaternion.w,
      ),
      o.updateMatrixWorld(),
      this.params.reflected.value.multiplyMatrices(
        o.projectionMatrix,
        o.matrixWorldInverse,
      ));
    const a = o.matrixWorld.elements,
      n = o.projectionMatrix.elements,
      { width: r, height: l } = this.target;
    let c = 0;
    if (s.position.y * n[5] > 3.7 && a[5] > 0.6) {
      const h = (Math.abs(a[1]) + a[1] * n[8]) / n[0],
        f = 0.5 + 0.5 * (((a[9] - h) * n[5]) / a[5] - n[9]);
      c = Math.floor((f - 0.14) * l) - 2;
    }
    ((this.target.scissorTest = c > 0 && c < l),
      this.target.scissorTest && this.target.scissor.set(0, c, r, l - c),
      (this.road.visible = this.water.visible = this.paving.visible = !1),
      t.setRenderTarget(this.target),
      t.render(e, o),
      t.setRenderTarget(null),
      (this.road.visible = this.water.visible = this.paving.visible = !0));
  }
}
class Xc {
  mat = new kt({
    uniforms: { time: { value: 0 }, noiseMap: { value: B1() } },
    side: Tn,
    depthWrite: !1,
    vertexShader: `
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
      }`,
    fragmentShader: `
      uniform float time;
      uniform sampler2D noiseMap;
      varying vec3 dir;
      float wind(vec2 uv){
        return texture2D(noiseMap,uv).r*.56+texture2D(noiseMap,uv*2.26).b*.28+texture2D(noiseMap,uv*6.11).g*.16;
      }
      void main(){
        vec3 p=normalize(dir);
        float h=max(-.17,p.y);
        vec3 base=vec3(.019,.046,.091);
        vec3 col=mix(vec3(.116,.069,.086),base,smoothstep(-.09,.205,h));
        col=mix(col,vec3(.003,.009,.033),smoothstep(.084,.54,h));
        vec3 moon=normalize(vec3(-.216,.226,-1.));
        float a=distance(p,moon);
        vec2 uv=vec2(atan(p.x,-p.z),p.y);
        // Cylindrical daylight wraps at +/-pi. Transition onto the
        // horizontal direction vector on the back half to hide the seam.
        float wrap=mix(uv.x,p.x,smoothstep(1.52,3.12,abs(uv.x)));
        vec2 cloudP=vec2(wrap*.018,p.y*.104)-vec2(time*.00014,.0);
        float mist=wind(cloudP)*.54+wind(cloudP*2.11)*.23+wind(cloudP*.19)*.23;
        float cloud=smoothstep(.449,.83,mist)*(1.-smoothstep(.45,.93,h));
        col+=cloud*vec3(.039,.039,.063);
        vec2 stars=uv*vec2(116.,102.);
        vec4 sprinkle=texture2D(noiseMap,(floor(stars)+.5)/256.);
        float spark=1.-smoothstep(.008,.141,distance(fract(stars),vec2(.5)));
        spark*=step(.978,sprinkle.x)*smoothstep(.1,.26,h);
        col+=vec3(.52,.65,1.)*spark*(.65+.34*sin(time*1.53+sprinkle.y*57.));
        col+=vec3(1.,.46,.287)*exp(-a*14.32);
        float maria=wind((p.xy-moon.xy)*.21);
        col+= (1.-smoothstep(.0551,.0566,a))*vec3(1.74,1.248,.735)*(.764+.41*maria);
        float ridge=wind(vec2(wrap*.026,.72))*.21+wind(vec2(wrap*.077,.93))*.061;
        col=mix(col,vec3(.044,.059,.071)+h*.042,1.-smoothstep(ridge-.018,ridge-.011,h));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  constructor(t) {
    const e = H(t, new S0(328, 32, 16), this.mat);
    ((e.frustumCulled = !1), (e.renderOrder = 9));
  }
  update(t) {
    this.mat.uniforms.time.value = t;
  }
}
class xi {
  constructor(t) {
    ((this.n = t), (this.path = Array.from({ length: t + 1 }, () => new D())));
  }
  path;
  active = !1;
  feed(t, e, s, o, a) {
    const { path: n, n: r } = this;
    if (!this.active) {
      for (const c of n) c.set(t, e, s);
      this.active = !0;
    }
    const l = Math.min(r, (o / a) * r);
    for (let c = r; c > 0; c--) {
      const h = n[c],
        f = c - l;
      if (f <= 0) {
        const d = c / l,
          u = n[0];
        h.set(z(t, u.x, d), z(e, u.y, d), z(s, u.z + o, d));
      } else {
        const d = Math.floor(f);
        (h.lerpVectors(n[d], n[Math.min(r, d + 1)], f - d), (h.z += o));
      }
    }
    n[0].set(t, e, s);
  }
}
const _t = 35,
  Ha = 72,
  d0 = [-1, -0.237, 0, 0.237, 1],
  Jc = `
  attribute vec3 along;
  varying vec2 st;
  uniform vec4 drive;
  void main(){
    st=uv;
    vec4 p=viewMatrix*vec4(position,1.);
    vec3 t=mat3(viewMatrix)*along;
    vec2 d=normalize(t.xy-(p.xy/min(-.01,p.z))*t.z+vec2(.00001,.0));
    float spread=(.063+.239*smoothstep(0.,.273,uv.y))*(1.-.49*uv.y);
    spread*=mix(.976,1.327,drive.z)*(1.+.57*drive.y);
    p.xy+=uv.x*spread*vec2(-d.y,d.x);
    gl_Position=projectionMatrix*p;
  }
`,
  th = `
  varying vec2 st;
  uniform vec4 drive;
  void main(){
    float u=st.y,air=drive.z;
    float travel=16.4*u-13.472*drive.x;
    float beat=sin(travel)*.61+.39*sin(2.79*travel);
    float spread=.053+.045*u;
    float x=st.x+.149*u*sin(u*18.-drive.x*6.5);
    float core=1.-smoothstep(.01,spread+.134*(1.-air)*(1.-u),abs(x));
    float veil=exp2(-6.1*x*x);
    float fold=x-(.33+.21*sin(9.17*u-drive.x*4.7))*sin(travel*.5);
    float filament=1.-smoothstep(.002,.052+.02*beat,abs(fold));
    float flicker=1.+.133*beat;
    vec3 inlet=mix(vec3(1.,.517,.083),vec3(.196,1.,.651),air);
    vec3 tail=mix(vec3(.108,.993,.582),vec3(.262,.479,1.),air);
    vec3 silk=mix(inlet,tail,smoothstep(.0,.52,u));
    vec3 glow=.474*veil*silk+filament*silk*.742;
    glow+=core*mix(vec3(1.,.937,.801),silk,.53)*1.914;
    float fade=pow(max(.0,1.-u),1.26);
    gl_FragColor=vec4(glow,drive.w*flicker*fade*(1.15-.293*air));
  }
`,
  eh = `
  attribute vec4 origin,finish;
  varying vec2 point;
  varying vec3 state;
  void main(){
    point=position.xy;
    state=finish.xyz;
    float a=finish.w;
    vec4 p=viewMatrix*vec4(origin.xyz,1.);
    p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*point*origin.w;
    gl_Position=projectionMatrix*p;
  }
`,
  sh = `
  varying vec2 point;
  varying vec3 state;
  uniform vec4 drive;
  void main(){
    vec2 q=abs(point);
    float r=dot(q,q);
    float rays=pow(max(0.,1.-q.x-q.y-8.81*q.x*q.y),2.24);
    float gem=1.-smoothstep(.017,.135,r);
    float shape=mix(gem,5.17*rays,state.z);
    float haze=exp2(-5.64*r);
    vec3 warm=mix(vec3(1.,.47,.094),vec3(.216,1.,.676),state.y);
    vec3 cool=mix(vec3(.81,.422,1.),vec3(.079,.908,1.),state.y);
    vec3 hue=mix(warm,cool,drive.z);
    gl_FragColor=vec4(hue*.39*haze+shape*(hue+vec3(1.48)),state.x);
  }
`,
  oh = `
  varying vec2 st;
  uniform vec4 drive;
  uniform vec3 pulse;
  void main(){
    float r=length(st),a=atan(st.y,st.x);
    float arc=.5+.5*cos(2.*a+3.*drive.x);
    float antialias=max(fwidth(r),.002);
    float crest=1.-smoothstep(0.,.009+antialias,abs(r-.84));
    float wake=1.-smoothstep(0.,.002+antialias,abs(r-.896));
    float shine=pow(arc,7.)+.115;
    float light=crest*shine+wake*(1.-arc)*.448;
    vec3 jade=mix(vec3(.098,.717,.466),vec3(.084,.548,.943),drive.z);
    vec3 gold=mix(vec3(1.,.509,.113),vec3(.323,1.,.858),drive.z);
    vec3 rim=mix(gold,jade,arc);
    float bounce=1.-smoothstep(.024,.89,r);
    float trail=exp2(-11.*r*r);
    vec3 ring=rim*(light*pulse.y+.093*bounce*pulse.x)+gold*trail*pulse.z;
    gl_FragColor=vec4(ring,1.);
  }
`,
  Fa = (i, t) => new De(new Float32Array(i * t), t).setUsage(Nt),
  Ko = {
    transparent: !0,
    depthWrite: !1,
    blending: me,
    side: Ot,
    forceSinglePass: !0,
    toneMapped: !1,
  };
class ih {
  paths = [new xi(_t), new xi(_t)];
  history = Array.from({ length: _t + 1 }, () => new D());
  motion = new D();
  previous;
  ribbons;
  particles;
  pool;
  drive = new pe();
  pulse = new D();
  position = Fa(2 * d0.length * (_t + 1), 3);
  tangent = Fa(2 * d0.length * (_t + 1), 3);
  points = new G0();
  origin = new k0(new Float32Array(Ha * 4), 4);
  finish = new k0(new Float32Array(Ha * 4), 4);
  n = 0;
  contact = 0;
  age = 0;
  constructor(t) {
    const e = { drive: { value: this.drive }, pulse: { value: this.pulse } },
      s = new Me(),
      o = [],
      a = [];
    for (let r = 0; r < 2; r++)
      for (let l = 0; l <= _t; l++) {
        const c = a.length / 2,
          h = l / _t;
        for (const f of d0) a.push(f, h);
        if (l < _t)
          for (let f = 0; f < d0.length - 1; f++) {
            const d = c + f,
              u = d + d0.length;
            o.push(d, d + 1, u, d + 1, u + 1, u);
          }
      }
    (s.setIndex(o),
      s.setAttribute("position", this.position),
      s.setAttribute("along", this.tangent),
      s.setAttribute("uv", new xt(a, 2)),
      (this.ribbons = H(
        t,
        s,
        new kt({ ...Ko, uniforms: e, vertexShader: Jc, fragmentShader: th }),
      )));
    const n = this.points;
    (n.setAttribute(
      "position",
      new xt([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3),
    ),
      n.setIndex([0, 1, 2, 2, 1, 3]),
      n.setAttribute("origin", this.origin.setUsage(Nt)),
      n.setAttribute("finish", this.finish.setUsage(Nt)),
      (n.instanceCount = 0),
      (this.particles = H(
        t,
        n,
        new kt({ ...Ko, uniforms: e, vertexShader: eh, fragmentShader: sh }),
      )),
      (this.pool = H(
        t,
        new Zt(2, 2),
        new kt({
          ...Ko,
          uniforms: e,
          fragmentShader: oh,
          vertexShader: `varying vec2 st;void main(){
        st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
        }),
      )),
      (this.pool.rotation.x = -Math.PI / 2));
    for (const r of [this.particles, this.ribbons, this.pool])
      ((r.visible = !1),
        (r.frustumCulled = !1),
        r.layers.set(1),
        (r.renderOrder = 12));
  }
  speck(t, e, s, o, a, n, r, l = 0) {
    (this.origin.setXYZW(this.n, t, e, s, o),
      this.finish.setXYZW(this.n++, a, n, r, l));
  }
  write(t, e, s, o, a) {
    const n = this.paths[t],
      r = t ? 1 : -1,
      { x: l, y: c, z: h, w: f } = this.drive,
      d = h ? -r : r,
      u = h ? 4.73 : 3.18 + c * 0.45;
    n.feed(e.x, e.y, e.z, s * Math.max(o, 12.22), u);
    const p = this.history;
    for (let v = 0; v <= _t; v++) {
      const g = v / _t,
        y = p[v].copy(n.path[v]),
        x = Math.sin(14.3 * g - 9.9 * l + t * 2.91);
      if (h)
        ((y.x += d * g * (0.391 + 0.266 * a + 0.159 * x)),
          (y.y =
            e.y + U((y.y - e.y) * 0.69, -g * 1.54, g * 1.54) + 0.24 * g * x));
      else {
        const S = 1 - Math.exp(-g * 4.11);
        ((y.x += d * (0.348 + 0.231 * c + 0.168 * x) * S),
          (y.y = Math.max(
            0.042,
            y.y + S * (0.24 + 0.188 * Math.cos(9.4 * l - 10 * g + t)),
          )));
      }
    }
    for (let v = 0; v <= _t; v++) {
      const g = (t * (_t + 1) + v) * d0.length,
        y = p[v],
        x = this.motion.subVectors(
          p[Math.min(v + 1, _t)],
          p[Math.max(v - 1, 0)],
        );
      for (let S = g; S < g + d0.length; S++)
        (this.position.setXYZ(S, y.x, y.y, y.z),
          this.tangent.setXYZ(S, x.x, x.y, x.z));
    }
    const m = h ? 0.548 + 0.344 * a : 1;
    this.speck(
      e.x,
      e.y,
      e.z,
      h ? 0.165 : 0.173,
      m * (h ? Math.max(0.314, f) : f),
      h,
      1,
      0.39 * Math.sin(l * 7.4),
    );
    for (let v = 0; v < 31; v++) {
      const g = 2.39996 * v + t * 3.71,
        y = (v * 0.7194 + t * 0.147) % 1,
        x = (l * (2.66 + 0.811 * y) + v * 0.38891 + t * 0.471) % 1,
        S = x * _t,
        M = Math.floor(S),
        A = this.motion.lerpVectors(p[M], p[M + 1], S - M),
        j = (0.16 + 0.55 * y) * x,
        R = v % 6 === 2,
        q = R ? 0.105 + 0.083 * y : 0.025 + 0.032 * y,
        Y = f * m * w(0, 0.106, x) * w(1, 0.529, x) * (0.49 + 0.511 * y);
      this.speck(
        A.x + j * Math.sin(g),
        A.y + j * (Math.cos(g) + 0.329),
        A.z,
        q,
        Y,
        y,
        R ? 1 : 0,
        g + x,
      );
    }
  }
  exhibit(t, e, s, o) {
    if (s || o)
      for (const a of e)
        this.speck(
          a.x,
          a.y,
          a.z,
          0.11,
          0.287 + 0.186 * Math.cos(4.86 * t),
          s ? 1 : 0,
          1,
          t * 0.76,
        );
    for (let a = 0; a < 19; a++) {
      const n = (a * 0.4331 + t * 0.414) % 1,
        r = a * 2.4 + t * (0.834 + (a % 5) * 0.115),
        l =
          (s ? 1.552 : o ? 0.879 : 1.16) * (0.783 + 0.309 * ((0.717 * a) % 1)),
        c = l * Math.cos(r),
        h = l * Math.sin(r),
        f = a % 4 === 1,
        d =
          (o ? 0.078 : 0.663) +
          n * (s ? 1.432 : 1.005) +
          0.149 * Math.cos(r * 2.14),
        u = w(0, 0.4, n) * w(1, 0.57, n);
      this.speck(
        c,
        d,
        h,
        f ? 0.066 : 0.031,
        u * (h > 0 ? 0.631 : 0.886),
        a % 2,
        f ? 1 : 0,
        -0.24 + t * 0.4,
      );
    }
  }
  update(t, e, s, o, a, n = !1, r = !1) {
    const l = a === "wing",
      c = !!a;
    if (
      ((this.ribbons.visible = c && !n),
      (this.particles.visible = c),
      (this.pool.visible = c && (!l || n)),
      (!c || n || a !== this.previous) &&
        ((this.previous = n ? void 0 : a),
        (this.paths[0].active = this.paths[1].active = !1),
        (this.age = 0),
        (this.contact = 0)),
      !c)
    )
      return;
    this.n = 0;
    const h = t.clock,
      f = 0.5 - 0.5 * Math.sin(ro(h)),
      d = (this.age += e),
      u = l
        ? w(0.01, 0.24, d) *
          w(0.204, 0.693, t.power.jet) *
          (1 - 0.989 * s.crest)
        : w(0, 0.111, d);
    if ((this.drive.set(h, s.surge, l ? 1 : 0, u), n)) this.exhibit(h, o, l, r);
    else {
      for (let v = 0; v < 2; v++) this.write(v, o[v], e, t.speed, f);
      this.position.needsUpdate = this.tangent.needsUpdate = !0;
    }
    if (
      ((this.points.instanceCount = this.n),
      (this.origin.needsUpdate = this.finish.needsUpdate = !0),
      !this.pool.visible)
    )
      return;
    this.contact = Math.max(t.landing, this.contact - 2.918 * e);
    const p = Math.max(1 - w(0.047, 0.585, d), this.contact * 0.687),
      m = n ? (l ? 1.72 : 1.37) : 0.734 + 1.739 * (1 - p);
    (this.pool.position.set(t.x, t.y + 0.039, 0),
      this.pool.scale.set(m, m * (l ? 1.43 : 1.061), 1),
      n
        ? this.pulse.set(0.84, 0.734, 0.264)
        : this.pulse.set(p * 0.294, p * 1.114, 0.084 + 0.36 * s.surge));
  }
}
const ah = "" + new URL("betta-DsOaQlMK.png", import.meta.url).href;
function nh(i) {
  const t = new o0().load(ah);
  ((t.colorSpace = We), (t.anisotropy = 4));
  const e = {
      paper: { value: t },
      phase: { value: 0 },
      tangent: { value: new D(1, 0, 0) },
    },
    s = new kt({
      transparent: !0,
      depthWrite: !0,
      uniforms: e,
      vertexShader: `
      uniform float phase;
      uniform vec3 tangent;
      varying vec2 st;
      void main(){
        st=uv;
        vec4 origin=modelViewMatrix[3];
        vec2 dir=normalize((viewMatrix*vec4(tangent,0.)).xy);
        vec2 up=vec2(-dir.y,dir.x);
        float tail=1.-smoothstep(.0,.933,uv.x);
        float edge=abs(2.*uv.y-1.);
        float a=phase*5.63-7.7*tail;
        vec2 p=position.xy;
        p.y+=tail*(.119*sin(a)+.033*edge*sin(1.78*a+8.*st.y));
        p.x+=tail*(.043*cos(a)+.046*edge*sin(a*.83+1.4));
        float lengthScale=length(modelViewMatrix[0].xyz);
        origin.xy+=lengthScale*(p.x*dir+p.y*up);
        origin.z+=lengthScale*tail*.123*cos(a);
        gl_Position=projectionMatrix*origin;
      }`,
      fragmentShader: `
      uniform sampler2D paper;
      uniform float phase;
      varying vec2 st;
      void main(){
        vec4 texel=texture2D(paper,st);
        if(texel.a<.08)discard;
        float shift=sin(11.*st.x+st.y*2.7-phase*4.31);
        vec3 c=texel.rgb*(1.083+.306*shift);
        c+=vec3(.03,.38,.29)*(1.-smoothstep(.037,.8,st.x))*(.67+.31*shift);
        gl_FragColor=vec4(c,texel.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
    o = H(i, new Zt(1, 0.5, 38, 12), s);
  return ((o.frustumCulled = !1), (o.renderOrder = 3), { fish: o, params: e });
}
const _1 = 16;
function rh(i) {
  const t = lt(20, 17, (s, o) => {
      const a = s * 2 - 1,
        n = Math.sin(Math.PI * (0.003 + o * 0.994)),
        r = Math.pow(n, 0.63) * (0.249 + 0.211 * o),
        l =
          o -
          0.5 -
          0.094 * a * a * o +
          0.029 * Math.sin(2.37 * a) -
          0.067 * Math.exp(-21 * a * a) * o ** 6,
        c = a * a * 0.103 + 0.072 * Math.cos(4.31 * o) + 0.123 * a * o,
        h =
          Math.pow(Math.cos(14.53 * a + o * 4.5 * a), 6) *
          (0.049 + 0.146 * (1 - o)),
        f = Math.min(1, o * 1.668),
        d = Math.pow(Math.abs(a), 8);
      return [
        r * a,
        l,
        c,
        s,
        o,
        0.381 + 0.781 * f + 0.743 * d + h,
        0.008 + 0.273 * o * o + 0.55 * d + h * 0.73,
        0.041 + 0.261 * o + 0.018 * d + h * 0.318,
      ];
    }),
    e = new Y0(t, new Wt({ vertexColors: !0, side: Ot }), _1);
  return (e.instanceMatrix.setUsage(Nt), (e.frustumCulled = !1), i.add(e), e);
}
function lh(i) {
  const t = new Y0(
    new Zt(1, 1),
    new kt({
      uniforms: { tone: { value: new gt() } },
      blending: me,
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy*2.;
        vec4 c=modelViewMatrix*instanceMatrix[3];
        c.xy+=position.xy*length(modelViewMatrix[0].xyz)*instanceMatrix[0].x;
        gl_Position=projectionMatrix*c;
      }`,
      fragmentShader: `
      varying vec2 p;
      uniform vec3 tone;
      void main(){
        float v=dot(p,p);
        float crossRay=exp(-72.*min(p.x*p.x,p.y*p.y));
        float alpha=(.57*crossRay+exp(-9.*v)+.131*exp(-3.*v))*(1.-smoothstep(.26,1.,v));
        gl_FragColor=vec4(mix(tone,vec3(1.),.46*exp(-17.*v))*2.,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
    32,
  );
  return (t.instanceMatrix.setUsage(Nt), (t.frustumCulled = !1), i.add(t), t);
}
function ch(i) {
  const t = {
      tone: { value: new gt() },
      clock: { value: 0 },
      showcase: { value: 1 },
    },
    e = new kt({
      transparent: !0,
      blending: me,
      side: Ot,
      depthWrite: !1,
      forceSinglePass: !0,
      uniforms: t,
      vertexShader: `
      uniform float clock,showcase;
      varying float shine,across;
      void main(){
        float u=uv.x;
        float s=position.z;
        across=uv.y*2.-1.;
        vec3 p;
        float a=u*6.2831853;
        if(showcase>.5){
          float d=a-clock*1.54+s*2.617;
          float trial=step(1.5,showcase);
          float radius=.5+.177*trial+.042*s+.018*cos(d)+across*.008;
          float height=mix(-.728,.053,trial)+.066*s+.096*cos(a+.27*s)+.021*sin(d);
          p=vec3(cos(a)*radius,height,(.794+.37*trial)*sin(a)*radius);
          shine=pow(.5+.5*cos(d),3.)+.19;
        }else{
          float d=10.*u-9.*clock;
          float x=.179+u*(.41+.138*cos(d*.51));
          p=vec3(s*x+across*.023,.024+.085*sin(d)*u+.211*u*u,.6+u*2.537);
          shine=(1.-u)*(.65+.32*sin(d));
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
      fragmentShader: `
      uniform vec3 tone;
      varying float shine,across;
      void main(){
        gl_FragColor=vec4(tone*1.34,shine*(1.-smoothstep(.03,1.,abs(across))));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
  for (const s of [-1, 1])
    H(
      i,
      lt(72, 1, (o, a) => [o, a, s]),
      e,
    ).frustumCulled = !1;
  return t;
}
class hh {
  root;
  petals;
  spirit;
  flecks;
  streams;
  dummy = new n1();
  follow = 0;
  hand = new D();
  target = new D();
  offering = 0;
  orbit = 0;
  petalAngle = new qe();
  petalTilt = new ko();
  constructor(t) {
    const e = (this.root = at(t));
    ((e.name = "流金花雨 · 月下游鱗"),
      (this.petals = rh(e)),
      (this.spirit = nh(e)),
      (this.flecks = lh(e)),
      (this.streams = ch(e)),
      e.traverse((s) => s.layers.set(1)));
  }
  catch(t, e, s) {
    ((this.orbit = s),
      (this.offering = e),
      e > 0 && t.localToWorld(this.hand.set(-0.008, 0, 0.01)));
  }
  set(t, e, s, o, a = 0, n = 0) {
    const r = o === "gallery",
      l = o === "trial",
      c = this.root;
    if (((c.visible = t.visible && (e === 1 || e === 2)), !c.visible)) return;
    ((this.follow = o !== "race" ? 0 : K(this.follow, a, 8.51, n)),
      c.position.copy(t.position),
      c.scale.copy(t.scale));
    const { fish: h, params: f } = this.spirit,
      d = this.flecks,
      u = e === 1;
    ((h.visible = !u), (this.petals.visible = u));
    const p = l ? this.offering : 0,
      m = this.hand;
    p > 0 &&
      (m.sub(t.position),
      (m.y += 0.216 + 0.017 * Math.sin(s * 5.4)),
      (m.x += 0.077),
      (m.z -= 0.102));
    const v = u ? 16758110 : 6356959;
    if (
      (this.streams.tone.value.set(v),
      (this.streams.clock.value = s),
      (this.streams.showcase.value = r ? 1 : l ? 2 : 0),
      d.material.uniforms.tone.value.set(u ? 16760153 : 16773011),
      !u)
    )
      if (((f.phase.value = s), r)) {
        const y = s * 1.321,
          x = Math.cos(y),
          S = Math.sin(y);
        (h.position.set(
          0.591 * x - 0.296 * S,
          0.788 * S + 0.166 * x,
          -0.237 * x - 0.155 * S - 0.048,
        ),
          f.tangent.value.set(
            -0.591 * S - 0.296 * x,
            0.788 * x - 0.166 * S,
            0.237 * S - 0.155 * x,
          ),
          h.scale.setScalar(0.462 + 0.033 * x));
      } else if (l) {
        const y = this.orbit * $ + 0.07,
          x = Math.cos(y),
          S = Math.sin(y);
        if (
          (h.position.set(
            0.835 * x,
            0.603 + 0.247 * Math.sin(2 * y) + 0.091 * S,
            -0.757 * S,
          ),
          f.tangent.value.set(
            -0.835 * S,
            0.494 * Math.cos(2 * y) + 0.091 * x,
            -0.757 * x,
          ),
          h.scale.setScalar(0.571 + 0.042 * S),
          p > 0)
        ) {
          (h.position.lerp(m, p), (h.position.y += p * (1 - p) * 0.429));
          const M = f.tangent.value,
            A = Math.atan2(M.y, -M.x),
            j = z(A, 0.139 + 0.076 * Math.cos(s * 4), p);
          (M.set(-Math.cos(j), Math.sin(j), 0),
            h.scale.multiplyScalar(1 - 0.152 * p));
        }
      } else {
        const y = s * 3.14;
        (h.position.set(
          0.799 + 0.128 * Math.cos(y) - 0.203 * this.follow,
          0.547 + 0.166 * Math.sin(y),
          0.318 + 0.215 * Math.cos(y * 0.664),
        ),
          f.tangent.value.set(
            -0.336 - 0.174 * Math.sin(y),
            0.251 + 0.134 * Math.cos(y),
            -1.27,
          ),
          h.scale.setScalar(0.719));
      }
    const g = this.dummy;
    for (let y = 0; y < d.count; y++) {
      const x = (y * 0.6180339) % 1,
        S = y % 2 ? 1 : -1,
        M = (s * (r ? 0.342 : l ? 0.42 : 0.971) + x) % 1,
        A = M * $ + x * 32.17,
        j = Math.sin(M * Math.PI),
        R = Math.cos(A);
      if (r) {
        const T = 0.841 - 1.691 * M;
        g.position.set(
          S * (0.393 + 0.102 * R) - 0.326 * T,
          T,
          0.22 * Math.sin(A * 0.91) - 0.062,
        );
      } else if (l) {
        const T = M * 4.027 + 19 * x,
          L = 0.594 + 0.26 * M + 0.109 * R;
        g.position.set(
          L * Math.cos(T),
          0.063 + 1.261 * M,
          0.874 * L * Math.sin(T),
        );
      } else
        g.position.set(
          S * (0.219 + M * (0.634 + 0.271 * R)) - 0.51 * M * this.follow,
          0.126 + j * (0.14 + 0.145 * Math.sin(A * 1.7)),
          0.368 + 2.612 * M,
        );
      const q = 0.5 + 0.5 * Math.sin(s * 4.33 + 32 * y),
        Y = (r ? 0.072 : l ? 0.101 : 0.133) * j * (0.214 + 0.831 * q * q);
      if (
        (g.rotation.set(0, 0, 0), g.scale.setScalar(Y), u && p > 0 && y < 7)
      ) {
        const T = (y * $) / 7 + 2.03 * s,
          L = y === 0 ? 0 : 0.045,
          G = this.target.set(L * Math.cos(T), L * Math.sin(T), -0.054).add(m);
        (g.position.lerp(G, p),
          g.scale.setScalar(z(Y, y === 0 ? 0.14 : 0.066, p)));
      }
      if ((g.updateMatrix(), d.setMatrixAt(y, g.matrix), u && y < _1)) {
        if (
          ((g.position.x += R * 0.081),
          (g.position.z -= 0.083),
          g.rotation.set(
            Math.sin(A * 1.64) * 1.19,
            s * 2.55 + y * 2.1,
            A + s * 0.82,
          ),
          g.scale.setScalar(
            (r ? 0.115 : l ? 0.15 : 0.185) * j * (0.59 + 0.371 * x),
          ),
          y < 5 && p > 0)
        ) {
          const T = (y * $) / 5 + 0.38 * Math.sin(2.532 * s),
            L = this.target
              .set(0.112 * Math.sin(T), 0.112 * Math.cos(T), 0.011)
              .add(m);
          (g.position.lerp(L, p),
            (g.position.y += p * (1 - p) * 0.274),
            this.petalTilt.set(0.216 * Math.cos(T), 0.231 * Math.sin(T), -T),
            this.petalAngle.setFromEuler(this.petalTilt),
            g.quaternion.slerp(this.petalAngle, p),
            g.scale.setScalar(z(g.scale.x, 0.172, p)));
        }
        (g.updateMatrix(), this.petals.setMatrixAt(y, g.matrix));
      }
    }
    ((d.instanceMatrix.needsUpdate = !0),
      u && (this.petals.instanceMatrix.needsUpdate = !0));
  }
}
function fh(i, t, e = 5) {
  const s = new so();
  for (let o = 0; o < e * 2; o++) {
    const a = (o % 2 ? 0.51 : 1) * i,
      n = (o * Math.PI) / e;
    o ? s.lineTo(Math.sin(n) * a, Math.cos(n) * a) : s.moveTo(0, i);
  }
  return (
    s.closePath(),
    new oo(s, {
      depth: t,
      bevelEnabled: !0,
      bevelSegments: 2,
      bevelSize: 0.009,
      bevelThickness: 0.009,
    })
  );
}
const m0 = _(5504253, 2.55),
  vo = _(16768585, 1.88),
  dh = St(16155159, 0.34, 0.23);
function ph() {
  const i = new X();
  P(i, dh, 0, 0, 0, 0.296, 0.095, 28).rotation.x = Math.PI / 2;
  for (const t of [-1, 1]) {
    (At(i, vo, 0, 0, t * 0.045, 0.263, 0.023, 24),
      At(i, _(16757538, 1.21), 0, 0, t * 0.054, 0.23, 0.009, 24),
      (P(i, _(15696403, 0.893), 0, 0, 0.048 * t, 0.228, 0.024, 26).rotation.x =
        Math.PI / 2));
    const e = b1(i, 0.193, 0, 0.049);
    ((e.position.z = t * 0.064), (e.rotation.y = t > 0 ? 0 : Math.PI));
  }
  return (be(i), i);
}
function Y1() {
  const i = new X(),
    t = St(1392733, 0.311, 0.48),
    e = St(3678267, 0.38, 0.284),
    s = St(15150670, 0.34, 0.335);
  (b(i, e, 0, 0, 0, 0.567, 0.618, 0.415, 0.113),
    b(i, t, 0, 0.045, 0.223, 0.531, 0.515, 0.153, 0.078),
    b(i, Bt, 0, -0.189, 0.242, 0.312, 0.069, 0.136, 0.019));
  for (const o of [-1, 1]) {
    const a = o * 0.364;
    (P(i, co, a, 0.016, 0, 0.177, 0.638, 24),
      V(i, s, a, 0.352, 0, 0.178, 0.208, 0.178),
      P(i, Bt, a, 0.328, 0, 0.19, 0.036, 24),
      P(i, s, a, 0.062, 0, 0.184, 0.204),
      P(i, e, a, -0.327, 0, 0.161, 0.259, 22, 0.208));
    for (const n of [-0.276, -0.337, -0.411])
      P(
        i,
        n === -0.337 ? m0 : Bt,
        a,
        n,
        0,
        0.196 - 0.217 * (n + 0.292),
        0.024,
        24,
      );
    (P(i, m0, a, -0.471, 0, 0.207, 0.064),
      P(i, e, a, -0.439, 0, 0.221, 0.037),
      b(i, t, a, 0.056, 0.181, 0.109, 0.259, 0.055, 0.026),
      b(i, m0, a, 0.056, 0.215, 0.039, 0.162, 0.018, 0.007),
      V0(
        i,
        s,
        [
          [o * 0.488, 0.028, 0.011, 0.069],
          [o * 0.639, 0.082, 0.018, 0.107, 0.051],
          [o * 0.824, 0.257, 0.015, 0.066, 0.033],
          [o * 0.926, 0.367, 0.018, 0.006, 0.011],
        ],
        [0.01, 1, 0],
        8,
        9,
      ),
      I(
        i,
        Bt,
        [
          [o * 0.489, 0.113, 0.071],
          [o * 0.651, 0.171, 0.068],
          [o * 0.88, 0.342, 0.069],
        ],
        0.021,
        8,
        5,
      ),
      V0(
        i,
        m0,
        [
          [o * 0.472, -0.051, -0.011, 0.07],
          [o * 0.689, -0.011, 0.055, 0.033, 0.033],
          [o * 0.836, 0.127, 0.055, 0.003],
        ],
        [0.01, 1, 0],
        7,
        9,
      ));
  }
  return (
    At(i, Bt, 0, 0.089, 0.311, 0.181, 0.025, 22),
    At(i, m0, 0, 0.089, 0.318, 0.149, 0.009, 22),
    H(i, fh(0.121, 0.041), vo, 0, 0.089, 0.324),
    be(i)
  );
}
function Wa(i, t, e = "") {
  const s = new X();
  if (i === "magnet") {
    const a = at(s, -0.017, -0.038, 0),
      n = [new D(0.276, 0.22, 0)];
    for (let r = 0; r <= 18; r++)
      n.push(
        new D(
          Math.cos((r / 18) * Math.PI) * 0.276,
          -Math.sin((r / 18) * Math.PI) * 0.276,
          0,
        ),
      );
    (n.push(new D(-0.276, 0.22, 0)),
      H(a, new s1(new Si(n), 32, 0.136, 16), ni));
    for (const r of [-1, 1]) {
      (P(a, Bt, r * 0.276, 0.199, 0, 0.15, 0.049, 24),
        P(a, co, r * 0.276, 0.294, 0, 0.143, 0.158, 24),
        P(a, m0, r * 0.276, 0.384, 0, 0.14, 0.033));
      const l = new so();
      (l.moveTo(-0.097, 0.204),
        l.lineTo(0.038, 0.204),
        l.lineTo(-0.017, 0.093),
        l.lineTo(0.081, 0.112),
        l.lineTo(-0.082, -0.046),
        l.lineTo(-0.035, 0.058),
        l.lineTo(-0.117, 0.036),
        l.closePath());
      const c = H(
        a,
        new oo(l, {
          depth: 0.042,
          bevelSize: 0.009,
          bevelThickness: 0.015,
          bevelSegments: 1,
        }),
        vo,
        r * 0.282,
        0.46,
        0,
      );
      c.rotation.z = 0.328 * r;
    }
    ((a.rotation.z = -0.61), a.scale.setScalar(0.921));
  }
  if (i === "jet") {
    const a = Y1();
    (a.scale.setScalar(0.861), s.add(a));
  }
  (i === "shoes" && Jr(s),
    i === "box" && el(s),
    i === "double" && il(s, t),
    i === "letter" && ol(s, t, e),
    i === "flower" && tl(s));
  const o =
    i === "letter" || i === "shoes" || i === "jet"
      ? m0
      : i === "flower"
        ? _(16743374, 2.13)
        : vo;
  for (const a of [-1, 1]) {
    const n = i === "jet" ? 0.85 : 0.692,
      r = H(s, new Pi(n, 0.011, 5, 27, 2.487), o, 0, 0, -0.145);
    r.rotation.z = (a < 0 ? Math.PI : 0) + 0.172;
    const l = V(
      s,
      o,
      0.993 * n * a,
      -0.135 * a,
      -0.138,
      0.028,
      0.062,
      0.038,
      !0,
    );
    l.rotation.z = -0.153;
  }
  return (be(s, !0), s);
}
class uh {
  root;
  coins = [];
  assets = new Map();
  pool = new Map();
  used = new Map();
  moon;
  pose = new n1();
  halo;
  streams = new Me();
  spots = new De(new Float32Array(504), 3).setUsage(Nt);
  constructor(t) {
    this.root = at(t);
    const e = ph();
    for (const r of e.children) {
      const l = r;
      l.updateMatrix();
      const c = new Y0(
        l.geometry.clone().applyMatrix4(l.matrix),
        l.material,
        184,
      );
      ((c.frustumCulled = !1),
        c.instanceMatrix.setUsage(Nt),
        this.coins.push(c),
        this.root.add(c));
    }
    const s = new J0(1024, 1.38, !0);
    for (const r of ["shoes", "jet", "double", "magnet", "box", "flower"])
      this.assets.set(r, Wa(r, s));
    for (const r of xe) this.assets.set(r, Wa("letter", s, r));
    for (const r of this.assets.keys()) this.pool.set(r, []);
    const o = a0(
      i0(64, 64, (r) => {
        const l = r.createRadialGradient(32, 32, 0, 32, 32, 32);
        (l.addColorStop(0, "#ffd965ae"),
          l.addColorStop(0.3, "#ff9e374b"),
          l.addColorStop(1, "#ff700000"),
          (r.fillStyle = l),
          r.fillRect(0, 0, 64, 64));
      }),
    );
    ((this.halo = new Y0(
      new Zt(),
      new Wt({ map: o, blending: me, transparent: !0, depthWrite: !1 }),
      200,
    )),
      (this.halo.frustumCulled = !1),
      this.root.add(this.halo),
      this.streams.setAttribute("position", this.spots));
    const a = [];
    for (let r = 0; r < 14; r++)
      for (let l = 0; l < 6; l++)
        for (let c = 0; c <= 1; c++) {
          const h = Math.max(0, 1 - (l + c) / 6);
          a.push(h * 2.33, 0.13 * h, h * h * 0.47);
        }
    this.streams.setAttribute("color", new xt(a, 3));
    const n = new En(
      this.streams,
      new qn({
        vertexColors: !0,
        transparent: !0,
        depthWrite: !1,
        blending: me,
      }),
    );
    ((n.frustumCulled = !1), n.layers.set(1), this.root.add(n));
  }
  perch(t) {
    this.moon = t;
    const e = at(this.root),
      s = _(8253401, 1.98);
    for (const o of [-1, 1]) {
      const a = H(e, new Pi(0.883, 0.012, 6, 32, 2.39), s, 0, 0, -0.378);
      a.rotation.z = (o < 0 ? Math.PI : 0) + 0.172;
    }
    (e.add(t.root),
      t.root.position.set(0.022, -0.489, 0),
      t.root.scale.setScalar(2.265),
      this.pool.set("wings", [e]));
  }
  update(t, e) {
    const s = this.pose,
      o = t.clock;
    this.used.clear();
    const a =
      t.mode === "result" ? 0 : t.mode === "crash" ? U(1 - t.elapsed * 4) : 1;
    let n = 0,
      r = 0,
      l = 0;
    for (const c of t.route.items) {
      const { pull: h } = c,
        f = t.prizeFor(c),
        d = t.distance - c.s;
      if (c.got || d > 3.26 || d < -116 || !a) continue;
      const u = a * U((3.26 - d) / 2.08),
        p = c.lane * Gt,
        m = z(p, t.x, h),
        v = Math.abs(p - t.x),
        g = Math.sin(o * 3.4 + c.s * 0.31) * (f === "coin" ? 0.053 : 0.159),
        y = 0.173 + 0.111 * v,
        x = t.pickupHeight(c),
        S = z(x, t.y + 0.84, h) + g + y * Math.sin(Math.PI * h),
        M = z(d, 0, h * 0.52);
      if (f === "coin") {
        if (h > 0.064 && v > 0.61 && l + 12 <= this.spots.count) {
          let A = m,
            j = S,
            R = M;
          for (let q = 1; q <= 6; q++) {
            const Y = Math.max(0, h - q * 0.044);
            (this.spots.setXYZ(l++, A, j, R),
              (A = z(p, t.x, Y)),
              (j = z(x, t.y + 0.84, Y) + g + y * Math.sin(Math.PI * Y)),
              (R = z(d - 0.216 * q, 0, Y * 0.52)),
              this.spots.setXYZ(l++, A, j, R));
          }
        }
        (s.position.set(m, S, M),
          s.rotation.set(0, o * 2.75 + c.s * 0.086, 0),
          s.scale.setScalar(u),
          s.updateMatrix());
        for (const A of this.coins) A.setMatrixAt(n, s.matrix);
        n++;
      } else {
        const A =
          f === "letter" ? t.nextLetter : f === "jet" && e ? "wings" : f;
        A === "wings" &&
          (this.moon.pose(o, 0.416, 0, 0, 0),
          this.moon.root.rotation.set(
            0.114,
            0.214 + 0.114 * Math.sin(o * 2.7),
            0.054 * Math.sin(o * 3.28),
          ));
        const j = this.pool.get(A),
          R = this.used.get(A) || 0;
        j[R] || ((j[R] = this.assets.get(A).clone()), this.root.add(j[R]));
        const q = j[R];
        (this.used.set(A, R + 1),
          (q.visible = !0),
          q.position.set(m, S, M),
          q.scale.setScalar(u),
          q.rotation.set(
            0.061 * Math.sin(o),
            0.239 * Math.sin(o * 2),
            0.076 * Math.cos(o * 2),
          ));
      }
      (s.position.set(m, S, M),
        s.rotation.set(0, 0, 0),
        s.scale.setScalar((f === "coin" ? 1.55 : 2.975) * u),
        s.updateMatrix(),
        this.halo.setMatrixAt(r++, s.matrix));
    }
    for (const [c, h] of this.pool)
      for (let f = this.used.get(c) || 0; f < h.length; f++) h[f].visible = !1;
    for (const c of this.coins)
      ((c.count = n), (c.instanceMatrix.needsUpdate = !0));
    (this.streams.setDrawRange(0, l),
      l && (this.spots.needsUpdate = !0),
      (this.halo.count = r),
      (this.halo.instanceMatrix.needsUpdate = !0));
  }
}
const mh = "" + new URL("moonwing-Dg9LlZ-8.glb", import.meta.url).href,
  vh = "" + new URL("jade-dumpling-DoiR7NrL.glb", import.meta.url).href,
  G1 = new Ka(),
  bh = G1.loadAsync(mh),
  gh = G1.loadAsync(vh),
  yh = `
vec3 silk=diffuseColor.rgb;
vec3 face=normalize(vViewPosition);
float edge=pow(1.-clamp(dot(face,normal),0.,1.),3.);
float key=dot(normal,normalize(vec3(-.49,.74,.63)));
float fill=max(0.,dot(normal,normalize(vec3(.72,.37,.19))));
float value=dot(silk,printY);
float street=clamp(dot(outgoingLight,printY)/max(.021,value),.24,1.55);
float tone=.789+.176*key+.094*fill+.035*edge+.039*(street-.82);
vec3 pigment=silk*pow(max(.19,tone),2.18);
float glint=pow(max(0.,dot(normal,normalize(vec3(-.25,.394,.909)))),55.);
glint+=.61*pow(max(0.,dot(normal,normalize(vec3(.523,.242,.812)))),106.);
vec3 shine=clamp(reflectedLight.directSpecular,vec3(.0),vec3(.39));
vec3 extra=vec3(.0);
float seat=ride.w;
#ifdef MOONWING
  if(clay.w>3.5){
    pigment=.85*silk;
  }else if(clay.w>2.5){
    // Velvety black membranes pick up a very narrow line of sky light.
    float tip=smoothstep(.136,.32,abs(clay.x+.012));
    float nap=pow(max(0.,1.-abs(normal.y-.36-.11*normal.x)),7.);
    pigment*=vec3(.95,.964,1.027)*(.88+.127*key+.113*fill+.188*nap);
    pigment+=.006*glint+shine*.043+vec3(.027,.031,.052)*edge;
    extra+=ride.y*tip*vec3(.082,.224,.235)*(.028+edge*.84);
  }else if(clay.w>.5){
    // Close the lids over the painted iris in rest space. One catchlight
    // per eye, even under the street's multiple moving lights.
    vec2 p=vec2((clay.x-(clay.w<1.5?-.101:.119))/.049,(clay.y-.34)/.048);
    float line=p.y-.081+.32*p.x*p.x;
    float blink=ride.z;
    float slit=1.8*(1.-blink);
    float shade=1.-smoothstep(slit-.053,slit+.053,abs(line));
    float eyelid=smoothstep(.0,.24,blink)*(1.-shade*(1.-smoothstep(.92,1.,blink)));
    vec3 lid=vec3(.91,.816,.759)*(.657+.349*max(.0,key));
    float stroke=1.-smoothstep(.0,.048+fwidth(line),abs(line));
    lid=mix(lid,vec3(.177,.098,.069),stroke*smoothstep(.26,.78,blink));
    float lens=pow(max(0.,dot(normal,normalize(vec3(.29,.5,.816)))),11.);
    vec3 clear=silk*(.938+.073*normal.y)+glint*.039+edge*.014;
    clear+=vec3(.049,.054,.063)*lens*smoothstep(.11,.31,p.y);
    pigment=mix(clear,lid,eyelid);
  }else{
    vec2 q=(clay.xz+vec2(.012,.118))/vec2(.098,.156);
    float contact=exp(-1.04*dot(q,q))*smoothstep(.12,.229,clay.y);
    // The high-frequency nap is baked in the tangent frame. A wide
    // grazing sheen lets warm milk-white fleece read against dark shopfronts.
    float facing=clamp(dot(normal,face),0.,1.);
    float velvet=pow(max(0.,1.-facing),1.84);
    float bounce=(1.-smoothstep(-.72,.23,normal.y));
    float fine=roughnessFactor-.754;
    float curve=clamp(.5+.5*dot(normal,normalize(vec3(.38,.81,.372))),0.,1.);
    pigment*=vec3(1.024,1.006,.987)*(.813+.099*key+.029*fill+.16*fine+.158*curve);
    pigment*=1.-.391*seat*contact;
    pigment+=vec3(.047,.044,.048)*bounce+vec3(.121,.136,.148)*velvet;
    pigment+=vec3(.033,.018,.008)*max(.0,1.-.61*street)*smoothstep(.118,.348,clay.y);
  }
#else
  float wave=sin(ride.x*6.8+clay.x*11.-clay.z*5.);
  float dock=clay.w<.5?1.:0.;
  float brass=step(1.5,clay.w);
  // Wide softboxes on the glaze. Keep the food matte enough to read
  // as dough; the ports alone have a bright, polished metal core.
  float fold=smoothstep(.078,.151,clay.z)+smoothstep(.377,.51,abs(clay.x-.041));
  float bevel=pow(max(0.,dot(normal,normalize(vec3(.097,.672,.724)))),50.);
  float highlight=glint*mix(.249,.176,dock)+.36*brass*glint+.16*fold*bevel;
  pigment+=vec3(.035,.027,.013)*dock*smoothstep(.04,.93,normal.y);
  pigment+=highlight*vec3(1.,.947,.876)+shine*mix(.57,.197,dock);
  pigment+=vec3(.069,.052,.033)*edge;
  if(dock>.5){
    float foldLight=smoothstep(.037,.18,clay.z)*smoothstep(.03,.27,clay.y);
    float soft=pow(max(0.,dot(normal,normalize(vec3(-.521,.581,.72)))),21.);
    pigment*=mix(vec3(.984,.965,.937),vec3(1.024,1.013,1.),.5+.5*key);
    pigment+=.162*soft*vec3(1.,.937,.864)*foldLight;
  }
  if(brass>.5){
    vec2 jet=clay.w<2.5?vec2(.186,.0057):vec2(.200,-.081);
    float radius=length(clay.yz-jet);
    float throat=(1.-smoothstep(.020,.031,radius))*smoothstep(.001,.016,clay.x+.516);
    // Do not let an environment glint fill the recessed pair of engines.
    pigment=mix(pigment,silk*vec3(.76,.63,.51),throat);
    float fire=1.-smoothstep(.015,.029,radius);
    extra+=ride.y*fire*vec3(4.1,1.97,.48);
  }else if(dock<.5){
    float sweep=pow(max(0.,wave),7.);
    extra+=ride.y*vec3(.23,.79,.58)*(.20*edge+.125+.28*sweep);
  }else{
    vec2 q=(clay.xz-vec2(.054,-.036))/vec2(.199,.114);
    float contact=exp(-dot(q-vec2(.59,.29),q-vec2(.59,.29)))+
      exp(-dot(q+vec2(.59,.29),q+vec2(.59,.29)));
    pigment*=1.-.19*seat*smoothstep(.242,.312,clay.y)*contact;
  }
#endif
outgoingLight=plateToScene(pigment)+extra;
#include <opaque_fragment>
`;
function V1(i, t, e) {
  const s = { value: 0.93 };
  i.traverse((o) => {
    if (!(o instanceof ke)) return;
    const a = o.material;
    ((a.map.anisotropy = 8),
      (a.roughnessMap.anisotropy = 4),
      a.normalMap && (a.normalMap.anisotropy = 4),
      (o.frustumCulled = !1),
      (a.onBeforeRender = (n) => {
        s.value = n.toneMappingExposure;
      }),
      (a.customProgramCacheKey = () => (t ? "milk-velvet" : "jade-glaze")),
      (a.onBeforeCompile = (n) => {
        (Object.assign(n.uniforms, { portraitExposure: s, ride: { value: e } }),
          (n.vertexShader =
            `attribute float _finish; varying vec4 clay; varying vec3 clipPosition;
` +
            n.vertexShader.replace(
              "#include <project_vertex>",
              `#include <project_vertex>
clay=vec4(position,_finish); clipPosition=gl_Position.xyw;`,
            )),
          (n.fragmentShader =
            (t
              ? `#define MOONWING
`
              : "") +
            zi +
            `uniform vec4 ride; varying vec4 clay;
` +
            n.fragmentShader.replace("#include <opaque_fragment>", yh)));
      }));
  });
}
const wh = [new D(-0.516, 0.2, -0.081), new D(-0.512, 0.186, 0.0057)];
class xh {
  constructor(t) {
    ((this.hull = t),
      (this.root.name = "玉露飛餃"),
      V1(t, !1, this.light),
      this.root.add(t),
      t.scale.set(1.376, 1.055, 1.704),
      (t.rotation.y = Math.PI / 2),
      t.position.set(0.038 * 1.704, 0.089 - 0.316 * 1.055, 0.063 * 1.376));
  }
  root = new X();
  light = new pe();
  nozzle(t, e) {
    return e.copy(wh[t]).applyMatrix4(this.hull.matrixWorld);
  }
  glow(t, e, s) {
    this.light.set(t, e, 0, s ? 1 : 0);
  }
}
class Na {
  constructor(t) {
    ((this.root = t),
      (this.root.name = "月白小翼"),
      t.traverse((e) => {
        (e instanceof o1 && (this.bones[e.name] = e),
          e instanceof ke &&
            ((e.material = e.material.clone()),
            (this.skin = e),
            (this.carry = e.morphTargetInfluences)));
      }),
      V1(t, !0, this.light));
  }
  bones = {};
  carry;
  skin;
  support = new Set();
  edge = new D();
  light = new pe();
  frame(t) {
    const e = this.skin,
      s = this.edge;
    if (!this.support.size) {
      const n = e.geometry.attributes.position;
      for (let r = 0; r < 32; r++) {
        const l = Math.sin((r * Math.PI) / 16),
          c = Math.cos((r * Math.PI) / 16);
        let h = -1 / 0,
          f = 0;
        for (let d = 0; d < n.count; d++) {
          const u = l * n.getX(d) + c * n.getZ(d);
          u > h && ((h = u), (f = d));
        }
        this.support.add(f);
      }
    }
    this.root.updateMatrixWorld(!0);
    let o = 1 / 0,
      a = -1 / 0;
    for (const n of this.support)
      (e.getVertexPosition(n, s).applyMatrix4(e.matrixWorld).project(t),
        (o = Math.min(o, s.x * 0.5)),
        (a = Math.max(a, s.x * 0.5)));
    return { left: o, right: a };
  }
  tip(t, e) {
    return this.bones[t ? "TipR" : "TipL"].localToWorld(
      e.set(t ? 0.126 : -0.126, t ? 0.012 : -0.003, -0.0098),
    );
  }
  pose(t, e, s, o, a, n = 0) {
    const r = this.bones;
    this.carry[0] = a;
    const l = ro(t),
      c = Math.sin(l) + 0.129 * Math.sin(l * 2 - 0.531),
      h = Math.sin(t * 2.96 - 0.27),
      f = (d) => w(0, 0.097, d) * w(0.255, 0.117, d);
    (this.light.set(
      t,
      e,
      Math.max(f((t % 5.17) - 2.56), f((t % 14.4) - 8.29)),
      a,
    ),
      r.Crown.rotation.set(
        -0.045 * h - 0.049 * e * c + 0.083 * o,
        0.067 * Math.sin(t * 1.493) - 0.168 * s,
        0.048 * Math.sin(1.734 * t - 0.811) + 0.08 * s,
        "YXZ",
      ));
    for (let d = 0; d < 2; d++) {
      const u = d ? 1 : -1,
        p = d ? "R" : "L",
        m = (0.102 + 0.422 * e + 0.066 * Math.abs(o)) * (1 - 0.509 * n);
      ((r["Wing" + p].scale.x = 1 + (0.546 - 0.122 * n) * e * a),
        (r["Tip" + p].scale.x = 1 + 0.129 * e * a),
        r["Wing" + p].rotation.set(
          0.063 * e * c,
          -u * (0.071 + 0.122 * e + 0.06 * h),
          u * (m * c + 0.033 - 0.085 * e + (0.201 - 0.139 * n) * a) - 0.128 * s,
          "YZX",
        ),
        r["Tip" + p].rotation.set(
          0.056 * h,
          0,
          u * (0.062 + 0.198 * e) * Math.sin(l - 0.903),
        ));
      const v = Math.sin(4.853 * t + u * 1.57);
      (r["Fore" + p].rotation.set(
        e * (0.477 + 0.189 * v - 0.152 * o),
        u * 0.102 * e,
        u * 0.232 * e,
      ),
        (r["ForeToe" + p].rotation.x =
          e * (-0.229 + 0.268 * Math.sin(4.853 * t + u * 1.57 - 0.49))),
        r["Hind" + p].rotation.set(
          e * (0.92 - 0.119 * v + 0.122 * o),
          -0.113 * u * e,
          u * 0.175 * e,
        ),
        (r["HindToe" + p].rotation.x = e * (0.171 - 0.291 * v)));
    }
    for (let d = 0; d < 6; d++) {
      const u = d / 5,
        p = t * 3.087 - 0.794 * d;
      r["Tail" + d].rotation.set(
        (0.022 + 0.067 * e) * Math.sin(p + 0.349) - 0.053 * e + 0.028 * o,
        (0.044 + 0.043 * u + 0.061 * e) * Math.sin(p) - 0.118 * s + 0.038 * e,
        0.027 * Math.sin(p + 0.944),
      );
    }
  }
}
async function kh() {
  const [i, t] = await Promise.all([bh, gh]);
  return {
    gecko: new Na(i.scene),
    board: new xh(t.scene),
    token: new Na(vn(i.scene)),
  };
}
const Mh = "" + new URL("decks-Dmr7tYh2.png", import.meta.url).href,
  bo = [
    {
      name: "銀燕逐風",
      shell: 1055030,
      paint: 5801404,
      strip: 6019583,
      core: 14675455,
    },
    {
      name: "紫荊流金",
      shell: 4788e3,
      paint: 13067079,
      strip: 16750950,
      core: 16769956,
    },
    {
      name: "月下游鱗",
      shell: 340017,
      paint: 4888189,
      strip: 5568468,
      core: 16774332,
    },
    {
      name: "玉露飛餃",
      shell: 5518115,
      paint: 12022328,
      strip: 16761441,
      core: 16773578,
    },
  ],
  Hi = { value: 0 };
function Sh(i) {
  Hi.value = i;
}
function Ph(i) {
  return new kt({
    uniforms: { tone: { value: new gt(i) }, spin: Hi },
    vertexShader: `
      varying vec2 v;
      void main(){
        v=2.*uv-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float spin;
      uniform vec3 tone;
      varying vec2 v;
      void main(){
        float d=length(v),theta=atan(v.y,v.x);
        float u=theta+.011*sin(2.*theta);
        float blade=fract(11.*(theta*.15915+d*.111-spin*.091));
        float wheel=smoothstep(.266,.318,d)*(1.-smoothstep(.781,.836,d));
        float s=(.027+.375*blade)*wheel;
        float w=max(.013,fwidth(d));
        float lamp=(1.-smoothstep(.011,.011+w,abs(d-.241)))+.6*(1.-smoothstep(.012,.012+w,abs(d-.915)));
        float led=smoothstep(.473,.536,sin(17.*u+9.*spin))*(1.-smoothstep(.027,.066,abs(d-.87)));
        vec3 c=vec3(.016,.019,.029)+tone*(s+.89*lamp+led+.64*exp(-64.*d*d));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
const Ah = `
vec2 silkUV=vMapUv;
if(silkUV.x>0.66667) {
  float x=silkUV.x*3.-2.;
  float y=silkUV.y;
  float mask=smoothstep(.047,.214,y)*(1.-smoothstep(.551,.713,y));
  mask*=smoothstep(.028,.249,x)*(1.-smoothstep(.813,.98,x));
  float a=laminateTime*2.32+12.*y-2.6*x;
  silkUV+=mask*vec2(.00961*sin(a)+.00341*sin(a*1.744+4.*x),.00974*cos(a+3.*x));
}
vec4 sampledDiffuseColor=texture2D(map,silkUV);
diffuseColor*=sampledDiffuseColor;`,
  Lh = `
vec2 place=vec2(fract(vMapUv.x*3.),vMapUv.y);
float variant=floor(vMapUv.x*3.);
vec3 ink=diffuseColor.rgb;
float lit=dot(ink,vec3(.27,.62,.11));
float leaf=smoothstep(.055,.66,lit);
float t=laminateTime*.251;
float spec=place.y+.247*place.x+.04*sin(6.*place.x+variant);
float band=1.92*fract(t-.14*variant)-.32;
float shine=exp(-65.*(band-spec)*(band-spec));
float streak=exp(-882.*(band-spec-.102)*(band-spec-.102));
float ni=clamp(dot(normalize(vViewPosition),normal),0.,1.);
vec3 glint=mix(vec3(.6,.893,1.54),vec3(1.24,.924,.503),step(.9,variant));
float sparkle=sin(208.*place.x+61.*sin(127.*place.y))*sin(184.*place.y);
float flash=smoothstep(.7,.95,sparkle)*leaf;
vec3 varnish=mix(outgoingLight,ink*1.114,.69-.24*leaf);
varnish+=glint*(.0026+.014*(1.-ni)+.055*leaf);
outgoingLight=varnish+glint*(.007+leaf*.39+flash*.324)*(shine+.305*streak);
#include <opaque_fragment>`;
let Us;
function zh() {
  if (!Us) {
    const i = new o0().load(Mh);
    ((i.colorSpace = We),
      (i.anisotropy = 8),
      (Us = new ve({ map: i, roughness: 0.471, metalness: 0.104 })),
      (Us.onBeforeCompile = (t) => {
        ((t.uniforms.laminateTime = Hi),
          (t.fragmentShader =
            `uniform float laminateTime;
` +
            t.fragmentShader
              .replace("#include <map_fragment>", Ah)
              .replace("#include <opaque_fragment>", Lh)));
      }));
  }
  return Us;
}
const ls = St(3358810, 0.32, 0.391),
  Bs = St(2036789, 0.61, 0.05),
  jh = 0.2;
function Th(i) {
  const t = new X(),
    { shell: e, paint: s, strip: o, core: a } = bo[i],
    n = _(o, 1.81),
    r = St(s, 0.331, 0.29),
    l = St(e, 0.337, 0.195),
    c = St([12242668, 16633998, 15715974][i], 0.234, 0.382);
  function h(m, v, g, y) {
    const x = m * 2 - 1,
      S = v * 2 - 1,
      M = Math.abs(x),
      A = Math.abs(S),
      j = 1 - Math.sqrt(Math.max(0, 1 - x * x)),
      R = (0.087 * j + 0.053 * M ** 3) * (1 - v) ** 7,
      q =
        (i === 0
          ? 0.124 * x * x - 0.098
          : i === 1
            ? -0.111 * j - 0.029 * x * x
            : -0.125 * j - 0.042 * x * x) *
        v ** 7,
      Y =
        i === 0
          ? 0.288 + 0.057 * v - 0.09 * A ** 6
          : i === 1
            ? 0.292 + 0.022 * S * S - 0.095 * A ** 7
            : 0.311 + 0.009 * Math.cos($ * S) - 0.086 * A ** 6,
      T = (0.706 * S + R + q) * g,
      L = y + 0.084 * A ** 3.7 + 0.017 * x * x;
    return [x * Y * g, L, T];
  }
  const f = 22,
    d = 40;
  function u(m, v, g, y, x) {
    const S = (f + d) * 2;
    H(
      t,
      lt(
        S,
        1,
        (M, A) => {
          const j = Math.round(M * S),
            [R, q] =
              j <= f
                ? [j / f, 0]
                : j <= f + d
                  ? [1, (j - f) / d]
                  : j <= f * 2 + d
                    ? [1 - (j - f - d) / f, 1]
                    : [0, 1 - (j - 2 * f - d) / d];
          return h(R, q, z(g, x, A), z(v, y, A));
        },
        !0,
        !0,
      ),
      m,
    );
  }
  (H(
    t,
    lt(f, d, (m, v) => h(m, v, 0.86, -0.078)),
    l,
  ),
    u(ls, -0.078, 0.86, -0.056, 0.981),
    u(l, -0.056, 0.981, -0.023, 1),
    u(n, -0.023, 1, -0.004, 1.006),
    u(l, -0.004, 1.006, 0.034, 1),
    u(c, 0.034, 1, 0.044, 0.998),
    u(r, 0.044, 0.998, 0.061, 0.979),
    u(n, 0.061, 0.979, 0.067, 0.966),
    u(l, 0.067, 0.966, 0.077, 0.931),
    u(c, 0.077, 0.931, 0.081, 0.924),
    u(l, 0.081, 0.924, 0.083, 0.907),
    H(
      t,
      lt(
        f,
        d,
        (m, v) => [
          ...h(m, v, 0.907, 0.083),
          (i + z(0.012, 0.988, m)) / 3,
          z(0.995, 0.005, v),
        ],
        !0,
      ),
      zh(),
    ));
  for (const m of [-1, 1]) {
    const v = m === 1 ? 1 : 0;
    for (const y of [0.14, 0.383, 0.614, 0.85]) {
      const x = h(v, y, 0.936, 0.084),
        S = at(t, ...x);
      ((S.rotation.x = -0.27 * Math.pow(2 * y - 1, 3)),
        P(S, Bs, 0, 0, 0, 0.0097, 0.007, 12),
        P(S, c, 0, 0.003, 0, 0.0067, 0.004, 8));
    }
    for (const y of [0.17, 0.612]) {
      const x = [];
      for (let S = 0; S <= 6; S++) x.push(h(v, y + 0.0318 * S, 1.001, 0.035));
      (I(t, l, x, 0.032, 12),
        I(
          t,
          c,
          x.map(([S, M, A]) => [S + 0.012 * m, M + 0.024, A]),
          0.01,
          12,
        ));
      for (let S = 0; S <= 2; S++) {
        const [M, A, j] = h(v, y + 0.052 * S + 0.042, 1.015, 0.033);
        V(t, n, M + 0.026 * m, A, j, 0.006, 0.009, 0.013, !0).rotation.x = 0.32;
      }
    }
    const g = at(t, m * jh, -0.061, 0.431);
    for (const [y, x, S, M] of [
      [0, 0.407, 0.073, ls],
      [0.039, 0.251, 0.081, l],
      [0.153, 0.046, 0.084, r],
      [0.183, 0.021, 0.086, c],
      [0.211, 0.04, 0.088, Bs],
      [0.236, 0.019, 0.078, _(a, 2.63)],
    ])
      P(g, M, 0, 0.009, y, S, x, 16).rotation.x = Math.PI / 2;
    At(g, n, 0, 0.009, 0.244, 0.081, 0.011, 18);
    for (let y = 0; y < 3; y++)
      At(g, ls, 0, 0.009, 0.014 + 0.043 * y, 0.083, 0.009, 16);
    V(g, l, 0, 0.009, -0.187, 0.075, 0.076, 0.098);
  }
  const p = Ph(o);
  b(t, Bs, 0, -0.071, -0.057, 0.28, 0.046, 0.546, 0.021);
  for (const m of [-1, 1])
    (I(
      t,
      r,
      [
        [0.014 * m, -0.053, -0.518],
        [0.151 * m, -0.067, -0.357],
        [0.186 * m, -0.081, -0.177],
        [0.167 * m, -0.081, 0.123],
        [0.198 * m, -0.074, 0.271],
      ],
      0.021,
      24,
    ),
      I(
        t,
        c,
        [
          [0.037 * m, -0.054, -0.515],
          [0.176 * m, -0.07, -0.332],
          [0.21 * m, -0.079, -0.152],
          [0.194 * m, -0.08, 0.113],
          [0.21 * m, -0.083, 0.293],
        ],
        0.006,
        26,
      ),
      b(t, c, 0.124 * m, -0.093, -0.019, 0.008, 0.01, 0.371, 0.003));
  for (const m of [-1, 1]) {
    const v = 0.323 * m;
    (P(t, ls, 0, -0.064, v, 0.152, 0.061, 22),
      P(t, Bs, 0, -0.099, v, 0.12, 0.041, 22),
      (At(t, n, 0, -0.119, v, 0.121, 0.01).rotation.x = Math.PI / 2),
      (At(t, c, 0, -0.102, v, 0.14, 0.007, 42).rotation.x = Math.PI / 2),
      (H(t, new On(0.113, 48), p, 0, -0.123, v).rotation.x = Math.PI / 2));
  }
  for (let m = -2; m <= 2; m++)
    for (const v of [-1, 1])
      b(
        t,
        m ? ls : c,
        0.041 * v,
        -0.097,
        0.053 * m,
        0.091,
        0.015,
        0.016,
        0.005,
      ).rotation.y = 0.288 * v;
  for (const m of [...t.children])
    if (m instanceof X) {
      for (const v of [...m.children]) t.attach(v);
      t.remove(m);
    }
  return (be(t), t);
}
const $e = 29;
class _s {
  constructor(t, e = !1) {
    this.fine = e;
    const s = [],
      o = [];
    for (let a = 0; a <= $e; a++) {
      const n = a * 2;
      (o.push(0, a / $e, 1, a / $e),
        a < $e && s.push(n, n + 2, n + 1, n + 2, n + 3, n + 1));
    }
    (this.pos.setUsage(Nt),
      this.geo.setAttribute("position", this.pos),
      this.geo.setAttribute("uv", new xt(o, 2)),
      this.geo.setIndex(s),
      (this.mat = new kt({
        transparent: !0,
        depthWrite: !1,
        side: Ot,
        blending: me,
        uniforms: {
          tone: { value: new gt() },
          time: { value: 0 },
          energy: { value: 1 },
        },
        vertexShader: `varying vec2 v;void main(){
        v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
        fragmentShader: `
        uniform vec3 tone;
        uniform float time,energy;
        varying vec2 v;
        void main(){
          float across=abs(v.x*2.-1.);
          float power=pow(max(0.,1.-v.y),1.49);
          float core=1.-smoothstep(.08,.42,across);
          float wave=sin(62.*v.y-52.*time+v.x*4.);
          vec3 c=tone*(.97+.19*wave)+mix(tone,vec3(1.),.916)*core*1.53;
          float ember=1.-smoothstep(.37,.91,v.y);
          gl_FragColor=vec4(c*1.31,energy*power*(1.-across*across)*(.82+.18*ember));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      })),
      (this.mesh = H(t, this.geo, this.mat)),
      (this.mesh.frustumCulled = !1),
      e && this.mesh.layers.set(1));
  }
  geo = new Me();
  pos = new De(new Float32Array(($e + 1) * 2 * 3), 3);
  mat;
  wake = new xi($e);
  clock = 0;
  mesh;
  update(t, e, s, o, a, n, r, l, c = 1) {
    if (((this.mesh.visible = t), !t)) {
      this.wake.active = !1;
      return;
    }
    ((this.mat.uniforms.energy.value = c),
      this.mat.uniforms.tone.value.set(n),
      (this.clock += r),
      (this.mat.uniforms.time.value = this.clock));
    const h = this.fine ? 0.048 : l ? 0.181 : 0.146,
      f = Math.max(a * 0.96, 12.46) * r,
      d = this.fine ? 1.86 : l ? 2.016 : 2.793;
    this.wake.feed(e, s, o, f, d);
    for (let u = $e; u >= 0; u--) {
      const p = this.wake.path[u],
        m = u / $e;
      l &&
        (p.y =
          s -
          m * (1.123 + 0.361 * m) +
          m * 0.043 * Math.sin(this.clock * 24 + m * 15));
      const v = h * (1 - u / ($e * 1.11)),
        g = this.fine ? v * 0.68 : l ? v * 0.44 : 0;
      (this.pos.setXYZ(u * 2, p.x - v, p.y - g, p.z),
        this.pos.setXYZ(u * 2 + 1, p.x + v, p.y + g, p.z));
    }
    this.pos.needsUpdate = !0;
  }
}
class Ch {
  constructor(t, e, s) {
    this.hero = e;
    for (let o = 0; o < ze; o++) this.boards.push(Jt(Th(o), t));
    (t.add(this.saddle, this.showPack),
      (this.ready = kh().then((o) => {
        ((this.jade = o.board),
          this.boards.push(Jt(this.jade.root, t)),
          (this.moon = o.gecko),
          this.saddle.add(this.moon.root),
          this.moon.root.scale.set(3.05, 2.96, 3.12),
          this.moon.root.position.set(0.012 * 3.05, -0.237 * 2.96, 0.13 * 3.12),
          s.perch(o.token));
      })),
      (this.aura = new hh(t)),
      (this.stream = new ih(t)),
      (this.trails = [new _s(t), new _s(t)]),
      (this.wisps = [new _s(t, !0), new _s(t, !0)]),
      e.mount.add(this.jet),
      this.jet.position.set(0.012, 0.244, -0.591),
      this.jet.scale.set(0.999, 0.677, 0.89),
      (this.jet.rotation.y = Math.PI),
      (this.protect = new kt({
        transparent: !0,
        depthWrite: !1,
        blending: me,
        uniforms: {
          alpha: { value: 0 },
          tone: { value: new gt() },
          progress: { value: 1 },
        },
        vertexShader: `
        varying vec3 n,eye;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          eye=normalize(-p.xyz); n=normalize(normalMatrix*normal);
          gl_Position=projectionMatrix*p;
        }`,
        fragmentShader: `
        varying vec3 n,eye;
        uniform vec3 tone; uniform float alpha,progress;
        void main(){
          float e=pow(max(0.,1.-abs(dot(normalize(n),normalize(eye)))),3.);
          float band=abs(n.y+.91-1.937*progress);
          float shimmer=(1.-smoothstep(.0,.056,band))*(1.-smoothstep(.8,1.,progress));
          gl_FragColor=vec4(tone*1.9,e*alpha+shimmer*(.066+.317*e));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      })),
      (this.shield = H(t, new S0(1, 24, 16), this.protect)));
  }
  aura;
  active = 0;
  boards = [];
  trails = [];
  wisps;
  glint = 0;
  ready;
  flight = 0;
  jade;
  moon;
  saddle = new X();
  jet = Y1();
  showPack = this.jet.clone();
  nozzles = [new D(), new D()];
  stream;
  pop = 0;
  lift = 0;
  shield;
  protect;
  up = new D(0, 1, 0);
  preview(t, e, s) {
    const o = this.boards[this.active];
    if (
      ((o.visible = !0),
      this.legendary && this.jade.glow(e, s ? 0.527 : 0.002, s),
      s)
    ) {
      (this.hero.root.position.applyAxisAngle(this.up, t),
        o.position.copy(this.hero.deck.position).applyAxisAngle(this.up, t),
        o.quaternion.copy(this.hero.deck.rotation),
        o.rotateOnWorldAxis(this.up, t),
        o.scale.setScalar(1),
        this.aura.catch(
          this.hero.wavingHand,
          this.hero.flourish,
          this.hero.orbit,
        ),
        this.aura.set(o, this.active, e, "trial"));
      return;
    }
    if (
      (o.position.set(0, 1.038 + 0.05 * Math.sin(e * 2.41), 0.037),
      this.legendary)
    ) {
      (o.rotation.set(
        0.418 + 0.055 * Math.sin(e * 1.91),
        Math.PI - 0.762 + t + 0.103 * Math.sin(e),
        -0.041,
        "YXZ",
      ),
        o.scale.setScalar(1.235));
      return;
    }
    ((o.rotation.order = "ZYX"),
      o.rotation.set(
        1.192 + 0.078 * Math.sin(e * 1.47),
        Math.PI + t - 0.375 + 0.135 * Math.sin(e),
        0.398,
      ),
      o.scale.setScalar(1.187),
      this.aura.set(o, this.active, e, "gallery"));
  }
  previewFlight(t, e, s) {
    if (s) {
      (this.hero.root.position.applyAxisAngle(this.up, t),
        this.winged && this.saddle.rotateOnWorldAxis(this.up, t));
      return;
    }
    const o = this.winged ? this.saddle : this.showPack;
    ((o.visible = !0),
      this.winged
        ? (this.moon.pose(e, 0.34, 0.117 * Math.sin(e * 2.112), 0, 0),
          o.position.set(0.011, 1.038 + 0.081 * Math.sin(e * 2.92), 0.169),
          o.rotation.set(
            0.127,
            Math.PI - 0.591 + t + 0.053 * Math.sin(e),
            0.044 * Math.sin(e * 1.36),
            "YXZ",
          ),
          o.scale.setScalar(0.86))
        : (o.rotation.set(0.121, Math.PI + 0.31 + t, 0.14, "YXZ"),
          o.position.set(0, 1.071 + 0.071 * Math.sin(e * 2.92), 0),
          o.scale.setScalar(1.178)));
  }
  frameFlight(t) {
    (t.clearViewOffset(), t.updateMatrixWorld());
    const { left: e, right: s } = this.moon.frame(t),
      o = t.aspect <= 1,
      a = o ? 0.878 : 0.454,
      n = Math.max(1, (s - e) / a);
    return (
      (t.fov =
        (2 * Math.atan(Math.tan((t.fov * Math.PI) / 360) * n) * 180) / Math.PI),
      U(0, s / n - a * 0.5, e / n + a * 0.5) - (o ? 0 : 0.209)
    );
  }
  wake(t, e, s) {
    const o = this.winged && this.saddle.visible,
      a = this.legendary && this.jade.root.visible,
      n = o ? "wing" : a ? "jade" : void 0;
    if (n) {
      (o && this.saddle.updateMatrixWorld(!0),
        a && s && this.jade.root.updateMatrixWorld());
      for (let r = 0; r < 2; r++)
        o
          ? this.moon.tip(r, this.nozzles[r])
          : this.jade.nozzle(r, this.nozzles[r]);
    }
    this.stream.update(
      t,
      e,
      this.hero.rush,
      this.nozzles,
      n,
      s,
      this.hero.trial,
    );
  }
  get winged() {
    return this.flight === 0;
  }
  get legendary() {
    return this.active === ze;
  }
  get selection() {
    return this.active;
  }
  get tint() {
    return bo[this.active].strip;
  }
  select(t) {
    this.active = t;
  }
  update(t, e, s) {
    Sh(t.clock);
    const o = t.shield > 0 && !t.sky && t.mode === "play",
      a = !this.winged && ((t.sky && t.mode === "play") || s),
      n = this.hero.saddle;
    ((this.showPack.visible = !1),
      (this.saddle.visible = n.size > 0.002),
      this.saddle.visible &&
        (this.saddle.position.copy(n.position),
        (this.saddle.position.y -= (1 - n.size) * 0.849),
        this.saddle.quaternion.copy(n.rotation),
        this.saddle.scale.setScalar(n.size),
        this.moon.pose(
          t.clock,
          0.89 + 0.111 * Math.abs(t.climb),
          n.bank,
          t.climb,
          n.size,
          s ? 0.873 : this.hero.rush.crest,
        )));
    const r = t.clock,
      l = this.boards[this.active],
      c = a ? 4384255 : bo[this.active].strip;
    this.pop = K(this.pop, o ? 1 : 0, o ? 25 : 39, e);
    const h = this.pop > 0.04 && !t.sky && !s;
    for (const m of this.boards) m.visible = m === l && h;
    const f = t.sliding ? w(0, 0.16, t.rolling) * w(1, 0.8, t.rolling) : 0;
    (l.position.copy(this.hero.deck.position),
      l.quaternion.copy(this.hero.deck.rotation),
      l.scale.setScalar(this.pop),
      this.aura.set(l, this.active, r, "race", t.lean, e),
      this.legendary && this.jade.glow(r, this.pop, !0),
      (this.lift = K(
        this.lift,
        a && (s || t.power.jet > 0.134) ? 1 : 0,
        a ? 28 : 22,
        e,
      )),
      (this.jet.visible = this.lift > 0.029));
    const d = this.lift * 0.719;
    (this.jet.scale.set(1.092 * d, 0.776 * d, 0.881 * d),
      (this.jet.position.y = 0.095),
      (this.jet.position.z = -0.445 - 0.107 * this.lift - 0.056 * t.flightMix),
      (this.jet.rotation.x = 0.09 + 0.021 * Math.cos(7.6 * r)),
      (this.jet.rotation.z = -t.lean * 0.119),
      (this.shield.visible = o || t.invincible > 0),
      this.shield.position.set(t.x, t.y + 1.173 - 0.446 * f, 0),
      this.shield.scale.set(0.924, 1.347 - 0.515 * f, 0.924));
    const u = o && this.legendary ? 0.36 : 1;
    ((this.protect.uniforms.alpha.value = o
      ? 0.031 +
        0.6 * u * w(17.28, 18, t.shield) +
        0.18 * w(3, 0, t.shield) * (0.59 + 0.41 * Math.sin(r * 15))
      : 0.265),
      this.protect.uniforms.tone.value.set(c),
      (this.protect.uniforms.progress.value = o
        ? U((18 - t.shield) / 0.65)
        : 1));
    const p =
      t.mode === "play"
        ? Math.max(
            0.346 * Math.abs(t.lean),
            t.diving ? 0.57 : t.sliding ? 0.28 : t.airborne ? 0.181 : 0,
            0.216 * t.flightMix,
          )
        : 0;
    ((this.glint = K(this.glint, p, p > this.glint ? 29 : 17, e)),
      a && this.jet.updateWorldMatrix(!0, !1),
      h && l.updateMatrixWorld());
    for (let m = 0; m < 2; m++) {
      const v = m ? 1 : -1,
        g = this.nozzles[m];
      (a
        ? g.set(v * 0.364, -0.491, 0.034).applyMatrix4(this.jet.matrixWorld)
        : g.set(v * 0.2, -0.053, 0.674).applyMatrix4(l.matrixWorld),
        this.trails[m].update(
          (h && !this.legendary) || (a && this.lift > 0.51),
          g.x,
          g.y,
          g.z,
          t.speed,
          c,
          e,
          a,
        ));
      const y =
        this.glint > 0.027 &&
        t.mode === "play" &&
        !this.hero.rush.air &&
        !(o && this.legendary);
      (y && this.hero.trailAnchor(m, g),
        this.wisps[m].update(
          y,
          g.x,
          g.y,
          g.z,
          t.speed,
          m ? 6872319 : 16741799,
          e,
          !1,
          this.glint,
        ));
    }
  }
}
class Ih {
  constructor(t) {
    this.scene = t;
    for (const s of Object.values(this.models))
      for (const o of s) this.pool.set(o, []);
    const e = (this.stage = at(t));
    ((this.tram = Jt(this.models.tram[0].clone(), e, -3.05)),
      (this.taxi = Jt(this.models.taxi[0].clone(), e, 3.05)),
      (this.bus = Jt(this.models.bus[0].clone(), e)),
      (this.tram.rotation.y =
        this.taxi.rotation.y =
        this.bus.rotation.y =
          Math.PI));
  }
  models = cc();
  pool = new Map();
  counts = new Map();
  screens = new Map();
  lamps = Array.from({ length: 4 }, () => new pe(0, 0, 0, 0));
  stage;
  tram;
  taxi;
  bus;
  streetTime = 0;
  update(t) {
    ((this.stage.visible = t.mode === "menu" || t.mode === "intro"),
      (this.stage.position.z = t.distance));
    for (const o of this.lamps) o.w = 0;
    let e = 0;
    if (this.stage.visible) {
      t.mode === "menu" && (this.streetTime = t.elapsed);
      const o = this.streetTime + (t.mode === "intro" ? t.elapsed : 0),
        a = (this.tram.position.z = 14.68 - 2.18 * w(1.62, 7.12, o)),
        n = (this.taxi.position.z = 15.41 - 6.16 * w(-0.92, 5.87, o)),
        r = (this.bus.position.z = 41.68 - 12.76 * w(-1.18, 11.1, o));
      (this.lamps[e++].set(
        -3.05,
        this.stage.position.z + a - rt.tram.d * 0.5,
        0.741,
        -0.768,
      ),
        this.lamps[e++].set(
          3.05,
          this.stage.position.z + n - rt.taxi.d * 0.5,
          0.777,
          -0.62,
        ),
        this.lamps[e++].set(
          0,
          this.stage.position.z + r - rt.bus.d * 0.5,
          0.741,
          -0.624,
        ));
    }
    this.counts.clear();
    const s = t.mode === "crash" || t.mode === "result";
    for (const o of t.route.blocks) {
      const a = o.kind,
        n = t.distance - io(o, t.distance);
      if (o.broken || n > rt[a].d + 9 || n < -111) continue;
      const r = a === "jump" || a === "slide",
        l = s && r && o === t.collision;
      if (
        l
          ? t.finale > 0.576
          : s && o !== t.landingRamp && n > 0.22 && t.ground < rt[a].h - 0.21
      )
        continue;
      if (
        n < 3.85 &&
        n > -38 &&
        e < this.lamps.length &&
        (a === "train" || a === "bus" || a === "tram" || a === "taxi")
      ) {
        const m = w(-38, -28, n) * w(3.85, 1.4, n);
        this.lamps[e++].set(
          o.lane * Gt,
          n,
          a === "train" ? 0.938 : a === "taxi" ? 0.777 : 0.741,
          m,
        );
      }
      const c = this.models[a],
        h = c[(o.service ?? 0) % c.length],
        f = this.pool.get(h),
        d = this.counts.get(h) || 0;
      if (!f[d]) {
        const m = (f[d] = Jt(h.clone(), this.scene));
        if (a === "slide") {
          const v = [];
          (m.traverse((g) => {
            if (g instanceof ke && !g.material.transparent) {
              const y = (g.material = g.material.clone());
              ((y.transparent = !0), (y.forceSinglePass = !0), v.push(y));
            }
          }),
            this.screens.set(m, {
              surfaces: v,
              rail: m.getObjectByName("clearance"),
            }));
        }
      }
      const u = f[d];
      if (
        ((u.visible = !0), u.position.set(o.lane * Gt, 0, n - rt[a].d * 0.5), r)
      ) {
        const m = l ? w(0.009, 0.391, t.finale) : 0;
        ((u.rotation.x = -1.61 * m),
          (u.position.z -= 0.34 * m),
          (u.position.y -= 0.377 * w(0.684, 1, m)));
      }
      const p = t.y < 12 && n > -44;
      if (
        (u.userData.reflect !== p &&
          (u.traverse((m) => {
            m instanceof ke && m.layers.set(p ? 0 : 1);
          }),
          (u.userData.reflect = p)),
        a === "slide")
      ) {
        const m = Math.abs(u.position.x - t.x),
          v = 1 - w(0.63, 1.964, u.position.z) * w(2.2, 1.185, m),
          { rail: g, surfaces: y } = this.screens.get(u);
        g.position.y = t.jade && t.shield ? 0.436 * w(-19, -9, n) : 0;
        for (const x of y) ((x.opacity = v), (x.depthWrite = v >= 0.99));
        u.visible = v > 0.014;
      }
      this.counts.set(h, d + 1);
    }
    for (const [o, a] of this.pool)
      for (let n = this.counts.get(o) || 0; n < a.length; n++)
        a[n].visible = !1;
  }
}
class Rh {
  renderer;
  scene = new a1();
  camera = new ii(46, 1, 0.067, 340);
  composer;
  bloom;
  lens = new Vn();
  studio = new Kn();
  sky;
  skyline;
  sparks;
  weather;
  life;
  port;
  festival;
  city;
  rain;
  vehicles;
  hero;
  chaser;
  tokens;
  gear;
  key;
  neon;
  follow = 0;
  rise = 0;
  aim = new D();
  width = 1;
  height = 1;
  headroom = 0;
  resultLift = 0.151;
  resultSpan = 4.51;
  quality = 1;
  preview;
  turn = 0;
  yaw = 0;
  fitting = 0;
  focus = 0;
  detail = !1;
  close = 0;
  pan = 0;
  elevation = 0;
  frameLook(t) {
    ((this.detail = t), (this.pan = 0));
  }
  rotateLook(t, e) {
    ((this.turn += 2 * Math.PI * t),
      this.detail && (this.pan = U(this.pan + e * 2.12, -0.912, 0.052)));
  }
  constructor(t) {
    const e = (this.renderer = new bn({
      canvas: t,
      alpha: !1,
      antialias: !1,
      powerPreference: "high-performance",
    }));
    (e.setClearColor(2565972, 1),
      (e.toneMapping = Dn),
      (e.toneMappingExposure = 0.93),
      (e.info.autoReset = !1),
      (this.scene.fog = new Hn(2767174, 0.0151)));
    const s = this.scene;
    ((this.sky = new Xc(s)),
      (this.skyline = new dc(s)),
      (this.rain = new Kc(s)),
      (this.sparks = new vc(s)),
      this.camera.layers.enable(1),
      (this.port = new Wc(s)),
      (this.festival = new Yc(s)),
      (this.city = new B2(s)),
      (this.life = new qc(s)),
      (this.vehicles = new Ih(s)),
      (this.weather = new Pc(s, this.vehicles.lamps)),
      (this.tokens = new uh(s)),
      (this.hero = new nl(s)),
      (this.chaser = new rl(s)),
      (this.gear = new Ch(s, this.hero, this.tokens)),
      s.add(new Fn(14216424, 16762537, 0.956)),
      (this.key = Jt(new Ui(16768965, 2.57), s, -2, 4, -4)),
      Jt(new Ui(10796799, 1.43), s, 2, 3, 4),
      (this.neon = Jt(new oi(16747384, 5.8, 8, 2), s, -2, 2.55, 1.23)),
      Jt(new oi(7529197, 7.54, 7, 2), s, 2.48, 2.31, 0.53),
      (this.composer = new gn(e)),
      this.composer.addPass(new yn(s, this.camera)),
      (this.bloom = new wn(new t0(512, 320), 0.223, 0.434, 1.147)));
    const {
      renderTargetBright: o,
      renderTargetsHorizontal: a,
      renderTargetsVertical: n,
    } = this.bloom;
    for (const r of [o, ...a, ...n]) r.depthBuffer = !1;
    (this.composer.addPass(this.bloom), this.composer.addPass(this.lens));
    for (const r of [this.composer.renderTarget1, this.composer.renderTarget2])
      r.depthTexture = new Xa(1, 1);
    this.resize();
  }
  async prepare(t) {
    (await Promise.all([this.gear.ready, this.city.ready]),
      this.city.update(we - 66, !1, 16),
      this.vehicles.update(t),
      this.rain.update(0, 0, this.vehicles.lamps),
      this.tokens.update(t, this.gear.winged));
    const e = (r) => {
        this.renderer.setRenderTarget(this.composer.readBuffer);
        const l = this.renderer.compileAsync(r, this.camera, this.scene);
        return (this.renderer.setRenderTarget(null), l);
      },
      s = e(this.scene);
    (await this.hero.ready,
      this.studio.bind(this),
      await Promise.all([s, e(this.hero.root)]));
    const o = this.composer.readBuffer,
      a = o.viewport.clone(),
      n = new ii(63, 1.8, 0.05, 210);
    (n.layers.enable(1),
      n.layers.enable(2),
      n.position.set(0, 3.56, 6.25),
      n.lookAt(0, 1.05, -10),
      o.viewport.set(0, 0, 16, 9),
      this.renderer.setRenderTarget(o));
    try {
      const r = () => this.renderer.render(this.scene, n);
      this.quality && matchMedia("(pointer:fine)").matches
        ? this.hero.primeOutfits(r)
        : r();
    } finally {
      (this.renderer.setRenderTarget(null), o.viewport.copy(a));
    }
  }
  frameMenu() {
    const t = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--notch"),
    );
    this.headroom =
      this.width <= this.height ? w(0.025, 0.08, t / this.height) * 0.385 : 0;
  }
  frameResult(t, e) {
    const s = t / this.height + 0.006,
      o = e / this.height - 0.039;
    ((this.resultLift = U(0.51 - (s + o) * 0.5, 0.1, 0.272)),
      (this.resultSpan =
        (2.058 + (this.hero.denim ? 0.069 : 0)) / U(o - s, 0.29, 0.564)));
  }
  resize() {
    const t = (this.width = window.innerWidth),
      e = (this.height = window.innerHeight);
    (this.frameMenu(), this.studio.resize(t, e));
    const s = Math.min(
        window.devicePixelRatio,
        Math.sqrt((this.quality ? 212e4 : 106e4) / (t * e)),
        this.quality ? 2 : 1.45,
      ),
      o = Math.round(t * s),
      a = Math.round(e * s);
    (this.renderer.setSize(o, a, !1), this.composer.setSize(o, a));
    const n = Math.min(
      this.quality ? 0.708 : 0.54,
      (this.quality ? 952 : 638) / Math.max(o, a),
    );
    (this.bloom.setSize(o * n, a * n),
      this.rain.size(o, a, this.quality ? 0.43 : 0.31),
      (this.camera.aspect = t / e),
      this.camera.updateProjectionMatrix());
  }
  curtain(t, e) {
    const s = this.camera,
      o = t.finale,
      a = this.hero.denim ? 1 : 0,
      n = w(0.036, 0.491, o),
      r = w(0.399, 0.792, o),
      l = w(0.87, 1.841, o),
      c = w(0.733, 1.284, o),
      h = t.mode === "result" ? e * w(0, 0.319, t.elapsed) : 0,
      f = this.width,
      d = this.height,
      u = o - ft.sit,
      p = u < 0 ? 0 : Math.sin(u * 39.8) * Math.exp(-u * 12.1),
      m = w(0.054, 0.282, o) * w(0.71, 0.351, o),
      v = w(0.741, 0.973, o) * w(1.332, 1.134, o),
      g = 0.157 + 0.139 * m + 0.022 * Math.sin(o * 1.173) * l,
      y = 4.864 + 1.09 * e + 0.188 * l,
      x = this.hero.incline,
      S = 0.202 + 0.037 * r - 0.103 * l - 0.81 * x,
      M = t.y - t.ground,
      A =
        this.hero.root.position.y +
        1.146 -
        0.451 * r +
        0.163 * c +
        a * 0.037 -
        0.049 * p +
        0.131 * v -
        0.164 * x,
      j = 0.434 + 0.571 * r + 0.906 * x,
      R = y * Math.cos(S),
      q = t.x + 0.041 * a * l;
    ((this.aim.x = z(this.aim.x, q, n)),
      (this.aim.y = z(this.aim.y, A, n)),
      (this.aim.z = z(this.aim.z, j, n)),
      (s.position.x = z(s.position.x, q - Math.sin(g) * R, n)),
      (s.position.y = z(s.position.y, A + Math.sin(S) * y + 0.073 * p, n)),
      (s.position.z = z(s.position.z, j + Math.cos(g) * R, n)),
      s.lookAt(this.aim),
      s.rotateZ(
        0.048 * m - 0.017 * p + t.shake * Math.sin(71 * t.clock) * 0.027,
      ));
    const Y =
        2.535 +
        0.112 * a -
        0.197 * m +
        0.256 * r -
        0.221 * c +
        0.47 * e +
        0.174 * v +
        0.447 * M,
      T = 2.392 + 0.113 * a,
      L = z(Y, T + e * (1.779 + 0.412 * w(420, 520, t.distance)), l),
      G = 0.408 * w(0.405, 0.774, o) * w(1.2, 0.845, o),
      F = Math.max((1.589 + G) / s.aspect, z(L, this.resultSpan, h));
    s.fov = z(s.fov, (2 * Math.atan((0.5 * F) / y) * 180) / Math.PI, n);
    const B = z(0.148, this.resultLift, h);
    s.setViewOffset(f, d, -f * (1 - e) * 0.166 * l, d * e * l * B, f, d);
  }
  frameCamera(t, e) {
    const s = this.camera,
      o = t.clock,
      a = t.mode === "menu",
      n = t.mode === "intro",
      r = a ? 0 : n ? t.elapsed / no : 1,
      l = w(0.17, 1, r),
      c = 1 - l,
      h = this.focus,
      f = w(0.057, 0.591, t.finale),
      d = z(w(1.12, 0.64, s.aspect), s.aspect <= 1 ? 1 : 0, Math.max(f, c)),
      u = t.y - t.ground,
      p = t.sky
        ? t.y
        : Math.max(t.y - 1.75 + 0.92 * w(2.12, 3.448, u), t.ground + 0.295 * u);
    ((this.follow = K(this.follow, t.x, 9.9, e)),
      (this.rise = t.sky ? t.y : K(this.rise, p, 8.5, e)),
      a && (this.follow = this.rise = 0));
    const m = t.flightMix,
      v = this.hero.rush,
      g = v.crest,
      y = v.surge * (1 - g),
      x = v.hit * Math.sin(o * 63),
      S = Math.sin(t.step * 2) * 0.017 * l * (1 - m),
      M = z(this.rise, t.y, w(0, 0.16, m)),
      A = 0.147 + 0.028 * Math.sin(o * 0.49),
      j = this.hero.denim ? 0.164 : 0,
      R = (this.close = K(this.close, this.detail ? 1 : 0, 11.7, e));
    if (
      ((this.elevation = K(this.elevation, this.pan, 20, e)),
      s.layers.set(0),
      s.layers.enable(1),
      this.studio.active)
    ) {
      this.studio.frame(s, this.hero.denim, R, this.elevation);
      return;
    }
    const q = 1.402 + j * 0.452 + this.elevation,
      Y = z(A, Math.PI, w(0.16, 0.94, r)),
      T = this.preview === "flight" && this.gear.winged;
    let L = z(
      3.26 +
        j +
        0.044 * Math.sin(o * 0.94) +
        d * (1.03 + (0.396 + this.headroom) * (1 - h)) +
        h * (0.275 + d * 0.167) +
        0.353 * this.fitting,
      5.64 + d * 1.79 + m * 0.78,
      l,
    );
    if (this.preview === "flight" && d) {
      const E = T
        ? this.hero.trial
          ? 6.321
          : 5.788
        : Math.max(5.772, 2.724 / s.aspect);
      L = Math.max(L, E);
    }
    const G =
      z(1.415 + d * 0.16, 3.39 + S + m * 0.87, l) +
      0.5 * Math.sin(Math.PI * l) +
      M;
    if (
      ((L = z(L - 0.099 * v.hit + 0.059 * y, 4.95 + d * 1.37, g)),
      s.position.set(
        Math.sin(Y) * L +
          0.67 * this.follow +
          Math.sin(o * 97) * t.shake * 0.116,
        z(G, 2.38 + M, g) + Math.sin(o * 131) * t.shake * 0.094 + 0.036 * x,
        -Math.cos(Y) * L,
      ),
      t.mode === "play" && !t.sky)
    )
      for (const E of t.route.blocks) {
        const { h: ct, d: O, w: ht } = rt[E.kind];
        if (E.broken || ct < 3.2 || t.y > ct - 0.25 || E.kind === "ramp")
          continue;
        const bt = t.distance - io(E, t.distance);
        if (bt < 0 || bt > O + 9) continue;
        const It = t.x - E.lane * Gt,
          pt = ht * 0.5 + 0.235;
        if (Math.abs(It) < pt) continue;
        const jt = pt - (s.position.x - E.lane * Gt) * Math.sign(It);
        jt > 0 &&
          (s.position.x +=
            Math.sign(It) * jt * w(0, 1.13, bt) * w(O + 9, O + 6, bt));
      }
    (this.aim.set(
      this.follow * 0.56,
      z(1 + j * 0.152 + 0.171 * this.fitting, 1.306, l) +
        M +
        0.244 * m +
        t.climb * 0.949 +
        0.021 * Math.cos(o * 1.22) * c,
      -6 * w(0.57, 1, r),
    ),
      v.air &&
        ((s.position.x = z(s.position.x, t.x, g)),
        (this.aim.x = z(this.aim.x, t.x, g)),
        (this.aim.y = z(this.aim.y - 0.267 * m, 1.151 + j * 0.34 + M, g)),
        (this.aim.z = z(this.aim.z, -0.58, g))),
      (this.aim.y = z(this.aim.y, q, R)),
      (s.position.y += R * 0.179),
      s.lookAt(this.aim),
      s.rotateZ(
        0.032 * Math.sin(l * Math.PI) -
          t.lean * (0.033 + 0.015 * y) +
          t.shake * Math.sin(o * 71) * 0.027 +
          0.006 * x -
          0.046 * Math.sin(v.spin) * g,
      ),
      (s.fov =
        z(
          43.1 + d * 4.45,
          57 + d * 10 + U((t.speed - 15) * 0.38, 0, 6) + m * 5,
          l,
        ) +
        Math.sin(Math.PI * l) * 5));
    const F = 44.716 + d * 18.19,
      B = (2 * Math.atan(2.103 / (L * s.aspect)) * 180) / Math.PI;
    if (
      ((s.fov = z(s.fov + 6.73 * y - 2.13 * v.hit, Math.max(F, B), g)),
      t.finale >= 0)
    ) {
      this.curtain(t, d);
      return;
    }
    if (R > 0.001) {
      const E = z(1.578, Math.max(2.662, 1.348 / s.aspect), d),
        ct = (2 * Math.atan((0.5 * E) / L) * 180) / Math.PI;
      s.fov = z(s.fov, ct, R);
    }
    const N = this.width,
      Q = this.height,
      it = T ? this.gear.frameFlight(s) : -(1 - d) * 0.166 * c,
      Z = this.preview === "flight" ? 0.145 : (0.083 * h + 0.003) * c;
    s.setViewOffset(N, Q, N * it, Q * d * Z, N, Q);
  }
  render(t, e) {
    this.renderer.info.reset();
    const s = this.studio.plain;
    s ||
      (this.skyline.update(t.distance, t.clock, t.y),
      this.sky.update(t.clock),
      this.weather.update(t, this.quality, this.studio.active, !!this.preview),
      this.port.update(t.distance, t.clock, t.y),
      this.festival.update(t, this.renderer.domElement.height),
      this.city.update(
        t.distance,
        t.mode === "menu" || t.mode === "intro",
        t.y,
        t.clock,
      ),
      this.life.update(t.distance, t.clock, t.y),
      this.vehicles.update(t),
      this.tokens.update(t, this.gear.winged));
    const o = this.preview,
      a = o === "board" && this.hero.trial,
      n = o === "flight",
      r = n && this.hero.trial;
    (this.hero.update(
      t,
      e,
      a ? this.gear.selection : -1,
      this.studio.active,
      this.gear.legendary,
      this.gear.winged,
      r,
    ),
      this.chaser.update(t, e, this.hero),
      this.gear.update(t, e, r),
      (this.fitting = K(
        this.fitting,
        a ? 1 : r && this.gear.winged ? 2.17 : r ? 1 : 0,
        12,
        e,
      )),
      (this.focus = K(this.focus, o ? 1 : 0, 11.3, e)),
      o ||
        ((this.turn = 0),
        Math.abs(this.yaw) > Math.PI &&
          (this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw)))),
      (this.yaw = K(this.yaw, this.turn, o ? 19 : 16, e)),
      (this.hero.root.visible = o === "board" ? a : !n || r),
      (this.hero.shade.visible = this.hero.root.visible && !n),
      t.mode === "menu" && (this.hero.root.rotation.y += this.yaw),
      o === "board" && this.gear.preview(this.yaw, t.clock, a),
      n && this.gear.previewFlight(this.yaw, t.clock, r),
      this.gear.wake(t, e, !!o),
      this.hero.shade.visible && this.hero.ground(t, s),
      this.sparks.update(t, e, this.gear.tint, this.hero),
      this.rain.update(t.clock, t.distance, this.vehicles.lamps),
      this.frameCamera(t, e),
      (this.neon.position.x = t.x - 2.47),
      (this.neon.position.z = 1.05 + Math.sin(t.distance * 0.25)),
      (this.neon.position.y = t.y + 2.73));
    const l = t.y > 12;
    (l && (this.hero.root.visible = this.tokens.root.visible = !1),
      s
        ? this.camera.updateMatrixWorld()
        : this.rain.reflect(this.renderer, this.scene, this.camera),
      (this.bloom.enabled = !s),
      l && (this.hero.root.visible = this.tokens.root.visible = !0));
    const c = t.mode === "crash" || t.mode === "result",
      h =
        t.mode === "menu"
          ? 1
          : t.mode === "intro"
            ? w(1.54, 0.29, t.elapsed)
            : c
              ? t.mode === "result"
                ? 0.908
                : 0.908 * w(0.38, 0.978, t.elapsed)
              : 0,
      f =
        U((t.speed - 18) / 24) + t.flightMix * 0.24 + Math.abs(t.lean) * 0.305,
      d =
        t.stumble > 0
          ? (0.51 + 0.411 * Math.cos(t.clock * 8.3)) * U(t.stumble * 2)
          : 0,
      u = this.lens.subject(
        this.camera,
        t.x,
        t.y + (t.sliding ? 0.643 : 1.037),
        t.lean,
        t.flightMix,
        d,
        this.sparks.pulse,
      ),
      p = c ? Math.max(3.077, u - 1.14) : this.camera.position.length();
    (this.lens.motion(
      this.hero.rush,
      t.clock,
      c ? w(0.177, 0.763, t.finale) : 0,
    ),
      this.lens.update(this.composer.readBuffer, s ? 0 : h, p, c ? 0 : U(f)),
      (this.scene.matrixWorldAutoUpdate = s));
    try {
      this.composer.render(e);
    } finally {
      this.scene.matrixWorldAutoUpdate = !0;
    }
    s || this.weather.expose(this.renderer, this.camera);
  }
}
const Ys = 32e3,
  W = Math.sin,
  J = Math.exp;
function Et(i, t, e = 135) {
  const s = Math.round(i * Ys),
    o = new AudioBuffer({ numberOfChannels: 1, sampleRate: Ys, length: s }),
    a = o.getChannelData(0),
    n = Ct(e);
  let r = 0;
  for (let l = 0; l < s; l++) {
    const c = n() * 2 - 1;
    ((a[l] = t(l / Ys, c, (c - r) * 0.5) * U((s - l) / (Ys * 0.016))), (r = c));
  }
  return o;
}
const p0 = 261.625565 * $;
function $h() {
  return {
    kick: Et(0.47, (i, t, e) => {
      const s = $ * (47.6 * i + 2.488 * (1 - J(-i * 45)));
      return Math.tanh(1.43 * W(s) * J(-i * 8.71) + 0.21 * e * J(-i * 255));
    }),
    felt: Et(
      0.576,
      (i, t) => {
        const e =
            $ *
            (46.249 * i + 2.54 * (1 - J(-i * 34)) + 0.316 * (1 - J(-i * 285))),
          s =
            0.852 * W(e) +
            (0.479 * W(2 * e + 0.189) + 0.311 * W(3.014 * e + 0.34)) *
              J(-i * 5.91),
          o = 0.38 * W(1881 * i + 1.38 * W(e)) + 0.263 * t;
        return Math.tanh(1.441 * s + 0.92 * o * J(-i * 62)) * J(-i * 6.589);
      },
      631,
    ),
    rail: Et(
      0.289,
      (i, t, e) => {
        const s = i * $,
          o =
            0.484 * W(s * 341 + 0.32) +
            0.344 * W(s * 493.5) +
            0.173 * W(s * 947),
          a = 0.292 * W(s * 1321) + 0.19 * W(s * 1783.1) + 0.138 * W(s * 2616),
          n =
            i < 0.017
              ? J(-i * 78)
              : i < 0.044
                ? 0.685 * J((0.017 - i) * 163)
                : 0.47 * J((0.044 - i) * 106);
        return o * J(-i * 24.1) + (a + 0.274 * t + 0.137 * e) * n;
      },
      146,
    ),
    mallet: Et(
      1.247,
      (i, t) => {
        const e = 2 * p0 * i + 0.164 * (1 - J(-i * 143)),
          s = 0.675 * W(e) + 0.084 * W(e * 1.995),
          o = 0.244 * W(3.974 * e + 0.162) + 0.137 * W(e * 7.092) + 0.105 * t;
        return (s * J(-i * 5.427) + o * J(-i * 34.1)) * U(i * 553);
      },
      837,
    ),
    snare: Et(0.48, (i, t, e) => {
      const s = W($ * (154 * i + 1.176 * (1 - J(-i * 51)))) * 0.52 * J(-i * 21),
        o = (0.63 * t + 0.46 * e) * (0.43 * J(-i * 8.55) + 0.225 * J(-i * 28));
      return s + o + 0.114 * e * U((0.198 - i) * 27);
    }),
    clap: Et(
      0.36,
      (i, t, e) => {
        const s = i < 0.029 ? J(-(i % 0.009) * 313) : J(-(i - 0.029) * 23);
        return (t * 0.521 + e * 0.537) * s;
      },
      571,
    ),
    hat: Et(
      0.226,
      (i, t, e) => e * J(-i * 49) * (0.87 + 0.21 * W(i * 42133)),
      482,
    ),
    open: Et(
      0.389,
      (i, t, e) =>
        (e + 0.114 * t) * J(-i * 10.1) * (0.722 + 0.147 * W(41208 * i)),
      773,
    ),
    rim: Et(
      0.212,
      (i) =>
        J(-i * 48.61) *
        (0.53 * W(i * 4827) + 0.305 * W(i * 6591) + 0.13 * W(i * 9019)),
    ),
    bass: Et(1.89, (i) => {
      const t = p0 * 0.25 * i,
        e = J(-i * 7.8),
        s =
          0.733 * W(t + 0.46 * W(t) * e) +
          0.14 * W(2 * t) +
          0.185 * W(3 * t) * e +
          0.08 * W(5 * t) * e;
      return Math.tanh(s * 1.37) * U(i * 442) * (0.775 + 0.225 * e);
    }),
    pad: Et(6.17, (i) => {
      const t = p0 * 0.5 * i,
        e = 0.163 * W(i * 3.48),
        s = W(t) + 0.565 * W(t * 1.003 + e) + 0.48 * W(t * 0.997),
        o =
          0.37 * W(t * 2.003) +
          0.282 * W(t * 3 - 0.36) +
          0.158 * W(t * 4.989 + e) +
          0.072 * W(t * 7);
      return (0.34 * s + 0.28 * o) * (0.81 + 0.13 * W(i * 4));
    }),
    keys: Et(3.8, (i) => {
      const t = i * p0,
        e = J(-i * 19);
      return (
        (0.516 *
          (W(t + 0.069 * W(t * 2) + 0.726 * e * W(t * 3.004)) +
            0.281 * W(1.0031 * t) +
            0.163 * W(t * 2.003)) +
          0.077 * W(t * 7) * e) *
        J(-i * 1.087)
      );
    }),
    lead: Et(3.9, (i) => {
      const t = p0 * i + 0.24 * W(31.89 * i) * U((i - 0.1) * 3.97),
        e = J(-i * 6.23),
        s = 0.49 * W(t) + 0.238 * W(0.9973 * t) + 0.18 * W(1.0042 * t),
        o =
          0.164 * W(2.002 * t) +
          0.116 * W(3 * t) +
          e * (0.092 * W(t * 5.011) + 0.066 * W(t * 6.008));
      return (0.85 * s + o) * (0.89 + 0.11 * W(i * 5.22)) * J(-i * 0.44);
    }),
    pluck: Et(2.83, (i, t) => {
      const e = p0 * i + 0.533 * (1 - J(-i * 27));
      return (
        (0.466 * W(e) +
          0.162 * W(2.005 * e) +
          0.218 * W(e * 3.019) * J(-i * 5) +
          0.112 * t * J(-i * 174)) *
        J(-i * 2.85)
      );
    }),
    glass: Et(2.31, (i) => {
      const t = i * p0 * 2;
      return (
        (0.473 * W(t) +
          0.23 * W(t * 1.004) +
          0.158 * W(t * 2.012) * J(-i * 4) +
          0.112 * W(t * 3.915) * J(-i * 10)) *
        J(-2.6 * i)
      );
    }),
    bell: Et(2.245, (i) => {
      const t = i * $ * 811;
      return (
        (0.363 * W(t) +
          0.271 * W(t * 1.006) +
          0.194 * W(t * 1.48) +
          0.239 * W(t * 2.126) * J(-i * 1.9) +
          0.134 * W(t * 3.37) * J(-i * 9) +
          0.174 * W(t * 4.76) * J(-i * 19)) *
        J(-i * 2.765)
      );
    }),
    noise: Et(2.47, (i, t) => t, 580),
  };
}
const Eh = {
    pad: 48,
    bass: 36,
    keys: 60,
    lead: 60,
    pluck: 60,
    mallet: 72,
    glass: 72,
  },
  qh = [
    [38, 54, 57, 61, 64],
    [40, 52, 56, 59, 61],
    [37, 52, 56, 59, 64],
    [42, 52, 56, 57, 61],
    [35, 50, 54, 57, 61],
    [40, 50, 56, 59, 61],
    [33, 52, 56, 59, 61],
    [37, 53, 56, 59, 63],
  ],
  Oh = [
    [
      [0, 69, 3],
      [3, 73, 2],
      [6, 76, 4],
      [11, 73, 2],
      [14, 69, 2],
    ],
    [
      [0, 68, 5],
      [6, 71, 3],
      [10, 68, 2],
      [12, 66, 5],
    ],
    [
      [2, 64, 2],
      [4, 68, 4],
      [9, 71, 2],
      [12, 73, 2],
      [14, 76, 3],
    ],
    [
      [2, 73, 6],
      [10, 69, 2],
      [12, 68, 2],
      [14, 66, 3],
    ],
    [
      [0, 66, 4],
      [5, 69, 2],
      [8, 73, 3],
      [11, 71, 2],
      [14, 69, 2],
    ],
    [
      [0, 68, 2],
      [3, 71, 2],
      [6, 76, 4],
      [10, 78, 1],
      [12, 76, 4],
    ],
    [
      [2, 73, 6],
      [9, 71, 2],
      [12, 69, 3],
    ],
    [
      [0, 68, 4],
      [4, 65, 4],
      [10, 68, 1],
      [12, 69, 2],
      [14, 73, 2],
    ],
  ],
  Dh = [
    [
      [0, 76, 5],
      [6, 73, 2],
      [8, 69, 3],
      [11, 73, 2],
      [14, 78, 2],
    ],
    [
      [0, 76, 4],
      [4, 71, 2],
      [6, 68, 4],
      [12, 71, 3],
    ],
    [
      [0, 73, 3],
      [3, 76, 2],
      [6, 80, 4],
      [10, 76, 2],
      [12, 73, 5],
    ],
    [
      [3, 69, 4],
      [8, 66, 2],
      [11, 69, 2],
      [14, 68, 2],
    ],
    [
      [0, 66, 2],
      [2, 69, 2],
      [5, 71, 2],
      [7, 73, 4],
      [12, 78, 4],
    ],
    [
      [0, 76, 3],
      [3, 71, 2],
      [6, 68, 5],
      [12, 69, 2],
      [14, 71, 2],
    ],
    [
      [0, 73, 5],
      [6, 71, 2],
      [8, 69, 2],
      [10, 68, 2],
      [12, 64, 4],
    ],
    [
      [2, 65, 2],
      [4, 68, 2],
      [6, 71, 3],
      [10, 73, 2],
      [12, 76, 4],
    ],
  ],
  Ua = [1, 3, 4, 2, 1, 4, 3, 2],
  Hh = [0, 3, 6, 8, 11, 14];
function Fh(i, t, e, s, o, a) {
  const n = i % 16,
    r = Math.floor(i / 16),
    l = r % 32,
    c = r % 8,
    h = qh[c],
    f = n % 2 ? 0.009 : 0,
    d = t + f,
    u = s === 2,
    p = s === 1,
    m = e && (l < 16 || l > 18),
    v = (l === 15 && n > 11) || (l === 31 && n >= 10);
  if (!n)
    for (let y = 1; y <= 4; y++)
      a(
        "pad",
        t,
        h[y],
        o ? 0.077 : 0.062,
        Qt * 16.17,
        y % 2 ? 0.58 : -0.54,
        0.161,
      );
  if (n === 0 || n === 6 || (n === 11 && c % 2 === 1)) {
    const y = n === 0 ? 0.082 : 0.051;
    for (let x = 1; x <= 4; x++)
      a(
        "keys",
        t + (x - 1) * 0.012,
        h[x] + (x === 1 && o ? 12 : 0),
        y,
        n === 0 ? 1.31 : 0.476,
        x % 2 ? 0.24 : -0.18,
        0.226,
      );
  }
  if (!e) {
    ((!n || n === 10) && a("bass", d, h[0], 0.116, 0.633),
      [2, 7, 12].includes(n) &&
        a("glass", d, h[Ua[(n + c) % 8]] + 12, 0.031, 0.47, 0.46, 0.477));
    return;
  }
  if (!v) {
    ((n === 0 ||
      n === 8 ||
      (m && (n === 4 || n === 12 || (n === 15 && c === 3)))) &&
      a("kick", t, 0, o ? 0.296 : 0.402),
      (n === 4 || n === 12) &&
        (a("snare", t, 0, o ? 0.112 : 0.203),
        a("clap", t + 0.013, 0, 0.123, 0.288, 0.19, 0.216)),
      n % 4 === 2
        ? a("open", d, 0, 0.1, 0.161, -0.21, 0.08)
        : (n % 2 === 0 || p || l >= 24) &&
          a(
            "hat",
            d,
            0,
            n % 2 ? 0.047 : 0.086,
            0.089,
            n % 2 ? 0.42 : -0.13,
            0.018,
          ),
      p &&
        [3, 6, 9, 14].includes(n) &&
        a("rim", d, 0, 0.069, 0.127, 0.36, 0.29));
    const y = Hh.indexOf(n);
    if (y >= 0) {
      const x =
        y === 2 && c % 2 === 0 ? 7 : y === 4 || (y === 5 && c % 2) ? 12 : 0;
      a(
        "bass",
        d,
        h[0] + x,
        y === 0 ? 0.253 : y === 3 ? 0.226 : 0.162,
        Qt * (y === 0 || y === 3 ? 2.6 : 1.63),
      );
    }
  }
  if (
    (c % 4 === 3 &&
      n >= 13 &&
      a(
        n % 2 ? "snare" : "clap",
        d,
        0,
        0.081 + (n - 13) * 0.033,
        0.111,
        n % 2 ? -0.4 : 0.4,
        0.09,
      ),
    n % 2 === 0 && (l >= 4 || o || p))
  ) {
    const y = h[Ua[n / 2]];
    a(
      p ? "pluck" : "keys",
      d,
      y + (o ? 24 : 12),
      o ? 0.071 : 0.051,
      0.217,
      Math.sin(i * 0.42) * 0.61,
      0.338,
    );
  }
  const g = l < 8 || (l >= 16 && l < 24) ? Oh : Dh;
  for (const [y, x, S] of g[c]) {
    if (n !== y) continue;
    const M = S >= 3 ? 1 : 0.84;
    (a(u ? "pluck" : "lead", d, x, 0.123 * M, Qt * S * 0.924, 0.045, 0.329),
      (o || l >= 24 || (u && n === 0)) &&
        a(
          "glass",
          d + 0.019,
          x + 12,
          0.057 * M,
          Qt * S * 0.827,
          -0.236,
          0.441,
        ));
  }
}
const Wh = [50, 57, 61],
  Ba = [52, 57, 61, 66, 71];
function Nh(i, t, e, s) {
  switch (i) {
    case 0:
      (s("bass", t + 0.042, 42, 0.158, 0.311),
        s("keys", t + 0.059, 57, 0.173, 0.242, -0.225),
        s("keys", t + 0.069, 64, 0.142, 0.282, 0.26),
        s("lead", t + 0.108, 76, 0.152, 0.236, 0.227, 0.151));
      break;
    case 1:
      s("mallet", t + 0.008, 76, 0.257, 0.282, 0.197, 0.161);
      break;
    case 2:
      s("mallet", t + 0.001, 73, 0.312, 0.295, -0.058, 0.174);
      break;
    case 3:
      s("mallet", t + 0.009, 69, 0.344, 0.335, -0.216, 0.153);
      break;
    case he.sit:
      s("bass", t + 0.029, 35, 0.266, 0.418);
      for (const [o, a] of Wh.entries())
        s(
          "keys",
          t + 0.018 * o,
          a,
          0.149,
          0.518,
          o === 1 ? 0.283 : -0.213,
          0.135,
        );
      s("mallet", t + 0.015, 66, 0.344, 0.446, -0.172, 0.217);
      break;
    case 7:
      (s("glass", t + 0.003, 78, 0.223, 0.459, -0.441, 0.226),
        s("glass", t + 0.105, 81, 0.198, 0.428, 0.457, 0.228));
      break;
    case he.perch:
      (s("bass", t, 40, 0.218, 0.207),
        s("mallet", t, 68, 0.237, 0.202, 0.086, 0.153),
        s("keys", t + 0.015, 56, 0.183, 0.234, -0.227));
      break;
    case he.hop:
      (s("mallet", t, 71, 0.295, 0.257, -0.129, 0.237),
        s("keys", t + 0.013, 59, 0.146, 0.344, 0.186));
      break;
    case he.card:
      (s("bass", t, 33, 0.287, 0.596), s("kick", t, 2, 0.229));
      for (const [o, a] of Ba.entries())
        s("keys", t + o * 0.018, a, 0.168, 1.124, o % 2 ? 0.341 : -0.32, 0.198);
      s("lead", t + 0.025, 73, 0.163, 0.538, 0.072, 0.292);
      break;
    case 15:
      s("mallet", t + 0.011, 76, 0.168, 0.3, -0.233, 0.218);
      break;
    case 16:
      for (const [o, a] of Ba.entries())
        s("pad", t, a, 0.076, 2.134, o % 2 ? 0.448 : -0.47, 0.164);
      s("pluck", t, e ? 81 : 71, 0.174, 0.476, 0.189, 0.237);
      break;
    case 18:
      (s("bass", t + 0.018, 45, 0.14, 0.262),
        s("keys", t, e ? 76 : 69, 0.156, 0.484, -0.16, 0.292),
        e && s("glass", t + 0.035, 85, 0.113, 0.492, 0.268, 0.325));
      break;
    case 21:
      (s("rim", t, -5, 0.091, 0.12, -0.271, 0.18),
        s("pluck", t + 0.023, 71, 0.135, 0.236, 0.305, 0.274));
      break;
    case 22:
      s("pluck", t + 0.032, 73, 0.153, 0.28, 0.028, 0.199);
      break;
    case 24:
      (s("bass", t, 38, 0.156, 0.475),
        s("keys", t + 0.016, 54, 0.142, 0.911, -0.219),
        s("keys", t + 0.029, 61, 0.113, 0.874, 0.065),
        s("keys", t + 0.042, 64, 0.108, 0.811, 0.251, 0.172));
      break;
    case 26:
      s("mallet", t, 69, 0.107, 0.352, -0.232, 0.163);
      break;
    case he.wake:
      (s("keys", t + 0.008, 73, 0.145, 0.633, 0.216, 0.273),
        s("glass", t + 0.092, 76, 0.104, 0.512, -0.122, 0.206));
      break;
  }
}
const Uh = "" + new URL("night-foley-BKa8I_26.wav", import.meta.url).href,
  Q1 = {
    coin0: [0, 0.245],
    coin1: [0.27, 0.245],
    coin2: [0.54, 0.245],
    cloud: [0.81, 0.245],
    crown: [1.08, 0.36],
    draw: [1.46, 0.152],
    foot0: [1.63, 0.166],
    foot1: [1.82, 0.166],
    foot2: [2.01, 0.166],
    foot3: [2.2, 0.166],
    land: [2.39, 0.293],
    cut: [2.7, 0.233],
    jump: [2.95, 0.33],
    roll: [3.3, 0.495],
    drop: [3.82, 0.262],
    spring: [4.1, 0.523],
    kickOn: [4.64, 0.593],
    deckPop: [5.25, 0.34],
    carve: [5.61, 0.309],
    freewheel: [5.94, 0.59],
    shell: [6.55, 0.891],
    skate: [7.46, 2.68],
    lift: [10.16, 1.62],
    fan: [11.8, 3],
    swoop: [14.82, 1.71],
    touch: [16.55, 0.63],
    magnet: [17.2, 0.596],
    field: [17.82, 1.52],
    key: [19.36, 0.142],
    aperture: [19.52, 0.249],
    pavement: [19.79, 2.56],
    pass: [22.37, 0.88],
    box: [23.27, 0.576],
  };
async function Bh() {
  const i = await fetch(Uh);
  if (!i.ok) throw Error("夜跑音效未载入：" + i.status);
  return new OfflineAudioContext(1, 1, 32e3).decodeAudioData(
    await i.arrayBuffer(),
  );
}
const _a = ["coin0", "coin1", "coin2"],
  _h = ["foot0", "foot1", "foot2", "foot3"],
  Z1 = (i) => i.map((t) => 2 ** (t / 12)),
  Yh = Z1([0, 3, 5, 7, 10, 12, 15]),
  Gh = Z1([0, 2, 3, 2, 0, -2, -5, -2]),
  Vh = [1, 0.685, 0.821, 0.644, 0.914, 0.694, 0.729, 0.669];
class Qh {
  constructor(t, e, s) {
    ((this.c = t),
      (this.reel = e),
      (this.effects = s),
      (this.street = t.createGain()),
      this.street.connect(s),
      (this.road = new Gs(t, e, this.street, "pavement")),
      (this.board = new Gs(t, e, this.street, "skate")),
      (this.jet = new Gs(t, e, this.street, "fan")),
      (this.magnet = new Gs(t, e, this.street, "field")));
  }
  street;
  road;
  board;
  jet;
  magnet;
  lastCoin = -1;
  lastDraw = -1;
  skyStrike = 0;
  toe = -1;
  landing = -1;
  jumpSection = -1;
  nextPass = 0;
  changeAt = 0;
  lastJet = 0;
  flap = -1;
  quiet = !1;
  play(t, e, s = 0, o = 1, a = 0, n = !1) {
    const r = this.c,
      [l, c] = Q1[t],
      h = r.currentTime + a,
      f = r.createBufferSource(),
      d = r.createGain();
    ((f.buffer = this.reel),
      (f.playbackRate.value = o),
      (d.gain.value = e),
      f.connect(d));
    const u = n ? this.effects : this.street;
    if (s) {
      const p = r.createStereoPanner();
      (p.pan.setValueAtTime(U(s, -1, 1), h),
        t === "draw" && p.pan.linearRampToValueAtTime(s * 0.1, h + 0.116),
        d.connect(p).connect(u));
    } else d.connect(u);
    (f.start(h, l), f.stop(h + c / o));
  }
  reset() {
    ((this.lastCoin =
      this.lastDraw =
      this.landing =
      this.toe =
      this.jumpSection =
        -1),
      (this.skyStrike = this.lastJet = this.changeAt = this.nextPass = 0));
  }
  collect(t, e) {
    const s = this.c.currentTime,
      o = s - this.lastCoin;
    this.lastCoin = s;
    const a = 0.225 * e.lane,
      n = o < 0.034,
      r = n ? 0.56 : 1,
      l = n ? 0.014 : 0;
    if (e.skyCoin) {
      o > 0.255 && (this.skyStrike = 0);
      const d = this.skyStrike++;
      this.play("cloud", 0.256 * r * Vh[d % 8], a, Gh[(d >> 2) % 8], l);
      return;
    }
    const c = e.arcStep;
    c !== void 0 && t.jumped && (this.jumpSection = e.section);
    const h = c !== void 0 && this.jumpSection === e.section,
      f = _a[t.coins % _a.length];
    (this.play(
      f,
      (h ? 0.341 : 0.282) * r,
      e.pull > 0 ? a * 0.57 : a,
      h ? Yh[c] : 1,
      l,
    ),
      h && c === 6 && this.play("crown", 0.081, -a, 1, 0.038));
  }
  draw(t, e) {
    if (!(!t.power.magnet || e - this.lastDraw < 0.237))
      for (const s of t.route.items) {
        if (!s.pull || s.got || s.s - t.distance > 0.6 + 0.103 * t.speed)
          continue;
        const o = s.lane * Gt - t.x;
        if (
          !(
            Math.abs(o) < 1.1 && Math.abs(t.pickupHeight(s) - t.y - 0.97) < 1.62
          )
        ) {
          (this.play("draw", 0.062, U(o * 0.171, -0.72, 0.72)),
            (this.lastDraw = e));
          return;
        }
      }
  }
  jump(t) {
    (this.play(
      t.shield ? "deckPop" : "jump",
      t.shield ? 0.257 : 0.213,
      t.lane * 0.121,
      t.power.shoes ? 1.095 : 1,
    ),
      t.power.shoes && this.play("spring", 0.152, t.lane * 0.21, 1, 0.023));
  }
  land(t) {
    this.landing = t.time;
    const e = w(4, 15, -t.vy);
    (this.play(
      t.shield ? "deckPop" : "land",
      (t.shield ? 0.133 : 0.083) + e * 0.074,
      t.lane * 0.15,
      t.ground > 1 ? 1.145 : 0.947,
    ),
      t.shield && this.play("land", 0.062, 0, 0.861),
      t.diving && this.play("roll", 0.121, 0, 1.114, 0.018));
  }
  step(t) {
    const e = Math.floor((t.step - 0.193) / Math.PI);
    if (
      this.toe !== e &&
      !t.sky &&
      !t.shield &&
      !t.airborne &&
      !t.sliding &&
      t.time - this.landing > 0.115
    ) {
      const s = (e + 4) % 4,
        o = (t.ground > 1 ? 1.167 : 1) + 0.027 * (s % 2) - 0.012;
      this.play(_h[s], s < 2 ? 0.071 : 0.058, s % 2 ? 0.107 : -0.107, o);
    }
    if (((this.toe = e), !t.sky && t.distance > this.nextPass)) {
      for (const s of t.route.blocks)
        if (
          !(
            !s.approach ||
            s.broken ||
            Math.abs(s.s - t.distance - 5) > 1 ||
            s.lane === t.lane
          )
        ) {
          ((this.nextPass = t.distance + 28),
            this.play(
              "pass",
              0.102,
              s.lane < t.lane ? -0.703 : 0.703,
              s.kind === "taxi" ? 1.24 : 0.971,
            ));
          break;
        }
    }
  }
  frame(t, e) {
    const s = this.c.currentTime,
      o = t.mode === "play" && !t.paused;
    if (
      (this.quiet !== t.paused &&
        ((this.quiet = t.paused),
        this.street.gain.setTargetAtTime(t.paused ? 0 : 1, s, 0.017),
        (this.changeAt = 0)),
      o)
    ) {
      this.lastJet > 1.69 &&
        t.sky &&
        t.power.jet <= 1.69 &&
        this.play("swoop", 0.138);
      const m =
        e && t.sky
          ? Math.floor((ro(t.clock) + Math.PI + 0.37) / (Math.PI * 2))
          : -1;
      if (m >= 0 && this.flap >= 0 && m !== this.flap) {
        const v = 0.048 + 0.049 * Math.abs(t.climb) + 0.019 * Math.abs(t.lean);
        (this.play("cut", v, -0.49, 0.686 + 0.071 * t.lean),
          this.play("cut", v * 0.75, 0.49, 0.736 - 0.071 * t.lean, 0.036));
      }
      ((this.flap = m),
        this.step(t),
        this.draw(t, s),
        (this.lastJet = t.power.jet));
    }
    if (s < this.changeAt) return;
    this.changeAt = s + 0.026;
    const a = t.mode === "menu" || t.mode === "result",
      n = w(14.8, 28, t.speed),
      r = Math.abs(t.lean),
      l = o && !t.sky && t.shield > 0,
      c = o && t.sky,
      h = t.flightMix,
      f = t.lean * 0.28 + t.lane * 0.096,
      d = t.climb,
      u = w(2.86, 0.14, t.shield) * (0.5 + 0.5 * Math.sin(t.clock * 15));
    (this.road.set(
      a ? 0.024 : o ? (0.049 + 0.027 * n) * (1 - 0.86 * h) : 0,
      0.847 + 0.357 * n + r * 0.103,
      -0.46 * f,
      s,
    ),
      this.board.set(
        l ? 0.091 + 0.054 * r + 0.058 * u + 0.027 * n + 0.046 * t.dash : 0,
        0.91 +
          0.097 * n +
          0.13 * r +
          0.083 * u +
          (t.airborne ? 0.084 : 0) +
          0.281 * t.dash,
        f,
        s,
      ));
    const p = e ? 0.254 + 0.102 * Math.cos(ro(t.clock)) : 1;
    (this.jet.set(
      c
        ? (0.069 + 0.073 * h + 0.046 * d + 0.041 * r) *
            w(0, 0.38, t.power.jet) *
            p
        : 0,
      (e ? 0.617 : 0.861) + 0.149 * h + 0.221 * d + 0.064 * r,
      f * 0.74,
      s,
    ),
      this.magnet.set(
        o && t.power.magnet > 0
          ? 0.044 * (1 - 0.88 * h) * w(0, 0.33, t.power.magnet)
          : 0,
        1 + 0.066 * n + 0.07 * r,
        -0.41 * f,
        s,
      ));
  }
}
class Gs {
  voice;
  volume;
  place;
  level = 0;
  rate = 1;
  pan = 0;
  constructor(t, e, s, o) {
    const [a, n] = Q1[o],
      r = (this.voice = t.createBufferSource());
    ((this.volume = t.createGain()),
      (this.volume.gain.value = 0),
      (this.place = t.createStereoPanner()),
      (r.buffer = e),
      (r.loop = !0),
      (r.loopStart = a),
      (r.loopEnd = a + n),
      r.connect(this.volume).connect(this.place).connect(s),
      r.start(0, a));
  }
  set(t, e, s, o) {
    (t !== this.level &&
      ((this.level = t),
      this.volume.gain.setTargetAtTime(t, o, t ? 0.074 : 0.041)),
      t &&
        (Math.abs(e - this.rate) > 0.0025 &&
          ((this.rate = e),
          this.voice.playbackRate.setTargetAtTime(e, o, 0.068)),
        Math.abs(s - this.pan) > 0.006 &&
          ((this.pan = s), this.place.pan.setTargetAtTime(s, o, 0.053))));
  }
}
const Zh = (i) => 2 ** (i / 12);
function q0(i, t, e, s = 0.037) {
  i.setTargetAtTime(t, e, s);
}
class Kh {
  constructor(t, e) {
    this.bank = t;
    const s = this.ctx,
      o = s.createDynamicsCompressor();
    ((o.threshold.value = -10.3),
      (o.knee.value = 9),
      (o.ratio.value = 4),
      (o.attack.value = 0.004),
      (o.release.value = 0.155),
      (this.presence.type = "peaking"),
      (this.presence.frequency.value = 1450),
      (this.presence.Q.value = 0.82),
      (this.music.gain.value = e.music * 0.00496),
      (this.effect.gain.value = e.effects * 0.01),
      this.music.connect(this.presence).connect(this.master),
      this.effect.connect(this.master),
      (this.master.gain.value = 0.788),
      this.master.connect(o),
      o.connect(s.destination));
    const a = s.createDelay(1),
      n = s.createBiquadFilter(),
      r = s.createGain();
    ((n.type = "lowpass"),
      (n.frequency.value = 2790),
      (a.delayTime.value = 3 * Qt),
      (r.gain.value = 0.251),
      this.echo.connect(a).connect(n).connect(r).connect(a),
      n.connect(this.music));
  }
  ctx = new AudioContext({ latencyHint: "interactive" });
  master = this.ctx.createGain();
  music = this.ctx.createGain();
  effect = this.ctx.createGain();
  echo = this.ctx.createGain();
  presence = this.ctx.createBiquadFilter();
  foley;
  notes = new Map();
  record = !1;
  next = 0;
  tick = 0;
  mixKey = "";
  mute = !1;
  start(t) {
    ((this.foley = new Qh(this.ctx, t, this.effect)),
      document.addEventListener("visibilitychange", () => {
        (document.hidden &&
          q0(this.master.gain, 0, this.ctx.currentTime, 0.015),
          (this.mixKey = ""));
      }));
  }
  note(t, e, s, o, a, n, r = 0, l = 0) {
    const c = this.ctx,
      h = c.createBufferSource(),
      f = c.createGain(),
      d = (h.buffer = this.bank[t]),
      u = Eh[t] ?? 0,
      p = Zh(o - u);
    h.playbackRate.value = p;
    const m = Math.min(d.duration / p, n ?? d.duration / p),
      v = Math.min(
        m * 0.19,
        t === "pad"
          ? 0.239
          : t === "lead"
            ? 0.018
            : t === "bass"
              ? 0.006
              : 0.0022,
      ),
      g =
        t === "pad"
          ? 0.478
          : t === "lead"
            ? 0.104
            : t === "bass"
              ? 0.026
              : 0.061;
    ((f.gain.value = 0),
      f.gain.setValueAtTime(0, s),
      f.gain.linearRampToValueAtTime(a, s + v),
      f.gain.setValueAtTime(a, s + Math.max(v, m - g)),
      f.gain.exponentialRampToValueAtTime(1e-4, s + m),
      h.connect(f));
    let y = f;
    if (r !== 0) {
      const x = c.createStereoPanner();
      ((x.pan.value = U(r, -1, 1)), f.connect(x), (y = x));
    }
    if ((y.connect(this[e]), l > 0)) {
      const x = c.createGain();
      ((x.gain.value = l), y.connect(x).connect(this.echo));
    }
    (e === "music" &&
      (this.notes.set(h, f.gain),
      (h.onended = () => {
        this.notes.delete(h);
      })),
      h.start(s),
      h.stop(s + m + 0.003));
  }
  downbeat(t, e = !1) {
    const s = t + (e ? 0.148 : 0.033);
    for (const [o, a] of this.notes) {
      const n = a.value;
      (a.cancelScheduledValues(t),
        a.setValueAtTime(n, t),
        n &&
          e &&
          o.playbackRate.exponentialRampToValueAtTime(
            o.playbackRate.value * 0.628,
            s,
          ),
        a.linearRampToValueAtTime(0, s),
        o.stop(n ? s : t));
    }
    (this.notes.clear(),
      (this.record = !1),
      (this.tick = e ? -32 : 0),
      (this.next = t + 0.009));
  }
  play = (t, e, s, o, a, n, r) => {
    this.note(t, "music", e, s, o, a, n, r);
  };
  tone(t, e, s, o, a, n = "sine", r = 0) {
    const l = this.ctx,
      c = l.currentTime + s,
      h = l.createOscillator(),
      f = l.createGain();
    ((h.type = n),
      h.frequency.setValueAtTime(t, c),
      h.frequency.exponentialRampToValueAtTime(e, c + o),
      f.gain.setValueAtTime(0, c),
      f.gain.linearRampToValueAtTime(a, c + Math.min(0.028, o * 0.12)),
      f.gain.exponentialRampToValueAtTime(1e-4, c + o));
    const d = l.createStereoPanner();
    ((d.pan.value = r),
      h.connect(f).connect(d).connect(this.effect),
      h.start(c),
      h.stop(c + o + 0.01));
  }
  air(t, e, s, o, a = 0, n = 0) {
    const r = this.ctx,
      l = r.currentTime + n,
      c = r.createBufferSource(),
      h = r.createBiquadFilter(),
      f = r.createGain();
    ((c.buffer = this.bank.noise),
      (h.type = "bandpass"),
      (h.Q.value = 0.84),
      h.frequency.setValueAtTime(t, l),
      h.frequency.exponentialRampToValueAtTime(e, l + s));
    const d = r.createStereoPanner();
    (d.pan.setValueAtTime(-a * 0.55, l),
      d.pan.linearRampToValueAtTime(a, l + s),
      f.gain.setValueAtTime(0, l),
      f.gain.linearRampToValueAtTime(o, l + s * 0.236),
      f.gain.exponentialRampToValueAtTime(1e-4, l + s),
      c.connect(h).connect(f).connect(d).connect(this.effect),
      c.start(l),
      c.stop(l + s + 0.01));
  }
  chord(t, e = 0.065, s = 0.203, o = "glass", a = 0.447) {
    const n = this.ctx.currentTime;
    for (let r = 0; r < t.length; r++)
      this.note(o, "effect", n + r * e, t[r], s, a, r % 2 ? 0.143 : -0.143);
  }
  ding(t, e = 1) {
    const s = this.ctx.currentTime;
    (this.note("bell", "effect", s, 0, 0.239 * e, 1.784, t),
      this.note("bell", "effect", s + 0.207, 0.18, 0.189 * e, 1.569, t * 0.78));
  }
  ui(t) {
    switch (t) {
      case "tap":
        this.foley.play("key", 0.174, 0, 1, 0, !0);
        break;
      case "back":
        this.foley.play("key", 0.143, 0, 0.817, 0, !0);
        break;
      case "wave":
        this.chord([76, 81, 85], 0.089, 0.14);
        break;
      case "starlight":
        this.foley.play("key", 0.124, -0.35, 1.17, 0, !0);
        for (const [e, s] of [73, 76, 78, 85].entries())
          this.note(
            "glass",
            "effect",
            this.ctx.currentTime + 0.059 + e * 0.087,
            s,
            0.116 - e * 0.007,
            0.586,
            -0.44 + e * 0.257,
          );
        break;
      case "rose":
        (this.chord([69, 73, 80, 83], 0.118, 0.127, "keys", 0.931),
          this.note(
            "glass",
            "effect",
            this.ctx.currentTime + 1.69,
            88,
            0.164,
            0.73,
            -0.156,
          ));
        break;
      case "shutter":
        this.foley.play("aperture", 0.285, 0, 1, 0, !0);
        break;
      case "postmark":
        (this.foley.play("land", 0.251, 0.253, 0.747, 0, !0),
          this.foley.play("key", 0.183, 0.27, 0.843, 0.012, !0),
          this.note(
            "glass",
            "effect",
            this.ctx.currentTime + 0.059,
            85,
            0.104,
            0.65,
            0.196,
          ));
        break;
      case "equip":
        this.chord([69, 73, 76], 0.061, 0.151, "pluck");
        break;
      case "pay":
        this.chord([69, 73, 76, 81, 85, 88], 0.058, 0.231);
        break;
      case "locked":
        this.chord([61, 57], 0.088, 0.186, "keys", 0.263);
        break;
      case "pause":
        this.chord([78, 73], 0.075, 0.196, "keys", 0.346);
        break;
      case "resume":
        this.chord([73, 78], 0.056, 0.165, "keys", 0.277);
        break;
      case "prize":
        (this.chord([69, 73, 76, 81, 85], 0.084, 0.232, "glass", 0.914),
          this.air(342, 3611, 0.497, 0.144));
        break;
      case "best":
        ((this.record = !0),
          this.chord([81, 85], 0.098, 0.112, "glass", 0.365));
        break;
    }
  }
  ignite(t, e) {
    const s = this.ctx.currentTime;
    if ((this.foley.play("kickOn", e ? 0.326 : 0.258, 0, 1, 0, !e), t === ze)) {
      const o = e ? 1 : 0.672;
      (this.tone(172, 59, 0.014, 0.282, 0.221 * o),
        this.air(307, 2287, 0.498, 0.166 * o, 0.64, 0.034),
        this.air(1691, 441, 0.696, 0.101 * o, -0.591, 0.119),
        this.note("glass", "effect", s + 0.09, 81, 0.127 * o, 0.512, -0.427),
        this.note("glass", "effect", s + 0.163, 88, 0.12 * o, 0.596, 0.427),
        this.note("keys", "effect", s + 0.241, 73, 0.114 * o, 0.823));
    } else if (t === 1)
      for (const [o, a] of [88, 85, 81].entries())
        this.note(
          "pluck",
          "effect",
          s + 0.081 + o * 0.058,
          a,
          0.134 - o * 0.016,
          0.328,
          Math.cos(o * 2.26) * 0.566,
        );
    else
      t === 2
        ? (this.tone(511, 1197, 0.078, 0.124, 0.083, "sine", -0.521),
          this.tone(685, 1754, 0.173, 0.145, 0.072, "sine", 0.472),
          this.note("keys", "effect", s + 0.115, 69, 0.116, 0.576, -0.146))
        : this.note("glass", "effect", s + 0.157, 83, 0.093, 0.411, 0.179);
  }
  takeWing(t, e) {
    const s = this.ctx.currentTime;
    if (t) {
      const o = e ? 1 : 0.674;
      (this.foley.play("jump", 0.151 * o, -0.146, 0.764, 0, !e),
        this.air(208, 1741, 0.959, 0.216 * o, -0.56),
        this.air(2603, 450, 0.822, 0.126 * o, 0.62, 0.314),
        this.tone(132, 339, 0.029, 0.361, 0.089 * o));
      for (const [a, n] of [66, 73, 81, 85].entries())
        this.note(
          a > 1 ? "glass" : "pluck",
          "effect",
          s + 0.063 + [0, 0.154, 0.338, 0.585][a],
          n,
          (0.166 - 0.017 * a) * o,
          0.874,
          Math.sin(4.4 * a) * 0.427,
        );
    } else
      (this.foley.play("lift", e ? 0.395 : 0.239, 0, 1, 0, !e),
        this.note("pluck", "effect", s + 0.311, 73, 0.108, 0.413, -0.23),
        this.note("glass", "effect", s + 0.517, 85, 0.098, 0.562, 0.29));
  }
  cue(t, e, s, o) {
    const a = this.ctx.currentTime,
      n = (s?.lane ?? 0) * 0.52;
    switch (e) {
      case "go":
        (this.downbeat(a),
          this.foley.reset(),
          this.ding(-0.26),
          this.air(225, 2481, 1.2, 0.113, 0.46, 0.429));
        break;
      case "coin":
        if (s?.kind !== "coin") break;
        if ((this.foley.collect(t, s), this.effect.gain.value > 0.015)) {
          const r = this.presence.gain;
          (r.cancelScheduledValues(a),
            q0(r, -1.65 * this.effect.gain.value, a, 0.012),
            q0(r, 0, a + 0.057, 0.076));
        }
        break;
      case "left":
      case "right":
        this.foley.play(
          t.sky || t.shield ? "carve" : "cut",
          t.sky ? 0.178 : 0.163,
          e === "left" ? -0.66 : 0.66,
          t.sky ? 0.823 : 1,
        );
        break;
      case "up":
        this.foley.jump(t);
        break;
      case "down":
        this.foley.play(t.diving ? "drop" : "roll", t.diving ? 0.191 : 0.137);
        break;
      case "land":
        this.foley.land(t);
        break;
      case "skim":
        (this.air(3462, 257, 0.276, 0.167, Math.sign(n - t.x * 0.17) * 0.763),
          this.note("pluck", "effect", a, 79, 0.11, 0.246, n),
          this.note("glass", "effect", a + 0.069, 86, 0.153, 0.338, -n));
        break;
      case "beat":
        this.note("clap", "effect", a, 4, 0.072, 0.138, n);
        break;
      case "bell":
        this.ding(n);
        break;
      case "stumble":
        (this.tone(359, 94, 0, 0.33, 0.17, "triangle"),
          this.note("clap", "effect", a, -4, 0.279),
          this.ding(-0.43));
        break;
      case "bump": {
        this.downbeat(a, !0);
        const r = s?.kind === "jump" || s?.kind === "slide";
        (this.note("felt", "effect", a, 0, 0.639),
          this.note(
            "rail",
            "effect",
            a + 0.006,
            r ? 0 : -6,
            r ? 0.314 : 0.236,
            0.262,
            n * 0.295,
          ),
          this.foley.play("key", 0.186, -0.203, 0.691, 0.017),
          s &&
            !r &&
            this.note(
              "bell",
              "effect",
              a + 0.031,
              -12,
              0.102,
              0.638,
              n * 0.482,
            ),
          this.air(832, 181, 0.44, 0.298, -0.276, 0.023),
          this.foley.play("cut", 0.068, 0.34, 0.727, 0.287),
          this.air(2162, 376, 0.447, 0.143, 0.38, 0.344));
        break;
      }
      case "sit":
        (this.note("felt", "effect", a, 8, 0.293, 0.271),
          this.foley.play("land", 0.068, -0.151, 0.82),
          this.foley.play("roll", 0.049, 0.174, 0.931, 0.036),
          this.foley.play("foot1", 0.101, 0.208, 1.125, 0.178));
        break;
      case "perch":
        (this.foley.play("deckPop", 0.127, 0.087, 1.325),
          this.foley.play("key", 0.161, -0.212, 1.142, ft.hop - ft.perch));
        break;
      case "finish":
        this.foley.play("cut", 0.122, -0.307, 1.31);
        break;
      case "board":
        this.ignite(t.jade ? ze : o.board, !0);
        break;
      case "endBoard":
        this.foley.play("freewheel", 0.174);
        break;
      case "break":
        this.foley.play("shell", 0.35, n * 0.51);
        break;
      case "jet":
        this.takeWing(o.flight === 0, !0);
        break;
      case "endJet":
        (this.foley.play("touch", 0.24),
          t.shield && this.foley.play("deckPop", 0.123, 0, 1, 0.063));
        break;
      case "letter":
        this.chord([73, 76, 81, 85], 0.069, 0.215);
        break;
      case "stamp":
        this.chord([73, 81, 83, 88, 85], 0.116, 0.211, "glass", 0.969);
        break;
      case "flower":
        this.chord([76, 81, 88], 0.084, 0.224, "glass", 0.625);
        break;
      case "box":
        this.foley.play("box", 0.295, n * 0.48);
        break;
      case "magnet":
        this.foley.play("magnet", 0.308, n * 0.394);
        break;
      case "double":
        this.chord([73, 85, 76, 88], 0.076, 0.217);
        break;
      case "shoes":
        this.chord([64, 68, 69, 71, 73], 0.048, 0.23, "pluck");
        break;
      case "district":
        t.zone === 0
          ? (this.ding(0.253, 0.78),
            this.note("pluck", "effect", a + 0.36, 73, 0.126, 0.47, -0.22),
            this.note("glass", "effect", a + 0.54, 78, 0.12, 0.61, -0.11))
          : this.chord([66, 73, 78], 0.139, 0.152, "glass", 0.702);
        break;
    }
  }
  frame(t, e) {
    const s = this.ctx.currentTime,
      o = !e.sound || document.hidden,
      a = t.playing && !t.paused,
      n = [o, t.paused, t.mode, e.music, e.effects].join(":");
    if (
      (n !== this.mixKey &&
        ((this.mixKey = n),
        (this.mute = o),
        q0(this.master.gain, o ? 0 : 0.81, s),
        q0(
          this.music.gain,
          e.music * 0.01 * (t.paused ? 0.134 : a ? 0.96 : 0.496),
          s,
          0.099,
        ),
        q0(this.effect.gain, e.effects * 0.01, s)),
      this.foley.frame(t, e.flight === 0),
      !(this.mute || t.paused || this.ctx.state !== "running"))
    ) {
      if (
        (this.tick < 0 && t.finale < 0 && this.downbeat(s),
        this.next < s - 0.118 && ((this.next = s + 0.014), this.tick < 0))
      ) {
        const r = Math.ceil(t.finale / Qt);
        ((this.tick = Math.min(0, r - he.end)),
          (this.next += r * Qt - t.finale));
      }
      for (; this.next < s + 0.183; )
        (this.tick < 0
          ? Nh(this.tick + he.end, this.next, this.record, this.play)
          : Fh(this.tick, this.next, a, t.zone, t.sky, this.play),
          this.tick++,
          (this.next += Qt));
    }
  }
}
class Xh {
  constructor(t) {
    ((this.settings = t), (this.ready = this.load()));
  }
  bank = typeof AudioBuffer < "u" ? $h() : null;
  mixer;
  started = !1;
  reel;
  state = "loading";
  get status() {
    return this.state;
  }
  ready;
  device() {
    return (this.mixer ??= new Kh(this.bank, this.settings));
  }
  unlock() {
    const t = this.device();
    return (t.ctx.state !== "running" && t.ctx.resume(), t);
  }
  async load() {
    if (!this.available) {
      this.state = "unsupported";
      return;
    }
    const t = this.state === "retry";
    this.state = "loading";
    try {
      t && this.unlock();
      const e = await Bh();
      (this.settings.sound && this.device(),
        (this.reel = e),
        (this.state = "ready"));
    } catch (e) {
      ((this.state = "retry"), console.warn("声音未载入，可点喇叭重试", e));
    }
  }
  awaken = () => {
    if (!this.settings.sound || !this.bank || !this.reel) return;
    const t = this.unlock();
    this.started || (t.start(this.reel), (this.started = !0));
  };
  get available() {
    return (
      !!this.bank &&
      typeof AudioContext < "u" &&
      typeof OfflineAudioContext < "u"
    );
  }
  frame(t) {
    this.started && this.mixer?.frame(t, this.settings);
  }
  cue(t, e, s) {
    this.settings.sound &&
      this.started &&
      this.mixer?.cue(t, e, s, this.settings);
  }
  audition(t, e) {
    !this.settings.sound ||
      !this.started ||
      (t === "flight"
        ? this.mixer?.takeWing(e === 0, !1)
        : this.mixer?.ignite(e, !1));
  }
  ui(t) {
    this.settings.sound && this.started && this.mixer?.ui(t);
  }
}
class Jh {
  constructor(t, e) {
    ((this.view = t), (this.setting = e), e === "medium" && this.level(0));
  }
  elapsed = 0;
  samples = 0;
  warmup = 1.7;
  pressure = 0;
  recovery = 0;
  retried = !1;
  setting;
  fps = 0;
  dirty = !0;
  get levelName() {
    return this.view.quality ? "高" : "中";
  }
  level(t) {
    t !== this.view.quality && ((this.view.quality = t), this.resize());
  }
  resize() {
    (this.view.resize(), (this.dirty = !0), (this.warmup = 0.91), this.clear());
  }
  select(t) {
    ((this.setting = t),
      (this.retried = !1),
      this.clear(),
      this.level(t === "medium" ? 0 : 1));
  }
  clear() {
    ((this.pressure = this.recovery = 0), (this.samples = this.elapsed = 0));
  }
  sample(t, e) {
    if (e || document.hidden || t <= 0 || t > 0.43) {
      this.elapsed = this.samples = 0;
      return;
    }
    if (this.warmup > 0) {
      this.warmup -= t;
      return;
    }
    ((this.elapsed += t),
      this.samples++,
      !(this.elapsed < 1.067) &&
        ((this.fps = Math.round(this.samples / this.elapsed)),
        (this.elapsed = this.samples = 0),
        this.setting === "auto" &&
          (this.view.quality
            ? ((this.pressure =
                this.fps < 52
                  ? this.pressure + 1
                  : Math.max(0, this.pressure - 1)),
              (this.fps < 39 || this.pressure >= (this.fps < 45 ? 2 : 4)) &&
                this.level(0))
            : this.retried ||
              ((this.recovery = this.fps >= 83 ? this.recovery + 1 : 0),
              this.recovery >= 19 && ((this.retried = !0), this.level(1))))));
  }
}
const Ya = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  ArrowDown: "down",
  KeyS: "down",
  ArrowUp: "up",
  KeyW: "up",
  Space: "board",
};
function t3(i, t, e) {
  let s = -1,
    o = 0,
    a = 0,
    n = 0,
    r = 0,
    l = !1;
  const c = (f) => {
    const d = f ? "touch" : "keys";
    t.dataset.controls !== d && (t.dataset.controls = d);
  };
  (c(
    matchMedia("(pointer:coarse)").matches ||
      (navigator.maxTouchPoints > 0 && !matchMedia("(hover:hover)").matches),
  ),
    window.addEventListener(
      "pointerdown",
      (f) => {
        f.isPrimary && c(f.pointerType === "touch" || f.pointerType === "pen");
      },
      !0,
    ),
    window.addEventListener("keydown", (f) => {
      if (f.ctrlKey || f.metaKey || f.altKey || f.isComposing) return;
      if (
        ((f.code in Ya ||
          ["Enter", "Escape", "Tab", "KeyZ", "KeyP"].includes(f.code)) &&
          c(!1),
        f.code === "Escape" || f.code === "KeyP")
      ) {
        f.repeat || e.pause();
        return;
      }
      if (
        ((f.code === "Enter" || f.code === "Space") &&
          document.activeElement instanceof HTMLButtonElement &&
          document.activeElement.matches(":focus-visible")) ||
        (document.activeElement instanceof HTMLInputElement &&
          f.code !== "Enter")
      )
        return;
      if ((f.code === "KeyZ" && !f.repeat && e.detail(), f.code === "Enter")) {
        f.repeat || e.primary();
        return;
      }
      const d = Ya[f.code];
      d && (f.preventDefault(), f.repeat || e.move(d));
    }),
    window.addEventListener("blur", () => {
      ((s = -1), e.inactive());
    }),
    document.addEventListener("visibilitychange", () => {
      document.hidden && e.inactive();
    }),
    window.addEventListener("pointerdown", (f) => {
      if (!f.isPrimary || f.button !== 0) return;
      const d =
        f.pointerType !== "mouse" && f.target instanceof Element
          ? f.target.closest('[data-do="ride"]')
          : null;
      if (f.target !== i && !d) return;
      ((l = !!d),
        (s = f.pointerId),
        (o = f.clientX),
        (a = f.clientY),
        (n = 0),
        (r = f.timeStamp),
        (d ?? i).setPointerCapture(f.pointerId));
    }),
    i.addEventListener(
      "wheel",
      (f) => {
        !f.ctrlKey && Math.abs(f.deltaY) > 7 && e.detail(f.deltaY < 0);
      },
      { passive: !0 },
    ));
  function h(f) {
    if (f.pointerId !== s) return;
    const d = f.clientX - o,
      u = f.clientY - a,
      p = Math.abs(d),
      m = Math.abs(u),
      v = n === 3 || Math.max(p, m) >= (f.pointerType === "touch" ? 8 : 4),
      g = v ? 1 / Math.min(innerWidth, innerHeight) : 0;
    if (e.turn(d * g, u * g)) {
      v && ((n = 3), (o = f.clientX), (a = f.clientY));
      return;
    }
    const y = Math.min(
      31,
      Math.max(17, Math.min(innerWidth, innerHeight) * 0.043),
    );
    if (Math.max(p, m) < y * (n === 0 ? 1 : 1.24)) return;
    const x = p > m ? Math.sign(d) : Math.sign(u) * 2;
    if (x === n) {
      ((o = f.clientX), (a = f.clientY));
      return;
    }
    (n && Math.max(p, m) < 1.49 * Math.min(p, m)) ||
      ((n = x),
      (o = f.clientX),
      (a = f.clientY),
      e.move(x === -1 ? "left" : x === 1 ? "right" : x === 2 ? "down" : "up"));
  }
  (window.addEventListener("pointermove", (f) => {
    (f.target === i &&
      f.pointerType === "mouse" &&
      e.hover(
        (f.clientX / innerWidth) * 2 - 1,
        (f.clientY / innerHeight) * 2 - 1,
      ),
      h(f));
  }),
    window.addEventListener("pointerup", (f) => {
      f.pointerId === s &&
        (h(f),
        (s = -1),
        !n &&
          !l &&
          f.timeStamp - r <= 330 &&
          e.tap(f.clientX / innerWidth, f.clientY / innerHeight));
    }),
    window.addEventListener("pointercancel", (f) => {
      f.pointerId === s && (s = -1);
    }),
    i.addEventListener("contextmenu", (f) => f.preventDefault()));
}
function e3(i, t) {
  let e = null,
    s = -1,
    o = 0,
    a = 0;
  const n = (c) => (c instanceof Element ? c.closest("button") : null),
    r = (c) => c.pointerType === "touch" || c.pointerType === "pen",
    l = (c) => Math.hypot(c.clientX - o, c.clientY - a) > 14;
  (window.addEventListener("pointerdown", (c) => {
    r(c) &&
      ((e = c.isPrimary && i.contains(c.target) ? n(c.target) : null),
      (s = c.pointerId),
      (o = c.clientX),
      (a = c.clientY));
  }),
    i.addEventListener("pointermove", (c) => {
      e && c.pointerId === s && l(c) && (e = null);
    }),
    i.addEventListener("pointercancel", () => {
      e = null;
    }),
    i.addEventListener("pointerup", (c) => {
      if (!e || c.pointerId !== s || !r(c)) return;
      const h = n(document.elementFromPoint(c.clientX, c.clientY));
      (h && !h.disabled && h === e && !l(c) && (c.preventDefault(), t(h)),
        (e = null));
    }),
    i.addEventListener("click", (c) => {
      if (r(c)) return;
      const h = n(c.target);
      h && !h.disabled && t(h);
    }));
}
const s3 = [
    "look",
    "letter",
    "coin",
    "magnet",
    "shoes",
    "jet",
    "double",
    "box",
    "flower",
    "trophy",
  ],
  Xo = {
    coin: "星币",
    magnet: "磁铁",
    shoes: "超级跑鞋",
    jet: "喷气背包",
    double: "双倍积分",
    flower: "洋紫荆",
    letter: "每日集字",
    box: "神秘宝箱",
    board: "悬浮滑板",
  };
function ot(i) {
  if (i === "jiaozi" || i === "board" || i === "wing")
    return `<i class="art art-${i}" aria-hidden="true"></i>`;
  const t = s3.indexOf(i);
  return `<i class="art art-${i}" aria-hidden="true" style="background-position:${(t % 5) * 25}% ${t < 5 ? 0 : 100}%"></i>`;
}
const o3 = {
  sound:
    '<path d="M3 8h4l5-4v16l-5-4H3z" fill="currentColor"/><path d="M15.7 8.6c2 2.2 2 4.6 0 6.8M18.8 5.7c3.8 3.8 3.8 8.8 0 12.6"/>',
  mute: '<path d="M3 8h4l5-4v16l-5-4H3z" fill="currentColor"/><path d="m16 9 5 6m-5 0 5-6"/>',
  settings:
    '<path fill-rule="evenodd" fill="currentColor" stroke-width=".8" d="M9.9 1.5h4.2l.7 2.3 1.6.7 2.1-1.1 3 3-1.1 2.2.6 1.5 2.1.5v3.8l-2.4.6-.7 1.4 1.1 2.2-2.8 2.8-2.3-1.2-1.3.6-.7 2H10l-.7-2-1.6-.6-2.1 1.1-2.9-2.7 1.2-2.2-.7-1.5-2.2-.7v-3.9l2.3-.5.7-1.5-1.2-2.2 2.9-2.8 2.1 1.2 1.5-.7zM12 8a4.2 4.2 0 1 0 0 8.4A4.2 4.2 0 1 0 12 8z"/>',
  close: '<path stroke-width="3.6" d="M5.6 5.6l12.8 12.8m0-12.8L5.6 18.4"/>',
  back: '<path stroke-width="3.3" d="m12 4-8 8 8 8M5 12h16"/>',
  play: '<path fill="currentColor" d="M6.4 4 20 12 6.4 20Z"/>',
  pause: '<path stroke-width="4.9" d="M7.6 5.7v12.6m8.8 0V5.7"/>',
  arrow:
    '<path fill="currentColor" stroke-width=".5" d="M1 4h6l5 8-5 8H1l5-8zm10 0h6l5 8-5 8h-6l5-8z"/>',
  across:
    '<path stroke-width="3" d="m7.5 6.8-5 5.2 5 5.2M3 12h18m-4.5-5.2 5 5.2-5 5.2"/>',
  tram: '<g stroke-width="1.6"><path d="M11.7 4.1 15 1H9M7.6 18.7l-3.1 3.5m11.9-3.5 3.1 3.5M6 21h12"/><rect x="4.5" y="4" width="15" height="14.8" rx="2.3"/><path d="M5 9.1h14M5 14h14M12 5v8M8 16.4h.1m7.8 0h.1" /></g>',
  reset:
    '<path d="M4.5 10.1A7.9 7.9 0 1 1 6 17M3 4.8v6h6" stroke-width="3.1"/>',
  pin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 10a9 9 0 1 1 18 0c0 5-6.5 11.3-9 13C9.5 21.3 3 15 3 10m5.6 0a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0"/>',
  done: '<path d="m4 12 5 5L20 6" stroke-width="3.5"/>',
  camera:
    '<path d="M2 9a3 3 0 0 1 3-3h2.1l1.8-2.4h6.2L17 6h2a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z"/><circle cx="12" cy="13" r="4.35"/><path d="M19 9.5h.01"/>',
  heart:
    '<path d="M12 20.7c-2.3-2.1-9.8-6.3-9.8-12A5.4 5.4 0 0 1 12 5.6a5.4 5.4 0 0 1 9.8 3.1c0 5.7-7.5 9.9-9.8 12Z"/>',
  detail: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  full: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  turn: '<path d="M4 14c-5-6 8-8 13-6 8 3 4 8-5 9m4-4-4 4 4 4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  help: '<path d="M7 8a5 5 0 1 1 7.7 4c-2 1.2-2.7 1.3-2.7 3" stroke-width="3.3"/><circle cx="12" cy="20" r=".9" fill="currentColor"/>',
  hand: '<path d="M8.5 13V4.5a1.9 1.9 0 0 1 3.8 0v5.8l1-.5a2.3 2.3 0 0 1 3 1.2c1-.6 2.3-.4 3 .4 1.3 0 2 1.1 2 2.2 0 5.4-3.2 8.2-7.3 8.2-2.8 0-4.7-.9-6.8-3.8l-3.4-4.4c-1.5-2.5.8-4 2.7-2.6z" fill="currentColor"/>',
};
function tt(i) {
  return `<svg class="icon i-${i}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">${o3[i]}</svg>`;
}
function Fe(i, t, e) {
  return `<button type="button" class="round" data-do="${i}" aria-label="${e}" title="${e}">${tt(t)}</button>`;
}
function Ne(i, t, e = "arrow") {
  return `<button type="button" class="cta" data-do="${i}"><span>${t}${tt(e)}</span></button>`;
}
function dt(i) {
  return Math.floor(i).toLocaleString("en-US");
}
const K1 = "" + new URL("journeys-B24yHBOw.png", import.meta.url).href,
  i3 = "" + new URL("melody-portraits-Co7YSEYd.webp", import.meta.url).href;
function go(i, t = yt) {
  const e = Ie(i, t);
  return e
    ? "你已经绕了香港 " + dt(e) + " 圈"
    : Ft[e0(i, t)] + " · 再跑 " + dt(t - i) + " m 绕港一圈";
}
const A0 = [
    {
      section: "庙街",
      station: "廟街",
      en: "TEMPLE STREET",
      line: "廟街夜市",
      romance: "想和你坐上尾班車",
      code: "0520",
      ink: "#971c42",
      tab: "#e74038",
      soft: "#ffcc9c",
    },
    {
      section: "维港",
      station: "維港",
      en: "VICTORIA HARBOUR",
      line: "維港夜航",
      romance: "有你，每一站都想慢一點",
      code: "1314",
      ink: "#07498b",
      tab: "#108e95",
      soft: "#79eed6",
    },
  ],
  X1 = A0.map((i, t) => {
    const e = document.createElement("canvas");
    return (
      (e.width = 604),
      (e.height = 164),
      e.setAttribute("aria-label", i.section + "纪念票 · " + Kt[t] + " 米"),
      e.setAttribute("role", "img"),
      (e.className = "stub"),
      e
    );
  });
async function a3() {
  const i = new Image();
  ((i.src = K1), await Promise.all([i.decode(), document.fonts.ready]));
  const t = i.naturalHeight * 0.5;
  for (const [e, s] of A0.entries()) {
    const o = X1[e].getContext("2d"),
      a = "#fff3d7";
    ((o.fillStyle = a),
      (o.shadowColor = "#190a30cc"),
      (o.shadowBlur = 12),
      (o.shadowOffsetY = 6),
      o.beginPath(),
      o.roundRect(13, 9, 578, 136, 18),
      o.fill(),
      (o.shadowColor = "transparent"),
      o.save(),
      o.beginPath(),
      o.roundRect(20, 16, 564, 122, 12),
      o.clip());
    const n = t * 1.29;
    (o.drawImage(
      i,
      (i.naturalWidth - n) * (e ? 0.87 : 0.81),
      e * t,
      n,
      t,
      20,
      16,
      157,
      122,
    ),
      (o.fillStyle = s.tab),
      o.fillRect(402, 16, 183, 122),
      (o.fillStyle = a));
    for (let r = 14; r < 138; r += 16) o.fillRect(402, r, 4, 9);
    ((o.textAlign = "center"),
      (o.fillStyle = s.ink),
      (o.font = '900 37px "Microsoft YaHei","PingFang SC",sans-serif'),
      o.fillText(s.section + "纪念票", 290, 80, 202),
      (o.font = '850 20px "Outfit Variable",sans-serif'),
      o.fillText(s.en, 289, 111, 196),
      (o.fillStyle = "white"),
      (o.font = '900 56px "Outfit Variable",sans-serif'),
      o.fillText(String(Kt[e]), 475, 96, 112),
      (o.font = '800 31px "Outfit Variable",sans-serif'),
      o.fillText("m", 546, 96),
      o.restore(),
      (o.globalCompositeOperation = "destination-out"));
    for (const r of [13, 591])
      (o.beginPath(), o.arc(r, 77, 13, 0, 2 * Math.PI), o.fill());
  }
}
function n3(i) {
  return X1[i];
}
function r3(i) {
  return `<div class="passes">${A0.map((t, e) => {
    const s = i.longest >= Kt[e];
    return `<button data-do="ticket" data-index="${e}" ${s ? "" : "disabled"} aria-label="${t.section}纪念票 · ${s ? "已收集" : "跑到" + Kt[e] + "米解锁"}">
      <b>${s ? t.section + "纪念票" : t.section + " · " + Kt[e] + " m"}</b>
      ${tt(s ? "arrow" : "lock")}
    </button>`;
  }).join("")}</div>`;
}
const yo = { width: 1760, height: 840, x: 1289, y: 519 },
  _0 = { width: 1080, height: 1440, x: 729, y: 795 },
  F0 = 300;
function l3(i, t) {
  const e = typeof i == "number" ? A0[i].section + "纪念票" : "香港环线票",
    s =
      typeof i == "number"
        ? Kt[i] + " 米"
        : go(i.meters, i.lapLength) +
          "，" +
          dt(i.meters) +
          " 米，" +
          dt(i.score) +
          " 分",
    { width: o, height: a, x: n, y: r } = t ? _0 : yo;
  return `${
    typeof i == "number"
      ? `<h2>${e}</h2>`
      : `<div class="print-format" role="group" aria-label="保存样式">
      <button data-do="pass" aria-pressed="${!t}">环线票</button>
      <button data-do="postcard" aria-pressed="${t}">明信片</button>
    </div>`
  }
    <div class="ticket-print ${t ? "tall" : ""}" style="--seal-x:${(100 * (n + F0 * 0.72)) / o}%;--seal-y:${(100 * r) / a}%">
      <canvas width="${o}" height="${a}" role="img" aria-label="大王的${e} · ${s}"></canvas>
      <canvas class="postmark" width="${F0}" height="${F0}" aria-hidden="true"
        style="left:${(100 * n) / o}%;top:${(100 * r) / a}%;width:${(100 * F0) / o}%"></canvas>
      <img class="keepsake" alt="">
    </div>
    ${Ne("keep", t ? "保存明信片" : "保存票面", "done")}`;
}
function c3(i, t, e) {
  (i.save(),
    i.translate(F0 / 2, F0 / 2),
    (i.textBaseline = "alphabetic"),
    i.rotate(-0.268),
    (i.lineWidth = 7),
    (i.strokeStyle = t),
    (i.fillStyle = t),
    (i.textAlign = "center"),
    (i.globalAlpha = 0.83));
  for (const [o, a] of [
    [135, 7],
    [122, 2],
    [92, 3],
  ])
    ((i.lineWidth = a),
      i.beginPath(),
      i.arc(0, 0, o, 0, 2 * Math.PI),
      i.stroke());
  i.font = "900 20px Arial";
  const s = "HONG KONG   •   MIDNIGHT MELODY   •   ";
  for (let o = 0; o < s.length; o++)
    (i.save(),
      i.rotate((Math.PI * 2 * o) / s.length),
      i.fillText(s[o], 0, -100),
      i.restore());
  ((i.font = '900 46px "Microsoft JhengHei",sans-serif'),
    i.fillText(e, 0, 10, 164),
    (i.font = "bold 26px Arial"),
    i.fillText("★  H K  ★", 0, -39),
    i.fillText("✿", 0, 55),
    i.restore());
}
function J1(i, t, e, s = !1) {
  const a = s ? 654 : 434,
    n = s ? _0.width - 204 : 708,
    r = l1(t.meters, t.lapLength);
  (i.save(),
    (i.lineCap = "round"),
    (i.lineWidth = 10),
    (i.strokeStyle = "#fff9e16b"),
    i.beginPath(),
    i.moveTo(102, a),
    i.lineTo(102 + n, a),
    i.stroke(),
    (i.strokeStyle = e),
    i.beginPath(),
    i.moveTo(102, a),
    i.lineTo(102 + n * r, a),
    i.stroke(),
    (i.textAlign = "center"),
    (i.font =
      "800 " +
      (s ? 44 : 34) +
      'px "Microsoft JhengHei","PingFang TC",sans-serif'));
  for (const [l, c] of [...Ft, Ft[0]].entries()) {
    const h = l / Ft.length,
      f = 102 + n * h;
    ((i.fillStyle = "#230f32"),
      (i.strokeStyle = h <= r ? e : "#f6f2e5a6"),
      (i.lineWidth = 5.5),
      i.beginPath(),
      i.arc(f, a, 12, 0, Math.PI * 2),
      i.fill(),
      i.stroke(),
      (i.fillStyle = h <= r ? "#fff2d8" : "#eee7e9d9"),
      i.fillText(c, f, a + (s ? 73 : 65)));
  }
  ((i.fillStyle = "#fff"),
    (i.shadowColor = e),
    (i.shadowBlur = 18),
    i.beginPath(),
    i.arc(102 + n * r, a, 9, 0, Math.PI * 2),
    i.fill(),
    i.restore());
}
function tn(i, t, e, s, o = 144, a = 692, n = 99) {
  (i.save(),
    i.beginPath(),
    i.arc(o, a, n, 0, Math.PI * 2),
    (i.fillStyle = "#ffca85"),
    i.fill(),
    (i.lineWidth = 11),
    (i.strokeStyle = s),
    i.stroke(),
    i.clip());
  const r = t.naturalWidth * 0.5;
  (i.drawImage(t, e * r, 0, r, t.naturalHeight, o - n, a - n, n * 2, n * 2),
    i.restore());
}
function en(i) {
  return function (e, s, o, a, n, r = 800, l = 1470) {
    ((i.fillStyle = n),
      (i.font =
        r +
        " " +
        a +
        'px "Outfit Variable","Microsoft JhengHei","Microsoft YaHei",sans-serif'),
      i.fillText(e, s, o, l));
  };
}
function sn({ meters: i, lapLength: t }) {
  const e = Ie(i, t),
    s = Ft[e0(i, t)];
  return e
    ? "和大王一起，繞了香港 " + dt(e) + " 圈"
    : "這一站，" + s + "。下一站還想和你一起";
}
function on(i, t, e) {
  i.fillStyle = "#211f45";
  for (let s = t, o = 1; s < t + 437; o++) {
    const a = 2 + ((o * o * 5 + o * 3) % 9);
    (i.fillRect(s, e, a, 83), (s += a + 4 + (o % 3)));
  }
}
function an(i, t, e, s) {
  ((i.globalCompositeOperation = "destination-out"), (i.fillStyle = "black"));
  for (let o = 6; o < t; o += 27)
    for (const a of [0, e])
      (i.beginPath(), i.arc(o, a, 6.3, 0, 2 * Math.PI), i.fill());
  for (const o of [0, t])
    (i.beginPath(), i.arc(o, s, 37, 0, 2 * Math.PI), i.fill());
}
const nn = (i) => String(i.day).replace(/(....)(..)(..)/, "$1.$2.$3");
function h3(i, t, e, s, o, a) {
  const { width: n, height: r } = _0,
    l = A0[o],
    c = en(i),
    { meters: h, score: f, look: d } = s,
    u = "#211f45",
    p = "#fff2d1",
    m = 782,
    v = t.naturalHeight / 2,
    g = (v * n) / m;
  i.save();
  const y = i.createLinearGradient(0, 790, 0, r);
  (y.addColorStop(0, "#fff6e1"),
    y.addColorStop(0.67, "#ffeac4"),
    y.addColorStop(1, "#fff6dc"),
    (i.fillStyle = y),
    i.fillRect(0, 0, n, r),
    i.drawImage(
      t,
      (t.naturalWidth - g) * (o ? 0.921 : 0.812),
      o * v,
      g,
      v,
      0,
      0,
      n,
      m,
    ));
  const x = i.createLinearGradient(0, 0, 0, m);
  (x.addColorStop(0, "#0d093adb"),
    x.addColorStop(0.29, "#1208328a"),
    x.addColorStop(0.5, "#150e3900"),
    x.addColorStop(0.66, "#060e2331"),
    x.addColorStop(0.84, "#150d33d8"),
    x.addColorStop(1, "#120c2ff5"),
    (i.fillStyle = x),
    i.fillRect(0, 0, n, m),
    c("✿  大 王 專 線", 55, 76, 42, "#ffdc93"),
    c("MIDNIGHT   MELODY     /     HONG KONG", 430, 74, 32, p, 750, 590),
    (i.shadowColor = "#1305279c"),
    (i.shadowBlur = 10),
    (i.shadowOffsetY = 4),
    c("香港環線", 47, 211, 121, p, 900),
    c(sn(s), 57, 291, 53, "#fff4d7", 800, 971),
    (i.shadowColor = "transparent"),
    (i.shadowOffsetY = 0),
    J1(i, s, "#ffcf63", !0),
    (i.fillStyle = l.tab),
    i.fillRect(0, m, n, 14),
    (i.strokeStyle = l.ink + "18"),
    (i.lineWidth = 1.3));
  for (let S = 0; S < 22; S++) {
    i.beginPath();
    for (let M = 0; M <= n; M += 8)
      i.lineTo(M, 805 + S * 10 + Math.sin((M + S * 4) * 0.025) * 8);
    i.stroke();
  }
  (tn(i, e, d, l.ink, 182, 938, 119),
    c("乘客   PASSENGER", 345, 915, 34, l.ink, 800),
    c("大王  Melody", 340, 1003, 64, u, 900, 370),
    c("里程   DISTANCE", 71, 1138, 36, l.ink),
    c(dt(h) + " m", 67, 1227, 79, u, 900, 459),
    c("得分   SCORE", 588, 1138, 36, l.ink),
    c(dt(f), 584, 1227, 79, u, 900, 425),
    (i.strokeStyle = l.ink + "87"),
    (i.lineWidth = 4),
    i.setLineDash([16, 10]),
    i.beginPath(),
    i.moveTo(0, 1286),
    i.lineTo(n, 1286),
    i.stroke(),
    c("Nº  " + a + "    /    " + nn(s), 64, 1379, 41, l.ink, 800, 474),
    on(i, 572, 1320),
    an(i, n, r, 1286),
    i.restore());
}
function f3(i, t, e, s, o, a) {
  const n = en(i),
    r = A0[o],
    l = "#211f45",
    c = "#ffeed0";
  i.save();
  const h = i.createLinearGradient(0, 0, 0, 840);
  (h.addColorStop(0, "#fff7e1"),
    h.addColorStop(0.68, "#ffebc5"),
    h.addColorStop(1, "#fff6d5"),
    (i.fillStyle = h),
    i.fillRect(0, 0, 1760, 840),
    (i.lineWidth = 1.3),
    (i.strokeStyle = r.ink + "18"));
  for (let u = -6; u < 37; u++) {
    i.beginPath();
    for (let p = 0; p < 1760; p += 10) {
      const m = 561 + u * 9 + Math.cos((p + u * 3) * 0.038) * 19;
      i.lineTo(p, m);
    }
    i.stroke();
  }
  ((i.fillStyle = r.tab),
    i.fillRect(0, 0, 1760, 89),
    n("✿   大 王 專 線", 48, 60, 44, "#fff5d5"),
    n("MIDNIGHT  MELODY    /    HONG KONG", 450, 58, 31, "#ffedc9", 700),
    n(s ? "本 趟 車 票" : "紀 念 車 票", 1258, 60, 37, "#fff5d5"));
  const f = t.naturalHeight * 0.5;
  i.drawImage(t, 0, o * f + 24, t.naturalWidth, f - 46, 0, 89, 1614, 464);
  const d = i.createLinearGradient(0, 0, s ? 1106 : 952, 0);
  if (
    (d.addColorStop(0, "#120e35e3"),
    d.addColorStop(0.56, "#120c3fa4"),
    d.addColorStop(1, "#120b3700"),
    (i.fillStyle = d),
    i.fillRect(0, 88, s ? 1106 : 971, 466),
    (i.fillStyle = r.tab),
    i.fillRect(0, 553, 1760, 9),
    s)
  ) {
    const { meters: u, score: p, look: m } = s;
    (n("Nº  " + a + "    /    " + nn(s), 60, 163, 39, r.soft),
      n("香港環線", 52, 296, 116, c, 900),
      n(sn(s), 60, 372, 43, "#ffe6bf", 700, 923),
      J1(i, s, "#ffce61"),
      tn(i, e, m, r.ink),
      n("乘客   PASSENGER", 284, 660, 27, r.ink),
      n("大王  Melody", 280, 740, 51, l, 900, 344),
      n("里程   DISTANCE", 694, 660, 27, r.ink),
      n(dt(u) + " m", 690, 740, 56, l, 900, 268),
      n("得分   SCORE", 994, 660, 27, r.ink),
      n(dt(p), 990, 740, 56, l, 900, 282));
  } else
    (n("Nº  " + r.code, 55, 168, 45, r.soft, 800),
      n(r.line, 52, 349, 129, c, 900),
      n(r.romance, 61, 457, 48, "#ffe2be", 700),
      n("從   FROM", 56, 616, 26, r.ink, 700),
      n("至   TO", 466, 616, 26, r.ink, 700),
      n("乘客   PASSENGER", 932, 616, 26, r.ink, 700),
      n("旺 角", 53, 719, 75, l),
      n("→", 305, 726, 89, r.tab),
      n(r.station, 467, 719, 75, l),
      n("大 王", 930, 719, 75, l),
      n("MONG KOK", 58, 777, 32, l),
      n(r.en, 468, 777, 32, l),
      n("MELODY  +  1", 935, 777, 32, l));
  (i.save(),
    i.translate(1613, 840),
    i.rotate(-Math.PI / 2),
    (i.fillStyle = "#fff0cc"),
    i.fillRect(0, 0, 840, 147),
    (i.lineWidth = 3),
    (i.strokeStyle = r.ink),
    i.setLineDash([13, 9]),
    i.beginPath(),
    i.moveTo(0, 1),
    i.lineTo(840, 1),
    i.stroke(),
    n("HK  •  " + a, 51, 95, 42, r.ink, 800, 272),
    on(i, 352, 35),
    i.restore(),
    an(i, yo.width, yo.height, 420),
    i.restore());
}
async function d3(i, t) {
  const e = new Image();
  e.src = K1;
  const s = i.parentElement,
    o = s.querySelector(".postmark").getContext("2d"),
    a = s.parentElement.querySelector("[data-do=keep]");
  a.disabled = !0;
  const n = typeof t == "number" ? null : t,
    r = new Image();
  if (
    (n && (r.src = i3),
    await Promise.all([e.decode(), document.fonts.ready, n && r.decode()]),
    !s.isConnected)
  )
    return;
  const l = i.getContext("2d"),
    c = n ? Ie(n.meters, n.lapLength) : 0,
    h = n ? e0(n.meters, n.lapLength) : 0,
    f = typeof t == "number" ? t : +(c > 0 || h === 2),
    d = A0[f],
    u = n ? String(n.races).padStart(4, "0") : d.code,
    p = i.width === _0.width ? _0 : yo;
  (n && p === _0 ? h3(l, e, r, n, f, u) : f3(l, e, r, n, f, u),
    c3(o, d.ink, n ? (c ? dt(c) + " 圈" : Ft[h]) : d.station),
    s.classList.add("printed"));
  const m = document.createElement("canvas");
  ((m.width = i.width), (m.height = i.height));
  const v = m.getContext("2d");
  (v.drawImage(i, 0, 0), v.drawImage(o.canvas, p.x, p.y));
  const g = await new Promise((y) => m.toBlob(y, "image/png"));
  if (s.isConnected) {
    if (!g) throw Error("票面未能生成");
    ((s.querySelector("img").src = URL.createObjectURL(g)), (a.disabled = !1));
  }
}
function p3(i, t) {
  const e = document.createElement("a"),
    s = i.parentElement.classList.contains("tall") ? "-明信片" : "";
  ((e.download =
    typeof t == "number"
      ? "大王的夜跑-" + Kt[t] + "m.png"
      : `香港环线-第${t.races}趟-${t.meters}m${s}.png`),
    (e.href = i.src),
    e.click());
}
const Ga = ["magnet", "double", "jet", "shoes"],
  u3 = ["MONG KOK", "TEMPLE STREET", "VICTORIA HARBOUR"];
function u0(i, t) {
  i.textContent !== t && (i.textContent = t);
}
function O0(i, t, e) {
  return `<kbd>${e}</kbd><span class="gesture" data-dir="${i}">${tt(i === "左右" ? "across" : "arrow")}${i}滑</span>${t}`;
}
const m3 = [
  O0("上", "跳跃", "↑ W"),
  O0("下", "翻滚", "↓ S"),
  O0("左", "上车顶", "← A"),
  O0("右", "收集双倍", "→ D"),
  O0("上", "大跳", "↑ W"),
  O0("左右", "飞向星币", "← →"),
];
class v3 {
  constructor(t, e, s, o) {
    ((this.root = t),
      (this.g = e),
      (this.novice = s),
      (this.winged = o),
      (t.innerHTML = `<header class="run-bar">
      <div class="track">${Fe("pause", "pause", "暂停")}
        <div class="place"><span>${tt("pin")}<b id="area"></b></span><strong id="meters"></strong></div>
      </div>
      <div class="points"><span><em id="x2" hidden>×2</em><b id="score">000000</b></span>
        <span class="amount">${ot("coin")}<b id="coins">0</b></span>
        <span class="streak" hidden></span>
      </div>
    </header>
    <aside class="powers">${Ga.map((n) => `<div id="p-${n}" hidden>${ot(o && n === "jet" ? "wing" : n)}<div class="rail"><span></span></div><b></b></div>`).join("")}</aside>
    <button class="board-btn" data-do="ride" aria-label="使用滑板">
      <canvas class="orbit" width="240" height="240" aria-hidden="true"></canvas>${ot("board")}
      <span class="shield"></span>
    </button>
    <div class="guide" hidden></div>
    <div class="punch" aria-live="polite" hidden></div>
    <div class="news" aria-live="polite">
      <section class="station" hidden></section>
      <section class="pickup" hidden></section>
    </div>
    <div class="extra"></div>`));
    const a = (n) => t.querySelector(n);
    ((this.zone = a("#area")),
      (this.meters = a("#meters")),
      (this.score = a("#score")),
      (this.coins = a("#coins")),
      (this.double = a("#x2")),
      (this.board = a(".board-btn")),
      (this.shield = a(".shield")),
      (this.charge = t.querySelector("canvas.orbit").getContext("2d")),
      (this.hint = a(".guide")),
      (this.ticket = a(".punch")),
      (this.streak = a(".streak")),
      (this.station = a(".news .station")),
      (this.announcement = a(".news .pickup")),
      (this.bonus = a(".extra")));
    for (const n of Ga)
      this.powers.push({
        id: n,
        root: a("#p-" + n),
        strip: a("#p-" + n + " span"),
        seconds: a("#p-" + n + " b"),
      });
    this.paint();
  }
  zone;
  meters;
  score;
  coins;
  board;
  shield;
  hint;
  hintId = -1;
  ticket;
  punchUntil = 0;
  bonus;
  beatUntil = 0;
  streak;
  charge;
  arc = -1;
  announcement;
  expires = 0;
  station;
  stationUntil = 0;
  double;
  powers = [];
  dial(t, e) {
    const s = Math.round(720 * U(t)),
      o = e ? -s : s;
    if (o === this.arc) return;
    this.arc = o;
    const a = this.charge,
      n = -Math.PI / 2;
    (a.clearRect(0, 0, 240, 240),
      (a.lineWidth = 14),
      (a.lineCap = "round"),
      (a.strokeStyle = "#594d79"),
      a.beginPath(),
      a.arc(120, 120, 112, 0, 2 * Math.PI),
      a.stroke(),
      s !== 0 &&
        ((a.strokeStyle = e ? "#ffcf4e" : "#5cf7ff"),
        a.beginPath(),
        a.arc(120, 120, 112, n, n + (s * Math.PI) / 360),
        a.stroke()));
  }
  post(t, e = 1.34, s = "") {
    const o = this.announcement;
    ((o.innerHTML = `<div class="${s}">${t}</div>`),
      (o.hidden = !1),
      (this.expires = this.g.time + e));
  }
  cue(t) {
    const e = this.g;
    switch (t) {
      case "beat":
      case "skim":
        ((this.bonus.innerHTML = `<span class="beat">${t === "skim" ? "擦身" : "正拍"} <em>+${ao * e.multiplier}</em></span>`),
          (this.beatUntil = e.time + 0.78));
        break;
      case "coin":
        e.streak % 10 === 0 &&
          e.time > this.beatUntil &&
          (this.bonus.innerHTML = `<span>奖励 <em>+${10 * e.multiplier}</em></span>`);
        break;
      case "stamp":
        (this.ticket.replaceChildren(n3(e.stamp)),
          (this.ticket.hidden = !1),
          (this.punchUntil = e.time + 2.53));
        break;
      case "district":
        ((this.station.innerHTML =
          e.zone === 0
            ? `<div class="district loop"><span>${tt("tram")} 香港环线 · 旺角</span>绕港 ${Ie(e.distance)} 圈</div>`
            : `<div class="district"><span>${u3[e.zone]}</span>${Ft[e.zone]}</div>`),
          (this.station.hidden = !1),
          (this.stationUntil = e.time + (e.zone === 0 ? 2.45 : 2.12)));
        break;
      case "jet":
        this.post(
          this.winged ? ot("wing") + "小翼，起飞！" : ot("jet") + Xo.jet,
          1.17,
        );
        break;
      case "double":
      case "magnet":
      case "shoes":
      case "board":
        this.post(ot(t) + (t === "board" && e.jade ? "玉露飛餃" : Xo[t]), 1.17);
        break;
      case "break":
        this.post(ot("board") + "滑板帮你挡了一次！", 1.61);
        break;
      case "stumble":
        this.post(ot("jiaozi") + "车长追上来了！", 1.67, "warning");
        break;
      case "flower":
        this.post(ot(t) + Xo[t] + " +15");
        break;
      case "box":
        this.post(ot(t) + "宝箱 ×" + e.boxes);
        break;
      case "letter": {
        const s = e.daily + e.letters;
        this.post(
          ot("letter") +
            `<b class="word">${xe.slice(0, s)}<i>${xe.slice(s)}</i></b>` +
            (s === xe.length ? " +180" : ""),
          1.96,
        );
        break;
      }
    }
  }
  paint() {
    const t = this.g,
      e = Ie(t.distance);
    (u0(this.zone, e ? Ft[t.zone] + " · " + e + " 圈" : Ft[t.zone]),
      u0(this.meters, Math.floor(t.distance) + " m"),
      u0(this.score, Math.floor(t.score).toString().padStart(6, "0")),
      this.double.hidden !== (t.multiplier === 1) &&
        (this.double.hidden = t.multiplier === 1),
      this.coins.textContent !== "" + t.coins &&
        (u0(this.coins, "" + t.coins),
        this.coins.classList.toggle("pulse", t.coins % 2 !== 0)));
    const s = t.chain;
    (s >= 5 && u0(this.streak, "连收 ×" + s),
      this.streak.hidden !== s < 5 && (this.streak.hidden = s < 5));
    for (const h of this.powers) {
      const f = t.power[h.id];
      if ((h.root.hidden !== f <= 0 && (h.root.hidden = f <= 0), f <= 0))
        continue;
      const d = Math.round((100 * f) / Ze[h.id]);
      ((h.strip.style.transform = "scaleX(" + d * 0.01 + ")"),
        u0(h.seconds, "" + Math.ceil(f)));
    }
    const o = t.shield > 0,
      a = t.cooldown > 0,
      n = t.sky ? "sky" : o ? "on" : a ? "cool" : "ready";
    (this.board.dataset.state !== n &&
      ((this.board.dataset.state = n),
      this.board.setAttribute(
        "aria-label",
        o ? "滑板生效中" : a ? "滑板冷却中" : "使用滑板",
      )),
      this.board.disabled === t.boardReady &&
        (this.board.disabled = !t.boardReady));
    const r = o ? t.shield / 18 : a ? 1 - t.cooldown / t.coolingTime : 1;
    (this.dial(r, o),
      u0(
        this.shield,
        o || a
          ? Math.ceil(t.shield + t.cooldown) + "s"
          : this.root.dataset.controls === "touch"
            ? "点按"
            : "空格",
      ),
      !this.announcement.hidden &&
        this.expires < t.time &&
        (this.announcement.hidden = !0),
      !this.station.hidden &&
        this.stationUntil < t.time &&
        (this.station.hidden = !0),
      !this.ticket.hidden &&
        t.time >= this.punchUntil &&
        (this.ticket.hidden = !0));
    let l = -1;
    const c = t.distance;
    if (
      (this.novice &&
        (c > 34.41 && c < 44.78 && t.lane === 0 && !t.airborne && (l = 0),
        c > 66.36 && c < 77.93 && t.lane === 0 && !t.sliding && (l = 1),
        c > 85 && c < 108.16 && t.lane === 0 && (l = 2),
        c > 126 && c < 146 && t.lane === -1 && (l = 3),
        c > 239.94 &&
          c < 254 &&
          t.lane === 0 &&
          !t.airborne &&
          (l = t.power.shoes > 0 ? 4 : 0),
        t.sky &&
          c < 500 &&
          t.power.jet > 5.31 &&
          t.power.jet < 7.52 &&
          (l = 5)),
      l !== this.hintId &&
        ((this.hintId = l),
        (this.hint.hidden = l === -1),
        (this.hint.innerHTML = m3[l] ?? "")),
      l >= 0)
    ) {
      const h =
        (l === 0 && c >= 37.4) ||
        (l === 1 && c >= 70.18) ||
        (l === 4 && c >= 244.7);
      this.hint.classList.toggle("now", h);
    }
  }
}
const b3 = "" + new URL("title-CVcMYkEd.png", import.meta.url).href,
  ws = 1774,
  ki = 887,
  g3 =
    "M1073 107 L1100 107 1110 36 1089 28 1099 0H1219V117L1175 155 1137 157 1097 143 1073 125Z",
  y3 = "M592 103H722V185L683 198 653 228 634 210 592 185Z",
  w3 =
    "M1392 749L1434 738Q1451 731 1453 704H1466Q1469 732 1482 738L1519 750V822H1392Z",
  x3 =
    "M352 818L421 722 855 705 863 700 857 713 956 706 971 698 1428 677 1435 687 1376 806 965 861 548 887H481L505 845 352 847Z",
  Va = [
    "M522 264Q517 248 503 228Q488 179 535 162L558 157Q554 169 563 180Q579 214 533 250Z",
    "M522 264Q547 209 593 220Q620 226 633 250Q620 250 604 267Q591 285 549 270Z",
    "M522 264Q551 262 577 283Q599 302 585 327L579 348Q570 337 546 332Q516 321 522 264",
    "M522 264Q528 307 502 324Q494 330 475 330L452 339Q441 308 459 284Q473 264 522 264",
    "M522 264Q477 280 452 266Q443 261 434 246Q428 235 413 232Q458 185 497 224Z",
  ];
function Le(i, t) {
  const e = document.createElement("span");
  return ((e.className = t), i.append(e), e);
}
function So(i, [t, e, s, o]) {
  ((i.style.left = (t / ws) * 100 + "%"),
    (i.style.top = (e / ki) * 100 + "%"),
    (i.style.width = (s / ws) * 100 + "%"),
    (i.style.height = (o / ki) * 100 + "%"));
}
function Vs(i, t, e) {
  const s = document.createElement("canvas");
  ((s.width = e[2]),
    (s.height = e[3]),
    (s.className = t),
    i.append(s),
    So(s, e));
  const o = s.getContext("2d");
  return (o.translate(-e[0], -e[1]), o);
}
function Ye(i, t, e, s, o) {
  const a = Le(i, "foil-star");
  (So(a, [t - s / 2, e - s / 2, s, s]), (a.style.animationDelay = o + "s"));
}
function k3(i, t) {
  const e = Le(t, "sign-night"),
    s = Le(t, "sign-plate"),
    o = Vs(s, "sign-type", [0, 0, ws, ki]);
  o.drawImage(i, 0, 0);
  function a(m, v, g, y, x = !1) {
    const S = new Path2D(y);
    ((o.globalCompositeOperation = x ? "source-over" : "destination-out"),
      (o.fillStyle = x ? "#180529" : "#000"),
      o.fill(S));
    const M = Vs(m, v, g);
    return (M.clip(S), M.drawImage(i, 0, 0), M.canvas);
  }
  a(e, "sign-moon", [1072, 0, 149, 159], g3);
  const n = [
    [
      [702, 224, 23],
      [770, 190, 33],
      [830, 237, 5],
      [957, 225, 24],
      [1090, 240, 8],
      [1269, 143, 26],
      [1277, 97, 14],
      [1361, 207, 6],
    ],
    [
      [713, 255, 11],
      [770, 226, 34],
      [846, 212, 5],
      [962, 205, 32],
      [1044, 225, 6],
      [1149, 199, 25],
      [1272, 173, 23],
      [1332, 235, 6],
    ],
    [
      [770, 242, 33],
      [833, 257, 6],
      [960, 253, 31],
      [1018, 241, 8],
      [1065, 228, 5],
      [1128, 216, 5],
      [1161, 224, 13],
      [1271, 107, 23],
      [1273, 249, 22],
    ],
  ];
  for (let m = 0; m < n.length; m++) {
    const v = Vs(s, "sign-windows", [690, 88, 695, 179]);
    ((v.canvas.style.animationDelay = -m * 1.89 + "s"),
      (v.shadowColor = "#ff953c"),
      (v.shadowBlur = 9),
      (v.fillStyle = m === 2 ? "#fff9d1" : "#ffdd93"));
    for (const [g, y, x] of n[m]) v.fillRect(g, y, x, 4);
  }
  const r = Le(t, "sign-scroll");
  (a(r, "sign-english", [351, 674, 1088, 213], x3), Ye(r, 1343, 711, 51, 1.19));
  const l = Le(t, "sign-bloom"),
    c = [403, 147, 245, 219];
  for (let m = 0; m < Va.length; m++) {
    const v = a(l, "sign-petal", c, Va[m], !0);
    v.style.animationDelay = -(m * 0.49) + "s";
  }
  const h = Le(l, "sign-pollen");
  So(h, [517, 257, 12, 12]);
  const f = Le(t, "sign-charms");
  (a(f, "sign-star north", [591, 103, 132, 126], y3),
    a(f, "sign-star south", [1391, 701, 128, 122], w3),
    (o.globalCompositeOperation = "source-over"),
    (o.strokeStyle = "#ec0d97"),
    (o.lineWidth = 8),
    o.stroke(new Path2D("M1440 718 Q1461 728 1486 730")),
    Ye(f, 655, 164, 93, 0.18),
    Ye(f, 1455, 758, 92, 1.34),
    Ye(s, 894, 108, 72, 0.61),
    Ye(s, 310, 605, 83, 2.36),
    Ye(s, 764, 417, 62, 2.78),
    Ye(s, 1317, 546, 91, 3.19),
    Ye(s, 1671, 333, 64, 3.53));
  const d = Vs(s, "sign-foil", [0, 264, ws, 466]),
    u = o.getImageData(0, 264, ws, 466),
    p = u.data;
  for (let m = 0; m < p.length; m += 4) {
    const v = p[m],
      g = p[m + 1],
      y = p[m + 2];
    ((p[m + 3] *=
      U((v - 128) / 100) * U((g - 19) / 104) * U((v - y + 48) / 90)),
      (p[m] = 255),
      (p[m + 1] = 252),
      (p[m + 2] = 225));
  }
  d.putImageData(u, 0, 0);
}
class M3 {
  scene = document.createElement("span");
  swivel = Le(this.scene, "sign-swivel");
  plate = Le(this.swivel, "sign-idle");
  still = matchMedia("(prefers-reduced-motion:reduce)");
  sign;
  burst;
  resize;
  ready;
  constructor(t) {
    this.resize = new ResizeObserver(t);
    const e = new Image();
    ((e.src = b3),
      (e.alt = ""),
      (this.scene.className = "sign-scene"),
      this.scene.setAttribute("aria-hidden", "true"),
      this.scene.append(e),
      (this.ready = e.decode().then(() => k3(e, this.plate))));
  }
  mount(t) {
    (this.resize.disconnect(),
      (this.sign = t),
      (this.swivel.style.transform = ""),
      t.append(this.scene),
      this.resize.observe(t));
  }
  hide() {
    if (this.sign) {
      (this.resize.disconnect(), (this.sign = void 0), this.burst?.cancel());
      for (const t of this.plate.querySelectorAll(".sign-leaf")) t.remove();
    }
  }
  follow(t, e) {
    !this.sign ||
      this.still.matches ||
      (this.swivel.style.transform = `rotateY(${t * 5.4}deg) rotateX(${-e * 4.9}deg)`);
  }
  touch(t, e) {
    const s = this.sign;
    if (!s || this.still.matches || this.burst?.playState === "running")
      return !1;
    const o = s.getBoundingClientRect(),
      a = (t * innerWidth - o.left) / o.width,
      n = (e * innerHeight - o.top) / o.height;
    if (a < 0 || a > 1 || n < 0.04 || n > 0.96) return !1;
    this.burst = this.swivel.animate(
      [
        { scale: "1", rotate: "0deg" },
        { scale: ".961", rotate: "-1.4deg", offset: 0.12 },
        { scale: "1.043", rotate: "1.55deg", offset: 0.37 },
        { scale: ".993", rotate: "-.4deg", offset: 0.71 },
        { scale: "1", rotate: "0deg" },
      ],
      { duration: 860, easing: "ease-out" },
    );
    for (let r = 0; r < 9; r++) {
      const l = r === 0,
        c = Le(this.plate, l ? "sign-leaf sign-wish" : "sign-leaf"),
        h = l ? 76 : 27 + 7 * (r % 3);
      So(c, [523 - h / 2, 260 - h / 2, h, l ? h : h * 0.74]);
      const f = l ? 36 : 8 + r * 5.4,
        d = l ? -11 : 4 - (r % 4) * 2.7,
        u = l ? 12 : 11 + 2.6 * (r % 5),
        p = Array.from({ length: 17 }, (v, g) => {
          const y = g / 16,
            x = d * y - 4 * y * (1 - y) * u,
            S = y * (l ? 191 : 240 + r * 77),
            M = 0.16 + 1.03 * Math.sin(Math.PI * y) ** 0.58;
          return {
            opacity: U(7 * y) * U(3.2 - 3.2 * y),
            transform: `translate(${f * y}cqw,${x}cqw) rotate(${S}deg) scale(${M})`,
          };
        }),
        m = c.animate(p, {
          duration: l ? 975 : 1175 + r * 55,
          delay: 86 + r * 32,
          easing: "cubic-bezier(.26,.54,.34,.98)",
        });
      m.onfinish = () => c.remove();
    }
    return !0;
  }
}
function S3(i) {
  return Fe("mute", i ? "sound" : "mute", i ? "静音" : "打开声音");
}
function rn(i) {
  return `<span class="money" aria-label="星币 ${i.balance}">${ot("coin")}<b>${dt(i.balance)}</b></span>`;
}
function Fi(i) {
  return `<i aria-hidden="true" class="avatar" style="background-position:${i * 100}% 50%"></i>`;
}
function P3(i) {
  return `<button class="me" data-do="stats" aria-label="大王的夜跑记录">
    ${Fi(i.look)}<span><b>大王 <em>Melody</em></b>
    <small>${ot("trophy")}${dt(i.best)}</small></span>
  </button>`;
}
function A3(i) {
  return `<div class="tools">${rn(i)}${S3(i.sound)}${Fe("settings", "settings", "设置")}</div>`;
}
function L3(i) {
  const t = i.letters === xe.length;
  return `<header>${P3(i)}${A3(i)}</header>
  <main class="start">
    <div class="logo" role="img" aria-label="霓虹夜跑 · Midnight Melody"></div>
    ${Ne("start", "开始夜跑")}
  </main>
  <footer class="dock">
    <button data-do="look">${ot("look")}<span>衣橱</span></button>
    <button data-do="board">${ot("board")}<span>滑板</span></button>
    <button data-do="flight">${ot(i.flight === 0 ? "wing" : "jet")}<span>飞行</span></button>
    <button data-do="daily">${ot("letter")}<span>每日集字</span><b class="badge ${t ? "clear" : ""}">${t ? tt("done") : i.letters + "/6"}</b></button>
  </footer>
  <div class="how">${Fe("help", "help", "玩法说明")}</div>`;
}
function ln(i, t) {
  return t === "flight"
    ? i
      ? tt("back") + "看全貌"
      : tt("play") + "试飞"
    : t === "board"
      ? i
        ? tt("back") + "看板面"
        : tt("play") + "试滑"
      : i
        ? tt("pause") + "站好"
        : tt("play") + "试跑";
}
function Wi(i) {
  return i ? tt("full") + "全身" : tt("detail") + "特写";
}
function cn(i, t) {
  return tt("heart") + (t ? "放下" : i ? "献花" : "互动");
}
function Qa(i, t, e, s) {
  return `<header class="finder-top">
      <button class="toMenu" data-do="close">${tt("back")}衣橱</button>
      <div class="stocks" aria-label="拍摄场景">
        <button data-do="soft" aria-pressed="${i}">柔光</button>
        <button data-do="street" aria-pressed="${!i}">旺角</button>
      </div>
      ${Fe("turn", "turn", "旋转")}
    </header>
    <div class="finder" aria-hidden="true"><i></i></div>
    <footer class="shutter">
      <button class="turn" data-do="detail" aria-pressed="${t}" title="特写时上下拖动查看细节">${Wi(t)}</button>
      <button class="snap" data-do="snap" title="保存 1600 × 2000 PNG">${tt("camera")}拍照保存</button>
      <button class="turn" data-do="pose" aria-pressed="${s}">${cn(e, s)}</button>
    </footer>`;
}
const z3 = [
    { name: "月白小翼", paint: 4683897, strip: 11336169 },
    { name: "星際引擎", paint: 2511999, strip: 9494271 },
  ],
  j3 = {
    look: ["可可针织衫 · 奶杏双层长裙", "手持蓝玫瑰 · 刺绣牛仔裤"],
    board: [
      "螺钿银燕 · 冰蓝尾焰",
      "绛红鎏金 · 紫荆花雨",
      "墨玉金箔 · 斗鱼伴游",
      "玉焰双喷 · 破风冲刺",
    ],
    flight: ["遇见小守宫，骑上它飞过维港", "拾取喷气背包，双引擎升空"],
  };
function T3(i, t) {
  return i === "look"
    ? Fi(t)
    : i === "flight"
      ? ot(t === 0 ? "wing" : "jet")
      : t === ze
        ? '<i class="deck-pic jade"></i>'
        : `<i class="deck-pic" style="background-position:${t * 50}% 50%"></i>`;
}
function Jo(i, t, e, s, o) {
  const a = t === "look",
    n = i.owned[t].includes(e),
    r = e === i[t],
    l = t === "flight",
    c = t === "board" && e === ze,
    h = ks[t][e],
    f = a ? m1 : l ? z3 : bo,
    d = a
      ? `<button class="turn" data-do="photo">${tt("camera")}拍照</button>`
      : rn(i);
  return `<header><div class="subnav">${Fe("close", "back", "返回街头")}<h1>${a ? "大王的衣橱" : l ? "飞行伙伴" : "滑板工房"}</h1></div>${d}</header>
    <div class="preview-tools">
      ${a ? `<button class="turn" data-do="detail" aria-pressed="${o}" title="特写时上下拖动查看细节">${Wi(o)}</button>` : ""}
      <button class="turn" data-do="turn">${tt("turn")}旋转</button>
      <button class="turn" data-do="trial" aria-pressed="${s}">${ln(s, t)}</button>
    </div>
    <section class="showcase">
      <h2><span class="gold-type">${f[e].name}</span><i class="foil-star" aria-hidden="true"></i></h2><p>${c ? '<b class="legend">典藏</b>' : ""}${j3[t][e]}</p>
      <div class="swatches">${f
        .map((u, p) => {
          const { paint: m, strip: v } = u,
            g = T3(t, p);
          return `<button type="button" data-do="sample" data-id="${p}" aria-label="${u.name}" aria-pressed="${p === e}" style="--a:#${m.toString(16).padStart(6, "0")};--b:#${v.toString(16).padStart(6, "0")}">
          ${g}<span></span>${i[t] === p ? tt("done") : i.owned[t].includes(p) ? "" : tt("lock")}
        </button>`;
        })
        .join("")}</div>
      ${r ? `<button class="cta equipped" data-do="close"><span>${tt("done")}${a ? "已穿上" : "已装备"}</span></button>` : n ? Ne("buy", a ? "穿上这套" : l ? "选用飞行伙伴" : "装备滑板", "done") : `<button class="cta ${h > i.balance ? "short" : ""}" data-do="buy"><span>${ot("coin")}${h}<strong role="status">解锁并${a ? "穿上" : "装备"}</strong></span></button>`}
      ${c && !n ? '<button class="borrow" data-do="borrow">免费上路试滑 · 18 秒 ' + tt("arrow") + "</button>" : ""}
    </section>`;
}
function C3(i) {
  const t = i.letters === xe.length;
  return `<div class="envelope">${ot("letter")}</div>
    <h2>${t ? "集齐啦！" : "每日集字"}</h2>
    <div class="letters">${[...xe].map((e, s) => `<b class="${i.letters > s ? "on" : i.letters === s ? "next" : ""}">${e}</b>`).join("")}</div>
    <p>${t ? "今天的奖励已放进钱包。" : "沿路拾取金色字母，拼出大王的英文名。"}</p>
    <div class="prize">${t ? "已获得" : "集齐奖励"} ${ot("coin")} <b>+${Ai}</b></div>
    <small>每天 00:00 更新，可分多局完成</small>
    ${Ne(t ? "close" : "start", t ? "回到街头" : "去集字")}`;
}
function I3(i) {
  return `${Fi(i.look)}
    <h2>大王 <em>Melody</em></h2>
    <div class="best">${ot("trophy")}<div>最高分<b>${dt(i.best)}</b></div></div>
    <div class="lifetime">
      <label>最远距离<b>${dt(i.longest)} m</b></label>
      ${i.bestLaps ? `<label>单局绕港纪录<b>${dt(i.bestLaps)} 圈</b></label>` : ""}
      <label>累计夜跑<b>${dt(i.races)} 次</b></label>
      <label>收集洋紫荆<b>${dt(i.flowers)} 朵</b></label>
    </div>
    ${i.lastRide ? `<div class="trip"><button data-do="trip">${tt("tram")}${i.lastRide.lapLength === yt ? "上趟环线票" : "上趟旧线票"} · ${dt(i.lastRide.meters)} m ${tt("arrow")}</button></div>` : ""}
    ${r3(i)}
    ${Ne("start", "开始夜跑")}`;
}
function Za(i, t, e = !0) {
  return `<div class="curtain"><section class="panel ${i}" role="dialog" aria-modal="true">
    ${e ? Fe("close", "close", "关闭") : ""}${t}
  </section></div>`;
}
function hn(i, t, e) {
  return e
    ? i.quality === "auto"
      ? "当前画质：" + t + " · 根据帧率自动调整"
      : "进度保存在此浏览器"
    : "浏览器未允许本地保存，进度仅本次有效。";
}
function R3(i, t, e) {
  const s = (a, n) =>
      `<label class="slide"><span>${n}</span><input min="0" max="100" value="${i[a]}" data-level="${a}" type="range" style="--amount:${i[a]}%"><output>${i[a]}</output></label>`,
    o = (a, n, r) =>
      `<button class="row" data-do="${a}" role="switch" aria-checked="${r}"><span>${n}</span><i></i></button>`;
  return `<h2>设置</h2>
  ${o("mute", "游戏声音", i.sound)}
  ${s("music", "音乐")}${s("effects", "音效")}
  <hr>
  <div class="row"><span>画质</span>
    <div class="segmented">${["auto", "high", "medium"].map((a, n) => `<button data-do="quality" data-quality="${a}" aria-pressed="${i.quality === a}">${["自动", "高", "中"][n]}</button>`).join("")}</div>
  </div>
  ${o("fps", "显示帧率", i.showFps)}
  <button class="row" data-do="help"><span>玩法说明</span>${tt("arrow")}</button>
  <small>${hn(i, t, e)}</small>`;
}
const $3 = [
  ["board", "悬浮滑板", "抵挡一次碰撞"],
  ["magnet", "磁铁", "吸取三轨星币"],
  ["shoes", "超级跑鞋", "跳上车顶，越过的士"],
  ["jet", "喷气背包", "飞上高空收星币"],
  ["double", "双倍积分", "得分翻倍，里程照常计算"],
  ["box", "神秘宝箱", "结算时开出至多 128 星币"],
  ["flower", "洋紫荆", "每朵换 15 星币"],
  ["letter", "每日集字", "集齐 MELODY 得 180 星币"],
];
function E3(i) {
  return `<h2>怎么玩</h2>
  <div class="instructions">${[
    ["变道", "左右滑", tt("across"), "← →", "A / D"],
    ["跳跃", "向上滑", tt("arrow"), "↑", "W"],
    ["翻滚 / 空中急坠", "向下滑", tt("arrow"), "↓", "S"],
    ["使用滑板", "点左下角滑板", ot("board"), "空格", ""],
    ["暂停", "点左上角", tt("pause"), "Esc", "P"],
  ]
    .map(
      ([e, s, o, a, n]) => `<div><span>${e}</span>
      <b>${s}<i>${o}</i></b>
      <kbd>${a}</kbd>${n ? `<em>${n}</em>` : ""}</div>`,
    )
    .join("")}</div>
  <div class="rule">${ot("jiaozi")}<p>擦碰后，饺子车长会追来。躲开几秒就能甩掉他，被追时再撞一次就结束啦。</p></div>
  <p class="timing">在跳跃最高点或翻滚中段过栏，或在车头前一瞬变道，每次 +${ao} 分。</p>
  <div class="catalog">${$3.map(([e, s, o]) => `<div>${ot(i && e === "jet" ? "wing" : e)}<span><b>${i && e === "jet" ? "守宫坐骑" : s}</b>${o}</span></div>`).join("")}</div>`;
}
function q3(i) {
  const t = Math.floor(i.distance),
    e = Ie(t),
    s = l1(t),
    { next: o, ahead: a } = hl(t);
  return `<h2>暂停</h2>
    <div class="stop-map">
      <div class="line-name"><b>${tt("tram")}${dt(t)} m</b>
        <span>${e ? "已绕港 " + dt(e) + " 圈" : "香港环线 · " + dt(yt) + " m"}</span>
      </div>
      <div class="stop-list" style="--travel:${s * 100}%">
        ${Ii.map((n) => `<i aria-hidden="true" style="left:${(n.at / yt) * 100}%" class="${n.at / yt <= s ? "passed" : ""}"></i>`).join("")}
        ${[...Ft, Ft[0]].map((n, r) => `<span class="${r <= s * Ft.length ? "passed" : ""}">${n}</span>`).join("")}
      </div>
      <div class="next-view">
        <span>${o ? (a ? "下一处" : "途经") : "回到起点"}<b>${o?.name ?? Ft[0]}</b></span>
        ${a ? `<strong>${a} m</strong>` : ""}
      </div>
    </div>
    <div class="rest-tools">${Fe("help", "help", "玩法说明")}${Fe("settings", "settings", "设置")}</div>
    ${Ne("resume", "继续夜跑", "play")}
    <button class="text-btn" data-do="exit">结束本局</button>`;
}
function O3(i) {
  return `<h2>结束这趟夜跑？</h2>
    <p>${Ie(i.distance) ? go(i.distance) + "，" : ""}已跑过 ${dt(i.distance)} 米。分数和收集奖励都会保留。</p>
    ${Ne("resume", "继续夜跑", "play")}
    <button class="text-btn" data-do="settle">结算并离开</button>`;
}
function D3(i, t, e) {
  const {
      meters: s,
      boxes: o,
      flowers: a,
      coins: n,
      score: r,
      newBest: l,
      bonus: c,
      complete: h,
      tickets: f,
    } = t,
    d = [
      e.bestStreak >= 5 ? "最长连收 ×" + e.bestStreak : "",
      e.beats ? "正拍 ×" + e.beats : "",
      e.skims ? "擦身 ×" + e.skims : "",
    ].filter(Boolean);
  return (
    (!l || !d.length) && d.unshift("最高分 " + dt(i.best)),
    `<header><button class="toMenu" data-do="home">${tt("back")}街头</button><span class="money">${ot("coin")}${dt(i.balance)}</span></header>
    <section class="results">
      <div class="result-emblem ${l ? "record" : ""}">${ot(l ? "trophy" : "jiaozi")}<span>${l ? "新纪录！" : "本次得分"}</span><i class="foil-star" aria-hidden="true"></i></div>
      <strong class="gold-type" data-count="${r}">${dt(r)}</strong>
      <p>${d.map((u) => "<span>" + u + "</span>").join("")}</p>
      <div class="receipt">
        <span>${tt("pin")}${dt(s)} <em>m</em></span>
        <span>${ot("coin")}+${dt(n + c)}</span>
      </div>
      <div class="trip"><button data-do="trip" class="${Ie(s) ? "stamped" : ""}" aria-label="${go(s)}，查看本趟环线票">
        ${tt("tram")}${go(s)}${tt("arrow")}
      </button></div>
      ${
        e.letters || a || o.length
          ? `<div class="rewards">
        ${e.letters ? `<span>${ot("letter")}${h ? "+" + Ai : i.letters + "/6"}</span>` : ""}
        ${a ? `<span>${ot("flower")}+${a * 15}</span>` : ""}
        ${o.length ? `<button data-do="prizes" aria-label="查看宝箱奖励">${ot("box")}×${o.length}${tt("arrow")}</button>` : ""}
      </div>`
          : ""
      }
      ${f.length ? `<div class="souvenirs">${Kt.map((u, p) => (f.includes(u) ? `<button data-do="ticket" data-index="${p}">${u} m 纪念票 ${tt("arrow")}</button>` : "")).join("")}</div>` : ""}
      ${Ne("start", "再跑一次", "reset")}
    </section>`
  );
}
function H3(i) {
  const t = new Map();
  for (const o of i.boxes) t.set(o, (t.get(o) ?? 0) + 1);
  const e = [...t].sort(([o], [a]) => a - o),
    s = Array.from({ length: 11 }, (o, a) => {
      const n = Math.PI * (0.054 + a * 0.089),
        r = 6.73 + (a % 3) * 0.73;
      return `<b style="--x:${(Math.cos(n) * r).toFixed(2)}rem;--y:${(-Math.sin(n) * r).toFixed(2)}rem;--lag:${0.33 + (a % 4) * 0.032}s">${ot("coin")}</b>`;
    }).join("");
  return `<div class="unbox">${ot("box")}${s}</div>
    <h2>${t.has(128) ? "开出大奖啦！" : "神秘宝箱 × " + i.boxes.length}</h2>
    <div class="jackpot">${ot("coin")} +${dt(i.boxes.reduce((o, a) => o + a, 0))}</div>
    ${i.boxes.length > 1 ? `<div class="stacks">${e.map(([o, a]) => `<span>${o} <em>× ${a}</em></span>`).join("")}</div>` : ""}
    <p>星币已放入钱包</p>${Ne("close", "收下", "done")}`;
}
const F3 = (i) => i === "look" || i === "board" || i === "flight";
class W3 {
  constructor(t, e, s, o, a, n, r) {
    ((this.root = t),
      (this.run = s),
      (this.view = o),
      (this.profile = a),
      (this.sound = n),
      (this.display = r),
      (this.marquee = new M3(() => o.frameMenu())),
      (this.receiptSize = new ResizeObserver(() => {
        const h = t.querySelector("header"),
          f = t.querySelector(".results");
        h && f && o.frameResult(h.offsetTop + h.offsetHeight, f.offsetTop);
      })),
      (this.fps.className = "meter"),
      (this.status.className = "toast"),
      (this.fps.hidden = this.status.hidden = !0),
      document.body.append(this.fps, this.status),
      e3(t, (h) => {
        (h.blur(), this.action(h.dataset.do, h));
      }),
      t.addEventListener("input", (h) => {
        const f = h.target;
        if (!(f instanceof HTMLInputElement)) return;
        const d = f.dataset.level;
        ((a.data[d] = f.valueAsNumber),
          f.style.setProperty("--amount", f.value + "%"),
          (f.nextElementSibling.textContent = f.value));
      }),
      t.addEventListener("change", (h) => {
        (a.save(), h.target.dataset.level === "effects" && n.ui("tap"));
      }),
      t3(e, t, {
        primary: () => {
          (this.current === "photo" && this.takePhoto(),
            !this.current &&
              (s.mode === "menu" || s.mode === "result"
                ? this.start()
                : s.paused && this.pause()));
        },
        move: (h) => {
          if (this.current === "photo") {
            ((h === "left" || h === "right") &&
              (o.turn += ((h === "left" ? -1 : 1) * Math.PI) / 8),
              h === "board" && this.takePhoto());
            return;
          }
          if (this.current) {
            if (o.preview && (h === "left" || h === "right")) {
              const f = ks[o.preview].length;
              (this.preview(
                o.preview,
                (this.selection + (h === "left" ? f - 1 : 1)) % f,
              ),
                this.choiceSound(),
                (this.page = ""));
            }
          } else s.action(h);
        },
        pause: () => (this.current ? this.action("close") : this.pause()),
        inactive: () => {
          s.playing && !s.paused && this.pause();
        },
        turn: (h, f) => (o.preview ? (o.rotateLook(h, f), !0) : !1),
        detail: (h) => {
          o.preview === "look" && h !== o.detail && this.action("detail");
        },
        hover: (h, f) => {
          (o.studio.active || o.hero.gaze(h, f), this.marquee.follow(h, f));
        },
        tap: (h, f) => {
          if (s.mode === "result" && !this.current) {
            o.chaser.touched(h, f, o.camera) && s.salute() && n.ui("postmark");
            return;
          }
          if (
            s.mode !== "menu" ||
            o.hero.trial ||
            (this.current && o.preview !== "look")
          )
            return;
          if (!this.current && this.marquee.touch(h, f)) {
            n.ui("starlight");
            return;
          }
          const d = o.hero.touchedRose(h, f, o.camera),
            u =
              f > 0.076 &&
              f < 0.9 &&
              Math.abs(
                h -
                  (innerWidth > innerHeight && !o.studio.active ? 0.667 : 0.5),
              ) < 0.21;
          (d || u) && o.hero.hello(d) && n.ui(d ? "rose" : "wave");
        },
      }),
      this.equip());
    const c = a.data;
    t.innerHTML =
      "<div inert>" +
      Jo(c, "look", c.look, !1, !1) +
      Jo(c, "board", c.board, !1, !1) +
      Qa(!0, !1, c.look === 1, !1) +
      "</div>";
  }
  marquee;
  stack = [];
  page = "";
  selection = 0;
  borrowed = !1;
  souvenir = 0;
  postcard = !1;
  hud;
  settled;
  fps = document.createElement("output");
  status = document.createElement("output");
  hide = 0;
  shooting = !1;
  count;
  receiptSize;
  get current() {
    return this.stack.at(-1);
  }
  get printing() {
    return this.page === "ticket";
  }
  equip() {
    const {
      view: t,
      profile: { data: e },
    } = this;
    ((t.preview = void 0),
      t.frameLook(!1),
      (t.hero.trial = !1),
      t.gear.select(e.board),
      (t.gear.flight = e.flight),
      t.hero.change(e.look),
      (t.turn = t.turn % (2 * Math.PI)),
      Math.abs(t.turn) > Math.PI &&
        (t.turn -= Math.sign(t.turn) * 2 * Math.PI));
  }
  preview(t, e) {
    ((this.selection = e),
      (this.view.preview = t),
      t === "look"
        ? this.view.hero.change(e)
        : t === "flight"
          ? ((this.view.gear.flight = e),
            this.view.hero.trial && (this.view.turn = e === 0 ? -0.897 : 2.631))
          : this.view.gear.select(e));
  }
  choiceSound() {
    const t = this.view.preview;
    this.view.hero.trial && (t === "board" || t === "flight")
      ? this.sound.audition(t, this.selection)
      : this.sound.ui("tap");
  }
  boardIcon() {
    const t = this.borrowed ? ze : this.profile.data.board;
    ((this.root.dataset.jade = String(t === ze)),
      this.root.style.setProperty(
        "--equipped",
        t === ze ? "0%" : t * 50 + "%",
      ));
  }
  start(t = !1) {
    (this.equip(),
      (this.borrowed = t),
      t && this.view.gear.select(ze),
      this.profile.refreshDate(),
      (this.settled = void 0),
      (this.stack.length = 0));
    const { letters: e, longest: s, races: o } = this.profile.data;
    (this.run.reset("intro", e, Wn(s, o)),
      (this.run.jade = this.view.gear.legendary),
      t && this.run.action("board"),
      (this.status.hidden = !0));
  }
  home() {
    ((this.borrowed = !1),
      this.equip(),
      (this.stack.length = 0),
      this.profile.refreshDate(),
      this.run.reset("menu"),
      this.view.hero.gaze(0, 0));
  }
  pause() {
    const t = this.run;
    t.playing &&
      (t.togglePause(), this.sound.ui(t.paused ? "pause" : "resume"));
  }
  action(t, e) {
    const { run: s, sound: o, profile: a, view: n } = this,
      r = a.data;
    t !== "settle" && (this.status.hidden = !0);
    let l = "tap";
    switch (t) {
      case "close":
        (this.current === "photo"
          ? (n.studio.active = !1)
          : n.preview && this.equip(),
          this.stack.pop(),
          o.ui("back"));
        return;
      case "start":
        this.start();
        return;
      case "borrow":
        this.start(!0);
        return;
      case "home":
        (this.home(), (l = "back"));
        break;
      case "pause":
      case "resume":
        ((this.stack.length = 0), this.pause());
        return;
      case "ride":
        s.action("board");
        return;
      case "settle": {
        const c = a.finish(s);
        (this.home(),
          this.notify(
            c.tickets.length
              ? "新纪念票已放入左上角的夜跑记录"
              : "已保存本局进度  ·  星币 +" + (c.coins + c.bonus),
          ),
          (l = "pay"));
        break;
      }
      case "mute":
        if (this.sound.status !== "ready") {
          this.sound.status === "retry" && this.retrySound();
          return;
        }
        if (
          ((r.sound = !r.sound),
          a.save(),
          o.awaken(),
          this.current === "settings")
        ) {
          (e.setAttribute("aria-checked", String(r.sound)), o.ui("tap"));
          return;
        }
        break;
      case "fps":
        ((r.showFps = !r.showFps),
          a.save(),
          e.setAttribute("aria-checked", String(r.showFps)),
          o.ui("tap"));
        return;
      case "quality":
        ((r.quality = e.dataset.quality),
          a.save(),
          this.display.select(r.quality),
          this.root
            .querySelectorAll("[data-quality]")
            .forEach((c) =>
              c.setAttribute(
                "aria-pressed",
                String(c.dataset.quality === r.quality),
              ),
            ),
          (this.root.querySelector(".settings small").textContent = hn(
            r,
            this.display.levelName,
            a.persistent,
          )),
          o.ui("tap"));
        return;
      case "trip": {
        if (!r.lastRide) return;
        ((this.souvenir = r.lastRide),
          (this.postcard =
            this.root.dataset.controls === "touch" && innerHeight > innerWidth),
          this.stack.push("ticket"));
        break;
      }
      case "postcard":
      case "pass":
        if (this.postcard === (t === "postcard")) return;
        this.postcard = t === "postcard";
        break;
      case "ticket": {
        const c = Number(e.dataset.index);
        if (!Kt[c] || r.longest < Kt[c]) return;
        ((this.souvenir = c), (this.postcard = !1), this.stack.push(t));
        break;
      }
      case "keep":
        (p3(this.root.querySelector(".keepsake"), this.souvenir), o.ui("pay"));
        return;
      case "stats":
      case "daily":
      case "settings":
      case "help":
      case "exit":
      case "prizes":
        (t === "daily" && a.refreshDate(),
          t === "prizes" && (l = "prize"),
          this.stack.push(t));
        break;
      case "look":
      case "board":
      case "flight":
        (this.preview(t, r[t]), this.stack.push(t));
        break;
      case "photo":
        ((n.studio.active = !0),
          (n.hero.trial = !1),
          n.hero.gaze(0, 0),
          (n.turn += Math.atan2(-Math.sin(n.turn), Math.cos(n.turn))),
          this.stack.push("photo"));
        break;
      case "soft":
      case "street":
        n.studio.silk = t === "soft";
        break;
      case "pose": {
        const c = n.hero.pose();
        ((e.innerHTML = cn(n.hero.denim, c)),
          e.setAttribute("aria-pressed", String(c)),
          o.ui(c ? (n.hero.denim ? "rose" : "wave") : "back"));
        return;
      }
      case "snap":
        this.takePhoto();
        return;
      case "detail": {
        const c = !n.detail;
        (n.frameLook(c),
          c &&
            n.hero.trial &&
            ((n.hero.trial = !1),
            (n.turn += Math.atan2(-Math.sin(n.turn), Math.cos(n.turn)))),
          this.updateTools(),
          o.ui(c ? "tap" : "back"));
        return;
      }
      case "trial": {
        const c = (n.hero.trial = !n.hero.trial);
        c && n.frameLook(!1);
        const h = n.preview === "board",
          f =
            n.preview === "flight"
              ? n.gear.winged
                ? -0.897
                : 2.631
              : h
                ? -0.481
                : -0.966,
          u = (c ? f : 0) - n.turn;
        ((n.turn += Math.atan2(Math.sin(u), Math.cos(u))),
          (n.hero.wave = 0),
          this.updateTools(),
          c && (h || n.preview === "flight")
            ? this.choiceSound()
            : o.ui(c ? "equip" : "back"));
        return;
      }
      case "turn":
        ((n.turn += Math.PI * 0.5), o.ui("tap"));
        return;
      case "sample":
        (this.preview(n.preview, Number(e.dataset.id)),
          this.choiceSound(),
          (this.page = ""));
        return;
      case "buy": {
        const c = n.preview,
          h = this.selection,
          f = r.owned[c].includes(h);
        if (!a.select(c, h)) {
          (o.ui("locked"),
            (this.root.querySelector(".cta strong").textContent =
              "还差 " + (ks[c][h] - r.balance) + " 枚"));
          return;
        }
        ((l = f ? "equip" : "pay"),
          c === "look" && !n.hero.trial && n.hero.hello());
        break;
      }
    }
    (o.ui(l), (this.page = ""));
  }
  async retrySound() {
    const t = this.sound.load();
    (this.showSoundIssue(), await t);
    const e = this.sound.status === "ready";
    (e &&
      ((this.profile.data.sound = !0),
      this.profile.save(),
      this.sound.awaken(),
      this.sound.ui("tap")),
      this.root.querySelector("[data-do=mute]") &&
        ((this.page = ""),
        this.notify(e ? "声音已恢复" : "声音还没连上，稍后再试")));
  }
  showSoundIssue() {
    const t = this.sound.status;
    if (t === "ready") return;
    const e = this.root.querySelector("[data-do=mute]");
    if (!e) return;
    const s =
      t === "loading"
        ? "正在加载声音"
        : t === "retry"
          ? "重新加载声音"
          : "浏览器不支持声音";
    ((e.disabled = t !== "retry"),
      e.getAttribute("role") === "switch"
        ? (e.setAttribute("aria-checked", "false"),
          (e.querySelector("span").textContent = s))
        : ((e.innerHTML = tt("mute")),
          e.setAttribute("aria-label", s),
          (e.title = s)));
  }
  async takePhoto() {
    if (this.shooting || this.current !== "photo") return;
    this.shooting = !0;
    const { root: t, view: e } = this,
      s = t.querySelector(".snap"),
      o =
        "大王 · " +
        m1[this.selection].name +
        " · " +
        (e.studio.silk ? "柔光" : "旺角") +
        ".png";
    ((s.disabled = !0),
      this.sound.ui("shutter"),
      matchMedia("(prefers-reduced-motion:reduce)").matches ||
        t
          .querySelector(".finder i")
          .animate([{ opacity: 0.68 }, { opacity: 0 }], 286));
    try {
      const a = await e.studio.expose(e),
        n = document.createElement("a");
      ((n.href = URL.createObjectURL(a)),
        (n.download = o),
        n.click(),
        requestAnimationFrame(() => URL.revokeObjectURL(n.href)));
    } catch {
      this.current === "photo" && this.notify("未能生成照片，请再拍一次");
    } finally {
      ((s.disabled = !1), (this.shooting = !1));
    }
  }
  updateTools() {
    const { view: t, root: e } = this,
      s = e.querySelector("[data-do=detail]");
    s &&
      ((s.innerHTML = Wi(t.detail)),
      s.setAttribute("aria-pressed", String(t.detail)));
    const o = e.querySelector("[data-do=trial]");
    o &&
      ((o.innerHTML = ln(t.hero.trial, t.preview)),
      o.setAttribute("aria-pressed", String(t.hero.trial)));
  }
  notify(t) {
    ((this.status.hidden = !1),
      (this.status.textContent = t),
      (this.hide = this.run.clock + 2.22));
  }
  cue(t) {
    (t === "bump" && (this.settled = this.profile.finish(this.run)),
      t === "finish" && this.settled?.newBest && this.sound.ui("best"),
      this.hud?.cue(t));
  }
  dialog(t) {
    const e = this.profile.data;
    switch (t) {
      case "ticket":
        return l3(this.souvenir, this.postcard);
      case "settings":
        return R3(e, this.display.levelName, this.profile.persistent);
      case "daily":
        return C3(e);
      case "stats":
        return I3(e);
      case "help":
        return E3(e.flight === 0);
      case "exit":
        return O3(this.run);
      case "prizes":
        return H3(this.settled);
    }
  }
  open(t) {
    const {
        root: e,
        profile: { data: s },
        run: o,
      } = this,
      a = e.querySelector(".keepsake[src]");
    if (
      (a && URL.revokeObjectURL(a.src),
      this.receiptSize.disconnect(),
      t !== "menu" && this.marquee.hide(),
      (this.hud = void 0),
      (this.count = void 0),
      !e.dataset.page &&
        s.sound &&
        this.sound.status === "retry" &&
        this.notify("声音未载入 · 点喇叭重试"),
      (e.dataset.page = t),
      this.boardIcon(),
      t === "play")
    )
      ((this.hud = new v3(e, o, s.longest < h1, s.flight === 0)),
        this.borrowed && o.time < 0.065 && this.hud.cue("board"));
    else if (t === "menu")
      ((e.innerHTML = L3(s)), this.marquee.mount(e.querySelector(".logo")));
    else if (t === "intro" || t === "crash") e.replaceChildren();
    else if (t === "result") {
      ((e.innerHTML = D3(s, this.settled, o)),
        (this.count = e.querySelector("[data-count]")));
      const n = e.querySelector(".results");
      ((this.page === "prizes" || this.page === "ticket") &&
        n.classList.add("reprint"),
        this.receiptSize.observe(e),
        this.receiptSize.observe(n),
        this.receiptSize.observe(e.querySelector("header")));
    } else
      t === "pause"
        ? (e.innerHTML = Za("rest", q3(o), !1))
        : t === "photo"
          ? (e.innerHTML = Qa(
              this.view.studio.silk,
              this.view.detail,
              this.view.hero.denim,
              this.view.hero.holding,
            ))
          : F3(t)
            ? (e.innerHTML = Jo(
                s,
                t,
                this.selection,
                this.view.hero.trial,
                this.view.detail,
              ))
            : (e.innerHTML = Za(t, this.dialog(t)));
    ((t === "menu" || t === "settings") && this.showSoundIssue(),
      t === "ticket" &&
        (e
          .querySelector(".postmark")
          .addEventListener("animationend", () => this.sound.ui("postmark"), {
            once: !0,
          }),
        d3(e.querySelector("canvas"), this.souvenir).catch(() => {
          this.current === "ticket" &&
            this.notify("票面插画未载入，请重新打开");
        })),
      (this.page = t));
  }
  frame() {
    const t = this.run,
      e = this.current ?? (t.paused ? "pause" : t.mode);
    if (
      (e !== this.page && this.open(e),
      this.borrowed &&
        t.cooldown > 0 &&
        (t.sky || t.coolingTime - t.cooldown > 0.179) &&
        ((this.borrowed = !1),
        this.view.gear.select(this.profile.data.board),
        (t.jade = this.view.gear.legendary),
        this.boardIcon()),
      this.hud?.paint(),
      this.count && this.settled)
    ) {
      const o = Math.min(1, t.elapsed / 0.72),
        a = dt(Math.round(this.settled.score * (1 - (1 - o) ** 3)));
      (this.count.dataset.foil !== a &&
        ((this.count.textContent = a), (this.count.dataset.foil = a)),
        o === 1 && (this.count = void 0));
    }
    !this.status.hidden && t.clock > this.hide && (this.status.hidden = !0);
    const s = this.profile.data.showFps;
    if ((this.fps.hidden === s && (this.fps.hidden = !s), s)) {
      const o = (this.display.fps || "—") + " FPS · " + this.display.levelName;
      this.fps.textContent !== o && (this.fps.textContent = o);
    }
  }
}
const fn = document.querySelector("#world"),
  Mi = document.querySelector("#boot span"),
  Te = new Li(),
  Po = new Bn(),
  L0 = new Xh(Po.data),
  K0 = new Rh(fn);
Mi.textContent = "旺角 · 点亮霓虹";
const N3 = document.getElementById("ui"),
  xs = new Jh(K0, Po.data.quality);
window.addEventListener(
  "pointerdown",
  (i) => {
    i.pointerType === "mouse" && L0.awaken();
  },
  !0,
);
window.addEventListener(
  "pointerup",
  (i) => {
    i.pointerType !== "mouse" && L0.awaken();
  },
  !0,
);
window.addEventListener("keydown", L0.awaken, { capture: !0 });
const wo = new W3(N3, fn, Te, K0, Po, L0, xs),
  U3 = Promise.all([K0.prepare(Te), a3(), L0.ready, wo.marquee.ready]);
let ti = 0,
  ei = 0;
Te.cue = (i, t) => {
  (i === "stamp" && Po.data.longest >= Kt[Te.stamp]) ||
    (L0.cue(Te, i, t), K0.sparks.cue(Te, i, K0.gear.tint), wo.cue(i));
};
addEventListener("resize", () => xs.resize());
function dn(i) {
  const t = ti ? (i - ti) * 0.001 : 0.016666666666666666;
  ti = i;
  const e = Math.min(0.1, t);
  ei += e;
  const s = 1 / 120;
  for (; ei >= s; ) (Te.tick(s), (ei -= s));
  (wo.frame(), L0.frame(Te));
  const o = Te.paused || wo.printing;
  (xs.sample(t, o),
    (!o || xs.dirty) && (K0.render(Te, e), (xs.dirty = !1)),
    requestAnimationFrame(dn));
}
U3.then(() => {
  ((Mi.textContent = "大王 · 准备出发"),
    requestAnimationFrame((i) => {
      (dn(i), document.getElementById("boot").remove());
    }));
}).catch((i) => {
  (console.error(i), (Mi.textContent = "街景或角色载入失败，请刷新重试"));
});
