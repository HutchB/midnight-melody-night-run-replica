import http from 'node:http';
import { mkdir, readFile, writeFile, rename, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const dataDir = process.env.MM_DATA_DIR ? resolve(process.env.MM_DATA_DIR) : join(root, 'data');
const dataFile = join(dataDir, 'leaderboard.json');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

// ── Shared leaderboard data ────────────────────────────────────────────────
let data = null;
let saveChain = Promise.resolve();

async function loadData() {
  if (data) return data;
  try {
    const raw = await readFile(dataFile, 'utf8');
    const parsed = JSON.parse(raw);
    data = parsed && typeof parsed === 'object' ? parsed : { version: 1, players: {} };
  } catch {
    data = { version: 1, players: {} };
  }
  if (!data.players || typeof data.players !== 'object') data.players = {};
  return data;
}

function saveData() {
  saveChain = saveChain
    .then(async () => {
      await mkdir(dataDir, { recursive: true });
      data.updatedAt = Date.now();
      const json = JSON.stringify(data, null, 2);
      const tmp = `${dataFile}.${process.pid}.tmp`;
      try {
        await writeFile(tmp, json);
        await rename(tmp, dataFile);
      } catch {
        await writeFile(dataFile, json);
      }
    })
    .catch((err) => console.error('[leaderboard] save failed:', err));
  return saveChain;
}

function weekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

const TOKEN_RE = /^[A-Za-z0-9_-]{1,32}$/;
const PLAYER_RE = /^[A-Za-z0-9_-]{8,64}$/;

function sanitizeName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 12);
}

function token(v, fallback = '') {
  const s = String(v ?? '');
  return TOKEN_RE.test(s) ? s : fallback;
}

function intIn(v, min, max) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const n = Math.round(v);
  return n >= min && n <= max ? n : null;
}

function sortedRuns(player, scope, wk, character) {
  return player.runs
    .filter((r) => (scope === 'all' ? true : r.week === wk))
    .filter((r) => !character || r.character === character)
    .sort((a, b) => b.score - a.score || b.meters - a.meters || a.ts - b.ts);
}

function bestRun(player, scope, wk, character) {
  return sortedRuns(player, scope, wk, character)[0] || null;
}

function publicEntry(run, player, self = false) {
  return {
    name: player.name,
    character: run.character,
    board: run.board,
    flight: run.flight,
    score: run.score,
    meters: run.meters,
    coins: run.coins,
    bonus: run.bonus,
    date: run.date,
    week: run.week,
    ts: run.ts,
    self,
  };
}

function computeRanking(scope, character, queryId) {
  const wk = weekKey();
  const currentScope = scope === 'all' ? 'all' : 'week';
  const rows = [];
  for (const player of Object.values(data.players)) {
    const best = bestRun(player, currentScope, wk, character);
    if (!best) continue;
    rows.push({ playerId: player.id, entry: publicEntry(best, player, player.id === queryId), ts: best.ts });
  }
  rows.sort((a, b) => b.entry.score - a.entry.score || b.entry.meters - a.entry.meters || a.ts - b.ts);
  const entries = rows.map((row, i) => ({ ...row.entry, rank: i + 1 }));
  let me = null;
  if (queryId && data.players[queryId]) {
    const mine = entries.find((e) => e.self);
    if (mine) me = { ...mine };
  }
  return {
    scope: currentScope,
    character: character || null,
    weekKey: wk,
    total: entries.length,
    totalPlayers: Object.keys(data.players).length,
    entries,
    me,
  };
}

function newPlayer(id) {
  const p = { id, name: '', createdAt: Date.now(), updatedAt: Date.now(), runs: [] };
  data.players[id] = p;
  return p;
}

function json(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(text),
    'cache-control': 'no-store',
    'access-control-allow-origin': '*',
  });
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

