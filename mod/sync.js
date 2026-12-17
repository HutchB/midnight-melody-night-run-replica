// Online services: server-side save sync and live presence/statistics.
//
// localStorage is kept as a fast local cache + offline fallback + anonymous
// player id, while the authoritative save snapshot lives on our Node server
// (JSON store, optimistic `rev`). Presence heartbeats feed the live stats API.

import { CORE_SAVE_KEY, META_KEY, hashString } from './content.js';

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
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

function stableStringify(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
}

const META_SYNC_KEYS = [
  'version', 'playerId', 'nickname', 'nicknameChosen', 'character', 'theme', 'boardId', 'flightId',
  'ownedBoards', 'ownedFlights', 'mastery', 'eggStats', 'upgrades', 'lastResult', 'doubleTapHint', 'createdAt',
  'pendingScores',
];

function cleanLocalMeta(meta) {
  const out = {};
  for (const k of META_SYNC_KEYS) if (meta && k in meta) out[k] = meta[k];
  return out;
}

export class SaveSync {
  constructor(mm, store, online) {
    this.mm = mm;
    this.store = store;
    this.online = online;
    this.rev = Number.isInteger(store.meta.saveRev) ? store.meta.saveRev : 0;
    this.lastHash = '';
    this.status = 'local'; // local | syncing | synced | offline
    this.lastSyncAt = 0;
    this.pushing = false;
    this.timer = 0;
    this.debounce = 0;
    this.onStatus = null;
    this._flush = this.flushOnHide.bind(this);
    this._online = () => this.requestPush(0);
  }

  // Snapshot shape shared by local cache and server JSON.
  snapshot() {
    const coreRaw = readJson(CORE_SAVE_KEY);
    const core = coreRaw && typeof coreRaw === 'object' && !Array.isArray(coreRaw) ? coreRaw : {};
    const meta = cleanLocalMeta(this.store.meta);
    return { core, meta };
  }

  localHash() {
    return hashString(stableStringify(this.snapshot()));
  }

  setStatus(status) {
    if (this.status === status) return;
    this.status = status;
    this.onStatus?.(this);
  }

  statusText() {
    if (this.status === 'synced') return '已同步';
    if (this.status === 'syncing') return '同步中…';
    if (this.status === 'offline') return '离线 · 本机缓存';
    return '本机缓存';
  }

  _persistRev(rev) {
    this.rev = rev;
    this.store.meta.saveRev = rev;
    writeJson(META_KEY, this.store.meta);
  }

  // Apply a server snapshot to the local cache. Returns true when local data
  // actually changed and a page reload is needed so the core game boots from it.
  applyServer(save, rev) {
    const serverCore = save?.core && typeof save.core === 'object' ? save.core : {};
    const serverMeta = save?.meta && typeof save.meta === 'object' ? save.meta : {};
    const currentLocalRaw = localStorage.getItem(CORE_SAVE_KEY);
    const currentLocal = readJson(CORE_SAVE_KEY) || {};
    const curHash = hashString(stableStringify({ core: currentLocal, meta: cleanLocalMeta(this.store.meta) }));
    const srvHash = hashString(
      stableStringify({
        core: serverCore,
        meta: cleanLocalMeta({ ...serverMeta, playerId: serverMeta.playerId || this.store.getPlayerId(), version: 3 }),
      }),
    );
    if (Object.keys(serverCore).length) writeJson(CORE_SAVE_KEY, serverCore);
    const localMeta = readJson(META_KEY) || { ...this.store.meta };
    const mergePending = (a, b) => {
      const out = [];
      const seen = new Set();
      for (const p of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {
        if (!p || !p.runId || seen.has(p.runId)) continue;
        seen.add(p.runId);
        out.push(p);
      }
      return out.slice(-20);
    };
    const nextMeta = {
      ...localMeta,
      ...cleanLocalMeta(serverMeta),
      playerId: localMeta.playerId || serverMeta.playerId || this.store.getPlayerId(),
      pendingScores: mergePending(localMeta.pendingScores, serverMeta.pendingScores),
      saveRev: rev,
    };
    writeJson(META_KEY, nextMeta);
    this.store.meta = { ...this.store.meta, ...nextMeta };
    this.rev = rev;
    this.lastHash = this.localHash();
    if (curHash !== srvHash || currentLocalRaw === null) return true;
    return false;
  }

  async hydrate() {
    try {
      const res = await this.online.fetchSave();
      const localRev = Number.isInteger(this.store.meta.saveRev) ? this.store.meta.saveRev : 0;
      if (res.exists && res.rev > localRev) {
        const serverHash = hashString(stableStringify(res.save || {}));
        if (serverHash !== this.localHash()) {
          const changed = this.applyServer(res.save, res.rev);
          if (changed) return true;
        } else {
          this._persistRev(res.rev);
        }
      } else if (!res.exists && localRev > 0) {
        // Cloud store was reset / is empty while local cache has synced data:
        // push local snapshot back (base rev is ignored because no server row).
        this.rev = localRev;
      } else if (res.exists && res.rev === localRev) {
        this._persistRev(res.rev);
      }
      this.lastHash = this.localHash();
      this.setStatus('synced');
      return false;
    } catch {
      this.setStatus('offline');
      return false;
    }
  }

  start() {
    this.lastHash = this.localHash();
    const profile = this.mm?.profile;
    if (profile && typeof profile.save === 'function' && !profile.save.__mmSync) {
      const orig = profile.save.bind(profile);
      const wrapped = (...args) => {
        const res = orig(...args);
        this.requestPush(350);
        return res;
      };
      wrapped.__mmSync = true;
      profile.save = wrapped;
    }
    this.store.onSave = () => this.requestPush(900);
    this.timer = setInterval(() => this.pushNow().catch(() => {}), 4000);
    window.addEventListener('pagehide', this._flush);
    window.addEventListener('online', this._online);
  }

  requestPush(delay = 600) {
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => {
      this.pushNow().catch(() => {});
    }, delay);
  }

