// PK mode controller: friend rooms + quick matchmaking, same-seed races,
// live progress polling, score submission and rematch.

const POLL_MS = 1800;
const PROGRESS_MS = 2400;
const HUD_MS = 220;

function pkSignature(room) {
  if (!room) return '';
  const s = (x) => (x ? `${x.playerId}:${x.done ? `${x.score}:${x.meters}` : '0'}` : '-');
  return [room.code, room.status, room.seed, room.winner || '', s(room.host), s(room.guest), room.you || ''].join('|');
}

export class PkController {
  constructor(mm, store, online, gameplay, audio) {
    this.mm = mm;
    this.store = store;
    this.online = online;
    this.gameplay = gameplay;
    this.audio = audio;
    this.ui = null;
    this.room = null;
    this.activeRun = null;
    this.busy = false;
    this.error = '';
    this.polling = false;
    this.pollTimer = 0;
    this.resultShown = false;
    this.lastProgressAt = 0;
    this.lastHudAt = 0;
    this.pendingInviteCode = '';
    this._lastSig = '';
  }

  attachUI(ui) {
    this.ui = ui;
  }

  profile() {
    const char = this.gameplay.activeChar();
    const board = this.gameplay.activeBoard();
    const flight = this.gameplay.activeFlight();
    return {
      playerId: this.store.getPlayerId(),
      name: this.store.getDisplayName(),
      character: char.id,
      board: board.id,
      flight: flight.id,
    };
  }

  mySide() {
    if (!this.room?.you) return null;
    return this.room[this.room.you] || null;
  }

  opponent() {
    if (!this.room?.you) return null;
    return this.room[this.room.you === 'host' ? 'guest' : 'host'] || null;
  }

  captureInvite() {
    try {
      const code = new URLSearchParams(window.location.search).get('pk');
      if (code && /^[A-Za-z0-9]{4,6}$/.test(code.trim())) this.pendingInviteCode = code.trim().toUpperCase();
    } catch {
      /* ignore */
    }
  }

  // ── Room state / polling ──────────────────────────────────────────────────
  _applyRoom(room, { quiet = false } = {}) {
    const prev = this.room;
    const prevSig = this._lastSig;
    this.room = room || null;
    this.error = '';
    if (!this.room) {
      this._lastSig = '';
      this.stopPolling();
      this.activeRun = null;
      this.resultShown = false;
      this.ui?.hidePkHud();
      if (this.ui?.view === 'pk') this.ui.render();
      return;
    }
    const sig = pkSignature(this.room);
    this._lastSig = sig;
    const finished = this.room.status === 'finished';
    const previousFinished = prev?.status === 'finished';
    if (finished && this.activeRun && !this.resultShown) {
      this.resultShown = true;
      this.activeRun = null;
      this.gameplay.clearPkSeed();
      this.ui?.hidePkHud();
      const mine = this.room.you === 'host' ? this.room.winner === 'host' : this.room.winner === 'guest';
      const draw = this.room.winner === 'draw';
      const title = draw ? '平分秋色！' : mine ? 'PK 胜利！' : '惜败，再来一局！';
      this.ui?.toast(title, draw ? '' : mine ? 'gold' : 'warn');
      this.ui?.open?.('pk');
      return;
    }
    if (finished && previousFinished === false && this.ui?.view === 'pk') {
      this.ui.render();
      return;
    }
    if (!quiet && sig !== prevSig) {
      if (this.ui?.view === 'pk') this.ui.render();
    }
    if (this.ui?.view === 'pk') {
      this.ui.updatePkProgress?.(this.room);
      if (!quiet && prev && prev.status === 'waiting' && this.room.status === 'ready') {
        this.ui.toast?.(`对手已就位：${this.opponent()?.name || ''} · 点击开始 PK`, 'gold');
      }
    }
    if (this.activeRun && !this.activeRun.finishedRun && !finished) this.ui?.updatePkHud?.(this.room, null);
    if (!this.resultShown && finished && this.ui?.view !== 'pk' && !this.activeRun) {
      // Opening the panel later shows the final result card directly.
    }
  }

  ensurePolling() {
    if (this.pollTimer) return;
    this.pollTimer = setInterval(() => {
      this.pollRoom().catch(() => {});
    }, POLL_MS);
    this.pollRoom().catch(() => {});
  }

