import http from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const dataDir = process.env.MM_DATA_DIR ? resolve(process.env.MM_DATA_DIR) : join(root, 'data');
const dbFile = join(dataDir, 'midnight-melody.sqlite');
const legacyJsonFile = join(dataDir, 'leaderboard.json');
const QA_MODE = process.env.MM_QA === '1' || process.env.MM_QA === 'true';
const ALLOW_ORIGIN = process.env.MM_ALLOW_ORIGIN || '';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://zcode.z.ai",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self' blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

// ── SQLite storage (built-in node:sqlite, zero external deps) ───────────────
mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(dbFile);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS runs (
    run_id TEXT NOT NULL,
    player_id TEXT NOT NULL,
    character TEXT NOT NULL,
    board TEXT NOT NULL,
    flight TEXT NOT NULL,
    score INTEGER NOT NULL,
    meters INTEGER NOT NULL,
    coins INTEGER NOT NULL,
    bonus INTEGER NOT NULL,
    week TEXT NOT NULL,
    ts INTEGER NOT NULL,
    date TEXT NOT NULL,
    PRIMARY KEY (player_id, run_id)
  );
  CREATE INDEX IF NOT EXISTS idx_runs_week ON runs(week, character, score DESC, meters DESC, ts ASC);
  CREATE INDEX IF NOT EXISTS idx_runs_score ON runs(score DESC, meters DESC, ts ASC);
  CREATE INDEX IF NOT EXISTS idx_runs_ts ON runs(ts DESC);

  CREATE TABLE IF NOT EXISTS saves (
    player_id TEXT PRIMARY KEY,
    rev INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    core_json TEXT NOT NULL,
    meta_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS daily_stats (
    day TEXT NOT NULL,
    player_id TEXT NOT NULL,
    PRIMARY KEY (day, player_id)
  );

  CREATE TABLE IF NOT EXISTS daily_counters (
    day TEXT PRIMARY KEY,
    runs INTEGER NOT NULL DEFAULT 0,
    pk_matches INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS counters (
    key TEXT PRIMARY KEY,
    value INTEGER NOT NULL DEFAULT 0
  );
`);

function all(sql, ...params) {
  return db.prepare(sql).all(...params);
}
function get(sql, ...params) {
  return db.prepare(sql).get(...params);
}
function run(sql, ...params) {
  return db.prepare(sql).run(...params);
}
function tx(fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      /* ignore */
    }
    throw err;
  }
}

function bumpCounter(key, delta = 1) {
  run(
    'INSERT INTO counters(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = value + excluded.value',
    key,
    delta,
  );
}
function bumpCounterMax(key, value) {
  run(
    'INSERT INTO counters(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = MAX(value, excluded.value)',
    key,
    value,
  );
}
function counterValue(key) {
  return get('SELECT value FROM counters WHERE key = ?', key)?.value ?? 0;
}

function legacyMigrate() {
  try {
    const existing =
      get('SELECT COUNT(*) AS c FROM players').c +
      get('SELECT COUNT(*) AS c FROM runs').c +
      get('SELECT COUNT(*) AS c FROM saves').c;
    if (existing > 0 || !existsSync(legacyJsonFile)) return;
    const legacy = JSON.parse(readFileSync(legacyJsonFile, 'utf8'));
    if (!legacy || typeof legacy !== 'object') return;
    tx(() => {
      const now = Date.now();
      for (const p of Object.values(legacy.players || {})) {
        if (!p || !p.id) continue;
        run('INSERT OR IGNORE INTO players(id, name, created_at, updated_at) VALUES(?,?,?,?)', p.id, p.name || '', p.createdAt || now, p.updatedAt || now);
        for (const r of p.runs || []) {
          run(
            'INSERT OR IGNORE INTO runs(run_id, player_id, character, board, flight, score, meters, coins, bonus, week, ts, date) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
            r.runId || `${r.ts || now}`,
            p.id,
            r.character || 'melody',
            r.board || 'core0',
            r.flight || 'core0',
            Number(r.score) || 0,
            Number(r.meters) || 0,
            Number(r.coins) || 0,
            Number(r.bonus) || 0,
            r.week || weekKey(),
            Number(r.ts) || now,
            r.date || '',
          );
        }
      }
      for (const [id, s] of Object.entries(legacy.saves || {})) {
        if (!s || !id) continue;
        run(
          'INSERT OR REPLACE INTO saves(player_id, rev, updated_at, core_json, meta_json) VALUES(?,?,?,?,?)',
          id,
          Number(s.rev) || 1,
          Number(s.updatedAt) || now,
          JSON.stringify(s.core || {}),
          JSON.stringify(s.meta || {}),
        );
      }
      const st = legacy.stats || {};
      if (st.runsTotal) run("INSERT OR REPLACE INTO counters(key, value) VALUES('runs_total', ?)", Number(st.runsTotal) || 0);
      if (st.pkMatches) run("INSERT OR REPLACE INTO counters(key, value) VALUES('pk_matches', ?)", Number(st.pkMatches) || 0);
      if (st.peakOnline) run("INSERT OR REPLACE INTO counters(key, value) VALUES('peak_online', ?)", Number(st.peakOnline) || 0);
      for (const [day, d] of Object.entries(st.daily || {})) {
        if (!d || typeof d !== 'object') continue;
        run('INSERT OR REPLACE INTO daily_counters(day, runs, pk_matches) VALUES(?,?,?)', day, Number(d.runs) || 0, Number(d.pkMatches) || 0);
        for (const pid of Object.keys(d.players || {})) {
          run('INSERT OR IGNORE INTO daily_stats(day, player_id) VALUES(?,?)', day, pid);
        }
      }
    });
  } catch (err) {
    console.warn('[db] legacy JSON migration skipped:', err?.message || err);
  }
}

function weekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

const TOKEN_RE = /^[A-Za-z0-9_-]{1,32}$/;
const PLAYER_RE = /^[A-Za-z0-9_-]{8,64}$/;

function sanitizeName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 12);
}

// Case- and whitespace-insensitive comparison key for nickname uniqueness.
function nameKey(raw) {
  return sanitizeName(raw).toLowerCase().replace(/\s+/g, '');
}

function isNameTaken(name, excludeId = '') {
  const key = nameKey(name);
  if (!key) return false;
  const rows = all('SELECT id, name FROM players');
  for (const row of rows) {
    if (row.id !== excludeId && nameKey(row.name) === key) return true;
  }
  return false;
}

function token(v, fallback = '') {
  const s = String(v ?? '');
  return TOKEN_RE.test(s) ? s : fallback;
}

function sanitizeDanmaku(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[ -<>]/g, '')
    .replace(/[­​-‏‪-‮⁠-⁯﻿]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

function intIn(v, min, max) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const n = Math.round(v);
  return n >= min && n <= max ? n : null;
}

function defaultCourierName(playerId) {
  return `车手${playerId.slice(-4).toUpperCase()}`;
}

function uniqueDefaultName(playerId, excludeId = playerId) {
  const base = sanitizeName(defaultCourierName(playerId));
  if (base && !isNameTaken(base, excludeId)) return base;
  for (let i = 2; i < 100; i++) {
    const cand = sanitizeName(`${base.slice(0, 8)}-${i}`);
    if (cand && !isNameTaken(cand, excludeId)) return cand;
  }
  return sanitizeName(`${base.slice(0, 7)}-${Date.now().toString(36).slice(-4)}`);
}

// v2.8: portable recovery code so a player can reclaim their identity and
// cloud save on a brand-new browser / device (localStorage only caches).
function ensureColumn(table, column, ddl) {
  const cols = all(`PRAGMA table_info(${table})`);
  if (!cols.some((c) => c.name === column)) run(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
}
ensureColumn('players', 'recover_code', 'recover_code TEXT');

function generateRecoverCode() {
  for (let i = 0; i < 80; i++) {
    const code = String(100000 + Math.floor(Math.random() * 900000));
    if (!get('SELECT id FROM players WHERE recover_code = ?', code)) return code;
  }
  return String(Date.now()).slice(-6);
}

function ensureRecoverCode(playerId) {
  const row = get('SELECT recover_code FROM players WHERE id = ?', playerId);
  if (row && row.recover_code) return row.recover_code;
  if (!row) return null;
  const code = generateRecoverCode();
  run('UPDATE players SET recover_code = ?, updated_at = ? WHERE id = ?', code, Date.now(), playerId);
  return code;
}

function ensurePlayer(playerId, name = '') {
  const now = Date.now();
  const existing = get('SELECT * FROM players WHERE id = ?', playerId);
  if (existing) return existing;
  let clean = sanitizeName(name);
  if (!clean || isNameTaken(clean, playerId)) clean = uniqueDefaultName(playerId);
  const recoverCode = generateRecoverCode();
  run('INSERT INTO players(id, name, recover_code, created_at, updated_at) VALUES(?,?,?,?,?)', playerId, clean, recoverCode, now, now);
  return get('SELECT * FROM players WHERE id = ?', playerId);
}

// One-time startup repair: legacy data may contain duplicate nicknames. Keep
// the earliest owner of each key and give later duplicates a unique default
// name (also reflected in their cloud save snapshot meta).
function dedupePlayerNames() {
  const rows = all('SELECT id, name, created_at, updated_at FROM players ORDER BY created_at ASC, rowid ASC');
  const seen = new Set();
  let renamed = 0;
  for (const row of rows) {
    const clean = sanitizeName(row.name);
    const key = nameKey(clean);
    if (clean && !seen.has(key)) {
      seen.add(key);
      if (clean !== row.name) run('UPDATE players SET name = ?, updated_at = ? WHERE id = ?', clean, Date.now(), row.id);
      continue;
    }
    let fallback = '';
    for (let i = 0; i < 100; i++) {
      const cand = i === 0 ? uniqueDefaultName(row.id) : sanitizeName(`${defaultCourierName(row.id).slice(0, 8)}-${i + 1}`);
      if (cand && !seen.has(nameKey(cand)) && !isNameTaken(cand, row.id)) {
        fallback = cand;
        break;
      }
    }
    if (!fallback) fallback = sanitizeName(`${defaultCourierName(row.id).slice(0, 8)}-${renamed + 1}`);
    seen.add(nameKey(fallback));
    run('UPDATE players SET name = ?, updated_at = ? WHERE id = ?', fallback, Date.now(), row.id);
    try {
      const sv = get('SELECT meta_json FROM saves WHERE player_id = ?', row.id);
      if (sv) {
        const m = JSON.parse(sv.meta_json);
        if (sanitizeName(m.nickname) === row.name || !sanitizeName(m.nickname)) {
          m.nickname = fallback;
          m.nicknameChosen = true;
          run('UPDATE saves SET meta_json = ? WHERE player_id = ?', JSON.stringify(m), row.id);
        }
      }
    } catch {
      /* ignore malformed legacy save */
    }
    renamed += 1;
  }
  return renamed;
}

function touchDaily(playerId) {
  run('INSERT OR IGNORE INTO daily_stats(day, player_id) VALUES(?,?)', dayKey(), playerId);
  const cutoff = dayKey(new Date(Date.now() - 30 * 86400000));
  run('DELETE FROM daily_stats WHERE day < ?', cutoff);
  run('DELETE FROM daily_counters WHERE day < ?', cutoff);
}

function touchDailyRun() {
  run(
    'INSERT INTO daily_counters(day, runs, pk_matches) VALUES(?, 1, 0) ON CONFLICT(day) DO UPDATE SET runs = runs + 1',
    dayKey(),
  );
}
function touchDailyPk() {
  run(
    'INSERT INTO daily_counters(day, runs, pk_matches) VALUES(?, 0, 1) ON CONFLICT(day) DO UPDATE SET pk_matches = pk_matches + 1',
    dayKey(),
  );
}

function publicEntry(row) {
  return {
    name: row.player_name ?? row.name ?? '',
    character: row.character,
    board: row.board,
    flight: row.flight,
    score: row.score,
    meters: row.meters,
    coins: row.coins,
    bonus: row.bonus,
    date: row.date,
    week: row.week,
    ts: row.ts,
    self: !!row.self,
  };
}

function totalPlayersCount() {
  return get('SELECT COUNT(*) AS c FROM (SELECT id AS pid FROM players UNION SELECT player_id AS pid FROM saves)').c;
}

function rankingRows(scope, character) {
  const wk = weekKey();
  const where = [];
  const params = [];
  if (scope !== 'all') {
    where.push('r.week = ?');
    params.push(wk);
  }
  if (character) {
    where.push('r.character = ?');
    params.push(character);
  }
  const sql = `SELECT r.*, p.name AS player_name FROM runs r JOIN players p ON p.id = r.player_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY r.player_id ASC, r.score DESC, r.meters DESC, r.ts ASC`;
  const rows = all(sql, ...params);
  const seen = new Set();
  const best = [];
  for (const row of rows) {
    if (seen.has(row.player_id)) continue;
    seen.add(row.player_id);
    best.push(row);
  }
  best.sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
  return { wk, best };
}

function computeRanking(scope, character, queryId) {
  const wk = weekKey();
  const currentScope = scope === 'all' ? 'all' : 'week';
  const { best } = rankingRows(currentScope, character);
  const entries = best.map((row, i) => ({
    ...publicEntry({ ...row, self: row.player_id === queryId }),
    rank: i + 1,
  }));
  let me = null;
  if (queryId) {
    const mine = entries.find((e) => e.self);
    if (mine && get('SELECT id FROM players WHERE id = ?', queryId)) me = { ...mine };
  }
  return {
    scope: currentScope,
    character: character || null,
    weekKey: wk,
    total: entries.length,
    totalPlayers: totalPlayersCount(),
    entries,
    me,
  };
}

function bestRunForPlayer(playerId, scope, wk, character) {
  const where = ['r.player_id = ?'];
  const params = [playerId];
  if (scope !== 'all') {
    where.push('r.week = ?');
    params.push(wk);
  }
  if (character) {
    where.push('r.character = ?');
    params.push(character);
  }
  return get(
    `SELECT r.*, p.name AS player_name FROM runs r JOIN players p ON p.id = r.player_id
     WHERE ${where.join(' AND ')}
     ORDER BY r.score DESC, r.meters DESC, r.ts ASC LIMIT 1`,
    ...params,
  );
}

function computeMe(playerId) {
  const wk = weekKey();
  const player = get('SELECT * FROM players WHERE id = ?', playerId);
  if (!player) {
    return { ok: true, playerId, name: '', weekKey: wk, bestWeek: null, bestAll: null, entries: [], stats: { runs: 0, bestScore: 0, totalMeters: 0 } };
  }
  const bestWeek = bestRunForPlayer(playerId, 'week', wk, '');
  const bestAll = bestRunForPlayer(playerId, 'all', wk, '');
  const rankWeek = bestWeek ? computeRanking('week', '', playerId).me?.rank ?? null : null;
  const rankAll = bestAll ? computeRanking('all', '', playerId).me?.rank ?? null : null;
  const entries = all(
    'SELECT r.*, p.name AS player_name FROM runs r JOIN players p ON p.id = r.player_id WHERE r.player_id = ? ORDER BY r.ts DESC LIMIT 40',
    playerId,
  ).map((r) => publicEntry({ ...r, self: true }));
  const stats = get('SELECT COUNT(*) AS runs, COALESCE(MAX(score),0) AS bestScore, COALESCE(SUM(meters),0) AS totalMeters FROM runs WHERE player_id = ?', playerId);
  return {
    ok: true,
    playerId,
    name: player.name,
    weekKey: wk,
    bestWeek: bestWeek ? { ...publicEntry({ ...bestWeek, self: true }), rank: rankWeek } : null,
    bestAll: bestAll ? { ...publicEntry({ ...bestAll, self: true }), rank: rankAll } : null,
    entries,
    stats: { runs: stats.runs || 0, bestScore: stats.bestScore || 0, totalMeters: stats.totalMeters || 0 },
  };
}

// ── Server-side save snapshots (SQLite + optimistic rev) ───────────────────
const FORBIDDEN_KEYS = new Set(['__proto__', 'prototype', 'constructor']);
function isPlainObject(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}
function safeClone(v, depth = 0) {
  if (depth > 8) return null;
  if (v === null) return null;
  const t = typeof v;
  if (t === 'string') return v.length > 2000 ? v.slice(0, 2000) : v;
  if (t === 'number') return Number.isFinite(v) ? v : null;
  if (t === 'boolean') return v;
  if (Array.isArray(v)) return v.slice(0, 200).map((x) => safeClone(x, depth + 1));
  if (isPlainObject(v)) {
    const out = {};
    for (const [k, val] of Object.entries(v).slice(0, 200)) {
      if (FORBIDDEN_KEYS.has(k)) continue;
      out[k] = safeClone(val, depth + 1);
    }
    return out;
  }
  return null;
}
function sanitizeCoreSave(raw) {
  if (!isPlainObject(raw)) return null;
  const src = safeClone(raw);
  const out = {};
  const nums = ['best', 'longest', 'bestLaps', 'balance', 'races', 'flowers', 'day', 'letters', 'closet', 'look', 'board', 'flight', 'music', 'effects'];
  for (const k of nums) if (typeof src[k] === 'number' && Number.isFinite(src[k])) out[k] = src[k];
  for (const k of ['sound', 'showFps']) if (typeof src[k] === 'boolean') out[k] = src[k];
  if (typeof src.quality === 'string' && ['auto', 'high', 'medium'].includes(src.quality)) out.quality = src.quality;
  if (isPlainObject(src.owned)) {
    out.owned = {};
    for (const k of ['look', 'board', 'flight']) {
      if (Array.isArray(src.owned[k])) out.owned[k] = src.owned[k].filter((x) => Number.isInteger(x) && x >= 0 && x < 50).slice(0, 50);
    }
  }
  if (isPlainObject(src.lastRide)) out.lastRide = src.lastRide;
  return out;
}
function sanitizeMetaSave(raw) {
  if (!isPlainObject(raw)) return null;
  const src = safeClone(raw);
  const out = { version: 3 };
  if (typeof src.playerId === 'string' && PLAYER_RE.test(src.playerId)) out.playerId = src.playerId;
  if (typeof src.nickname === 'string') out.nickname = sanitizeName(src.nickname);
  if (typeof src.nicknameChosen === 'boolean') out.nicknameChosen = src.nicknameChosen;
  for (const k of ['character', 'theme', 'boardId', 'flightId']) if (typeof src[k] === 'string' && TOKEN_RE.test(src[k])) out[k] = src[k];
  for (const k of ['ownedBoards', 'ownedFlights']) {
    if (Array.isArray(src[k])) out[k] = src[k].filter((x) => typeof x === 'string' && TOKEN_RE.test(x)).slice(0, 40);
  }
  for (const k of ['mastery', 'eggStats']) {
    if (isPlainObject(src[k])) {
      out[k] = {};
      for (const [kk, vv] of Object.entries(src[k]).slice(0, 40)) {
        if (TOKEN_RE.test(kk) && (isPlainObject(vv) || typeof vv === 'number')) out[k][kk] = vv;
      }
    }
  }
  if (isPlainObject(src.upgrades)) {
    out.upgrades = {};
    for (const id of ['magnet', 'jet', 'shoes', 'double', 'shield']) {
      const lv = src.upgrades[id];
      if (Number.isInteger(lv) && lv >= 1 && lv <= 10) out.upgrades[id] = lv;
    }
  }
  if (src.lastResult === null || isPlainObject(src.lastResult)) out.lastResult = src.lastResult;
  if (typeof src.doubleTapHint === 'boolean') out.doubleTapHint = src.doubleTapHint;
  if (typeof src.createdAt === 'number' && Number.isFinite(src.createdAt)) out.createdAt = src.createdAt;
  // v2.8: offline score queue travels with the cloud save so a player can
  // switch browsers/devices before the queued runs are flushed.
  if (Array.isArray(src.pendingScores)) {
    out.pendingScores = src.pendingScores
      .filter((p) => isPlainObject(p) && typeof p.runId === 'string' && p.runId.length <= 64)
      .slice(0, 20)
      .map((p) => ({
        runId: p.runId,
        name: typeof p.name === 'string' ? p.name.slice(0, 40) : '',
        character: typeof p.character === 'string' && TOKEN_RE.test(p.character) ? p.character : 'melody',
        board: typeof p.board === 'string' && TOKEN_RE.test(p.board) ? p.board : 'core0',
        flight: typeof p.flight === 'string' && TOKEN_RE.test(p.flight) ? p.flight : 'core0',
        score: Number.isFinite(p.score) ? p.score : 0,
        meters: Number.isFinite(p.meters) ? p.meters : 0,
        coins: Number.isFinite(p.coins) ? p.coins : 0,
        bonus: Number.isFinite(p.bonus) ? p.bonus : 0,
      }));
  }
  return out;
}

// ── Live presence (in memory, heartbeat TTL) ───────────────────────────────
const presence = new Map();
const PRESENCE_TTL = 75000;
function cleanPresence() {
  const now = Date.now();
  for (const [id, p] of presence) if (!p || now - p.at > PRESENCE_TTL) presence.delete(id);
}
function presenceCounts() {
  cleanPresence();
  let playing = 0;
  for (const p of presence.values()) if (p.state === 'play') playing += 1;
  return { online: presence.size, playing };
}

function computeStats() {
  const counts = presenceCounts();
  const today = get('SELECT COALESCE(SUM(runs),0) AS runs, COALESCE(SUM(pk_matches),0) AS pk FROM daily_counters WHERE day = ?', dayKey()) || { runs: 0, pk: 0 };
  const todayPlayers = get('SELECT COUNT(*) AS c FROM daily_stats WHERE day = ?', dayKey())?.c || 0;
  const peak = Math.max(counterValue('peak_online'), counts.online);
  const recent = all(
    'SELECT r.*, p.name AS player_name FROM runs r JOIN players p ON p.id = r.player_id ORDER BY r.ts DESC LIMIT 8',
  ).map((r) => ({ name: r.player_name, character: r.character, score: r.score, meters: r.meters, date: r.date, ts: r.ts }));
  cleanRooms();
  let waitingRooms = 0;
  let racingRooms = 0;
  for (const room of rooms.values()) {
    if (room.status === 'waiting' || room.status === 'ready') waitingRooms += 1;
    else if (room.status === 'racing') racingRooms += 1;
  }
  return {
    online: counts.online,
    playing: counts.playing,
    totalPlayers: totalPlayersCount(),
    runsTotal: counterValue('runs_total'),
    today: { players: todayPlayers, runs: today.runs || 0, pkMatches: today.pk || 0 },
    peakOnline: peak,
    pk: { rooms: rooms.size, waiting: waitingRooms, racing: racingRooms },
    recent,
    weekKey: weekKey(),
    serverTime: Date.now(),
  };
}

// ── PK rooms (in memory; 2–4 player friend rooms + 2-player quick match) ────
const rooms = new Map();
let pkQuickQueue = [];
const pkInviteWaiters = [];
const PK_CODE_RE = /^[A-Z2-9]{4,6}$/;
const PK_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PK_ROOM_TTL = 30 * 60 * 1000;
const PK_FINISHED_TTL = 15 * 60 * 1000;
const PK_SIDE_TIMEOUT = 120000;
const PK_WATCH_TTL = 8000;
const PK_FRAMES_TTL = 3500;
const PK_LIVE_WAIT_MS = 1200;
const PK_RTC_MSG_TTL = 15000;
const PK_DANMAKU_TTL = 5000;
const PK_DANMAKU_MAX = 30;
const PK_DANMAKU_WAIT_MS = 900;
const PK_RTC_WAIT_MS = 1500;
const PK_RTC_KINDS = new Set(['request', 'offer', 'answer', 'ice', 'bye']);
const PK_INVITE_TTL = 45000;
const PK_INVITE_WAIT_MS = 1200;
const PK_INVITE_ID_RE = /^q[a-z0-9]{6,32}$/;
const PK_SLOTS = ['host', 'guest', 'third', 'fourth'];
const PK_STATES = new Set(['idle', 'run', 'jump', 'roll', 'board', 'jet', 'stumble', 'crash']);

function newPkCode() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    let code = '';
    for (let i = 0; i < 5; i += 1) code += PK_CODE_ALPHABET[Math.floor(Math.random() * PK_CODE_ALPHABET.length)];
    if (!rooms.has(code)) return code;
  }
  return `P${Date.now().toString(36).toUpperCase().slice(-4)}`;
}
function cleanRooms() {
  const now = Date.now();
  for (const [code, room] of rooms) {
    const ttl = room.status === 'finished' ? PK_FINISHED_TTL : PK_ROOM_TTL;
    if (now - room.createdAt > ttl) rooms.delete(code);
  }
  pkQuickQueue = pkQuickQueue.filter((code) => rooms.has(code));
}
function prunePkWatchers(room, now = Date.now()) {
  if (!room?.watchers) return;
  for (const [viewerId, w] of Object.entries(room.watchers)) {
    if (!w || now - (w.at || 0) > PK_WATCH_TTL) delete room.watchers[viewerId];
  }
}
function setPkWatcher(room, viewerId, targetId, mode = 'frames', now = Date.now()) {
  if (!room || !viewerId) return;
  room.watchers = room.watchers || {};
  if (!targetId || targetId === viewerId) {
    delete room.watchers[viewerId];
    return;
  }
  let w = room.watchers[viewerId];
  if (!w || w.target !== targetId) w = { target: targetId };
  w.target = targetId;
  w.at = now;
  if (mode === 'rtc') {
    w.rtc = true;
    w.rtcAt = now;
  } else {
    w.frames = true;
    w.framesAt = now;
  }
  room.watchers[viewerId] = w;
}
function pkWatchCounts(room, targetId, now = Date.now()) {
  if (!room) return { viewers: 0, frameViewers: 0 };
  prunePkWatchers(room, now);
  let viewers = 0;
  let frameViewers = 0;
  for (const [viewerId, w] of Object.entries(room.watchers || {})) {
    if (viewerId === targetId || w.target !== targetId) continue;
    const framesFresh = !!(w.frames && now - (w.framesAt || 0) <= PK_FRAMES_TTL);
    const rtcFresh = !!(w.rtc && now - (w.rtcAt || 0) <= PK_WATCH_TTL);
    if (framesFresh || rtcFresh) viewers += 1;
    if (framesFresh) frameViewers += 1;
  }
  return { viewers, frameViewers };
}
function pkViewerCount(room, targetId, now = Date.now()) {
  return pkWatchCounts(room, targetId, now).viewers;
}
function pkFrameViewerCount(room, targetId, now = Date.now()) {
  return pkWatchCounts(room, targetId, now).frameViewers;
}
function pkFrameDataUrl(frame) {
  if (!frame) return null;
  if (frame.image) return frame.image;
  if (frame.buf) return `data:${frame.mime || 'image/jpeg'};base64,${frame.buf.toString('base64')}`;
  return null;
}
function pkLiveHeaders(room, targetId, now = Date.now()) {
  const side = pkMember(room, targetId);
  const frame = room.frames?.[targetId] || null;
  const done = !!side?.done;
  const score = done ? side.score || 0 : side?.progress?.score || 0;
  const meters = done ? side.meters || 0 : side?.progress?.meters || 0;
  const state = done ? 'done' : side?.progress?.state || 'idle';
  return {
    'cache-control': 'no-store',
    'access-control-expose-headers': 'x-frame-at,x-target,x-viewers,x-frame-viewers,x-room-status,x-score,x-meters,x-state,x-done,x-lane,x-y,x-frame-w,x-frame-h',
    'x-target': targetId,
    'x-frame-at': String(frame?.at || 0),
    'x-viewers': String(pkViewerCount(room, targetId, now)),
    'x-frame-viewers': String(pkFrameViewerCount(room, targetId, now)),
    'x-room-status': room.status,
    'x-score': String(score),
    'x-meters': String(meters),
    'x-state': String(state),
    'x-done': done ? '1' : '0',
    'x-lane': String(side?.progress?.lane || 0),
    'x-y': String(side?.progress?.y || 0),
    'x-frame-w': String(frame?.w || 0),
    'x-frame-h': String(frame?.h || 0),
  };
}
function pkSendLiveResponse(res, room, targetId, frame, now = Date.now()) {
  if (!res || res.writableEnded) return;
  const headers = { ...pkLiveHeaders(room, targetId, now), ...SECURITY_HEADERS };
  if (!frame) {
    res.writeHead(204, headers);
    res.end();
    return;
  }
  headers['content-type'] = frame.mime || 'image/jpeg';
  headers['content-length'] = String(frame.buf ? frame.buf.length : Buffer.byteLength(frame.image || ''));
  headers['x-frame-at'] = String(frame.at || 0);
  res.writeHead(200, headers);
  res.end(frame.buf || Buffer.from(String(frame.image || '')));
}
function removePkLiveWaiter(room, waiter) {
  if (!room?.liveWaiters || !waiter) return;
  const i = room.liveWaiters.indexOf(waiter);
  if (i >= 0) room.liveWaiters.splice(i, 1);
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
}
function flushPkLiveWaiters(room, targetId = '', now = Date.now()) {
  if (!room?.liveWaiters?.length) return;
  for (const w of [...room.liveWaiters]) {
    if (targetId && w.target !== targetId) continue;
    const frame = room.frames?.[w.target];
    if (!frame || !(frame.at > (w.since || 0))) continue;
    removePkLiveWaiter(room, w);
    pkSendLiveResponse(w.res, room, w.target, frame, now);
  }
}
function closePkLiveWaiters(room) {
  if (!room?.liveWaiters?.length) return;
  for (const w of [...room.liveWaiters]) {
    removePkLiveWaiter(room, w);
    pkSendLiveResponse(w.res, room, w.target, null, Date.now());
  }
}
function pkRtcResponse(waiter, room, messages, extra = {}) {
  if (!waiter || waiter.done) return;
  waiter.done = true;
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
  if (room?.rtcWaiters) {
    const i = room.rtcWaiters.indexOf(waiter);
    if (i >= 0) room.rtcWaiters.splice(i, 1);
  }
  const res = waiter.res;
  if (!res || res.writableEnded) return;
  json(res, 200, { ok: true, messages, cursor: room?.rtcSeq || 0, ...extra });
}
function removePkRtcWaiter(room, waiter) {
  if (!room?.rtcWaiters || !waiter) return;
  const i = room.rtcWaiters.indexOf(waiter);
  if (i >= 0) room.rtcWaiters.splice(i, 1);
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
}
function flushPkRtcWaiters(room, toPlayerId) {
  if (!room?.rtcWaiters?.length) return;
  for (const w of [...room.rtcWaiters]) {
    if (w.playerId !== toPlayerId) continue;
    const msgs = (room.rtcMessages || []).filter((m) => m.to === w.playerId && m.id > (w.since || 0));
    if (!msgs.length) continue;
    pkRtcResponse(w, room, msgs);
  }
}
function closePkRtcWaiters(room, playerId = '') {
  if (!room?.rtcWaiters?.length) return;
  for (const w of [...room.rtcWaiters]) {
    if (playerId && w.playerId !== playerId) continue;
    pkRtcResponse(w, room, [], { closed: true });
  }
}
function removePkDanmakuWaiter(room, waiter) {
  if (!room?.danmakuWaiters || !waiter) return;
  const i = room.danmakuWaiters.indexOf(waiter);
  if (i >= 0) room.danmakuWaiters.splice(i, 1);
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
}

function flushPkDanmakuWaiters(room, targetId, now = Date.now()) {
  if (!room?.danmakuWaiters?.length || !targetId) return;
  prunePkDanmaku(room, now);
  for (const w of [...room.danmakuWaiters]) {
    if (w.target !== targetId || w.done) continue;
    const msgs = (room.danmaku || []).filter((m) => m.to === targetId && m.id > (w.since || 0));
    if (!msgs.length) continue;
    w.done = true;
    removePkDanmakuWaiter(room, w);
    json(w.res, 200, { ok: true, target: targetId, messages: msgs, cursor: room.danmakuSeq || 0 });
  }
}

function closePkDanmakuWaiters(room, playerId = '') {
  if (!room?.danmakuWaiters?.length) return;
  for (const w of [...room.danmakuWaiters]) {
    if (playerId && w.playerId !== playerId) continue;
    w.done = true;
    removePkDanmakuWaiter(room, w);
    if (!w.res || w.res.writableEnded) continue;
    json(w.res, 200, { ok: true, target: w.target, messages: [], cursor: room.danmakuSeq || 0, closed: true });
  }
}

function prunePkDanmaku(room, now = Date.now()) {
  if (!room?.danmaku?.length) return;
  room.danmaku = room.danmaku.filter((m) => m && now - (m.at || 0) <= PK_DANMAKU_TTL);
  if (room.danmaku.length > PK_DANMAKU_MAX) room.danmaku = room.danmaku.slice(-PK_DANMAKU_MAX);
}

function prunePkRtcMessages(room, now = Date.now()) {
  if (!room?.rtcMessages?.length) return;
  room.rtcMessages = room.rtcMessages.filter((m) => m && now - (m.at || 0) <= PK_RTC_MSG_TTL);
  if (room.rtcMessages.length > 160) room.rtcMessages = room.rtcMessages.slice(-160);
}
function pkSide(body, slot = 'host') {
  const playerId = String(body?.playerId || '');
  if (!PLAYER_RE.test(playerId)) return null;
  return {
    slot,
    playerId,
    name: sanitizeName(body.name) || defaultCourierName(playerId),
    character: token(body.character, 'melody') || 'melody',
    board: token(body.board, 'core0') || 'core0',
    flight: token(body.flight, 'core0') || 'core0',
    progress: { score: 0, meters: 0, state: 'idle', lane: 0, y: 0, at: 0 },
    score: null,
    meters: null,
    done: false,
    scoreAt: 0,
    runId: '',
  };
}
function resetPkSide(side) {
  if (!side) return;
  side.progress = { score: 0, meters: 0, state: 'idle', lane: 0, y: 0, at: 0 };
  side.score = null;
  side.meters = null;
  side.done = false;
  side.scoreAt = 0;
  side.runId = '';
}
function pkSideView(side) {
  if (!side) return null;
  return {
    slot: side.slot,
    playerId: side.playerId,
    name: side.name,
    character: side.character,
    board: side.board,
    flight: side.flight,
    done: side.done,
    score: side.score,
    meters: side.meters,
    progress: side.progress,
  };
}
function pkMember(room, playerId) {
  if (!room || !playerId) return null;
  return room.members.find((m) => m.playerId === playerId) || null;
}
function pkRoomByPlayer(playerId) {
  cleanRooms();
  for (const room of rooms.values()) {
    const side = pkMember(room, playerId);
    if (side) return { room, side };
  }
  return null;
}
function nextPkSlot(room) {
  const allowed = PK_SLOTS.slice(0, room.maxPlayers);
  const used = new Set(room.members.map((m) => m.slot));
  return allowed.find((slot) => !used.has(slot)) || null;
}
function finalizePkRoom(room, reason) {
  room.status = 'finished';
  room.watchers = {};
  closePkLiveWaiters(room);
  closePkRtcWaiters(room);
  room.rtcMessages = [];
  room.finishedAt = Date.now();
  room.reason = reason;
  room.updatedAt = Date.now();
  const done = room.members.filter((m) => m.done).sort((a, b) => b.score - a.score || b.meters - a.meters || a.scoreAt - b.scoreAt);
  const undone = room.members.filter((m) => !m.done).sort((a, b) => (b.progress?.meters || 0) - (a.progress?.meters || 0));
  const ordered = [...done, ...undone];
  room.ranking = ordered.map((m, i) => ({
    slot: m.slot, playerId: m.playerId, name: m.name, character: m.character,
    score: m.score, meters: m.meters, done: m.done, rank: i + 1,
  }));
  if (room.members.length === 2) {
    const a = room.members[0];
    const b = room.members[1];
    if (a.done && b.done) {
      const diff = a.score - b.score;
      const mdiff = a.meters - b.meters;
      room.winner = diff > 0 ? a.slot : diff < 0 ? b.slot : mdiff > 0 ? a.slot : mdiff < 0 ? b.slot : 'draw';
    } else {
      room.winner = a.done ? a.slot : b.done ? b.slot : 'draw';
    }
  } else {
    const top = room.ranking[0];
    const second = room.ranking[1];
    if (top && second && top.done && second.done && top.score === second.score && top.meters === second.meters) room.winner = 'draw';
    else room.winner = top?.slot || 'draw';
  }
}
function applyPkTimeout(room) {
  if (!room || room.status !== 'racing' || room.members.length < 2) return;
  const done = room.members.filter((m) => m.done);
  if (!done.length || done.length === room.members.length) return;
  const latestDone = Math.max(...done.map((m) => m.scoreAt || 0));
  if (latestDone && Date.now() - latestDone > PK_SIDE_TIMEOUT) finalizePkRoom(room, 'timeout');
}
function pkView(room, playerId) {
  applyPkTimeout(room);
  const now = Date.now();
  prunePkWatchers(room, now);
  const views = room.members.map((m) => {
    const c = pkWatchCounts(room, m.playerId, now);
    return { ...pkSideView(m), viewers: c.viewers, frameViewers: c.frameViewers };
  });
  const host = views.find((v) => v.slot === 'host') || null;
  const guest = views.find((v) => v.slot === 'guest') || null;
  const me = pkMember(room, playerId);
  const myView = views.find((v) => v.playerId === playerId) || null;
  return {
    code: room.code,
    mode: room.mode,
    maxPlayers: room.maxPlayers,
    minPlayers: 2,
    status: room.status,
    seed: room.seed,
    createdAt: room.createdAt,
    updatedAt: room.updatedAt,
    members: views,
    host,
    guest,
    winner: room.winner || null,
    reason: room.reason || null,
    ranking: room.ranking || null,
    you: me?.slot || null,
    viewers: myView?.viewers || 0,
    frameViewers: myView?.frameViewers || 0,
  };
}
function presenceOnlineExcept(playerId) {
  cleanPresence();
  let count = 0;
  for (const id of presence.keys()) if (id !== playerId) count += 1;
  return count;
}
function newPkInviteId() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const id = `q${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    if (PK_INVITE_ID_RE.test(id)) return id;
  }
  return `q${Date.now().toString(36)}abcdef`;
}
function ensurePkQuickInvite(room) {
  const now = Date.now();
  if (!room.quickInvite || typeof room.quickInvite !== 'object') {
    room.quickInvite = { id: newPkInviteId(), createdAt: now, expiresAt: now + PK_INVITE_TTL, declined: {}, matchedBy: '' };
  } else {
    if (!room.quickInvite.declined || typeof room.quickInvite.declined !== 'object') room.quickInvite.declined = {};
    if (!room.quickInvite.createdAt) room.quickInvite.createdAt = now;
    room.quickInvite.expiresAt = now + PK_INVITE_TTL;
  }
  return room.quickInvite;
}
function pkInvitePayloadFor(playerId) {
  cleanRooms();
  const now = Date.now();
  const invites = [];
  let outgoing = null;
  for (const room of rooms.values()) {
    if (room.mode !== 'quick' || !room.quickInvite) continue;
    const inv = room.quickInvite;
    const host = room.members?.[0] || null;
    if (host && host.playerId === playerId) {
      outgoing = {
        id: inv.id,
        expiresAt: inv.expiresAt,
        declined: Object.keys(inv.declined || {}).length,
        online: Math.max(0, presenceCounts().online - 1),
        status: room.status,
      };
      continue;
    }
    if (room.status !== 'waiting' || (room.members?.length || 0) !== 1) continue;
    if (inv.matchedBy || now >= inv.expiresAt) continue;
    if (inv.declined && inv.declined[playerId]) continue;
    invites.push({
      id: inv.id,
      fromPlayerId: host.playerId,
      fromName: host.name,
      character: host.character,
      createdAt: inv.createdAt || 0,
      expiresAt: inv.expiresAt,
      online: presenceCounts().online,
    });
  }
  invites.sort((a, b) => b.createdAt - a.createdAt);
  return { ok: true, invites: invites.slice(0, 5), outgoing, online: presenceCounts().online, now };
}
function pkSendInviteResponse(waiter, extra = {}) {
  if (!waiter || waiter.done) return;
  waiter.done = true;
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
  const i = pkInviteWaiters.indexOf(waiter);
  if (i >= 0) pkInviteWaiters.splice(i, 1);
  if (!waiter.res || waiter.res.writableEnded) return;
  json(waiter.res, 200, { ...pkInvitePayloadFor(waiter.playerId), ...extra });
}
function flushPkInviteWaiters(onlyPlayerId = '') {
  if (!pkInviteWaiters.length) return;
  for (const w of [...pkInviteWaiters]) {
    if (onlyPlayerId && w.playerId !== onlyPlayerId) continue;
    pkSendInviteResponse(w);
  }
}
function removePkInviteWaiter(waiter) {
  if (!waiter || waiter.done) return;
  waiter.done = true;
  if (waiter.timer) clearTimeout(waiter.timer);
  waiter.timer = 0;
  const i = pkInviteWaiters.indexOf(waiter);
  if (i >= 0) pkInviteWaiters.splice(i, 1);
}
function createPkRoom(mode, side, maxPlayers = 2) {
  const code = newPkCode();
  const hostSide = { ...side, slot: 'host' };
  resetPkSide(hostSide);
  const room = {
    code,
    mode,
    maxPlayers: mode === 'quick' ? 2 : maxPlayers === 4 ? 4 : 2,
    seed: Math.floor(Math.random() * 0xffffffff) >>> 0,
    status: 'waiting',
    members: [hostSide],
    winner: null,
    reason: null,
    ranking: null,
    frames: {},
    watchers: {},
    liveWaiters: [],
    rtcSeq: 0,
    rtcMessages: [],
    rtcWaiters: [],
    danmakuSeq: 0,
    danmaku: [],
    danmakuWaiters: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    finishedAt: 0,
  };
  rooms.set(code, room);
  return room;
}

function json(res, status, body) {
  const text = JSON.stringify(body);
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(text),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  };
  if (ALLOW_ORIGIN) headers['access-control-allow-origin'] = ALLOW_ORIGIN;
  res.writeHead(status, headers);
  res.end(text);
}

