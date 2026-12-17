// Persistent v2 meta and local leaderboard. Core save stays untouched at
// hk.midnight-melody.save.v1; this layer owns roster/theme/leaderboard data.

import {
  BOARD_KEY,
  CHARACTERS,
  CHARACTER_BY_ID,
  DEFAULT_CHARACTER,
  DEFAULT_THEME,
  META_KEY,
  RIVALS,
  THEME_BY_ID,
  hashString,
  isoWeekKey,
  seededRandom,
  todayKey,
} from './content.js';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function defaultMeta() {
  return {
    version: 2,
    character: DEFAULT_CHARACTER,
    theme: DEFAULT_THEME,
    nickname: '夜跑大王',
    mastery: Object.fromEntries(CHARACTERS.map((c) => [c.id, { runs: 0, meters: 0 }])),
    eggStats: { lemon: 0, latte: 0 },
    lastResult: null,
    createdAt: Date.now(),
  };
}

function defaultBoard() {
  return {
    version: 2,
    weekKey: isoWeekKey(),
    entries: [],
    allTimeBest: 0,
    updatedAt: Date.now(),
  };
}

export class ModStore {
  constructor() {
    this.meta = this.loadMeta();
    this.board = this.loadBoard();
    this.weekKey = isoWeekKey();
    if (this.board.weekKey !== this.weekKey) {
      this.board.weekKey = this.weekKey;
      this.saveBoard();
    }
  }

  loadMeta() {
    const base = defaultMeta();
    const saved = readJson(META_KEY, null);
    if (!saved || typeof saved !== 'object') return base;
    const merged = { ...base, ...saved };
    if (!CHARACTER_BY_ID[merged.character]) merged.character = DEFAULT_CHARACTER;
    if (!THEME_BY_ID[merged.theme]) merged.theme = DEFAULT_THEME;
    merged.mastery = { ...base.mastery, ...(saved.mastery || {}) };
    merged.eggStats = { ...base.eggStats, ...(saved.eggStats || {}) };
    merged.nickname = String(merged.nickname || '夜跑大王').trim().slice(0, 12) || '夜跑大王';
    return merged;
  }

  loadBoard() {
    const base = defaultBoard();
    const saved = readJson(BOARD_KEY, null);
    if (!saved || typeof saved !== 'object' || !Array.isArray(saved.entries)) return base;
    return {
      ...base,
      ...saved,
      entries: saved.entries
        .filter((e) => e && typeof e === 'object' && Number.isFinite(e.score))
        .slice(0, 160),
    };
  }

  saveMeta() {
    this.meta.updatedAt = Date.now();
    writeJson(META_KEY, this.meta);
  }

  saveBoard() {
    this.board.updatedAt = Date.now();
    writeJson(BOARD_KEY, this.board);
  }

  getCharacter() {
    return this.meta.character || DEFAULT_CHARACTER;
  }

  setCharacter(id) {
    if (!CHARACTER_BY_ID[id]) return false;
    this.meta.character = id;
    this.saveMeta();
    return true;
  }

  getTheme() {
    return this.meta.theme || DEFAULT_THEME;
  }

  setTheme(id) {
    if (!THEME_BY_ID[id]) return false;
    this.meta.theme = id;
    this.saveMeta();
    return true;
  }

  getNickname() {
    return this.meta.nickname || '夜跑大王';
  }

  setNickname(name) {
    const clean = String(name || '')
      .replace(/[\u0000-\u001f<>]/g, '')
      .trim()
      .slice(0, 12);
    this.meta.nickname = clean || '夜跑大王';
    this.saveMeta();
    return this.meta.nickname;
  }

  masteryOf(id) {
    return this.meta.mastery[id] || { runs: 0, meters: 0 };
  }

  masteryLevel(id) {
    const m = this.masteryOf(id);
    return 1 + Math.floor(m.runs / 3);
  }

  recordMastery(id, meters) {
    if (!CHARACTER_BY_ID[id]) return;
    const m = this.meta.mastery[id] || { runs: 0, meters: 0 };
    m.runs += 1;
    m.meters += Math.max(0, Math.floor(meters));
    this.meta.mastery[id] = m;
    this.saveMeta();
  }

  addEgg(type, count = 1) {
    this.meta.eggStats[type] = (this.meta.eggStats[type] || 0) + count;
    this.saveMeta();
  }

  setLastResult(summary) {
    this.meta.lastResult = summary;
    this.saveMeta();
  }

  // ---- Leaderboard -------------------------------------------------------
  recordRun(entry) {
    const week = this.weekKey || isoWeekKey();
    const record = {
      id: `you-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: this.getNickname(),
      you: true,
      week,
      day: todayKey(),
      ts: Date.now(),
      date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
      ...entry,
    };
    const all = [...this.board.entries, record];
    all.sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
    this.board.entries = all.slice(0, 80);
    this.board.allTimeBest = Math.max(this.board.allTimeBest || 0, record.score || 0);
    this.saveBoard();
    return record;
  }

  rivalsFor(scope = 'week') {
    const week = this.weekKey || isoWeekKey();
    const rng = seededRandom(hashString(`${scope}:${week}:midnight-melody`));
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '今天'];
    const boards = ['银燕逐风', '紫荆流金', '月下游鳞', '玉露飛餃'];
    const list = RIVALS.map((r, index) => {
      const jitter = scope === 'all' ? 1.04 : 0.93;
      const score = Math.round(r.score * jitter * (0.9 + rng() * 0.2));
      const meters = Math.round(r.meters * (0.92 + rng() * 0.16));
      return {
        id: `rival-${index}`,
        name: r.name,
        character: r.character,
        title: r.title,
        board: boards[index % boards.length],
        score,
        meters,
        bonus: Math.round(score * 0.08),
        date: index < 3 ? '今天' : days[(index + Math.floor(rng() * 3)) % days.length],
        rival: true,
        ts: Date.now() - index * 3600000,
      };
    });
    // Scale rivals so the local board stays reachable but aspirational.
    list.sort((a, b) => b.score - a.score);
    return list.map((r, i) => ({ ...r, score: Math.round(r.score * (0.74 - i * 0.025)), meters: Math.round(r.meters * (0.82 - i * 0.02)) }));
  }

  playerEntries(scope = 'week', character = null) {
    const week = this.weekKey || isoWeekKey();
    return this.board.entries
      .filter((e) => (scope === 'all' ? true : e.week === week))
      .filter((e) => !character || e.character === character)
      .map((e) => ({ ...e, you: true, rival: false }));
  }

  leaderboard(scope = 'week', character = null) {
    const rivals = character ? this.rivalsFor(scope).filter((r) => r.character === character) : this.rivalsFor(scope);
    const mine = this.playerEntries(scope, character);
    const rows = [...rivals, ...mine].sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
    return rows.map((r, i) => ({ ...r, rank: i + 1 }));
  }

  personalBest(scope = 'week', character = null) {
    const mine = this.playerEntries(scope, character);
    return mine.length ? mine[0] : null;
  }
}

export { CHARACTERS };
