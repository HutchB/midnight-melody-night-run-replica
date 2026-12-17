// PK mode controller: 2–4 player friend rooms + quick matchmaking, same-seed
// races, live progress polling (with run state for the spectator view), score
// submission, rematch and post-finish spectating.

const POLL_MS = 1800;
const PROGRESS_MS = 2400;
const HUD_MS = 220;

function pkSignature(room) {
  if (!room) return '';
  const members = (room.members || []).map((m) => `${m.slot}:${m.playerId}:${m.done ? `${m.score}:${m.meters}` : '0'}`).join(',');
  return [room.code, room.status, room.seed, room.winner || '', room.maxPlayers || 2, members].join('|');
}

function runState(run) {
  if (!run) return 'idle';
  try {
    if (run.sky || (run.power && run.power.jet > 0)) return 'jet';
    if (run.rolling > 0.12) return 'roll';
    if (run.stumble > 0.2) return 'stumble';
    if (run.y > (run.ground || 0) + 0.25) return 'jump';
  } catch {
    /* ignore */
  }
  return 'run';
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
    this.spectateOpened = false;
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
    if (!this.room) return null;
    const pid = this.store.getPlayerId();
    return (this.room.members || []).find((m) => m.playerId === pid) || (this.room.you ? this.room[this.room.you] : null) || null;
  }

  rivals() {
    if (!this.room) return [];
    const me = this.mySide();
    return (this.room.members || []).filter((m) => m.playerId !== me?.playerId);
  }

  opponent() {
    const list = this.rivals();
    if (!list.length) return null;
    const scoreOf = (m) => (m.done ? 1e9 + (m.score || 0) : m.progress?.meters || 0);
    return [...list].sort((a, b) => scoreOf(b) - scoreOf(a))[0];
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
      this.spectateOpened = false;
      this.ui?.hidePkHud();
      if (this.ui?.view === 'pk') this.ui.render();
      return;
    }
    const sig = pkSignature(this.room);
    this._lastSig = sig;
    const finished = this.room.status === 'finished';
    const me = this.mySide();
    const rivals = this.rivals();
    const othersAllDone = rivals.length > 0 && rivals.every((r) => r.done);

    if (finished && !this.resultShown && (this.activeRun || this.spectateOpened)) {
      this.resultShown = true;
      this.spectateOpened = false;
      this.activeRun = null;
      this.gameplay.clearPkSeed();
      this.ui?.hidePkHud();
      const winner = this.room.winner;
      const draw = winner === 'draw';
      const ranking = this.room.ranking || [];
      const myRank = ranking.find((r) => r.playerId === this.store.getPlayerId())?.rank || null;
      const count = this.room.members?.length || 2;
      let title;
      if (count > 2) title = myRank === 1 && !draw ? '多人 PK 冠军！' : draw ? '多人 PK 平局！' : `多人 PK 第 ${myRank || '—'} 名`;
      else title = draw ? '平分秋色！' : winner === this.room.you ? 'PK 胜利！' : '惜败，再来一局！';
      this.ui?.toast(title, draw ? '' : myRank === 1 || winner === this.room.you ? 'gold' : 'warn');
      if (this.ui?.view !== 'pk') this.ui?.open?.('pk');
      else this.ui?.render();
      return;
    }
    if (finished && this.ui?.view === 'pk' && sig !== prevSig) {
      this.ui.render();
      return;
    }

    // After my own run ends but others are still racing, open the live
    // spectator view automatically (the player can close it; the final
    // result will re-open the panel when everyone is done).
    if (
      !finished &&
      !this.resultShown &&
      this.activeRun?.finishedRun &&
      !this.spectateOpened &&
      rivals.length > 0 &&
      !othersAllDone &&
      me?.done
    ) {
      this.spectateOpened = true;
      if (this.ui?.view !== 'pk') this.ui?.open?.('pk');
    }

    if (sig !== prevSig && this.ui?.view === 'pk') {
      this.ui.render();
      if (!quiet && prev && (prev.members?.length || 0) < 2 && (this.room.members?.length || 0) >= 2) {
        const names = this.rivals().map((r) => r.name).join('、');
        this.ui.toast?.(`${this.rivals().length === 1 ? '对手' : '玩家'}已就位：${names} · 点击开始 PK`, 'gold');
      }
    }
    if (this.ui?.view === 'pk') this.ui.updatePkProgress?.(this.room);
    if (this.activeRun && !this.activeRun.finishedRun && !finished) this.ui?.updatePkHud?.(this.room, null);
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
        this.spectateOpened = false;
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
  async createRoom(maxPlayers) {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      const size = Number(maxPlayers || this.ui?.getPkMaxPlayers?.() || 2) === 4 ? 4 : 2;
      const res = await this.online.pkCreate({ ...this.profile(), maxPlayers: size });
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
      this.error =
        err?.message === 'room not found'
          ? '房间不存在或已过期'
          : err?.message === 'room full'
            ? '房间已满'
            : err?.message === 'race started'
              ? '该房间已开跑'
              : err?.message || '加入房间失败';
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
    this.stopPolling();
    const code = this.room?.code;
    if (code) {
      // Let any in-flight room poll finish before deleting the room, so the
      // poll never receives a 404 after leaving.
      let guard = 0;
      while (this.polling && guard++ < 100) await new Promise((r) => setTimeout(r, 25));
      try {
        await this.online.pkLeave({ code, playerId: this.store.getPlayerId() });
      } catch {
        /* ignore */
      }
    }
    this.room = null;
    this.activeRun = null;
    this.resultShown = false;
    this.spectateOpened = false;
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
      this.spectateOpened = false;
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
    if (!this.room || (this.room.members?.length || 0) < 2) return false;
    if (this.activeRun) return false;
    if (this.room.status === 'finished') return false;
    const side = this.mySide();
    if (side?.done) return false;
    this.activeRun = { code: this.room.code, seed: this.room.seed, submitted: false, finishedRun: false };
    this.resultShown = false;
    this.spectateOpened = false;
    this.lastProgressAt = 0;
    this.lastHudAt = 0;
    this.gameplay.setPkSeed(this.room.seed, this.room.code);
    this.ui?.close?.();
    const startBtn = this.mm.ui.root.querySelector('[data-do=start]');
    if (startBtn) setTimeout(() => startBtn.click(), 40);
    const rivals = this.rivals();
    this.ui?.toast?.(
      rivals.length > 1
        ? `多人 PK 开始 · ${this.room.members.length} 人同图竞速 · 种子 ${String(this.room.seed).slice(-4)}`
        : `PK 开始 · 同一张地图 · 对手 ${rivals[0]?.name || ''}`,
      'gold',
    );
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
      const side = this.mySide();
      if (side && !side.done) {
        side.progress = { ...(side.progress || {}), score: own.score, meters: own.meters, state: runState(run), lane: Number.isFinite(run.lane) ? run.lane : 0, y: Number.isFinite(run.y) ? run.y : 0, at: Date.now() };
      }
      this.ui?.updatePkHud?.(this.room, own);
    }
    if (now - this.lastProgressAt > PROGRESS_MS) {
      this.lastProgressAt = now;
      this.online
        .pkProgress({
          code: this.activeRun.code,
          playerId: this.store.getPlayerId(),
          score: own.score,
          meters: own.meters,
          state: runState(run),
          lane: Number.isFinite(run.lane) ? run.lane : 0,
          y: Number.isFinite(run.y) ? run.y : 0,
        })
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
