// Shared leaderboard API client (same-origin /api by default).
// Supports a global shared board, weekly board, personal records and naming.

export class LeaderboardClient {
  constructor(store) {
    this.store = store;
    const configured = typeof window !== 'undefined' && window.__MM_API_BASE ? String(window.__MM_API_BASE).replace(/\/$/, '') : '';
    this.base = `${configured}/api`;
    this.online = false;
    this.lastError = '';
  }

  async request(path, options = {}, timeoutMs = 7000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(`${this.base}${path}`, {
        ...options,
        signal: ctrl.signal,
        headers: { 'content-type': 'application/json', ...(options.headers || {}) },
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || data.ok === false) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      this.online = true;
      this.lastError = '';
      return data;
    } catch (err) {
      this.lastError = err?.name === 'AbortError' ? '连接超时' : err?.message || '网络错误';
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  async health() {
    return this.request('/health');
  }

  async fetchBoard(scope = 'all', character = '') {
    const q = new URLSearchParams({ scope: scope === 'all' ? 'all' : 'week', limit: '60' });
    if (character) q.set('character', character);
    q.set('playerId', this.store.getPlayerId());
    return this.request(`/leaderboard?${q.toString()}`);
  }

  async fetchMe() {
    const q = new URLSearchParams({ playerId: this.store.getPlayerId() });
    return this.request(`/me?${q.toString()}`);
  }

  async submitProfile(name) {
    const res = await this.request('/profile', {
      method: 'POST',
      body: JSON.stringify({ playerId: this.store.getPlayerId(), name }),
    });
    return res;
  }

  async recoverSave(code) {
    return this.request('/recover', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  }

  async setRecoverCode(code) {
    return this.request('/recover/set', {
      method: 'POST',
      body: JSON.stringify({ playerId: this.store.getPlayerId(), code }),
    });
  }

  async submitRun(payload) {
    const body = {
      playerId: this.store.getPlayerId(),
      name: this.store.getDisplayName(),
      character: 'melody',
      board: 'core0',
      flight: 'core0',
      ...payload,
    };
    try {
      const res = await this.request('/scores', { method: 'POST', body: JSON.stringify(body) });
      return res;
    } catch (err) {
      // Queue only real network failures / server unavailability; drop
      // validation failures (4xx) so bad payloads never loop forever.
      if (!(err?.status >= 400 && err?.status < 500)) this.store.queuePendingScore(body);
      throw err;
    }
  }

  async flushPending() {
    let sent = 0;
    while (this.store.meta.pendingScores.length) {
      const payload = this.store.meta.pendingScores[0];
      try {
        await this.request('/scores', {
          method: 'POST',
          body: JSON.stringify({ ...payload, name: this.store.getDisplayName() }),
        });
        this.store.shiftPendingScore();
        sent++;
      } catch {
        break;
      }
    }
    return sent;
  }

  // ── Live stats / presence ─────────────────────────────────────────────────
  async fetchStats() {
    return this.request('/stats', { method: 'GET' });
  }

  async sendPresence(payload) {
    return this.request('/presence', { method: 'POST', body: JSON.stringify(payload) });
  }

  // ── Server-side save snapshots ────────────────────────────────────────────
  async fetchSave() {
    return this.request(`/save?playerId=${encodeURIComponent(this.store.getPlayerId())}`, { method: 'GET' });
  }

  async pushSave(payload) {
    return this.request('/save', { method: 'POST', body: JSON.stringify(payload) });
  }

  // ── PK rooms & racing ─────────────────────────────────────────────────────
  async pkCreate(payload) {
    return this.request('/pk/room', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkJoin(payload) {
    return this.request('/pk/join', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkRoom(code) {
    const q = new URLSearchParams({ code, playerId: this.store.getPlayerId() });
    return this.request(`/pk/room?${q.toString()}`, { method: 'GET' });
  }

  async pkQuick(payload) {
    return this.request('/pk/quick', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkProgress(payload) {
    return this.request('/pk/progress', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkScore(payload) {
    return this.request('/pk/score', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkRematch(payload) {
    return this.request('/pk/rematch', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkLeave(payload) {
    return this.request('/pk/leave', { method: 'POST', body: JSON.stringify(payload) });
  }

  // Live spectator frame upload (active racer) & live feed poll (viewer).
  async pkFrame(payload) {
    return this.request('/pk/frame', { method: 'POST', body: JSON.stringify(payload) }, 9000);
  }

  async pkLive({ code, playerId, target }) {
    const q = new URLSearchParams({ code, playerId });
    if (target) q.set('target', target);
    return this.request(`/pk/live?${q.toString()}`, { method: 'GET' }, 6000);
  }

  // Efficient binary live frames (active racer upload) and long-poll stream.
  async pkFrameBinary({ code, playerId, w, h, score, meters, state, lane, y }, blob, signal) {
    const q = new URLSearchParams({
      code,
      playerId,
      w: String(w || 0),
      h: String(h || 0),
      score: String(score || 0),
      meters: String(meters || 0),
      state: String(state || 'run'),
      lane: String(lane || 0),
      y: String(y || 0),
    });
    try {
      const res = await fetch(`${this.base}/pk/frame-bin?${q.toString()}`, {
        method: 'POST',
        headers: { 'content-type': blob?.type || 'image/jpeg' },
        body: blob,
        signal,
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || data.ok === false) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      this.online = true;
      this.lastError = '';
      return data;
    } catch (err) {
      this.lastError = err?.name === 'AbortError' ? '连接超时' : err?.message || '网络错误';
      throw err;
    }
  }

  async pkLiveStream({ code, playerId, target, since }, signal) {
    const q = new URLSearchParams({ code, playerId });
    if (target) q.set('target', target);
    if (since) q.set('since', String(since));
    return fetch(`${this.base}/pk/live/frame?${q.toString()}`, { method: 'GET', cache: 'no-store', signal });
  }

  // Watch heartbeat (mode: 'frames' | 'rtc') so the watched racer knows how
  // many viewers are watching, including pure WebRTC viewers.
  async pkWatch({ code, playerId, target, mode, dropFrames }) {
    return this.request('/pk/watch', {
      method: 'POST',
      body: JSON.stringify({ code, playerId, target, mode, dropFrames: dropFrames === true }),
    });
  }

  // WebRTC signaling relay: messages are small JSON (SDP / ICE candidates)
  // stored in memory and delivered by long-poll; media never touches server.
  async pkRtcSend(payload) {
    return this.request('/pk/rtc', { method: 'POST', body: JSON.stringify(payload) }, 9000);
  }

  // v2.10 spectator danmaku: only room members can send/receive, target-scoped.
  async pkDanmakuSend({ code, playerId, target, text }) {
    return this.request('/pk/danmaku', {
      method: 'POST',
      body: JSON.stringify({ code, playerId, target, text }),
    }, 6000);
  }

  async pkDanmakuPoll({ code, playerId, target, since }, signal) {
    const q = new URLSearchParams({ code, playerId, target });
    if (since) q.set('since', String(since));
    const ctrl = new AbortController();
    const onAbort = () => ctrl.abort();
    if (signal?.aborted) ctrl.abort();
    else signal?.addEventListener?.('abort', onAbort, { once: true });
    const timer = setTimeout(() => ctrl.abort(), 4000);
    try {
      const res = await fetch(`${this.base}/pk/danmaku?${q.toString()}`, {
        method: 'GET',
        cache: 'no-store',
        signal: ctrl.signal,
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || data.ok === false) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      this.online = true;
      this.lastError = '';
      return data;
    } catch (err) {
      if (err?.name === 'AbortError') {
        const e = new Error('aborted');
        e.name = 'AbortError';
        throw e;
      }
      this.lastError = err?.message || '网络错误';
      throw err;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener?.('abort', onAbort);
    }
  }

  async pkRtcPoll({ code, playerId, since, target }, signal) {
    const q = new URLSearchParams({ code, playerId });
    if (target) q.set('target', target);
    if (since) q.set('since', String(since));
    const ctrl = new AbortController();
    const onAbort = () => ctrl.abort();
    if (signal?.aborted) ctrl.abort();
    else signal?.addEventListener?.('abort', onAbort, { once: true });
    const timer = setTimeout(() => ctrl.abort(), 6000);
    try {
      const res = await fetch(`${this.base}/pk/rtc?${q.toString()}`, {
        method: 'GET',
        cache: 'no-store',
        signal: ctrl.signal,
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || data.ok === false) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      this.online = true;
      this.lastError = '';
      return data;
    } catch (err) {
      if (err?.name === 'AbortError') {
        const e = new Error('aborted');
        e.name = 'AbortError';
        throw e;
      }
      this.lastError = err?.message || '网络错误';
      throw err;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener?.('abort', onAbort);
    }
  }

  // Current room lookup (restores membership after reload / app reopen).
  async pkCurrent() {
    const q = new URLSearchParams({ playerId: this.store.getPlayerId() });
    return this.request(`/pk/current?${q.toString()}`, { method: 'GET' }, 7000);
  }

  // Random-match broadcast invites (long-poll; returns active invites for me
  // plus my outgoing quick-match invite status).
  async pkInvites(signal) {
    const q = new URLSearchParams({ playerId: this.store.getPlayerId() });
    const ctrl = new AbortController();
    const onAbort = () => ctrl.abort();
    if (signal?.aborted) ctrl.abort();
    else signal?.addEventListener?.('abort', onAbort, { once: true });
    const timer = setTimeout(() => ctrl.abort(), 6000);
    try {
      const res = await fetch(`${this.base}/pk/invites?${q.toString()}`, {
        method: 'GET',
        cache: 'no-store',
        signal: ctrl.signal,
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || data.ok === false) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      this.online = true;
      this.lastError = '';
      return data;
    } catch (err) {
      if (err?.name === 'AbortError') {
        const e = new Error('aborted');
        e.name = 'AbortError';
        throw e;
      }
      this.lastError = err?.message || '网络错误';
      throw err;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener?.('abort', onAbort);
    }
  }

  async pkInviteAccept(payload) {
    return this.request('/pk/invite/accept', { method: 'POST', body: JSON.stringify(payload) });
  }

  async pkInviteDecline(payload) {
    return this.request('/pk/invite/decline', { method: 'POST', body: JSON.stringify(payload) });
  }
}