function readBody(req, limit = 16384) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        rejectBody(Object.assign(new Error('body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolveBody(raw ? JSON.parse(raw) : {});
      } catch {
        rejectBody(Object.assign(new Error('invalid json'), { status: 400 }));
      }
    });
    req.on('error', rejectBody);
  });
}

const buckets = new Map();
function allowApi(ip, bucket, limit) {
  const now = Date.now();
  const windowMs = 10000;
  const key = `${ip}|${bucket}`;
  let b = buckets.get(key);
  if (!b || now - b.start > windowMs) {
    b = { start: now, count: 0 };
    buckets.set(key, b);
  }
  b.count += 1;
  if (buckets.size > 8000) {
    for (const [k, val] of buckets) if (now - val.start > windowMs) buckets.delete(k);
  }
  return b.count <= limit;
}
function readRawBody(req, limit = 380000) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        rejectBody(Object.assign(new Error('body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks)));
    req.on('error', () => rejectBody(Object.assign(new Error('body read failed'), { status: 400 })));
  });
}
function apiBucket(method, path) {
  if (path === '/api/pk/rtc' || path === '/api/pk/watch' || path === '/api/pk/invites') return ['pkrtc', 2400];
  if (path === '/api/pk/danmaku') return ['pkdanmaku', 180];
  if (path === '/api/pk/live' || path === '/api/pk/live/frame') return ['pklive', 1200];
  if (method !== 'POST') return ['read', 300];
  if (path === '/api/pk/frame' || path === '/api/pk/frame-bin') return ['pkframe', 1200];
  if (path === '/api/scores' || path === '/api/profile') return ['write', 20];
  if (path.startsWith('/api/recover')) return ['recover', 20];
  if (path === '/api/save') return ['save', 60];
  if (path === '/api/presence') return ['presence', 60];
  if (path.startsWith('/api/pk/')) return ['pk', 120];
  return ['write', 20];
}

