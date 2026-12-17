import http from 'node:http';
import { mkdir, readFile, writeFile, rename, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const dataDir = process.env.MM_DATA_DIR ? resolve(process.env.MM_DATA_DIR) : join(root, 'data');
const dataFile = join(dataDir, 'leaderboard.json');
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

// Simple in-memory per-IP rate limiter for writes (POST) and reads.
const buckets = new Map();
function allowApi(ip, isWrite) {
  const now = Date.now();
  const windowMs = 10000;
  const limit = isWrite ? 20 : 180;
  let b = buckets.get(ip);
  if (!b || now - b.start > windowMs) {
    b = { start: now, read: 0, write: 0 };
    buckets.set(ip, b);
  }
  if (isWrite) b.write += 1;
  else b.read += 1;
  if (buckets.size > 5000) {
    for (const [key, val] of buckets) if (now - val.start > windowMs) buckets.delete(key);
  }
  return (isWrite ? b.write : b.read) <= limit;
}

async function handleApi(req, res, url) {
  await loadData();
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
  if (path !== '/api/health' && !allowApi(ip, req.method === 'POST')) {
    res.writeHead(429, { 'content-type': 'application/json; charset=utf-8', 'retry-after': '10', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ ok: false, error: 'too many requests' }));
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

server.listen(port, host, () => {
  console.log(`霓虹夜跑 · Midnight Melody running at http://${host}:${port}/`);
  console.log(`共享排行榜 API: http://${host}:${port}/api/health · 数据: ${dataFile}`);
  if (QA_MODE) console.log('⚠ QA_MODE enabled: /qa.html, /mod/*, dev bundles are exposed for test servers only.');
});
