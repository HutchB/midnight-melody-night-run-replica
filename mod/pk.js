// PK mode controller: 2–4 player friend rooms + quick matchmaking, same-seed
// races, live progress polling (with run state for the spectator view), score
// submission, rematch and post-finish spectating.

const POLL_MS = 1800;
const PROGRESS_MS = 2400;
const HUD_MS = 220;
const FRAME_MS = 48;
const LIVE_RETRY_MS = 800;
const RTC_RETRY_MS = 900;
const PK_ROOM_KEY = 'mm_pk_room_v1';
const PK_INVITE_RETRY_MS = 1000;
const PK_INVITE_REFRESH_MS = 16000;
const RTC_REQUEST_MS = 2600;
const RTC_ICE_SERVERS = Object.freeze([
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
    this._clearProgressQueue();
    this.lastProgressAt = 0;
    this.lastHudAt = 0;
    this.pendingInviteCode = '';
    this._lastSig = '';
    // Live spectator / broadcaster state
    this.viewers = 0;
    this.watchTarget = '';
    this.watchUserPicked = false;
    this.liveTimer = 0;
    this.liveBusy = false;
    this.liveStreaming = false;
    this.liveAbort = null;
    this.liveStreamTarget = '';
    this.liveFramesReceived = 0;
    this.liveInfo = null;
    this.liveFrameImage = '';
    this.liveFrameAt = 0;
    this.frameBusy = false;
    this.frameViewers = 0;
    this._pendingCapture = false;
    this.captureRaf = 0;
    this.leaving = false;
    this.lastFrameAt = 0;
    this._frameCanvas = null;
    this._lastOwn = null;
    // Low-latency WebRTC live video (P2P media, HTTP long-poll signaling).
    this.rtcActive = false;
    this.rtcPeers = new Map();
    this.rtcStream = null;
    this.rtcBroadcastRunning = false;
    this.rtcBroadcastAbort = null;
    this.rtcBroadcastSince = 0;
    this.rtcWatchRunning = false;
    this.rtcWatchAbort = null;
    this.rtcWatchTarget = '';
    this.rtcSignalSince = 0;
    this.rtcPc = null;
    this._rtcOfferSdp = '';
    this.rtcRemoteStream = null;
    this._rtcStream = null;
    this.rtcIncomingIce = [];
    // Random-match broadcast invites + restored room state
    this.invites = [];
    this.inviteLoopRunning = false;
    this.inviteLoopAbort = null;
    this.inviteOnline = 0;
    this.outgoingInvite = null;
    this._seenInvites = new Set();
    this._declinedInvites = new Set();
    this._inviteBusy = '';
    this._restoring = false;
    this.quickRefreshTimer = 0;
    // 网络波动兜底：连接质量、进度/成绩补交队列与断线自动重连。
    this.net = 'ok';
    this._netFails = 0;
    this._netWarned = false;
    this.pendingPkScore = null;
    this._pkScoreBusy = false;
    this._pkScoreTimer = 0;
    this._pkScoreAttempts = 0;
    this._progressLatest = null;
    this._progressBusy = false;
    this._progressTimer = 0;
    this._progressAttempts = 0;
  }

  savedRoomCode() {
    try {
      return localStorage.getItem(PK_ROOM_KEY) || '';
    } catch {
      return '';
    }
  }

  saveRoomCode(code) {
    try {
      if (code) localStorage.setItem(PK_ROOM_KEY, String(code));
      else localStorage.removeItem(PK_ROOM_KEY);
    } catch {
      /* ignore */
    }
  }

  // ── 网络波动：连接状态 / 自动补交 ─────────────────────────────────────────
  netText() {
    if (this.net === 'offline') return '连接中断 · 自动重连';
    if (this.net === 'weak') return '网络波动 · 自动重试';
    return '实时连接正常';
  }

  _setNet(state) {
    const prev = this.net;
    if (prev === state) return;
    this.net = state;
    this.ui?.updatePkNet?.(state, this);
    if (state !== 'ok' && !this._netWarned) {
      this._netWarned = true;
      this.ui?.toast?.('检测到网络波动，PK 进度/成绩会自动补交', 'warn');
    } else if (state === 'ok' && prev !== 'ok') {
      this._netWarned = false;
      this.ui?.toast?.('网络已恢复，PK 数据继续同步', 'gold');
    }
  }

  _markNetOk() {
    this._netFails = 0;
    this._setNet('ok');
  }

  _markNetFail(err) {
    // 4xx 是业务/参数错误，不代表链路抖动；超时与 5xx/断网才进入弱网状态。
    const status = Number(err?.status) || 0;
    if (status >= 400 && status < 500 && status !== 408) return;
    this._netFails += 1;
    this._setNet(this._netFails >= 4 ? 'offline' : 'weak');
  }

  _pkPendingKey() {
    return 'mm_pk_pending_score_v1';
  }

  _persistPkScore() {
    try {
      if (this.pendingPkScore) localStorage.setItem(this._pkPendingKey(), JSON.stringify(this.pendingPkScore));
      else localStorage.removeItem(this._pkPendingKey());
    } catch {
      /* ignore */
    }
  }

  _clearPkScoreTimer() {
    if (this._pkScoreTimer) {
      clearTimeout(this._pkScoreTimer);
      this._pkScoreTimer = 0;
    }
  }

  _dropPendingPkScore(message = '', toastType = 'warn') {
    this._clearPkScoreTimer();
    this.pendingPkScore = null;
    this._pkScoreAttempts = 0;
    this._persistPkScore();
    if (message) this.ui?.toast?.(message, toastType);
  }

  _loadPendingPkScore(quiet = true) {
    if (this.pendingPkScore || typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(this._pkPendingKey());
      if (!raw) return;
      const obj = JSON.parse(raw);
      if (!obj || obj.code !== this.room?.code || obj.playerId !== this.store.getPlayerId()) {
        localStorage.removeItem(this._pkPendingKey());
        return;
      }
      this.pendingPkScore = obj;
      if (!quiet) this.ui?.toast?.('发现未上传的 PK 成绩，正在自动补交', 'gold');
      this.flushPkScore({ quiet: true });
    } catch {
      try {
        localStorage.removeItem(this._pkPendingKey());
      } catch {
        /* ignore */
      }
    }
  }

  async flushPkScore({ quiet = false } = {}) {
    if (!this.pendingPkScore || this._pkScoreBusy) return false;
    const payload = this.pendingPkScore;
    this._pkScoreBusy = true;
    try {
      const res = await this.online.pkScore(payload);
      this._markNetOk();
      this._dropPendingPkScore();
      if (res?.room && (!this.room || this.room.code === res.room.code)) this._applyRoom(res.room, { quiet: true });
      if (!quiet) this.ui?.toast?.('PK 成绩已补交成功', 'gold');
      return true;
    } catch (err) {
      const code = err?.data?.code;
      if (err?.status === 404) {
        this._dropPendingPkScore('PK 房间已关闭，该局成绩无法补交（本地成绩仍保留）');
        this.gameplay.clearPkSeed();
        return false;
      }
      if (code === 'room_closed') {
        this._dropPendingPkScore('PK 已按超时判定，晚到成绩未计入（本地成绩仍保留）');
        return false;
      }
      this._markNetFail(err);
      this._pkScoreAttempts += 1;
      const delay = Math.min(800 * 2 ** Math.min(this._pkScoreAttempts - 1, 4), 8000);
      this._clearPkScoreTimer();
      this._pkScoreTimer = setTimeout(() => {
        this._pkScoreTimer = 0;
        this.flushPkScore({ quiet: true }).catch(() => {});
      }, delay);
      if (this._pkScoreAttempts === 1 && this.ui?.view === 'pk') this.ui.render();
      if (!quiet && this._pkScoreAttempts === 1) {
        this.ui?.toast?.('PK 成绩提交失败，已本地暂存并自动补交', 'warn');
      }
      return false;
    } finally {
      this._pkScoreBusy = false;
    }
  }

  _clearProgressQueue() {
    if (this._progressTimer) {
      clearTimeout(this._progressTimer);
      this._progressTimer = 0;
    }
    this._progressLatest = null;
    this._progressAttempts = 0;
  }

  queueProgress(payload) {
    this._progressLatest = { ...payload };
    if (this._progressBusy || this._progressTimer) return;
    this.flushProgress().catch(() => {});
  }

  async flushProgress() {
    if (this._progressBusy || !this._progressLatest || !this.room) return;
    const payload = this._progressLatest;
    if (payload.code !== this.room.code) {
      this._clearProgressQueue();
      return;
    }
    this._progressBusy = true;
    try {
      const res = await this.online.pkProgress(payload);
      this._markNetOk();
      this._progressLatest = null;
      this._progressAttempts = 0;
      if (res?.room && this.room && res.room.code === this.room.code) this._applyRoom(res.room, { quiet: true });
    } catch (err) {
      if (err?.status === 404) {
        this._clearProgressQueue();
        return;
      }
      this._markNetFail(err);
      this._progressAttempts += 1;
      const delay = Math.min(600 * 2 ** Math.min(this._progressAttempts - 1, 4), 5000);
      this._progressTimer = setTimeout(() => {
        this._progressTimer = 0;
        if (this._progressLatest) this.flushProgress().catch(() => {});
      }, delay);
    } finally {
      this._progressBusy = false;
    }
  }

  quickWaitText() {
    const online = Math.max(0, Number(this.inviteOnline) || 0);
    const others = online > 0 ? Math.max(0, online - 1) : Math.max(0, Number(this.outgoingInvite?.online) || 0);
    const declined = Math.max(0, Number(this.outgoingInvite?.declined) || 0);
    const base = others <= 0
      ? '已开启广播匹配 · 当前暂无其他在线玩家，有玩家上线就会收到你的随机匹配邀请通知'
      : `已向在线玩家广播随机匹配邀请（其他在线 ${others} 人）· 等待对方接受，也可点「取消房间」停止匹配`;
    return declined > 0 ? `${base} · 已有 ${declined} 人拒绝` : base;
  }

  startInviteLoop() {
    if (this.inviteLoopRunning || typeof window === 'undefined') return;
    this.inviteLoopRunning = true;
    const ac = new AbortController();
    this.inviteLoopAbort = ac;
    this.runInviteLoop(ac)
      .catch(() => {})
      .finally(() => {
        if (this.inviteLoopAbort === ac) {
          this.inviteLoopAbort = null;
          this.inviteLoopRunning = false;
        }
      });
  }

  async runInviteLoop(ac) {
    while (!ac.signal.aborted) {
      let data;
      try {
        data = await this.online.pkInvites(ac.signal);
      } catch {
        if (ac.signal.aborted) break;
        await sleep(PK_INVITE_RETRY_MS);
        continue;
      }
      if (ac.signal.aborted) break;
      this.applyInvites(data);
      // Broadcast invite polling: short requests with an idle gap keep page
      // load/network-idle checks healthy; new invites appear within ~2s.
      await sleep(Array.isArray(data?.invites) && data.invites.length ? 1200 : 1800);
    }
  }

  applyInvites(data) {
    if (!data || typeof data !== 'object') return;
    this.inviteOnline = Math.max(0, Number(data.online) || 0);
    this.outgoingInvite = data.outgoing || null;
    const raw = Array.isArray(data.invites) ? data.invites : [];
    this.invites = raw.filter((inv) => inv && inv.id && !this._declinedInvites.has(inv.id));
    const top = this.invites[0] || null;
    this.ui?.renderPkInviteBanner?.(top, this);
    this.ui?.updatePkWaitingInfo?.(this);
    if (top && !this._seenInvites.has(top.id)) {
      this._seenInvites.add(top.id);
      if (this._seenInvites.size > 80) this._seenInvites.clear();
      this.ui?.toast?.(`${top.fromName} 邀请你随机匹配 PK`, 'gold');
    }
  }

  async acceptInvite(id) {
    if (!id || this._inviteBusy) return;
    const inv = (this.invites || []).find((i) => i.id === id) || null;
    if (!inv) {
      this.ui?.renderPkInviteBanner?.(this.invites?.[0] || null, this);
      return;
    }
    if (this.busy) return;
    this._inviteBusy = id;
    this.ui?.setPkInviteBusy?.(id, true);
    try {
      const res = await this.online.pkInviteAccept({ ...this.profile(), id });
      this._declinedInvites.add(id);
      this.invites = (this.invites || []).filter((i) => i.id !== id);
      this.ui?.renderPkInviteBanner?.(this.invites[0] || null, this);
      if (res?.room) {
        this._applyRoom(res.room);
        this.ensurePolling();
        this.saveRoomCode(res.room.code);
        this.audio?.ui?.('confirm');
        this.ui?.toast?.(`已接受 ${inv.fromName} 的随机匹配 · 已进入房间`, 'gold');
        if (this.ui?.view !== 'pk') this.ui?.open?.('pk');
        else this.ui?.render?.();
      }
    } catch (err) {
      const code = err?.data?.code;
      if (code === 'already_in_room') {
        this._declinedInvites.add(id);
        this.invites = (this.invites || []).filter((i) => i.id !== id);
        this.ui?.renderPkInviteBanner?.(this.invites[0] || null, this);
        if (err?.data?.room) {
          this._applyRoom(err.data.room);
          this.ensurePolling();
          this.saveRoomCode(err.data.room.code);
        } else {
          await this.restoreCurrentRoom({ silent: true });
        }
        if (this.room) {
          this.ui?.toast?.(`你已在 PK 房间 ${this.room.code}，请先在房间内退出后再接受邀请`, 'warn');
          if (this.ui?.view !== 'pk') this.ui?.open?.('pk');
        } else {
          this.ui?.toast?.(err?.message || '你已在其他 PK 房间中', 'warn');
        }
      } else if (err?.status === 404 || err?.status === 409 || code === 'invite_expired' || code === 'invite_closed') {
        this._declinedInvites.add(id);
        this.invites = (this.invites || []).filter((i) => i.id !== id);
        this.ui?.renderPkInviteBanner?.(this.invites[0] || null, this);
        this.ui?.toast?.(err?.message || '该随机匹配邀请已失效', 'warn');
      } else {
        this.ui?.toast?.(err?.message || '接受邀请失败，请重试', 'warn');
      }
    } finally {
      this._inviteBusy = '';
      this.ui?.renderPkInviteBanner?.(this.invites?.[0] || null, this);
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async declineInvite(id) {
    if (!id) return;
    this._declinedInvites.add(id);
    this.invites = (this.invites || []).filter((i) => i.id !== id);
    this.ui?.renderPkInviteBanner?.(this.invites[0] || null, this);
    try {
      await this.online.pkInviteDecline({ id, playerId: this.store.getPlayerId() });
    } catch {
      /* ignore */
    }
  }

  async refreshQuickInvite() {
    const room = this.room;
    if (!room || room.mode !== 'quick' || room.status !== 'waiting') return;
    if ((room.members || []).length !== 1) return;
    if (this.busy || this.leaving) return;
    if (this.mySide()?.playerId !== room.members[0]?.playerId) return;
    try {
      const res = await this.online.pkQuick(this.profile());
      if (!this.room || this.room.code !== room.code) return;
      if (res?.room && res.room.code === room.code) {
        if (res.room.status !== 'waiting' || (res.room.members || []).length > 1) {
          this._applyRoom(res.room);
        } else {
          if (typeof res.online === 'number') this.inviteOnline = Math.max(0, res.online);
          if (res.invite) this.outgoingInvite = res.invite;
          this.ui?.updatePkWaitingInfo?.(this);
        }
      }
    } catch {
      /* room polling / restore will correct transient errors */
    }
  }

  async restoreCurrentRoom({ silent = false, autoOpen = false } = {}) {
    if (this.busy || this.leaving) return false;
    if (this._restoring) return false;
    if (this.room) {
      if (this.ui?.view === 'pk') this.ui.render();
      return true;
    }
    this._restoring = true;
    try {
      let room = null;
      try {
        const res = await this.online.pkCurrent();
        if (res?.inRoom && res.room) room = res.room;
      } catch {
        /* fall back to locally cached room code */
      }
      if (!room) {
        const saved = this.savedRoomCode();
        if (saved && /^[A-Z0-9]{4,6}$/.test(saved)) {
          try {
            const r2 = await this.online.pkRoom(saved);
            if (r2?.room) room = r2.room;
            else this.saveRoomCode('');
          } catch (err) {
            if (err?.status === 404 || err?.status === 403) this.saveRoomCode('');
          }
        }
      }
      if (!room) return false;
      if (!this.room || this.room.code !== room.code) {
        this._applyRoom(room);
        this.ensurePolling();
        this.saveRoomCode(room.code);
        if (autoOpen && this.ui && this.ui.view !== 'pk') {
          this.ui.open('pk');
        } else if (this.ui?.view === 'pk') {
          this.ui.render();
        }
        if (!silent) this.ui?.toast?.(`已恢复你在 PK 房间 ${room.code} 的状态`, 'gold');
        else if (autoOpen) this.ui?.toast?.(`已回到你所在的 PK 房间 ${room.code}，可随时点击「离开房间」`, 'gold');
      }
      return true;
    } finally {
      this._restoring = false;
    }
  }

  async _recoverAlreadyInRoom(err, actionLabel) {
    let room = err?.data?.room || null;
    if (room) {
      this._applyRoom(room);
      this.ensurePolling();
      this.saveRoomCode(room.code);
    } else {
      await this.restoreCurrentRoom({ silent: true });
    }
    if (!this.room) return false;
    this.ui?.toast?.(`你已在 PK 房间 ${this.room.code}，请先退出房间后再${actionLabel}`, 'warn');
    if (this.ui?.view !== 'pk') this.ui?.open?.('pk');
    else this.ui?.render?.();
    return true;
  }

  rtcAvailable() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return false;
    let forced = '';
    try {
      forced = new URLSearchParams(window.location.search).get('rtc') || '';
    } catch {
      /* ignore */
    }
    if (forced === '0') return false;
    const webdriver = !!(typeof navigator !== 'undefined' && navigator.webdriver);
    // Automated/headless test browsers default to the JPEG long-poll stream
    // unless a test explicitly opts in with ?rtc=1.
    if (webdriver && forced !== '1') return false;
    const PC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
    const canvas = document.getElementById('world');
    return !!(PC && typeof canvas?.captureStream === 'function' && typeof MediaStream !== 'undefined');
  }

  attachUI(ui) {
    this.ui = ui;
    if (!this.liveTimer) {
      this.liveTimer = setInterval(() => {
        if (this.shouldPollLive()) this.kickLive();
        else {
          if (this.liveStreaming) this.stopLiveStream();
          if (this.rtcWatchRunning) this.stopRtcWatch(true);
        }
      }, 900);
    }
  }

  afterBoot() {
    this.startInviteLoop();
    this.restoreCurrentRoom({ silent: true, autoOpen: true })
      .then(() => {
        if (this.room) this._loadPendingPkScore(false);
      })
      .catch(() => {});
    if (!this.quickRefreshTimer) {
      this.quickRefreshTimer = setInterval(() => {
        this.refreshQuickInvite().catch(() => {});
      }, PK_INVITE_REFRESH_MS);
    }
  }

  stopLiveStream() {
    const ac = this.liveAbort;
    this.liveAbort = null;
    this.liveStreaming = false;
    this.liveStreamTarget = '';
    if (ac) {
      try {
        ac.abort();
      } catch {
        /* ignore */
      }
    }
  }

  closeViewerPeer(sendBye = true, target = this.rtcWatchTarget) {
    const pc = this.rtcPc;
    this.rtcPc = null;
    this._rtcOfferSdp = '';
    this.rtcRemoteStream = null;
    this._rtcStream = null;
    this.rtcIncomingIce = [];
    if (sendBye && target && this.room) this.sendRtc(target, 'bye', null).catch(() => {});
    if (!pc) return;
    try {
      pc.ontrack = null;
      pc.onicecandidate = null;
      pc.onconnectionstatechange = null;
      pc.oniceconnectionstatechange = null;
      pc.close();
    } catch {
      /* ignore */
    }
  }

  stopRtcWatch(sendBye = true) {
    const wasActive = this.rtcActive;
    const hadPeer = !!this.rtcPc;
    const target = this.rtcWatchTarget;
    this.rtcActive = false;
    const ac = this.rtcWatchAbort;
    this.rtcWatchAbort = null;
    this.rtcWatchRunning = false;
    this.rtcWatchTarget = '';
    this.rtcIncomingIce = [];
    if (ac) {
      try {
        ac.abort();
      } catch {
        /* ignore */
      }
    }
    this.closeViewerPeer(sendBye, target);
    if (wasActive || hadPeer) this.ui?.hidePkLiveVideo?.();
  }

  stopRtcBroadcast(sendBye = true) {
    const ac = this.rtcBroadcastAbort;
    this.rtcBroadcastAbort = null;
    this.rtcBroadcastRunning = false;
    this.rtcBroadcastSince = 0;
    if (ac) {
      try {
        ac.abort();
      } catch {
        /* ignore */
      }
    }
    for (const [viewerId, pc] of this.rtcPeers) {
      if (sendBye && this.room) this.sendRtc(viewerId, 'bye', null).catch(() => {});
      try {
        pc.onicecandidate = null;
        pc.onconnectionstatechange = null;
        pc.oniceconnectionstatechange = null;
        pc.close();
      } catch {
        /* ignore */
      }
    }
    this.rtcPeers.clear();
    if (this.rtcStream) {
      for (const track of this.rtcStream.getTracks()) {
        try {
          track.stop();
        } catch {
          /* ignore */
        }
      }
      this.rtcStream = null;
    }
  }

  resetLive() {
    this.stopLiveStream();
    this.stopRtcWatch(true);
    this.stopRtcBroadcast(true);
    this.stopCaptureLoop();
    this.viewers = 0;
    this.frameViewers = 0;
    this.watchTarget = '';
    this.watchUserPicked = false;
    this.liveInfo = null;
    this.liveFrameImage = '';
    this.liveFrameAt = 0;
    this._pendingCapture = false;
    this.lastFrameAt = 0;
    this.rtcActive = false;
    this.rtcRemoteStream = null;
  }

  ensureWatchTarget(room = this.room) {
    const me = this.mySide();
    const list = (room?.members || []).filter((m) => m.playerId !== me?.playerId);
    if (!list.length) return '';
    if (this.watchTarget && list.some((m) => m.playerId === this.watchTarget)) {
      if (!this.watchUserPicked) {
        const cur = list.find((m) => m.playerId === this.watchTarget);
        if (cur?.done) {
          const active = list.filter((m) => !m.done).sort((a, b) => (b.progress?.meters || 0) - (a.progress?.meters || 0));
          if (active[0]) {
            this.watchTarget = active[0].playerId;
            this.liveFrameImage = '';
            this.liveFrameAt = 0;
          }
        }
      }
      return this.watchTarget;
    }
    const active = list.filter((m) => !m.done).sort((a, b) => (b.progress?.meters || 0) - (a.progress?.meters || 0));
    this.watchTarget = (active[0] || list[0]).playerId;
    this.watchUserPicked = false;
    return this.watchTarget;
  }

  watchPlayer(targetId) {
    if (!this.room || !targetId) return;
    if (!this.room.members?.some((m) => m.playerId === targetId)) return;
    if (targetId === this.watchTarget) {
      this.watchUserPicked = true;
      this.kickLive();
      return;
    }
    this.watchTarget = targetId;
    this.watchUserPicked = true;
    this.liveInfo = null;
    this.liveFrameImage = '';
    this.liveFrameAt = 0;
    this.stopLiveStream();
    this.stopRtcWatch(true);
    this.liveFramesReceived = 0;
    this.ui?.render();
    this.kickLive();
  }

  ensureRtcWatch() {
    if (!this.rtcAvailable() || !this.shouldPollLive()) return;
    const target = this.ensureWatchTarget();
    if (!target) return;
    if (this.rtcWatchRunning && this.rtcWatchTarget === target) return;
    this.startRtcWatchFor(target);
  }

  startRtcWatchFor(target) {
    const code = this.room?.code;
    if (!code || !target) return;
    if (this.rtcWatchRunning) this.stopRtcWatch(true);
    this.rtcWatchRunning = true;
    this.rtcWatchTarget = target;
    this.rtcSignalSince = 0;
    this.rtcActive = false;
    this.rtcIncomingIce = [];
    this._rtcOfferSdp = '';
    this.rtcRemoteStream = null;
    const ac = new AbortController();
    this.rtcWatchAbort = ac;
    this.runRtcWatch(ac, code, target)
      .catch(() => {})
      .finally(() => {
        if (this.rtcWatchAbort === ac) {
          this.rtcWatchAbort = null;
          this.rtcWatchRunning = false;
        }
      });
  }

  async runRtcWatch(ac, code, target) {
    const me = this.store.getPlayerId();
    let lastRequestAt = 0;
    while (!ac.signal.aborted && this.room?.code === code && this.shouldPollLive() && this.rtcWatchTarget === target) {
      const now = Date.now();
      if (!this.rtcActive && !this.rtcPc && now - lastRequestAt > RTC_REQUEST_MS) {
        lastRequestAt = now;
        this.sendRtc(target, 'request', {}).catch(() => {});
      }
      let data;
      try {
        data = await this.online.pkRtcPoll({ code, playerId: me, since: this.rtcSignalSince, target }, ac.signal);
      } catch {
        if (ac.signal.aborted) break;
        await sleep(RTC_RETRY_MS);
        continue;
      }
      if (ac.signal.aborted) break;
      this.applyRtcMeta(data, target);
      for (const m of data.messages || []) {
        if (typeof m?.id === 'number' && m.id > this.rtcSignalSince) this.rtcSignalSince = m.id;
        if (m?.to !== me || m?.from !== target) continue;
        try {
          await this.handleRtcWatchMessage(m, target);
        } catch {
          /* ignore malformed signaling */
        }
      }
    }
  }

  applyRtcMeta(data, target) {
    if (!data || data.target !== target) return;
    const viewers = Number(data.viewers);
    if (!Number.isFinite(viewers)) return;
    this.liveInfo = {
      ...(this.liveInfo || {}),
      target,
      viewers,
      rtc: this.rtcActive,
      online: true,
      at: Date.now(),
    };
    this.ui?.updatePkLive?.(this.liveInfo, this.room);
  }

  async addRtcIce(pc, init) {
    if (!pc || !init) return;
    if (!pc.remoteDescription) {
      pc._pendingIce = pc._pendingIce || [];
      pc._pendingIce.push(init);
      return;
    }
    try {
      await pc.addIceCandidate(init);
    } catch {
      /* ignore late/duplicate candidates */
    }
  }

  async flushRtcIce(pc) {
    const q = pc._pendingIce || [];
    pc._pendingIce = [];
    for (const init of q) {
      try {
        await pc.addIceCandidate(init);
      } catch {
        /* ignore */
      }
    }
  }

  sendRtc(to, kind, data) {
    if (!this.room || !to) return Promise.resolve(null);
    return this.online
      .pkRtcSend({ code: this.room.code, playerId: this.store.getPlayerId(), to, kind, data })
      .catch(() => null);
  }

  async handleRtcWatchMessage(m, target) {
    if (m.kind === 'offer') {
      const offer = m.data;
      if (!offer || offer.type !== 'offer' || !offer.sdp) return;
      if (
        this.rtcPc &&
        this._rtcOfferSdp === offer.sdp &&
        !['failed', 'closed', 'disconnected'].includes(this.rtcPc.connectionState)
      ) {
        return;
      }
      const PC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
      if (!PC) return;
      this.closeViewerPeer(false, target);
      let pc;
      try {
        pc = new PC({ iceServers: RTC_ICE_SERVERS, bundlePolicy: 'max-bundle' });
      } catch {
        return;
      }
      this.rtcPc = pc;
      this._rtcOfferSdp = offer.sdp;
      const preIce = Array.isArray(this.rtcIncomingIce) ? this.rtcIncomingIce : [];
      this.rtcIncomingIce = [];
      pc._pendingIce = preIce;
      pc.ontrack = (ev) => {
        if (this.rtcPc !== pc) return;
        let stream = ev.streams && ev.streams[0];
        if (!stream) {
          if (!this._rtcStream) this._rtcStream = new MediaStream();
          stream = this._rtcStream;
          try {
            stream.addTrack(ev.track);
          } catch {
            /* ignore */
          }
        }
        this.rtcRemoteStream = stream;
        if (ev.track?.kind === 'video') {
          // Attach the stream so the hidden video can decode its first frame;
          // only switch the UI over once the connection is fully connected.
          const video = this.ui?.attachPkLiveVideo?.(stream);
          pc._video = video || null;
          this.bindRtcVideoReady(pc, pc._video);
        }
      };
      pc.onicecandidate = (ev) => {
        if (this.rtcPc !== pc) return;
        if (ev.candidate && ev.candidate.candidate) {
          this.sendRtc(target, 'ice', ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate);
        }
      };
      pc.onconnectionstatechange = () => {
        if (this.rtcPc !== pc) return;
        const st = pc.connectionState;
        if (st === 'connected') this.onRtcConnected(pc);
        else if (st === 'failed' || st === 'closed' || (st === 'disconnected' && this.rtcActive)) this.onRtcLost(pc);
      };
      pc.oniceconnectionstatechange = () => {
        if (this.rtcPc !== pc) return;
        const st = pc.iceConnectionState;
        if (st === 'connected' || st === 'completed') this.onRtcConnected(pc);
        else if (st === 'failed' || (st === 'disconnected' && this.rtcActive)) this.onRtcLost(pc);
      };
      try {
        await pc.setRemoteDescription({ type: 'offer', sdp: offer.sdp });
        await this.flushRtcIce(pc);
        if (this.rtcPc !== pc) return;
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        if (this.rtcPc !== pc) return;
        await this.sendRtc(target, 'answer', { type: answer.type, sdp: answer.sdp });
      } catch {
        if (this.rtcPc === pc) this.closeViewerPeer(true, target);
      }
      return;
    }
    if (m.kind === 'ice') {
      const pc = this.rtcPc;
      if (!pc) {
        // Trickled candidates can arrive just before the offer; queue them
        // so the connection still gets all host candidates.
        if (m.data) {
          if (!Array.isArray(this.rtcIncomingIce)) this.rtcIncomingIce = [];
          if (this.rtcIncomingIce.length < 24) this.rtcIncomingIce.push(m.data);
        }
        return;
      }
      await this.addRtcIce(pc, m.data);
      return;
    }
    if (m.kind === 'bye') {
      if (this.rtcPc) {
        const had = this.rtcActive || !!this.rtcRemoteStream;
        this.closeViewerPeer(false, target);
        if (had) this.setRtcActive(false);
      }
    }
  }

  bindRtcVideoReady(pc, video) {
    const check = () => {
      if (this.rtcPc !== pc) return;
      if (pc.connectionState !== 'connected') return;
      if (!video || (video.videoWidth > 0 && video.readyState >= 2)) this.setRtcActive(true);
    };
    pc._tryActivate = check;
    if (video?.addEventListener) {
      video.addEventListener('loadeddata', check);
      video.addEventListener('canplay', check);
      video.addEventListener('playing', check);
      video.addEventListener('resize', check);
    }
    check();
  }

  onRtcConnected(pc) {
    if (this.rtcPc !== pc) return;
    if (!this.rtcRemoteStream) return;
    if (typeof pc._tryActivate === 'function') pc._tryActivate();
    else if (pc.connectionState === 'connected') this.setRtcActive(true);
  }

  onRtcLost(pc) {
    if (this.rtcPc !== pc) return;
    const target = this.rtcWatchTarget;
    this.closeViewerPeer(true, target);
    const had = this.rtcActive;
    this.rtcActive = false;
    if (this.liveInfo) this.liveInfo = { ...this.liveInfo, rtc: false };
    if (had) this.ui?.hidePkLiveVideo?.();
    if (this.liveInfo) this.ui?.updatePkLive?.(this.liveInfo, this.room);
    this.kickLive();
  }

  setRtcActive(active) {
    if (active) {
      if (this.rtcActive) return;
      this.rtcActive = true;
      if (this.liveStreaming) this.stopLiveStream();
      const target = this.rtcWatchTarget || this.ensureWatchTarget();
      if (this.room && target) {
        this.online
          .pkWatch({ code: this.room.code, playerId: this.store.getPlayerId(), target, mode: 'rtc', dropFrames: true })
          .catch(() => {});
      }
      this.liveInfo = {
        ...(this.liveInfo || {}),
        target,
        rtc: true,
        online: true,
        at: Date.now(),
      };
      this.ui?.showPkLiveVideo?.(this.rtcRemoteStream, this.liveInfo, this.room);
      this.ui?.updatePkLive?.(this.liveInfo, this.room);
    } else {
      if (!this.rtcActive) return;
      this.rtcActive = false;
      this.liveInfo = this.liveInfo ? { ...this.liveInfo, rtc: false } : null;
      this.ui?.hidePkLiveVideo?.();
      if (this.liveInfo) this.ui?.updatePkLive?.(this.liveInfo, this.room);
      this.kickLive();
    }
  }

  startRtcBroadcast() {
    if (!this.rtcAvailable() || !this.activeRun || !this.room) return;
    if (this.rtcBroadcastRunning) return;
    const code = this.activeRun.code;
    this.rtcBroadcastRunning = true;
    this.rtcBroadcastSince = 0;
    const ac = new AbortController();
    this.rtcBroadcastAbort = ac;
    this.runRtcBroadcast(ac, code)
      .catch(() => {})
      .finally(() => {
        if (this.rtcBroadcastAbort === ac) {
          this.rtcBroadcastAbort = null;
          this.rtcBroadcastRunning = false;
        }
      });
  }

  async runRtcBroadcast(ac, code) {
    const me = this.store.getPlayerId();
    while (!ac.signal.aborted && this.activeRun && this.activeRun.code === code && this.room?.code === code) {
      let data;
      try {
        data = await this.online.pkRtcPoll({ code, playerId: me, since: this.rtcBroadcastSince }, ac.signal);
      } catch {
        if (ac.signal.aborted) break;
        await sleep(RTC_RETRY_MS);
        continue;
      }
      if (ac.signal.aborted) break;
      for (const m of data.messages || []) {
        if (typeof m?.id === 'number' && m.id > this.rtcBroadcastSince) this.rtcBroadcastSince = m.id;
        if (m?.to !== me) continue;
        try {
          await this.handleRtcBroadcastMessage(m, code);
        } catch {
          /* ignore malformed signaling */
        }
      }
    }
  }

  async handleRtcBroadcastMessage(m, code) {
    if (m.kind === 'request') {
      await this.handleRtcRequest(m.from, code);
      return;
    }
    if (m.kind === 'answer') {
      const pc = this.rtcPeers.get(m.from);
      if (!pc || !m.data || m.data.type !== 'answer' || !m.data.sdp) return;
      if (pc.signalingState !== 'have-local-offer') return;
      await pc.setRemoteDescription({ type: 'answer', sdp: m.data.sdp });
      await this.flushRtcIce(pc);
      return;
    }
    if (m.kind === 'ice') {
      const pc = this.rtcPeers.get(m.from);
      if (!pc) return;
      await this.addRtcIce(pc, m.data);
      return;
    }
    if (m.kind === 'bye') {
      const pc = this.rtcPeers.get(m.from);
      if (pc) {
        this.rtcPeers.delete(m.from);
        try {
          pc.onicecandidate = null;
          pc.onconnectionstatechange = null;
          pc.oniceconnectionstatechange = null;
          pc.close();
        } catch {
          /* ignore */
        }
      }
    }
  }

  async handleRtcRequest(viewerId, code) {
    if (!this.activeRun || this.activeRun.code !== code || !this.room || this.room.code !== code) return;
    const run = this.mm.run;
    if (!run || run.mode !== 'play' || run.paused) return;
    const now = Date.now();
    let pc = this.rtcPeers.get(viewerId);
    if (pc) {
      const cs = pc.connectionState;
      if (cs === 'connected' && now - (pc._connectedAt || 0) < 2600) return;
      if (pc.signalingState === 'have-local-offer' || cs === 'connecting') {
        if (pc._offer && now - (pc._lastOfferAt || 0) > 1800) {
          pc._lastOfferAt = now;
          await this.sendRtc(viewerId, 'offer', pc._offer);
        }
        return;
      }
    }
    if (pc) {
      this.rtcPeers.delete(viewerId);
      try {
        pc.onicecandidate = null;
        pc.onconnectionstatechange = null;
        pc.oniceconnectionstatechange = null;
        pc.close();
      } catch {
        /* ignore */
      }
      pc = null;
    }
    const canvas = document.getElementById('world');
    if (!canvas || typeof canvas.captureStream !== 'function') return;
    if (!this.rtcStream) {
      try {
        this.rtcStream = canvas.captureStream(30);
      } catch {
        return;
      }
      if (!this.rtcStream || !this.rtcStream.getVideoTracks().length) {
        try {
          this.rtcStream?.getTracks().forEach((t) => t.stop());
        } catch {
          /* ignore */
        }
        this.rtcStream = null;
        return;
      }
      const vt = this.rtcStream.getVideoTracks()[0];
      vt.addEventListener?.('ended', () => {
        this.stopRtcBroadcast(false);
      });
    }
    const PC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
    if (!PC) return;
    try {
      pc = new PC({ iceServers: RTC_ICE_SERVERS, bundlePolicy: 'max-bundle' });
    } catch {
      return;
    }
    this.rtcPeers.set(viewerId, pc);
    pc._pendingIce = [];
    pc._outIce = [];
    pc._offerSent = false;
    for (const track of this.rtcStream.getVideoTracks()) {
      try {
        pc.addTrack(track, this.rtcStream);
      } catch {
        /* ignore */
      }
    }
    pc.onicecandidate = (ev) => {
      if (this.rtcPeers.get(viewerId) !== pc) return;
      if (!ev.candidate || !ev.candidate.candidate) return;
      const init = ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate;
      if (!pc._offerSent) {
        pc._outIce.push(init);
        return;
      }
      this.sendRtc(viewerId, 'ice', init);
    };
    const drop = () => {
      if (this.rtcPeers.get(viewerId) !== pc) return;
      this.rtcPeers.delete(viewerId);
      try {
        pc.onicecandidate = null;
        pc.onconnectionstatechange = null;
        pc.oniceconnectionstatechange = null;
        pc.close();
      } catch {
        /* ignore */
      }
    };
    pc.onconnectionstatechange = () => {
      if (this.rtcPeers.get(viewerId) !== pc) return;
      const st = pc.connectionState;
      if (st === 'connected') pc._connectedAt = Date.now();
      else if (st === 'failed' || st === 'closed') drop();
    };
    pc.oniceconnectionstatechange = () => {
      if (this.rtcPeers.get(viewerId) !== pc) return;
      const st = pc.iceConnectionState;
      if (st === 'connected' || st === 'completed') pc._connectedAt = Date.now();
      else if (st === 'failed') drop();
    };
    try {
      const offer = await pc.createOffer({ offerToReceiveAudio: false, offerToReceiveVideo: false });
      await pc.setLocalDescription(offer);
      if (this.rtcPeers.get(viewerId) !== pc) return;
      pc._offer = { type: offer.type, sdp: offer.sdp };
      pc._lastOfferAt = Date.now();
      await this.sendRtc(viewerId, 'offer', pc._offer);
      pc._offerSent = true;
      const queued = pc._outIce.splice(0);
      for (const init of queued) {
        if (this.rtcPeers.get(viewerId) !== pc) break;
        await this.sendRtc(viewerId, 'ice', init);
      }
    } catch {
      drop();
    }
  }

  kickLive() {
    if (!this.shouldPollLive()) return;
    this.ensureRtcWatch();
    if (this.rtcActive) return;
    if (this.liveStreaming) return;
    this.startLiveStream().catch(() => {});
  }

  shouldPollLive() {
    if (this.leaving) return false;
    const room = this.room;
    if (!room || room.status !== 'racing') return false;
    const me = this.mySide();
    if (!me) return false;
    if (!this.rivals().length) return false;
    return this.ui?.view === 'pk' || !!me.done || !!this.activeRun?.finishedRun;
  }

  parseLiveProgress(headers, targetId) {
    const member = this.room?.members?.find((m) => m.playerId === targetId);
    const done = headers.get('x-done') === '1';
    const num = (key, fallback) => {
      const raw = headers.get(key);
      if (raw == null || raw === '') return fallback;
      const v = Number(raw);
      return Number.isFinite(v) ? v : fallback;
    };
    return {
      slot: member?.slot,
      playerId: targetId,
      name: member?.name || '',
      character: member?.character || 'melody',
      done,
      score: num('x-score', done ? member?.score || 0 : member?.progress?.score || 0),
      meters: num('x-meters', done ? member?.meters || 0 : member?.progress?.meters || 0),
      state: headers.get('x-state') || (done ? 'done' : 'idle'),
      lane: num('x-lane', 0),
      y: num('x-y', 0),
      updatedAt: Date.now(),
    };
  }

  async startLiveStream() {
    if (this.liveStreaming) return;
    if (!this.shouldPollLive()) return;
    const code = this.room?.code;
    let target = this.ensureWatchTarget();
    if (!code || !target) return;
    this.liveStreaming = true;
    this.liveStreamTarget = target;
    const ac = new AbortController();
    this.liveAbort = ac;
    let since = this.liveFrameAt || 0;
    this.liveFramesReceived = 0;
    try {
      while (!ac.signal.aborted && this.room?.code === code && this.shouldPollLive()) {
        const want = this.ensureWatchTarget();
        if (want && want !== this.liveStreamTarget) {
          this.liveStreamTarget = want;
          target = want;
          since = 0;
          this.liveFrameAt = 0;
          this.liveFrameImage = '';
          this.liveFramesReceived = 0;
        }
        const tgt = this.liveStreamTarget;
        let resp;
        try {
          resp = await this.online.pkLiveStream({ code, playerId: this.store.getPlayerId(), target: tgt, since }, ac.signal);
        } catch {
          if (ac.signal.aborted) break;
          this.liveInfo = { ...(this.liveInfo || {}), target: tgt, online: false };
          this.ui?.updatePkLive?.(this.liveInfo, this.room);
          await new Promise((r) => setTimeout(r, LIVE_RETRY_MS));
          continue;
        }
        if (ac.signal.aborted) break;
        if (resp.status === 200) {
          const frameAt = Number(resp.headers.get('x-frame-at')) || Date.now();
          const viewers = Number(resp.headers.get('x-viewers')) || 0;
          const progress = this.parseLiveProgress(resp.headers, tgt);
          const status = resp.headers.get('x-room-status') || this.room.status;
          const fw = Number(resp.headers.get('x-frame-w')) || 0;
          const fh = Number(resp.headers.get('x-frame-h')) || 0;
          const blob = await resp.blob();
          if (ac.signal.aborted) break;
          if (this.liveStreamTarget !== tgt) continue;
          since = frameAt;
          this.liveFrameAt = frameAt;
          this.liveFramesReceived += 1;
          const info = {
            target: tgt,
            frame: { at: frameAt, w: fw, h: fh, blob },
            viewers,
            targetProgress: progress,
            status,
            online: true,
            at: Date.now(),
          };
          this.liveInfo = info;
          this.ui?.paintPkLiveBlob?.(blob, info, this.room);
          this.ui?.updatePkLive?.(info, this.room);
        } else if (resp.status === 204) {
          const viewers = Number(resp.headers.get('x-viewers')) || 0;
          const progress = this.parseLiveProgress(resp.headers, tgt);
          const status = resp.headers.get('x-room-status') || this.room.status;
          if (this.liveStreamTarget === tgt) {
            this.liveInfo = {
              ...(this.liveInfo || {}),
              target: tgt,
              frame: this.liveInfo?.frame || null,
              viewers,
              targetProgress: progress,
              status,
              online: true,
              at: Date.now(),
            };
            this.ui?.updatePkLive?.(this.liveInfo, this.room);
          }
        } else {
          await new Promise((r) => setTimeout(r, LIVE_RETRY_MS));
        }
      }
    } finally {
      if (this.liveAbort === ac) {
        this.liveAbort = null;
        this.liveStreaming = false;
        this.liveStreamTarget = '';
      }
    }
  }

  captureCanvasFrame() {
    const src = document.getElementById('world');
    if (!src || !src.width || !src.height) return null;
    const scale = Math.min(1, 640 / src.width, 360 / src.height);
    const w = Math.max(2, Math.round(src.width * scale));
    const h = Math.max(2, Math.round(src.height * scale));
    if (!this._frameCanvas) this._frameCanvas = document.createElement('canvas');
    const c = this._frameCanvas;
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    try {
      const ctx = c.getContext('2d');
      ctx.drawImage(src, 0, 0, w, h);
      return { image: c.toDataURL('image/jpeg', 0.55), w, h };
    } catch {
      return null;
    }
  }

  startCaptureLoop() {
    if (this.captureRaf) return;
    const step = () => {
      this.captureRaf = requestAnimationFrame(step);
      this.maybeCaptureFrame();
    };
    // Register outside any mod/game callback so this loop stays queued just
    // after the renderer's own rAF (preserves the frame's WebGL pixels).
    this.captureRaf = requestAnimationFrame(step);
  }

  stopCaptureLoop() {
    if (this.captureRaf) cancelAnimationFrame(this.captureRaf);
    this.captureRaf = 0;
  }

  maybeCaptureFrame() {
    if (!this.activeRun || this.activeRun.finishedRun || !this.room) return;
    const run = this.mm.run;
    if (!run || run.mode !== 'play' || run.paused) return;
    const side = this.mySide();
    if (!side || side.done) return;
    // Efficiency: do zero frame capture work when nobody is watching, and
    // skip JPEG encoding once every viewer is on the WebRTC video path.
    if (!this.viewers) return;
    if (this.frameViewers <= 0 && this.rtcPeers.size > 0) return;
    if (this.frameBusy) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this.lastFrameAt < FRAME_MS) return;
    const src = document.getElementById('world');
    if (!src || !src.width || !src.height) return;
    const scale = Math.min(1, 448 / src.width, 252 / src.height);
    const w = Math.max(2, Math.round(src.width * scale));
    const h = Math.max(2, Math.round(src.height * scale));
    if (!this._frameCanvas) this._frameCanvas = document.createElement('canvas');
    const c = this._frameCanvas;
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    let ctx;
    try {
      ctx = c.getContext('2d');
      ctx.drawImage(src, 0, 0, w, h);
    } catch {
      return;
    }
    this.lastFrameAt = now;
    this.frameBusy = true;
    const code = this.activeRun.code;
    const own = { score: Math.max(0, Math.round(run.score || 0)), meters: Math.max(0, Math.round(run.distance || 0)) };
    const payload = {
      code,
      playerId: this.store.getPlayerId(),
      w,
      h,
      score: own.score,
      meters: own.meters,
      state: runState(run),
      lane: Number.isFinite(run.lane) ? run.lane : 0,
      y: Number.isFinite(run.y) ? run.y : 0,
    };
    const done = () => {
      this.frameBusy = false;
    };
    const sendBlob = (blob) => {
      if (!blob || !this.activeRun || this.activeRun.finishedRun || !this.room || this.activeRun.code !== code) {
        done();
        return;
      }
      this.online
        .pkFrameBinary(payload, blob)
        .then((res) => {
          if (typeof res?.viewers === 'number') this.applyViewerCount(res.viewers, own, res.frameViewers);
        })
        .catch(() => {})
        .finally(done);
    };
    try {
      if (c.toBlob) {
        c.toBlob(sendBlob, 'image/jpeg', 0.42);
      } else {
        const image = c.toDataURL('image/jpeg', 0.42);
        this.online
          .pkFrame({ ...payload, image })
          .then((res) => {
            if (typeof res?.viewers === 'number') this.applyViewerCount(res.viewers, own, res.frameViewers);
          })
          .catch(() => {})
          .finally(done);
      }
    } catch {
      done();
    }
  }

  applyViewerCount(count, own, frameCount) {
    const next = Math.max(0, Number(count) || 0);
    if (frameCount !== undefined && frameCount !== null && Number.isFinite(Number(frameCount))) {
      this.frameViewers = Math.max(0, Number(frameCount) || 0);
    }
    const prev = this.viewers;
    if (next === prev) return;
    this.viewers = next;
    const live = !!(this.activeRun && !this.activeRun.finishedRun);
    if (this.room && live) {
      this.ui?.updatePkHud?.(this.room, own || this._lastOwn, next);
    }
    if (live && next > prev && next > 0) {
      this.ui?.toast?.(`有 ${next} 人正在观战你`, 'gold');
    }
    if (this.ui?.view === 'pk') this.ui.updatePkProgress?.(this.room);
  }

  // ── Room state / polling ──────────────────────────────────────────────────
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

  _applyRoom(room, { quiet = false } = {}) {
    const prev = this.room;
    const prevSig = this._lastSig;
    this.room = room || null;
    if (this.room) this.saveRoomCode(this.room.code);
    else this.saveRoomCode('');
    // 换房时丢弃旧房补交队列；回到原房间/启动恢复时自动装载本地暂存成绩。
    if (this.room && this.pendingPkScore && this.pendingPkScore.code !== this.room.code) this._dropPendingPkScore('', '');
    if (this.room && !this.pendingPkScore) this._loadPendingPkScore();
    this.error = '';
    if (!this.room) {
      this._lastSig = '';
      this.stopPolling();
      this._clearProgressQueue();
      this.activeRun = null;
      this.resultShown = false;
      this.spectateOpened = false;
      this.resetLive();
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
      this.resetLive();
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
    const myViewers = Number(me?.viewers) || 0;
    const myFrameViewers = me && Number.isFinite(Number(me.frameViewers)) ? Number(me.frameViewers) : undefined;
    if (!finished && this.activeRun && !this.activeRun.finishedRun) this.applyViewerCount(myViewers, this._lastOwn, myFrameViewers);
    else if (finished) {
      this.viewers = 0;
      this.frameViewers = 0;
    }
    if (this.ui?.view === 'pk') this.ui.updatePkProgress?.(this.room);
    if (this.ui?.view === 'pk' && this.liveInfo) this.ui.updatePkLive?.(this.liveInfo, this.room);
    if (this.activeRun && !this.activeRun.finishedRun && !finished) this.ui?.updatePkHud?.(this.room, this._lastOwn, this.viewers);
    if (this.room?.status === 'racing' && (this.ui?.view === 'pk' || me?.done)) this.kickLive();
  }

  ensurePolling() {
    if (this.pollTimer) return;
    // 递归轮询：链路差时降频重试，恢复后回到正常节奏，避免固定 interval
    // 在网络波动时积压请求。
    const tick = async () => {
      this.pollTimer = 0;
      try {
        await this.pollRoom();
      } catch {
        /* pollRoom already classifies connection state */
      }
      if (!this.room || this.leaving) return;
      const delay = this.net === 'offline' ? 4500 : this.net === 'weak' ? 1200 : POLL_MS;
      this.pollTimer = setTimeout(tick, delay);
    };
    this.pollTimer = setTimeout(tick, 0);
  }

  stopPolling() {
    if (this.pollTimer) clearTimeout(this.pollTimer);
    this.pollTimer = 0;
  }

  async pollRoom() {
    if (!this.room || this.polling) return;
    this.polling = true;
    try {
      const res = await this.online.pkRoom(this.room.code);
      this._markNetOk();
      if (this.room && res?.room && res.room.code === this.room.code) this._applyRoom(res.room);
      if (this.room && !this.pendingPkScore) this._loadPendingPkScore();
    } catch (err) {
      if (err?.status === 404) {
        this._dropPendingPkScore('', '');
        this.room = null;
        this.activeRun = null;
        this.spectateOpened = false;
        this.outgoingInvite = null;
        this.saveRoomCode('');
        this.gameplay.clearPkSeed();
        this.stopPolling();
        this.ui?.hidePkHud();
        this.ui?.toast?.('PK 房间已关闭', 'warn');
        if (this.ui?.view === 'pk') this.ui.render();
      } else {
        this._markNetFail(err);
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
      if (err?.data?.code === 'already_in_room' || err?.message === 'already in a pk room') {
        this.error = '';
        if (await this._recoverAlreadyInRoom(err, '创建房间')) return;
      }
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
      if (err?.data?.code === 'already_in_room' || err?.message === 'already in a pk room') {
        this.error = '';
        if (await this._recoverAlreadyInRoom(err, '加入房间')) return;
      }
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
      this.saveRoomCode(res.room?.code || '');
      if (typeof res.online === 'number') this.inviteOnline = Math.max(0, res.online);
      this.outgoingInvite = res.invite || null;
      this.ensurePolling();
      this.audio?.ui('confirm');
      if (res.matched) this.ui?.toast(`匹配成功：${this.opponent()?.name || '对手'}`);
      else {
        const n = Math.max(0, (Number(res.online) || 0) - 1);
        this.ui?.toast(n > 0 ? `已向在线玩家广播随机匹配邀请（其他在线 ${n} 人），等待接受…` : '已开启随机匹配广播，当前暂无其他在线玩家，有玩家上线即会收到', 'gold');
      }
      this.ui?.updatePkWaitingInfo?.(this);
    } catch (err) {
      if (err?.data?.code === 'already_in_room' || err?.message === 'already in a pk room') {
        this.error = '';
        if (await this._recoverAlreadyInRoom(err, '随机匹配')) return;
      }
      this.error = err?.message === 'already in a pk room' ? '你已在其他 PK 房间中' : err?.message || '匹配失败';
      this.ui?.toast(this.error, 'warn');
    } finally {
      this.busy = false;
      if (this.ui?.view === 'pk') this.ui.render();
    }
  }

  async leave() {
    this.leaving = true;
    this.stopCaptureLoop();
    this.stopPolling();
    this.stopLiveStream();
    this.stopRtcWatch(true);
    this.stopRtcBroadcast(true);
    const code = this.room?.code;
    if (code) {
      // Let any in-flight room/live poll finish before deleting the room, so
      // they never receive a 404 after leaving.
      let guard = 0;
      while ((this.polling || this.liveBusy) && guard++ < 120) await new Promise((r) => setTimeout(r, 25));
      if (this.pendingPkScore?.code === code) {
        // 离开前尽力补交一次；房间删除后本地队列不再重试。
        try {
          await Promise.race([
            this.flushPkScore({ quiet: true }),
            new Promise((resolve) => setTimeout(resolve, 2600)),
          ]);
        } catch {
          /* ignore */
        }
      }
      try {
        await this.online.pkLeave({ code, playerId: this.store.getPlayerId() });
      } catch {
        /* ignore */
      }
    }
    this._clearProgressQueue();
    if (this.pendingPkScore?.code === code) this._dropPendingPkScore('', '');
    this.room = null;
    this.outgoingInvite = null;
    this.saveRoomCode('');
    this.activeRun = null;
    this.resultShown = false;
    this.spectateOpened = false;
    this.pendingInviteCode = '';
    this._lastSig = '';
    this.resetLive();
    this.gameplay.clearPkSeed();
    this.stopPolling();
    this.leaving = false;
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
      this.resetLive();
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
    if (this.activeRun || this.pendingPkScore) return false;
    if (this.room.status === 'finished') return false;
    const side = this.mySide();
    if (side?.done) return false;
    this.activeRun = { code: this.room.code, seed: this.room.seed, submitted: false, finishedRun: false };
    this.resultShown = false;
    this.spectateOpened = false;
    this.lastProgressAt = 0;
    this.lastHudAt = 0;
    this.lastFrameAt = 0;
    this.frameBusy = false;
    this.frameViewers = 0;
    this.stopRtcWatch(true);
    this.stopRtcBroadcast(true);
    this.startRtcBroadcast();
    setTimeout(() => this.startCaptureLoop(), 0);
    this.liveInfo = null;
    this.watchTarget = '';
    this.watchUserPicked = false;
    this.liveFrameImage = '';
    this.liveFrameAt = 0;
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
    this._lastOwn = own;
    if (now - this.lastHudAt > HUD_MS) {
      this.lastHudAt = now;
      const side = this.mySide();
      if (side && !side.done) {
        side.progress = { ...(side.progress || {}), score: own.score, meters: own.meters, state: runState(run), lane: Number.isFinite(run.lane) ? run.lane : 0, y: Number.isFinite(run.y) ? run.y : 0, at: Date.now() };
      }
      this.ui?.updatePkHud?.(this.room, own, this.viewers);
    }
    if (now - this.lastProgressAt > PROGRESS_MS) {
      this.lastProgressAt = now;
      // 弱网时不丢帧式丢弃进度：始终保留最新一帧，由队列按退避自动补交。
      this.queueProgress({
        code: this.activeRun.code,
        playerId: this.store.getPlayerId(),
        score: own.score,
        meters: own.meters,
        state: runState(run),
        lane: Number.isFinite(run.lane) ? run.lane : 0,
        y: Number.isFinite(run.y) ? run.y : 0,
      });
    }
  }

  async onRunFinished(summary) {
    if (!this.activeRun || !this.room || this.activeRun.code !== this.room.code) return;
    if (this.activeRun.submitted) return;
    this.activeRun.submitted = true;
    this.activeRun.finishedRun = true;
    this.stopRtcBroadcast(true);
    this.stopCaptureLoop();
    this._pendingCapture = false;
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
    this.pendingPkScore = payload;
    this._persistPkScore();
    const submitted = await this.flushPkScore({ quiet: true });
    if (!submitted) {
      // 本地先正常结算，服务器成绩由退避队列/下次启动自动补交。
      this.activeRun = null;
      this.resultShown = true;
      this.gameplay.clearPkSeed();
      this.ui?.hidePkHud();
    }
  }
}
