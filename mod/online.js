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
        const msg = data?.error || `HTTP ${res.status}`;
        throw new Error(msg);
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
      if (!/HTTP 4\d\d/.test(String(err?.message || ''))) this.store.queuePendingScore(body);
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
}
