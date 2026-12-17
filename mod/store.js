// Persistent v2.1 meta, equipment ownership and local fallback records.
// Core save stays untouched at hk.midnight-melody.save.v1; the shared global
// leaderboard lives on the server (see server.mjs), with local fallback here.

import {
  BOARD_BY_ID,
  BOARD_KEY,
  CHARACTERS,
  CHARACTER_BY_ID,
  DEFAULT_BOARD,
  DEFAULT_CHARACTER,
  DEFAULT_FLIGHT,
  DEFAULT_THEME,
  EGG_ORDER,
  FLIGHT_BY_ID,
  META_KEY,
  THEME_BY_ID,
  UPGRADE_BY_ID,
  UPGRADE_MAX_LEVEL,
  isoWeekKey,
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

function makePlayerId() {
  const rand = Math.random().toString(36).slice(2, 10).padEnd(8, '0');
  return `p-${Date.now().toString(36)}-${rand}`;
}

function defaultMeta() {
  return {
    version: 3,
    playerId: makePlayerId(),
    nickname: '',
    nicknameChosen: false,
    character: DEFAULT_CHARACTER,
    theme: DEFAULT_THEME,
    boardId: DEFAULT_BOARD,
    flightId: DEFAULT_FLIGHT,
    ownedBoards: [],
    ownedFlights: [],
    mastery: Object.fromEntries(CHARACTERS.map((c) => [c.id, { runs: 0, meters: 0 }])),
    eggStats: Object.fromEntries(EGG_ORDER.map((id) => [id, 0])),
    upgrades: {},
    pendingScores: [],
    lastResult: null,
    doubleTapHint: false,
    createdAt: Date.now(),
  };
}

function defaultLocalBoard() {
  return { version: 3, weekKey: isoWeekKey(), entries: [], allTimeBest: 0, updatedAt: Date.now() };
}

export class ModStore {
  constructor(mm) {
    this.mm = mm;
    this.onSave = null;
    this.meta = this.loadMeta();
    this.localBoard = this.loadLocalBoard();
    this.weekKey = isoWeekKey();
    if (this.localBoard.weekKey !== this.weekKey) {
      this.localBoard.weekKey = this.weekKey;
      this.saveLocalBoard();
    }
  }

  get profileData() {
    return this.mm?.profile?.data || null;
  }

  loadMeta() {
    const base = defaultMeta();
    const saved = readJson(META_KEY, null);
    if (!saved || typeof saved !== 'object') return base;
    const merged = { ...base, ...saved };
    if (!merged.playerId || !/^[A-Za-z0-9_-]{8,64}$/.test(String(merged.playerId))) merged.playerId = base.playerId;
    if (!CHARACTER_BY_ID[merged.character]) merged.character = DEFAULT_CHARACTER;
    if (!THEME_BY_ID[merged.theme]) merged.theme = DEFAULT_THEME;
    if (!BOARD_BY_ID[merged.boardId]) merged.boardId = DEFAULT_BOARD;
    if (!FLIGHT_BY_ID[merged.flightId]) merged.flightId = DEFAULT_FLIGHT;
    merged.mastery = { ...base.mastery, ...(saved.mastery || {}) };
    merged.eggStats = { ...base.eggStats, ...(saved.eggStats || {}) };
    merged.upgrades = {};
    if (saved.upgrades && typeof saved.upgrades === 'object') {
      for (const [id, lv] of Object.entries(saved.upgrades)) {
        if (UPGRADE_BY_ID[id] && Number.isInteger(lv) && lv >= 1 && lv <= UPGRADE_MAX_LEVEL) merged.upgrades[id] = lv;
      }
    }
    merged.ownedBoards = Array.isArray(saved.ownedBoards) ? saved.ownedBoards.filter((id) => BOARD_BY_ID[id] && !BOARD_BY_ID[id].core) : [];
    merged.ownedFlights = Array.isArray(saved.ownedFlights) ? saved.ownedFlights.filter((id) => FLIGHT_BY_ID[id] && !FLIGHT_BY_ID[id].core) : [];
    merged.pendingScores = Array.isArray(saved.pendingScores) ? saved.pendingScores.slice(-20) : [];
    // v2 used a fixed default name; treat it as "not chosen yet" so the new
    // name-yourself flow kicks in, while preserving custom names.
    let chosen = saved.nicknameChosen;
    let nick = String(saved.nickname || '').trim().slice(0, 12);
    if (chosen === undefined) {
      chosen = !!nick && nick !== '夜跑大王';
      if (nick === '夜跑大王') nick = '';
    }
    merged.nickname = nick;
    merged.nicknameChosen = !!chosen && !!nick;
    return merged;
  }

  loadLocalBoard() {
    const base = defaultLocalBoard();
    const saved = readJson(BOARD_KEY, null);
    if (!saved || typeof saved !== 'object' || !Array.isArray(saved.entries)) return base;
    return {
      ...base,
      entries: saved.entries.filter((e) => e && typeof e === 'object' && Number.isFinite(e.score)).slice(0, 120),
    };
  }

  saveMeta() {
    this.meta.updatedAt = Date.now();
    writeJson(META_KEY, this.meta);
    this.onSave?.();
  }

  saveLocalBoard() {
    this.localBoard.updatedAt = Date.now();
    writeJson(BOARD_KEY, this.localBoard);
  }

  // ── Identity / naming ─────────────────────────────────────────────────────
  getPlayerId() {
    return this.meta.playerId;
  }

  // v2.8: 找回云端身份 —— 丢弃本地缓存（localStorage 仅是缓存），换上服务器
  // 返回的 playerId；重载后 SaveSync.hydrate() 会从服务器拉回完整存档。
  applyIdentity(playerId, name = '') {
    const cleanId = String(playerId || '');
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(cleanId)) return false;
    const fresh = defaultMeta();
    fresh.playerId = cleanId;
    const nick = this.normalizeNickname(name) || this.normalizeNickname(this.meta.nickname);
    if (nick) {
      fresh.nickname = nick;
      fresh.nicknameChosen = true;
    }
    // 恢复码不变，保留缓存以便面板立即显示（服务器仍是权威来源）。
    if (this.meta.recoverCode) fresh.recoverCode = this.meta.recoverCode;
    fresh.createdAt = Date.now();
    try {
      localStorage.removeItem(CORE_SAVE_KEY);
    } catch {
      /* ignore */
    }
    writeJson(META_KEY, fresh);
    this.meta = fresh;
    this.localBoard = defaultLocalBoard();
    this.saveLocalBoard();
    return true;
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
    return this.meta.nickname || '';
  }

  getDisplayName() {
    return this.meta.nickname || `车手${this.getPlayerId().slice(-4).toUpperCase()}`;
  }

  normalizeNickname(name) {
    return String(name || '')
      .normalize('NFKC')
      .replace(/[\u0000-\u001f\u007f<>]/g, '')
      .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 12);
  }

  setNickname(name) {
    const clean = this.normalizeNickname(name);
    if (!clean) return '';
    this.meta.nickname = clean;
    this.meta.nicknameChosen = true;
    this.saveMeta();
    return clean;
  }

  // ── Equipment ─────────────────────────────────────────────────────────────
  getBoardId() {
    return this.meta.boardId || DEFAULT_BOARD;
  }

  setBoardId(id) {
    if (!BOARD_BY_ID[id]) return false;
    this.meta.boardId = id;
    this.saveMeta();
    return true;
  }

  getFlightId() {
    return this.meta.flightId || DEFAULT_FLIGHT;
  }

  setFlightId(id) {
    if (!FLIGHT_BY_ID[id]) return false;
    this.meta.flightId = id;
    this.saveMeta();
    return true;
  }

  ownsBoard(id) {
    const b = BOARD_BY_ID[id];
    if (!b) return false;
    if (b.core) {
      const owned = this.profileData?.owned?.board;
      return Array.isArray(owned) ? owned.includes(b.coreIndex) : b.coreIndex === 0;
    }
    return this.meta.ownedBoards.includes(id);
  }

  ownsFlight(id) {
    const f = FLIGHT_BY_ID[id];
    if (!f) return false;
    if (f.core) {
      const owned = this.profileData?.owned?.flight;
      return Array.isArray(owned) ? owned.includes(f.coreIndex) : true;
    }
    return this.meta.ownedFlights.includes(id);
  }

  unlockExtraBoard(id) {
    if (!this.meta.ownedBoards.includes(id)) {
      this.meta.ownedBoards.push(id);
      this.saveMeta();
    }
  }

  unlockExtraFlight(id) {
    if (!this.meta.ownedFlights.includes(id)) {
      this.meta.ownedFlights.push(id);
      this.saveMeta();
    }
  }

  // ── Item upgrades (magnet / jet / shoes / double / shield) ────────────────
  getUpgradeLevel(id) {
    const lv = Number(this.meta.upgrades?.[id]);
    return Number.isInteger(lv) && lv >= 1 && lv <= UPGRADE_MAX_LEVEL ? lv : 1;
  }

  upgradeCost(id) {
    const def = UPGRADE_BY_ID[id];
    if (!def) return null;
    const lv = this.getUpgradeLevel(id);
    return lv >= UPGRADE_MAX_LEVEL ? null : def.costs[lv - 1];
  }

  upgradeEffect(id) {
    const def = UPGRADE_BY_ID[id];
    if (!def) return 0;
    return (this.getUpgradeLevel(id) - 1) * def.step;
  }

  upgradeItem(id) {
    const def = UPGRADE_BY_ID[id];
    if (!def) return { ok: false, reason: 'unknown' };
    const cost = this.upgradeCost(id);
    if (cost == null) return { ok: false, reason: 'max' };
    const data = this.profileData;
    const balance = Math.floor(data?.balance || 0);
    if (balance < cost) return { ok: false, reason: 'funds', short: cost - balance };
    if (data) {
      data.balance = balance - cost;
      this.mm.profile?.save?.();
    }
    const level = this.getUpgradeLevel(id) + 1;
    if (!this.meta.upgrades) this.meta.upgrades = {};
    this.meta.upgrades[id] = level;
    this.saveMeta();
    return { ok: true, level, cost };
  }

  // ── Mastery / eggs ────────────────────────────────────────────────────────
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

  // ── Local fallback records ────────────────────────────────────────────────
  recordRunLocal(entry) {
    const week = this.weekKey || isoWeekKey();
    const record = {
      runId: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: this.getDisplayName(),
      week,
      day: todayKey(),
      ts: Date.now(),
      date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
      ...entry,
    };
    const all = [...this.localBoard.entries, record];
    all.sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
    this.localBoard.entries = all.slice(0, 120);
    this.localBoard.allTimeBest = Math.max(this.localBoard.allTimeBest || 0, record.score || 0);
    this.saveLocalBoard();
    return record;
  }

  localEntries(scope = 'week', character = null) {
    const week = this.weekKey || isoWeekKey();
    return this.localBoard.entries
      .filter((e) => (scope === 'all' ? true : e.week === week))
      .filter((e) => !character || e.character === character)
      .sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
  }

  queuePendingScore(payload) {
    const list = this.meta.pendingScores;
    if (list.some((p) => p.runId === payload.runId)) return;
    list.push(payload);
    if (list.length > 20) list.splice(0, list.length - 20);
    this.saveMeta();
  }

  shiftPendingScore() {
    const item = this.meta.pendingScores.shift();
    if (item) this.saveMeta();
    return item || null;
  }
}

export { CHARACTERS };