  stopPolling() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    this.pollTimer = 0;
  }

  async pollRoom() {
    if (!this.room || this.polling) return;
    this.polling = true;
    try {
      const res = await this.online.pkRoom(this.room.code);
      if (this.room && res?.room && res.room.code === this.room.code) this._applyRoom(res.room);
    } catch (err) {
      if (err?.status === 404) {
        this.room = null;
        this.activeRun = null;
        this.gameplay.clearPkSeed();
        this.stopPolling();
        this.ui?.hidePkHud();
        this.ui?.toast?.('PK 房间已关闭', 'warn');
        if (this.ui?.view === 'pk') this.ui.render();
      }
    } finally {
      this.polling = false;
    }
  }

  // ── Lobby actions ─────────────────────────────────────────────────────────
  async createRoom() {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      const res = await this.online.pkCreate(this.profile());
      this._applyRoom(res.room);
      this.ensurePolling();
      this.audio?.ui('confirm');
    } catch (err) {
      this.error = err?.message || '创建房间失败';
      this.ui?.toast(this.error, 'warn');
    } finally {
      this.busy = false;
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async joinRoom(code) {
    if (this.busy) return;
    const input = String(code || this.ui?.getPkCodeInput?.() || '').trim().toUpperCase();
    if (!/^[A-Z0-9]{4,6}$/.test(input)) {
      this.error = '请输入 4–6 位房间码';
      this.ui?.render();
      return;
    }
    this.busy = true;
    this.error = '';
    try {
      const res = await this.online.pkJoin({ ...this.profile(), code: input });
      this._applyRoom(res.room);
      this.ensurePolling();
      this.audio?.ui('confirm');
      this.ui?.toast('已加入 PK 房间', 'gold');
    } catch (err) {
      this.error = err?.message === 'room not found' ? '房间不存在或已过期' : err?.message === 'room full' ? '房间已满' : err?.message || '加入房间失败';
      this.ui?.toast(this.error, 'warn');
    } finally {
      this.busy = false;
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async quickMatch() {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      const res = await this.online.pkQuick(this.profile());
      this._applyRoom(res.room);
      this.ensurePolling();
      this.audio?.ui('confirm');
      this.ui?.toast(res.matched ? `匹配成功：${this.opponent()?.name || '对手'}` : '正在为你寻找对手…');
    } catch (err) {
      this.error = err?.message === 'already in a pk room' ? '你已在其他 PK 房间中' : err?.message || '匹配失败';
      this.ui?.toast(this.error, 'warn');
    } finally {
      this.busy = false;
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async leave() {
    const code = this.room?.code;
    if (code) {
      try {
        await this.online.pkLeave({ code, playerId: this.store.getPlayerId() });
      } catch {
        /* ignore */
      }
    }
    this.room = null;
    this.activeRun = null;
    this.resultShown = false;
    this.pendingInviteCode = '';
    this._lastSig = '';
    this.gameplay.clearPkSeed();
    this.stopPolling();
    this.ui?.hidePkHud();
    if (this.ui?.view === 'pk') this.ui.render();
    this.ui?.toast?.('已离开 PK 房间');
  }

  async rematch() {
    if (!this.room || this.busy) return;
    this.busy = true;
    try {
      const res = await this.online.pkRematch({ code: this.room.code, playerId: this.store.getPlayerId() });
      this.resultShown = false;
      this.activeRun = null;
      this.gameplay.clearPkSeed();
      this.ui?.hidePkHud();
      this._applyRoom(res.room);
      this.ui?.toast('新一局已就绪 · 点击开始 PK', 'gold');
      this.audio?.ui('confirm');
    } catch (err) {
      this.ui?.toast(err?.message || '重开失败', 'warn');
    } finally {
      this.busy = false;
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async copyInvite() {
    if (!this.room) return;
    const url = `${location.origin}${location.pathname}?pk=${this.room.code}`;
    try {
      await navigator.clipboard.writeText(url);
      this.ui?.toast('邀请链接已复制，发给好友打开即可加入', 'gold');
    } catch {
      this.ui?.toast(`房间号 ${this.room.code} · 链接 ${url}`, 'gold');
    }
    return url;
  }

  // ── Race lifecycle ────────────────────────────────────────────────────────
  startMatch() {
    if (!this.room || !this.room.guest) return false;
    if (this.activeRun) return false;
    if (this.room.status === 'finished') return false;
    const side = this.mySide();
    if (side?.done) return false;
    this.activeRun = { code: this.room.code, seed: this.room.seed, submitted: false, finishedRun: false };
    this.resultShown = false;
    this.lastProgressAt = 0;
    this.lastHudAt = 0;
    this.gameplay.setPkSeed(this.room.seed, this.room.code);
    this.ui?.close?.();
    const startBtn = this.mm.ui.root.querySelector('[data-do=start]');
    if (startBtn) setTimeout(() => startBtn.click(), 40);
    this.ui?.toast?.(`PK 开始 · 同一张地图 · 对手 ${this.opponent()?.name || ''}`, 'gold');
    return true;
  }

  // Called each animation frame by GameplayExtension while a run is active.
  onPlayFrame(run) {
    if (!this.activeRun || !this.room || !run) return;
    if (run.mode !== 'play' || run.paused) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const own = { score: Math.max(0, Math.round(run.score || 0)), meters: Math.max(0, Math.round(run.distance || 0)) };
    if (now - this.lastHudAt > HUD_MS) {
      this.lastHudAt = now;
      this.ui?.updatePkHud?.(this.room, own);
    }
    if (now - this.lastProgressAt > PROGRESS_MS) {
      this.lastProgressAt = now;
      const side = this.mySide();
      if (side && !side.done) side.progress = { ...own, at: Date.now() };
      this.online
        .pkProgress({ code: this.activeRun.code, playerId: this.store.getPlayerId(), score: own.score, meters: own.meters })
        .then((res) => {
          if (res?.room && this.room && res.room.code === this.room.code) this._applyRoom(res.room, { quiet: true });
        })
        .catch(() => {});
    }
  }

  async onRunFinished(summary) {
    if (!this.activeRun || !this.room || this.activeRun.code !== this.room.code) return;
    if (this.activeRun.submitted) return;
    this.activeRun.submitted = true;
    this.activeRun.finishedRun = true;
    this.gameplay.clearPkSeed();
    this.ui?.hidePkHud();
    const payload = {
      code: this.activeRun.code,
      playerId: this.store.getPlayerId(),
      runId: summary.runId,
      score: summary.score,
      meters: summary.meters,
      character: summary.character,
      board: summary.board,
      flight: summary.flight,
      coins: summary.coins,
      bonus: summary.rawBonus,
    };
    try {
      const res = await this.online.pkScore(payload);
      if (res?.room && this.room && res.room.code === this.room.code) this._applyRoom(res.room);
    } catch (err) {
      this.activeRun = null;
      this.resultShown = true;
      this.gameplay.clearPkSeed();
      this.ui?.hidePkHud();
      this.ui?.toast?.(err?.message || 'PK 成绩提交失败，请检查网络', 'warn');
    }
  }
}