  async pushNow(force = false) {
    if (this.pushing) return false;
    const snap = this.snapshot();
    const hash = hashString(stableStringify(snap));
    if (!force && this.rev > 0 && hash === this.lastHash) return false;
    this.pushing = true;
    this.setStatus('syncing');
    try {
      const res = await this.online.pushSave({ playerId: this.store.getPlayerId(), rev: this.rev, core: snap.core, meta: snap.meta });
      this._persistRev(res.rev);
      if (res?.nameAdjusted && res.name && this.store.meta.nickname !== res.name) {
        this.store.meta.nickname = res.name;
        this.store.meta.nicknameChosen = true;
        writeJson(META_KEY, this.store.meta);
      }
      this.lastHash = hash;
      this.lastSyncAt = Date.now();
      this.setStatus('synced');
      return true;
    } catch (err) {
      if (err?.status === 409 && err.data?.current) {
        const cur = err.data.current;
        this.applyServer(cur.save, cur.rev);
        window.location.reload();
        return false;
      }
      this.setStatus('offline');
      return false;
    } finally {
      this.pushing = false;
    }
  }

  flushOnHide() {
    try {
      const snap = this.snapshot();
      const hash = hashString(stableStringify(snap));
      if (this.rev > 0 && hash === this.lastHash) return;
      fetch(`${this.online.base}/save`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ playerId: this.store.getPlayerId(), rev: this.rev, core: snap.core, meta: snap.meta }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* ignore */
    }
  }
}

export class PresenceClient {
  constructor(mm, store, online, onStats = null) {
    this.mm = mm;
    this.store = store;
    this.online = online;
    this.onStats = onStats;
    this.stats = null;
    this.onlineOk = false;
    this.state = '';
    this.lastState = '';
    this.hbTimer = 0;
    this.statsTimer = 0;
    this.stateTimer = 0;
    this.fetchingStats = false;
    this._hide = () => this.leave();
    this._vis = () => {
      if (!document.hidden) {
        this.heartbeat();
        this.refreshStats();
      }
    };
  }

  deriveState() {
    const run = this.mm?.run;
    const mode = run?.mode || 'menu';
    if (mode === 'play' || mode === 'intro' || mode === 'crash') return 'play';
    if (mode === 'result' || this.mm?.ui?.current === 'result') return 'result';
    return 'menu';
  }

  payload(extra = {}) {
    const state = extra.state || this.deriveState();
    return {
      playerId: this.store.getPlayerId(),
      name: this.store.getDisplayName(),
      character: this.store.getCharacter(),
      state,
      ...extra,
    };
  }

  async heartbeat() {
    try {
      const res = await this.online.sendPresence(this.payload());
      this.onlineOk = true;
      if (typeof res.online === 'number') {
        this.stats = { ...(this.stats || {}), online: res.online, playing: res.playing };
        this.onStats?.(this.stats);
      }
      return true;
    } catch {
      this.onlineOk = false;
      this.onStats?.(this.stats, { online: false });
      return false;
    }
  }

  async refreshStats() {
    if (this.fetchingStats) return;
    this.fetchingStats = true;
    try {
      const res = await this.online.fetchStats();
      this.onlineOk = true;
      this.stats = res;
      this.onStats?.(res, { online: true });
    } catch {
      this.onlineOk = false;
      this.onStats?.(this.stats, { online: false });
    } finally {
      this.fetchingStats = false;
    }
  }

  start() {
    this.state = this.deriveState();
    this.lastState = this.state;
    this.heartbeat();
    this.refreshStats();
    this.hbTimer = setInterval(() => this.heartbeat(), 20000);
    this.statsTimer = setInterval(() => this.refreshStats(), 8000);
    this.stateTimer = setInterval(() => {
      const s = this.deriveState();
      if (s !== this.lastState) {
        this.lastState = s;
        this.heartbeat();
      }
    }, 1500);
    window.addEventListener('pagehide', this._hide);
    document.addEventListener('visibilitychange', this._vis);
  }

  leave() {
    try {
      fetch(`${this.online.base}/presence`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(this.payload({ state: 'leave' })),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* ignore */
    }
  }
}