async function handleApi(req, res, url) {
  await loadData();
  const path = url.pathname;
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'access-control-max-age': '600',
    });
    res.end();
    return;
  }
  if (path === '/api/health' && req.method === 'GET') {
    json(res, 200, { ok: true, service: 'midnight-melody-leaderboard', players: Object.keys(data.players).length, weekKey: weekKey() });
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
    const player = data.players[playerId];
    const wk = weekKey();
    if (!player) {
      return json(res, 200, {
        ok: true, playerId, name: '', weekKey: wk, bestWeek: null, bestAll: null, entries: [],
        stats: { runs: 0, bestScore: 0, totalMeters: 0 },
      });
    }
    const bestWeek = bestRun(player, 'week', wk, '');
    const bestAll = bestRun(player, 'all', wk, '');
    const rankWeek = bestWeek ? computeRanking('week', '', playerId).entries.find((e) => e.self)?.rank ?? null : null;
    const rankAll = bestAll ? computeRanking('all', '', playerId).entries.find((e) => e.self)?.rank ?? null : null;
    const entries = [...player.runs]
      .sort((a, b) => b.ts - a.ts)
      .slice(0, 40)
      .map((r) => publicEntry(r, player, true));
    json(res, 200, {
      ok: true,
      playerId,
      name: player.name,
      weekKey: wk,
      bestWeek: bestWeek ? { ...publicEntry(bestWeek, player, true), rank: rankWeek } : null,
      bestAll: bestAll ? { ...publicEntry(bestAll, player, true), rank: rankAll } : null,
      entries,
      stats: {
        runs: player.runs.length,
        bestScore: player.runs.reduce((m, r) => Math.max(m, r.score), 0),
        totalMeters: player.runs.reduce((m, r) => m + r.meters, 0),
      },
    });
    return;
  }
  if (path === '/api/profile' && req.method === 'POST') {
    const body = await readBody(req);
    const playerId = String(body.playerId || '');
    if (!PLAYER_RE.test(playerId)) return json(res, 400, { ok: false, error: 'invalid playerId' });
    const name = sanitizeName(body.name);
    if (name.length < 1) return json(res, 400, { ok: false, error: '名字不能为空' });
    const player = data.players[playerId] || newPlayer(playerId);
    player.name = name;
    player.updatedAt = Date.now();
    await saveData();
    json(res, 200, { ok: true, playerId, name });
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
    if (score == null || meters == null || coins == null || bonus == null) {
      return json(res, 400, { ok: false, error: 'invalid score payload' });
    }
    if (score > 140 * meters + 5000) {
      return json(res, 422, { ok: false, error: 'score exceeds plausible limit for distance' });
    }
    const wk = weekKey();
    const now = Date.now();
    const player = data.players[playerId] || newPlayer(playerId);
    const rawName = sanitizeName(body.name);
    if (rawName) player.name = rawName;
    if (!player.name) player.name = `车手${playerId.slice(-4).toUpperCase()}`;
    const runId = token(body.runId, `${now}`);
    if (player.runs.some((r) => r.runId === runId)) {
      return json(res, 200, { ok: true, duplicate: true, weekKey: wk });
    }
    const d = new Date();
    const run = {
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
    player.runs.push(run);
    if (player.runs.length > 200) {
      player.runs.sort((a, b) => b.score - a.score || b.ts - a.ts);
      player.runs = player.runs.slice(0, 200);
    }
    player.updatedAt = now;
    await saveData();
    const weekBoard = computeRanking('week', '', playerId);
    const allBoard = computeRanking('all', '', playerId);
    json(res, 200, {
      ok: true,
      weekKey: wk,
      entry: { ...publicEntry(run, player, true), rank: weekBoard.me?.rank ?? null, rankAll: allBoard.me?.rank ?? null },
      rankWeek: weekBoard.me?.rank ?? null,
      rankAll: allBoard.me?.rank ?? null,
      totalPlayers: weekBoard.totalPlayers,
    });
    return;
  }
  json(res, 404, { ok: false, error: 'unknown api' });
}

// ── Static server ──────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      try {
        await handleApi(req, res, url);
      } catch (err) {
        if (!res.headersSent) json(res, err.status || 500, { ok: false, error: err.message || 'server error' });
      }
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { allow: 'GET, HEAD' });
      res.end('Method not allowed');
      return;
    }
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith('/')) rel += 'index.html';
    const file = normalize(join(root, rel));
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    // Never serve the runtime leaderboard data file or dotfiles.
    if (rel.startsWith('/data/') || rel.startsWith('/.git') || rel.includes('..')) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const info = await stat(file);
    if (!info.isFile()) throw Object.assign(new Error('not found'), { code: 'ENOENT' });
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream',
      'content-length': body.length,
      'cache-control': rel === '/index.html' ? 'no-cache' : 'public, max-age=3600',
      'x-content-type-options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(e.code === 'ENOENT' ? 'Not found' : 'Server error');
  }
});

server.listen(port, host, () => {
  console.log(`霓虹夜跑 · Midnight Melody running at http://${host}:${port}/`);
  console.log(`共享排行榜 API: http://${host}:${port}/api/health · 数据: ${dataFile}`);
});