async function handleApi(req, res, url) {
  const path = url.pathname;
  const ip = req.socket.remoteAddress || 'unknown';
  if (req.method === 'OPTIONS') {
    if (!ALLOW_ORIGIN) {
      json(res, 404, { ok: false, error: 'unknown api' });
      return;
    }
    res.writeHead(204, {
      'access-control-allow-origin': ALLOW_ORIGIN,
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'access-control-max-age': '600',
    });
    res.end();
    return;
  }
  const [bucket, limit] = apiBucket(req.method, path);
  if (path !== '/api/health' && !allowApi(ip, bucket, limit)) {
    res.writeHead(429, { 'content-type': 'application/json; charset=utf-8', 'retry-after': '10', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ ok: false, error: 'too many requests' }));
    return;
  }
  if (path === '/api/health' && req.method === 'GET') {
    const counts = presenceCounts();
    json(res, 200, {
      ok: true,
      service: 'midnight-melody-leaderboard',
      storage: 'sqlite',
      players: get('SELECT COUNT(*) AS c FROM players').c,
      weekKey: weekKey(),
      online: counts.online,
      playing: counts.playing,
    });
    return;
  }
  if (path === '/api/stats' && req.method === 'GET') {
    json(res, 200, { ok: true, ...computeStats() });
    return;
  }
  if (path === '/api/presence' && req.method === 'POST') {
    const body = await readBody(req);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const rawState = String(body.state || 'menu');
    if (rawState === 'leave') {
      presence.delete(playerId);
    } else {
      const state = ['menu', 'play', 'intro', 'crash', 'result'].includes(rawState) ? rawState : 'menu';
      const normalized = state === 'intro' || state === 'crash' ? 'play' : state;
      presence.set(playerId, {
        at: Date.now(),
        state: normalized,
        name: sanitizeName(body.name),
        character: token(body.character, 'melody') || 'melody',
      });
      touchDaily(playerId);
      const counts = presenceCounts();
      if (counts.online > counterValue('peak_online')) bumpCounterMax('peak_online', counts.online);
    }
    json(res, 200, { ok: true, ...presenceCounts() });
    return;
  }
  if (path === '/api/save' && req.method === 'GET') {
    const playerId = url.searchParams.get('playerId') || '';
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const cur = get('SELECT * FROM saves WHERE player_id = ?', playerId);
    if (!cur) return json(res, 200, { ok: true, playerId, exists: false, rev: 0 });
    let core = {};
    let meta = {};
    try {
      core = JSON.parse(cur.core_json);
    } catch {
      core = {};
    }
    try {
      meta = JSON.parse(cur.meta_json);
    } catch {
      meta = {};
    }
    json(res, 200, { ok: true, playerId, exists: true, rev: cur.rev, updatedAt: cur.updated_at, save: { core, meta } });
    return;
  }
  if (path === '/api/save' && req.method === 'POST') {
    const body = await readBody(req, 65536);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const core = sanitizeCoreSave(body.core);
    const meta = sanitizeMetaSave(body.meta);
    if (!core && !meta) return json(res, 400, { ok: false, error: 'invalid save payload' });
    const snapshot = { core: core || {}, meta: meta || {} };
    let adjustedName = '';
    if (snapshot.meta?.nickname) {
      const desired = sanitizeName(snapshot.meta.nickname);
      ensurePlayer(playerId);
      const curName = get('SELECT name FROM players WHERE id = ?', playerId)?.name || '';
      if (desired && !isNameTaken(desired, playerId)) {
        snapshot.meta.nickname = desired;
      } else {
        const fallback = curName || uniqueDefaultName(playerId);
        snapshot.meta.nickname = fallback;
        snapshot.meta.nicknameChosen = true;
        if (desired && nameKey(desired) !== nameKey(fallback)) adjustedName = fallback;
      }
    }
    if (Buffer.byteLength(JSON.stringify(snapshot)) > 24000) return json(res, 413, { ok: false, error: 'save too large' });
    const baseRev = Number.isInteger(body.rev) ? body.rev : 0;
    const cur = get('SELECT * FROM saves WHERE player_id = ?', playerId);
    if (cur && baseRev < cur.rev) {
      let curCore = {};
      let curMeta = {};
      try {
        curCore = JSON.parse(cur.core_json);
        curMeta = JSON.parse(cur.meta_json);
      } catch {
        /* empty */
      }
      return json(res, 409, {
        ok: false, error: 'save conflict',
        current: { rev: cur.rev, updatedAt: cur.updated_at, save: { core: curCore, meta: curMeta } },
      });
    }
    const rev = (cur?.rev || 0) + 1;
    const now = Date.now();
    run(
      `INSERT INTO saves(player_id, rev, updated_at, core_json, meta_json) VALUES(?,?,?,?,?)
       ON CONFLICT(player_id) DO UPDATE SET rev = excluded.rev, updated_at = excluded.updated_at, core_json = excluded.core_json, meta_json = excluded.meta_json`,
      playerId,
      rev,
      now,
      JSON.stringify(snapshot.core),
      JSON.stringify(snapshot.meta),
    );
    if (snapshot.meta?.nickname) run('UPDATE players SET name = ?, updated_at = ? WHERE id = ?', snapshot.meta.nickname, now, playerId);
    if (adjustedName) json(res, 200, { ok: true, rev, updatedAt: now, name: adjustedName, nameAdjusted: true });
    else json(res, 200, { ok: true, rev, updatedAt: now });
    return;
  }
  if (path === '/api/pk/room' && req.method === 'POST') {
    const body = await readBody(req);
    const side = pkSide(body);
    if (!side) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    const existing = pkRoomByPlayer(side.playerId);
    if (existing) {
      const r = existing.room;
      const reusableWait = r.status === 'waiting' && r.members.length === 1 && r.members[0].playerId === side.playerId && (r.mode === 'friend' || r.mode === 'quick');
      if (reusableWait) {
        rooms.delete(r.code);
        pkQuickQueue = pkQuickQueue.filter((c) => c !== r.code);
      } else {
        return json(res, 409, { ok: false, error: 'already in a pk room', code: 'already_in_room', room: pkView(r, side.playerId) });
      }
    }
    const room = createPkRoom('friend', side, Number(body.maxPlayers) === 4 ? 4 : 2);
    touchDaily(side.playerId);
    json(res, 200, { ok: true, room: pkView(room, side.playerId) });
    return;
  }
  if (path === '/api/pk/join' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    const side = pkSide(body);
    if (!side) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (pkMember(room, side.playerId)) return json(res, 200, { ok: true, room: pkView(room, side.playerId) });
    const existingOther = pkRoomByPlayer(side.playerId);
    if (existingOther && existingOther.room.code !== code) {
      return json(res, 409, { ok: false, error: 'already in a pk room', code: 'already_in_room', room: pkView(existingOther.room, side.playerId) });
    }
    if (room.members.length >= room.maxPlayers) return json(res, 409, { ok: false, error: 'room full' });
    if (room.status === 'finished') return json(res, 409, { ok: false, error: 'room closed' });
    if (room.status === 'racing') return json(res, 409, { ok: false, error: 'race started' });
    const slot = nextPkSlot(room);
    if (!slot) return json(res, 409, { ok: false, error: 'room full' });
    const joined = { ...side, slot };
    resetPkSide(joined);
    room.members.push(joined);
    room.status = room.members.length >= 2 ? 'ready' : 'waiting';
    room.updatedAt = Date.now();
    pkQuickQueue = pkQuickQueue.filter((c) => c !== code);
    touchDaily(side.playerId);
    touchDaily(room.members[0].playerId);
    json(res, 200, { ok: true, room: pkView(room, side.playerId) });
    return;
  }
  if (path === '/api/pk/room' && req.method === 'GET') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const playerId = url.searchParams.get('playerId') || '';
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId)) return json(res, 403, { ok: false, error: 'not a member' });
    json(res, 200, { ok: true, room: pkView(room, playerId) });
    return;
  }
  if (path === '/api/pk/quick' && req.method === 'POST') {
    const body = await readBody(req);
    const side = pkSide(body);
    if (!side) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    const existing = pkRoomByPlayer(side.playerId);
    if (existing) {
      const room = existing.room;
      if (room.mode === 'quick') {
        const waitingSolo = room.status === 'waiting' && room.members.length === 1 && room.members[0].playerId === side.playerId;
        if (waitingSolo) {
          const inv = ensurePkQuickInvite(room);
          room.updatedAt = Date.now();
          flushPkInviteWaiters();
          return json(res, 200, {
            ok: true,
            matched: false,
            room: pkView(room, side.playerId),
            online: presenceCounts().online,
            invite: { id: inv.id, expiresAt: inv.expiresAt, declined: Object.keys(inv.declined || {}).length },
          });
        }
        return json(res, 200, { ok: true, matched: room.members.length >= 2, room: pkView(room, side.playerId) });
      }
      if (room.members.length === 1 && room.members[0].playerId === side.playerId && room.status === 'waiting') {
        rooms.delete(room.code);
      } else {
        return json(res, 409, { ok: false, error: 'already in a pk room', code: 'already_in_room', room: pkView(room, side.playerId) });
      }
    }
    let partnerCode = null;
    for (const code of pkQuickQueue) {
      const r = rooms.get(code);
      if (r && r.mode === 'quick' && r.status === 'waiting' && r.members.length === 1 && r.members[0].playerId !== side.playerId) {
        partnerCode = code;
        break;
      }
    }
    if (partnerCode) {
      const room = rooms.get(partnerCode);
      const partner = { ...side, slot: 'guest' };
      resetPkSide(partner);
      room.members.push(partner);
      room.status = 'ready';
      if (!room.quickInvite) ensurePkQuickInvite(room);
      room.quickInvite.matchedBy = side.playerId;
      room.updatedAt = Date.now();
      pkQuickQueue = pkQuickQueue.filter((c) => c !== partnerCode);
      touchDaily(side.playerId);
      touchDaily(room.members[0].playerId);
      flushPkInviteWaiters();
      return json(res, 200, { ok: true, matched: true, room: pkView(room, side.playerId) });
    }
    const room = createPkRoom('quick', side, 2);
    const inv = ensurePkQuickInvite(room);
    pkQuickQueue.push(room.code);
    touchDaily(side.playerId);
    flushPkInviteWaiters();
    json(res, 200, {
      ok: true,
      matched: false,
      room: pkView(room, side.playerId),
      online: presenceCounts().online,
      invite: { id: inv.id, expiresAt: inv.expiresAt, declined: 0 },
    });
    return;
  }
  if (path === '/api/pk/current' && req.method === 'GET') {
    const playerId = url.searchParams.get('playerId') || '';
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    const found = pkRoomByPlayer(playerId);
    if (!found) return json(res, 200, { ok: true, inRoom: false, code: null, room: null });
    json(res, 200, { ok: true, inRoom: true, code: found.room.code, room: pkView(found.room, playerId) });
    return;
  }
  if (path === '/api/pk/invites' && req.method === 'GET') {
    const playerId = url.searchParams.get('playerId') || '';
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const payload = pkInvitePayloadFor(playerId);
    const wantLong = url.searchParams.get('long') === '1';
    if (payload.invites.length || !wantLong) {
      json(res, 200, payload);
      return;
    }
    const waiter = { playerId, res, timer: 0, done: false };
    pkInviteWaiters.push(waiter);
    const cleanup = () => removePkInviteWaiter(waiter);
    req.on('close', cleanup);
    res.on('close', cleanup);
    waiter.timer = setTimeout(() => {
      if (waiter.done) return;
      pkSendInviteResponse(waiter);
    }, PK_INVITE_WAIT_MS);
    return;
  }
  if (path === '/api/pk/invite/accept' && req.method === 'POST') {
    const body = await readBody(req);
    const id = String(body.id || '');
    const side = pkSide(body);
    if (!PK_INVITE_ID_RE.test(id)) return json(res, 400, { ok: false, error: 'invalid invite' });
    if (!side) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    let room = null;
    for (const r of rooms.values()) {
      if (r.quickInvite?.id === id) {
        room = r;
        break;
      }
    }
    if (!room || room.mode !== 'quick' || room.status !== 'waiting' || (room.members?.length || 0) !== 1) {
      return json(res, 409, { ok: false, error: '该随机匹配邀请已失效', code: 'invite_closed' });
    }
    if (room.quickInvite.matchedBy) return json(res, 409, { ok: false, error: '该随机匹配已被其他玩家接受', code: 'invite_closed' });
    const host = room.members[0];
    if (!host || host.playerId === side.playerId) return json(res, 400, { ok: false, error: 'cannot accept own invite' });
    const now = Date.now();
    if (now >= room.quickInvite.expiresAt) return json(res, 409, { ok: false, error: '该随机匹配邀请已过期', code: 'invite_expired' });
    if (room.members.length >= room.maxPlayers) return json(res, 409, { ok: false, error: 'room full' });
    const existing = pkRoomByPlayer(side.playerId);
    if (existing) {
      if (existing.room === room) return json(res, 200, { ok: true, matched: true, room: pkView(room, side.playerId) });
      return json(res, 409, { ok: false, error: '你已在其他 PK 房间中，请先退出该房间', code: 'already_in_room', room: pkView(existing.room, side.playerId) });
    }
    const guest = { ...side, slot: 'guest' };
    resetPkSide(guest);
    room.members.push(guest);
    room.status = 'ready';
    room.quickInvite.matchedBy = side.playerId;
    room.updatedAt = now;
    pkQuickQueue = pkQuickQueue.filter((c) => c !== room.code);
    touchDaily(side.playerId);
    touchDaily(host.playerId);
    flushPkInviteWaiters();
    json(res, 200, { ok: true, matched: true, room: pkView(room, side.playerId) });
    return;
  }
  if (path === '/api/pk/invite/decline' && req.method === 'POST') {
    const body = await readBody(req);
    const id = String(body.id || '');
    const playerId = String(body.playerId || '');
    if (!PK_INVITE_ID_RE.test(id)) return json(res, 400, { ok: false, error: 'invalid invite' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    cleanRooms();
    let room = null;
    for (const r of rooms.values()) {
      if (r.quickInvite?.id === id) {
        room = r;
        break;
      }
    }
    if (room && room.quickInvite && room.members?.[0]?.playerId !== playerId) {
      if (!room.quickInvite.declined || typeof room.quickInvite.declined !== 'object') room.quickInvite.declined = {};
      room.quickInvite.declined[playerId] = Date.now();
      flushPkInviteWaiters(playerId);
    }
    json(res, 200, { ok: true });
    return;
  }
  if (path === '/api/pk/progress' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    const side = pkMember(room, playerId);
    if (!side) return json(res, 403, { ok: false, error: 'not a member' });
    if (room.status === 'finished') return json(res, 409, { ok: false, code: 'room_closed', error: 'PK 已结束，进度不再更新' });
    if (room.members.length < 2) return json(res, 409, { ok: false, error: 'waiting for opponent' });
    const score = intIn(body.score, 0, 500000);
    const meters = intIn(body.meters, 0, 100000);
    if (score == null || meters == null) return json(res, 400, { ok: false, error: 'invalid progress payload' });
    if (!side.done) {
      const state = PK_STATES.has(String(body.state)) ? String(body.state) : 'run';
      const lane = intIn(body.lane ?? 0, -1, 1) ?? 0;
      const yRaw = Number(body.y);
      const y = Number.isFinite(yRaw) ? Math.max(0, Math.min(60, Math.round(yRaw * 100) / 100)) : 0;
      side.progress = { score, meters, state, lane, y, at: Date.now() };
      if (room.status === 'ready') room.status = 'racing';
      room.updatedAt = Date.now();
    }
    json(res, 200, { ok: true, room: pkView(room, playerId) });
    return;
  }
  if (path === '/api/pk/frame' && req.method === 'POST') {
    const body = await readBody(req, 480000);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    const side = pkMember(room, playerId);
    if (!side) return json(res, 403, { ok: false, error: 'not a member' });
    if (room.status !== 'racing' && room.status !== 'ready') return json(res, 409, { ok: false, error: 'not racing' });
    const image = typeof body.image === 'string' ? body.image : '';
    if (!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) {
      return json(res, 400, { ok: false, error: 'invalid frame payload' });
    }
    if (image.length > 420000) return json(res, 413, { ok: false, error: 'frame too large' });
    const now = Date.now();
    if (!side.done) {
      room.frames = room.frames || {};
      const m = /^data:(image\/(?:jpeg|png|webp));base64,(.*)$/.exec(image);
      const buf = m ? Buffer.from(m[2], 'base64') : Buffer.alloc(0);
      if (buf.length > 120000) return json(res, 413, { ok: false, error: 'frame too large' });
      room.frames[playerId] = {
        image,
        buf,
        mime: m ? m[1] : 'image/jpeg',
        at: now,
        w: intIn(Number(body.w), 1, 4096) || 0,
        h: intIn(Number(body.h), 1, 4096) || 0,
      };
      if (typeof body.meters === 'number' || typeof body.score === 'number') {
        const p = side.progress || {};
        const m = intIn(Number(body.meters), 0, 100000);
        const sc = intIn(Number(body.score), 0, 500000);
        if (m != null) p.meters = m;
        if (sc != null) p.score = sc;
        side.progress = p;
      }
      room.updatedAt = now;
      flushPkLiveWaiters(room, playerId, now);
    }
    json(res, 200, { ok: true, viewers: pkViewerCount(room, playerId, now), frameViewers: pkFrameViewerCount(room, playerId, now), at: now });
    return;
  }
  if (path === '/api/pk/frame-bin' && req.method === 'POST') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const playerId = String(url.searchParams.get('playerId') || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    const side = pkMember(room, playerId);
    if (!side) return json(res, 403, { ok: false, error: 'not a member' });
    if (room.status !== 'racing' && room.status !== 'ready') return json(res, 409, { ok: false, error: 'not racing' });
    const mime = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return json(res, 400, { ok: false, error: 'invalid frame type' });
    const buf = await readRawBody(req, 90000);
    if (!buf || buf.length < 64) return json(res, 400, { ok: false, error: 'empty frame' });
    if (buf.length > 320000) return json(res, 413, { ok: false, error: 'frame too large' });
    const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    const isWebp = buf.length > 12 && buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
    if (!(isJpeg || isPng || isWebp)) return json(res, 400, { ok: false, error: 'invalid image bytes' });
    const now = Date.now();
    if (!side.done) {
      room.frames = room.frames || {};
      room.frames[playerId] = {
        buf,
        mime,
        at: now,
        w: intIn(Number(url.searchParams.get('w')), 1, 4096) || 0,
        h: intIn(Number(url.searchParams.get('h')), 1, 4096) || 0,
      };
      const p = side.progress || { score: 0, meters: 0, state: 'idle', lane: 0, y: 0, at: 0 };
      const m = intIn(Number(url.searchParams.get('meters')), 0, 100000);
      const sc = intIn(Number(url.searchParams.get('score')), 0, 500000);
      if (m != null) p.meters = m;
      if (sc != null) p.score = sc;
      side.progress = p;
      room.updatedAt = now;
      flushPkLiveWaiters(room, playerId, now);
    }
    json(res, 200, { ok: true, viewers: pkViewerCount(room, playerId, now), frameViewers: pkFrameViewerCount(room, playerId, now), at: now });
    return;
  }
  if (path === '/api/pk/watch' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    const target = String(body.target || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId) || !PLAYER_RE.test(target)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId)) return json(res, 403, { ok: false, error: 'not a member' });
    if (!pkMember(room, target)) return json(res, 400, { ok: false, error: 'invalid target' });
    if (target === playerId) return json(res, 400, { ok: false, error: 'cannot watch self' });
    const now = Date.now();
    setPkWatcher(room, playerId, target, String(body.mode || '') === 'rtc' ? 'rtc' : 'frames', now);
    if (body.dropFrames === true) {
      const w = room.watchers?.[playerId];
      if (w) {
        w.frames = false;
        w.framesAt = 0;
      }
    }
    const c = pkWatchCounts(room, target, now);
    json(res, 200, { ok: true, target, viewers: c.viewers, frameViewers: c.frameViewers, at: now });
    return;
  }
  if (path === '/api/pk/rtc' && req.method === 'POST') {
    const body = await readBody(req, 60000);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    const to = String(body.to || '');
    const kind = String(body.kind || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId) || !PLAYER_RE.test(to)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    if (!PK_RTC_KINDS.has(kind)) return json(res, 400, { ok: false, error: 'invalid rtc kind' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId) || !pkMember(room, to)) return json(res, 403, { ok: false, error: 'not a member' });
    if (to === playerId) return json(res, 400, { ok: false, error: 'cannot signal self' });
    let data = body.data == null ? null : body.data;
    if (kind !== 'bye' && data == null) return json(res, 400, { ok: false, error: 'missing rtc data' });
    if (JSON.stringify(data ?? null).length > 48000) return json(res, 413, { ok: false, error: 'rtc data too large' });
    const now = Date.now();
    prunePkRtcMessages(room, now);
    room.rtcSeq = (room.rtcSeq || 0) + 1;
    const msg = { id: room.rtcSeq, from: playerId, to, kind, data, at: now };
    room.rtcMessages.push(msg);
    if (kind === 'request') setPkWatcher(room, playerId, to, 'rtc', now);
    flushPkRtcWaiters(room, to);
    json(res, 200, { ok: true, id: msg.id, at: now });
    return;
  }
  if (path === '/api/pk/rtc' && req.method === 'GET') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const playerId = url.searchParams.get('playerId') || '';
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId)) return json(res, 403, { ok: false, error: 'not a member' });
    const now = Date.now();
    prunePkRtcMessages(room, now);
    const target = String(url.searchParams.get('target') || '');
    let extra = {};
    if (target && target !== playerId && pkMember(room, target)) {
      setPkWatcher(room, playerId, target, 'rtc', now);
      const c = pkWatchCounts(room, target, now);
      extra = { target, viewers: c.viewers, frameViewers: c.frameViewers };
    }
    const since = Number(url.searchParams.get('since')) || 0;
    const msgs = room.rtcMessages.filter((m) => m.to === playerId && m.id > since);
    if (msgs.length) {
      json(res, 200, { ok: true, messages: msgs, cursor: room.rtcSeq, ...extra });
      return;
    }
    room.rtcWaiters = room.rtcWaiters || [];
    const waiter = { playerId, since, res, timer: 0, done: false };
    room.rtcWaiters.push(waiter);
    const cleanup = () => removePkRtcWaiter(room, waiter);
    req.on('close', cleanup);
    res.on('close', cleanup);
    waiter.timer = setTimeout(() => {
      if (waiter.done) return;
      const pending = room.rtcMessages.filter((m) => m.to === playerId && m.id > since);
      pkRtcResponse(waiter, room, pending, extra);
    }, PK_RTC_WAIT_MS);
    return;
  }
  if (path === '/api/pk/danmaku' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    const target = String(body.target || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId) || !PLAYER_RE.test(target)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    const sender = pkMember(room, playerId);
    const watched = pkMember(room, target);
    if (!sender || !watched) return json(res, 403, { ok: false, error: 'not a member' });
    if (playerId === target) return json(res, 400, { ok: false, error: 'cannot send danmaku to self' });
    if (room.status !== 'racing') return json(res, 409, { ok: false, error: 'live is not racing' });
    const text = sanitizeDanmaku(body.text);
    if (!text) return json(res, 400, { ok: false, error: '弹幕不能为空' });
    const now = Date.now();
    prunePkDanmaku(room, now);
    room.danmakuSeq = (room.danmakuSeq || 0) + 1;
    const msg = {
      id: room.danmakuSeq,
      from: playerId,
      fromName: sender.name,
      fromCharacter: sender.character,
      to: target,
      text,
      at: now,
    };
    room.danmaku.push(msg);
    flushPkDanmakuWaiters(room, target, now);
    const c = pkWatchCounts(room, target, now);
    json(res, 200, { ok: true, id: msg.id, at: now, viewers: c.viewers, text: msg.text });
    return;
  }
  if (path === '/api/pk/danmaku' && req.method === 'GET') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const playerId = String(url.searchParams.get('playerId') || '');
    const target = String(url.searchParams.get('target') || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId) || !PLAYER_RE.test(target)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId) || !pkMember(room, target)) return json(res, 403, { ok: false, error: 'not a member' });
    const now = Date.now();
    prunePkDanmaku(room, now);
    const since = Number(url.searchParams.get('since')) || 0;
    const msgs = (room.danmaku || []).filter((m) => m.to === target && m.id > since);
    if (msgs.length) {
      json(res, 200, { ok: true, target, messages: msgs, cursor: room.danmakuSeq || 0 });
      return;
    }
    room.danmakuWaiters = room.danmakuWaiters || [];
    const waiter = { playerId, target, since, res, timer: 0, done: false };
    room.danmakuWaiters.push(waiter);
    const cleanup = () => removePkDanmakuWaiter(room, waiter);
    req.on('close', cleanup);
    res.on('close', cleanup);
    waiter.timer = setTimeout(() => {
      if (waiter.done) return;
      prunePkDanmaku(room, Date.now());
      const pending = (room.danmaku || []).filter((m) => m.to === target && m.id > since);
      waiter.done = true;
      removePkDanmakuWaiter(room, waiter);
      json(res, 200, { ok: true, target, messages: pending, cursor: room.danmakuSeq || 0 });
    }, PK_DANMAKU_WAIT_MS);
    return;
  }
  if (path === '/api/pk/live/frame' && req.method === 'GET') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const viewerId = url.searchParams.get('playerId') || '';
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(viewerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, viewerId)) return json(res, 403, { ok: false, error: 'not a member' });
    const now = Date.now();
    prunePkWatchers(room, now);
    const wanted = String(url.searchParams.get('target') || '');
    const others = room.members.filter((m) => m.playerId !== viewerId);
    let target = wanted && pkMember(room, wanted) ? wanted : '';
    if (!target) {
      const active = [...others].filter((m) => !m.done).sort((a, b) => (b.progress?.meters || 0) - (a.progress?.meters || 0));
      target = (active[0] || others[0] || room.members[0])?.playerId || '';
    }
    if (!target) return json(res, 409, { ok: false, error: 'no target' });
    setPkWatcher(room, viewerId, target, 'frames', now);
    const since = Number(url.searchParams.get('since')) || 0;
    const frame = room.frames?.[target] || null;
    if (frame && frame.at > since) {
      pkSendLiveResponse(res, room, target, frame, now);
      return;
    }
    room.liveWaiters = room.liveWaiters || [];
    const waiter = { target, since, viewerId, res, timer: 0 };
    room.liveWaiters.push(waiter);
    const cleanup = () => removePkLiveWaiter(room, waiter);
    req.on('close', cleanup);
    res.on('close', cleanup);
    waiter.timer = setTimeout(() => {
      if (!room.liveWaiters?.includes(waiter)) return;
      removePkLiveWaiter(room, waiter);
      const f = room.frames?.[target] || null;
      pkSendLiveResponse(res, room, target, f && f.at > since ? f : null, Date.now());
    }, PK_LIVE_WAIT_MS);
    return;
  }
  if (path === '/api/pk/live' && req.method === 'GET') {
    const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
    const viewerId = url.searchParams.get('playerId') || '';
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(viewerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, viewerId)) return json(res, 403, { ok: false, error: 'not a member' });
    const now = Date.now();
    prunePkWatchers(room, now);
    const wanted = String(url.searchParams.get('target') || '');
    const others = room.members.filter((m) => m.playerId !== viewerId);
    let target = wanted && pkMember(room, wanted) ? wanted : '';
    if (!target) {
      const active = [...others].filter((m) => !m.done).sort((a, b) => (b.progress?.meters || 0) - (a.progress?.meters || 0));
      target = (active[0] || others[0] || room.members[0])?.playerId || '';
    }
    if (!target) return json(res, 409, { ok: false, error: 'no target' });
    setPkWatcher(room, viewerId, target, 'frames', now);
    const side = pkMember(room, target);
    const frame = room.frames?.[target] || null;
    const frameUrl = pkFrameDataUrl(frame);
    json(res, 200, {
      ok: true,
      target,
      at: now,
      status: room.status,
      viewers: pkViewerCount(room, target, now),
      frame: frame && frameUrl ? { image: frameUrl, at: frame.at, w: frame.w || 0, h: frame.h || 0 } : null,
      targetProgress: side
        ? {
            slot: side.slot,
            playerId: side.playerId,
            name: side.name,
            character: side.character,
            done: !!side.done,
            score: side.done ? side.score : side.progress?.score || 0,
            meters: side.done ? side.meters : side.progress?.meters || 0,
            state: side.done ? 'done' : side.progress?.state || 'idle',
            lane: side.progress?.lane || 0,
            y: side.progress?.y || 0,
            updatedAt: side.done ? side.scoreAt : side.progress?.at || 0,
          }
        : null,
    });
    return;
  }
  if (path === '/api/pk/score' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    const side = pkMember(room, playerId);
    if (!side) return json(res, 403, { ok: false, error: 'not a member' });
    // 网络波动补交：已判定的房间接受重复幂等查询，但不再让晚到成绩改写结果。
    if (room.status === 'finished' && !side.done) return json(res, 409, { ok: false, code: 'room_closed', error: 'PK 已按超时判定，晚到成绩未计入' });
    if (room.members.length < 2) return json(res, 409, { ok: false, error: 'waiting for opponent' });
    const score = intIn(body.score, 0, 500000);
    const meters = intIn(body.meters, 0, 100000);
    const coins = intIn(body.coins ?? 0, 0, 50000);
    const bonus = intIn(body.bonus ?? 0, 0, 200000);
    if (score == null || meters == null || coins == null || bonus == null) return json(res, 400, { ok: false, error: 'invalid score payload' });
    if (score > 140 * meters + 5000) return json(res, 422, { ok: false, error: 'score exceeds plausible limit for distance' });
    if (side.done) return json(res, 200, { ok: true, duplicate: true, room: pkView(room, playerId) });
    side.score = score;
    side.meters = meters;
    side.done = true;
    side.scoreAt = Date.now();
    side.runId = token(body.runId, '');
    if (body.character) side.character = token(body.character, side.character) || side.character;
    if (body.board) side.board = token(body.board, side.board) || side.board;
    if (body.flight) side.flight = token(body.flight, side.flight) || side.flight;
    side.progress = { score, meters, state: 'run', lane: 0, y: 0, at: side.scoreAt };
    if (room.status === 'ready') room.status = 'racing';
    room.updatedAt = Date.now();
    if (room.members.every((m) => m.done)) {
      finalizePkRoom(room, 'score');
      bumpCounter('pk_matches');
      touchDailyPk();
    }
    json(res, 200, { ok: true, room: pkView(room, playerId) });
    return;
  }
  if (path === '/api/pk/rematch' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 404, { ok: false, error: 'room not found' });
    if (!pkMember(room, playerId)) return json(res, 403, { ok: false, error: 'not a member' });
    if (room.members.length < 2) return json(res, 409, { ok: false, error: 'waiting for opponent' });
    for (const m of room.members) resetPkSide(m);
    room.seed = Math.floor(Math.random() * 0xffffffff) >>> 0;
    room.status = 'ready';
    room.winner = null;
    room.reason = null;
    room.ranking = null;
    room.finishedAt = 0;
    room.frames = {};
    room.watchers = {};
    closePkLiveWaiters(room);
    closePkRtcWaiters(room);
    closePkDanmakuWaiters(room);
    room.rtcMessages = [];
    room.danmaku = [];
    room.danmakuSeq = 0;
    room.updatedAt = Date.now();
    json(res, 200, { ok: true, room: pkView(room, playerId) });
    return;
  }
  if (path === '/api/pk/leave' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').trim().toUpperCase();
    const playerId = String(body.playerId || '');
    if (!PK_CODE_RE.test(code)) return json(res, 400, { ok: false, error: 'invalid room code' });
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const room = rooms.get(code);
    if (!room) return json(res, 200, { ok: true, closed: true });
    const side = pkMember(room, playerId);
    if (!side) return json(res, 403, { ok: false, error: 'not a member' });
    const wasHost = side.slot === 'host';
    const closeRoom = room.mode === 'quick' || room.members.length <= 1 || (wasHost && room.maxPlayers <= 2);
    if (closeRoom) {
      rooms.delete(code);
      pkQuickQueue = pkQuickQueue.filter((c) => c !== code);
      flushPkInviteWaiters();
      return json(res, 200, { ok: true, closed: true });
    }
    room.members = room.members.filter((m) => m.playerId !== playerId);
    if (room.frames) delete room.frames[playerId];
    if (room.watchers) {
      delete room.watchers[playerId];
      for (const [viewerId, w] of Object.entries(room.watchers)) {
        if (w?.target === playerId) delete room.watchers[viewerId];
      }
    }
    if (room.liveWaiters?.length) {
      for (const w of [...room.liveWaiters]) {
        if (w.target === playerId || w.viewerId === playerId) {
          removePkLiveWaiter(room, w);
          pkSendLiveResponse(w.res, room, w.target, null, Date.now());
        }
      }
    }
    if (room.rtcWaiters?.length) closePkRtcWaiters(room, playerId);
    if (room.rtcMessages?.length) room.rtcMessages = room.rtcMessages.filter((m) => m.from !== playerId && m.to !== playerId);
    if (room.danmakuWaiters?.length) closePkDanmakuWaiters(room, playerId);
    if (wasHost && room.members.length) room.members[0].slot = 'host';
    if (room.members.length < 2) {
      room.status = 'waiting';
      room.winner = null;
      room.reason = null;
      room.ranking = null;
      room.finishedAt = 0;
      for (const m of room.members) resetPkSide(m);
    }
    room.updatedAt = Date.now();
    json(res, 200, { ok: true, closed: false, room: pkView(room, room.members[0]?.playerId) });
    return;
  }
  if (path === '/api/leaderboard' && req.method === 'GET') {
    const scope = url.searchParams.get('scope') === 'all' ? 'all' : 'week';
    const character = token(url.searchParams.get('character'));
    const queryId = url.searchParams.get('playerId') || '';
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit')) || 50));
    const result = computeRanking(scope, character, PLAYER_RE.test(queryId) ? queryId : '');
    json(res, 200, { ok: true, ...result, entries: result.entries.slice(0, limit) });
    return;
  }
  if (path === '/api/me' && req.method === 'GET') {
    const playerId = url.searchParams.get('playerId') || '';
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const me = computeMe(playerId);
    const prow = get('SELECT recover_code FROM players WHERE id = ?', playerId);
    me.recoverCode = prow && prow.recover_code ? prow.recover_code : null;
    json(res, 200, me);
    return;
  }
  if (path === '/api/profile' && req.method === 'POST') {
    const body = await readBody(req);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const name = sanitizeName(body.name);
    if (name.length < 1) return json(res, 400, { ok: false, error: '名字不能为空' });
    ensurePlayer(playerId);
    if (isNameTaken(name, playerId)) {
      return json(res, 409, { ok: false, error: '昵称已被占用，请换一个', code: 'name_taken' });
    }
    run('UPDATE players SET name = ?, updated_at = ? WHERE id = ?', name, Date.now(), playerId);
    const recoverCode = ensureRecoverCode(playerId);
    json(res, 200, { ok: true, playerId, name, recoverCode });
    return;
  }
  if (path === '/api/recover' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.code || '').replace(/\D/g, '');
    if (code.length < 4 || code.length > 8) return json(res, 400, { ok: false, error: '请输入 4–8 位数字存档恢复码' });
    const row = get('SELECT id, name FROM players WHERE recover_code = ?', code);
    if (!row) return json(res, 404, { ok: false, error: '恢复码不存在，请核对后重试' });
    json(res, 200, { ok: true, playerId: row.id, name: row.name });
    return;
  }
  if (path === '/api/recover/set' && req.method === 'POST') {
    const body = await readBody(req);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const code = String(body.code || '').replace(/\D/g, '');
    if (code.length < 4 || code.length > 8) return json(res, 400, { ok: false, error: '恢复码需要 4–8 位数字' });
    if (!get('SELECT id FROM players WHERE id = ?', playerId)) return json(res, 404, { ok: false, error: '玩家不存在，请先起名' });
    const owner = get('SELECT id FROM players WHERE recover_code = ?', code);
    if (owner && owner.id !== playerId) return json(res, 409, { ok: false, error: '该恢复码已被占用，请换一组数字' });
    run('UPDATE players SET recover_code = ?, updated_at = ? WHERE id = ?', code, Date.now(), playerId);
    json(res, 200, { ok: true, recoverCode: code });
    return;
  }
  if (path === '/api/scores' && req.method === 'POST') {
    const body = await readBody(req);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const score = intIn(body.score, 0, 500000);
    const meters = intIn(body.meters, 0, 100000);
    const coins = intIn(body.coins ?? 0, 0, 50000);
    const bonus = intIn(body.bonus ?? 0, 0, 200000);
    if (score == null || meters == null || coins == null || bonus == null) return json(res, 400, { ok: false, error: 'invalid score payload' });
    if (score > 140 * meters + 5000) return json(res, 422, { ok: false, error: 'score exceeds plausible limit for distance' });
    const wk = weekKey();
    const now = Date.now();
    const rawName = sanitizeName(body.name);
    const runId = token(body.runId, `${now}`);
    const existingPlayer = get('SELECT * FROM players WHERE id = ?', playerId);
    if (existingPlayer && get('SELECT 1 AS x FROM runs WHERE player_id = ? AND run_id = ?', playerId, runId)) {
      return json(res, 200, { ok: true, duplicate: true, weekKey: wk });
    }
    const d = new Date();
    const runRec = {
      runId,
      character: token(body.character, 'melody') || 'melody',
      board: token(body.board, 'core0') || 'core0',
      flight: token(body.flight, 'core0') || 'core0',
      score,
      meters,
      coins,
      bonus,
      week: wk,
      ts: now,
      date: `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    };
    tx(() => {
      ensurePlayer(playerId, rawName || '');
      const currentName = get('SELECT name FROM players WHERE id = ?', playerId)?.name || '';
      let nameToSet = currentName || uniqueDefaultName(playerId);
      if (rawName && nameKey(rawName) !== nameKey(nameToSet) && !isNameTaken(rawName, playerId)) nameToSet = rawName;
      if (nameToSet !== currentName) run('UPDATE players SET name = ?, updated_at = ? WHERE id = ?', nameToSet, now, playerId);
      run(
        'INSERT INTO runs(run_id, player_id, character, board, flight, score, meters, coins, bonus, week, ts, date) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
        runRec.runId,
        playerId,
        runRec.character,
        runRec.board,
        runRec.flight,
        runRec.score,
        runRec.meters,
        runRec.coins,
        runRec.bonus,
        runRec.week,
        runRec.ts,
        runRec.date,
      );
      run(
        'DELETE FROM runs WHERE player_id = ? AND rowid NOT IN (SELECT rowid FROM runs WHERE player_id = ? ORDER BY score DESC, ts DESC LIMIT 200)',
        playerId,
        playerId,
      );
      bumpCounter('runs_total');
      touchDaily(playerId);
      touchDailyRun();
    });
    const player = get('SELECT * FROM players WHERE id = ?', playerId);
    const savedRun = get('SELECT r.*, p.name AS player_name FROM runs r JOIN players p ON p.id = r.player_id WHERE r.player_id = ? AND r.run_id = ?', playerId, runId) || { ...runRec, player_name: player?.name || '' };
    const weekBoard = computeRanking('week', '', playerId);
    const allBoard = computeRanking('all', '', playerId);
    json(res, 200, {
      ok: true,
      weekKey: wk,
      entry: { ...publicEntry({ ...savedRun, self: true }), rank: weekBoard.me?.rank ?? null, rankAll: allBoard.me?.rank ?? null },
      rankWeek: weekBoard.me?.rank ?? null,
      rankAll: allBoard.me?.rank ?? null,
      totalPlayers: weekBoard.totalPlayers,
    });
    return;
  }
  json(res, 404, { ok: false, error: 'unknown api' });
}

// ── Static allow-list ──────────────────────────────────────────────────────
const DEV_BUNDLES = new Set(['index-Dee0T0XJ.js', 'index-Dee0T0XJ.v2.js']);
const SAFE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
const SAFE_ASSET_EXT = new Set(['.js', '.css', '.png', '.webp', '.jpg', '.jpeg', '.glb', '.wav', '.mp3', '.woff2', '.svg']);

function resolvePublicPath(pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (rel.includes('\0') || rel.includes('\\') || rel.includes('..') || rel.startsWith('//')) return null;
  if (rel === '/') rel = '/index.html';
  if (rel === '/index.html') return { rel, file: 'index.html' };
  if (rel === '/qa.html') return QA_MODE ? { rel, file: 'qa.html' } : null;
  if (rel.startsWith('/assets/')) {
    const name = rel.slice('/assets/'.length);
    if (!SAFE_NAME.test(name) || name.startsWith('.')) return null;
    if (!SAFE_ASSET_EXT.has(extname(name).toLowerCase())) return null;
    if (!QA_MODE && DEV_BUNDLES.has(name)) return null;
    return { rel, file: `assets/${name}` };
  }
  if (QA_MODE && rel.startsWith('/mod/')) {
    const sub = rel.slice('/mod/'.length);
    if (!sub.split('/').every((p) => SAFE_NAME.test(p))) return null;
    const ext = extname(sub).toLowerCase();
    if (!['.js', '.css', '.webp', '.png'].includes(ext)) return null;
    return { rel, file: `mod/${sub}` };
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      try {
        await handleApi(req, res, url);
      } catch (err) {
        if (!res.headersSent) {
          const status = err?.status && err.status >= 400 && err.status < 500 ? err.status : 500;
          json(res, status, { ok: false, error: status === 500 ? 'server error' : err.message || 'bad request' });
        }
      }
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { allow: 'GET, HEAD', ...SECURITY_HEADERS });
      res.end('Method not allowed');
      return;
    }
    const pub = resolvePublicPath(url.pathname);
    if (!pub) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', ...SECURITY_HEADERS });
      res.end('Not found');
      return;
    }
    const file = normalize(join(root, pub.file));
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS });
      res.end('Not found');
      return;
    }
    const info = await stat(file);
    if (!info.isFile()) throw Object.assign(new Error('not found'), { code: 'ENOENT' });
    const body = await readFile(file);
    const ext = extname(file).toLowerCase();
    const headers = {
      ...SECURITY_HEADERS,
      'content-type': types[ext] || 'application/octet-stream',
      'content-length': body.length,
      'cache-control': ext === '.html' || QA_MODE ? 'no-store' : 'public, max-age=3600',
    };
    if (ext === '.html') {
      headers['content-security-policy'] = CSP;
      headers['x-robots-tag'] = 'noindex, nofollow';
    }
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS });
    res.end(e.code === 'ENOENT' ? 'Not found' : 'Server error');
  }
});

legacyMigrate();
const renamedDuplicates = dedupePlayerNames();
if (renamedDuplicates) console.log(`[db] 已为 ${renamedDuplicates} 个重名玩家分配唯一昵称`);

server.listen(port, host, () => {
  console.log(`霓虹夜跑 · Midnight Melody running at http://${host}:${port}/`);
  console.log(`SQLite 排行榜存储: ${dbFile}`);
  if (QA_MODE) console.log('⚠ QA_MODE enabled: /qa.html, /mod/*, dev bundles are exposed for test servers only.');
});
