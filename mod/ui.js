// v2.1 UI: menu launcher, roster (10), equipment (10 boards / 10 aircraft /
// items), atmosphere themes, shared leaderboard (global / week / personal /
// character cup) and result-page bonus note.

import {
  BOARDS,
  BOARD_BY_ID,
  CHARACTERS,
  CHARACTER_BY_ID,
  EGG_TYPES,
  FLIGHTS,
  FLIGHT_BY_ID,
  ITEM_GUIDE,
  THEMES,
  THEME_BY_ID,
  boardAttrChips,
  flightAttrChips,
  formatNumber,
} from './content.js';

const ICONS = {
  characters:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2c.5-3.4 3-5.2 6.5-5.2s6 1.8 6.5 5.2"/><path d="M4.6 5.7c0-.8.6-1.4 1.4-1.4M19.4 5.7c0-.8-.6-1.4-1.4-1.4" stroke-width="1.7"/></svg>',
  equipment:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.4 4.8c-5.5-.7-10.3 1-13 4.3-2.2 2.7-1.9 5.4-.6 7.1 1.8 2.6 5.6 2.8 8.6.8 3.7-2.5 5.2-7.2 5-12.2Z"/><path d="M5.3 20c2.1-3.1 4.9-5.4 8.6-7"/><circle cx="14.1" cy="9.45" r="1.2" fill="currentColor" stroke="none"/></svg>',
  themes:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.5 2.6 1.9 4 4.5 4.5-2.6.5-4 1.9-4.5 4.5-.5-2.6-1.9-4-4.5-4.5C10.1 7 11.5 5.6 12 3Z"/><path d="M18.4 13.2c.3 1.5 1.1 2.3 2.6 2.6-1.5.3-2.3 1.1-2.6 2.6-.3-1.5-1.1-2.3-2.6-2.6 1.5-.3 2.3-1.1 2.6-2.6Z"/><path d="M5.6 13.6c.3 1.5 1.1 2.3 2.6 2.6-1.5.3-2.3 1.1-2.6 2.6-.3-1.5-1.1-2.3-2.6-2.6 1.5-.3 2.3-1.1 2.6-2.6Z"/></svg>',
  leaderboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v4.5c0 3-1.6 5.3-4 5.3s-4-2.3-4-5.3V4Z"/><path d="M8 6H4.5v1.4C4.5 9.5 6 11 8.5 11M16 6h3.5v1.4c0 2.1-1.5 3.6-4 3.6M12 13.8V18M8.5 20h7M9.5 18h5"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"><path d="M5.8 5.8l12.4 12.4m0-12.4L5.8 18.2"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5L19.5 6.5"/></svg>',
  refresh:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4.7L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.7L20 16m0 4v-4h-4"/></svg>',
  pk:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5 15.5 15M13 4.5h6.5V11"/><path d="M19 19.5 8.5 9M11 19.5H4.5V13"/></svg>',
  copy:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.2A1.7 1.7 0 0 0 13.8 4.5H6.2A1.7 1.7 0 0 0 4.5 6.2v7.6a1.7 1.7 0 0 0 1.7 1.7h2.3"/></svg>',
  online:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5Z"/></svg>',
  board:
    '<svg viewBox="0 0 64 40" fill="none"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--gear,#5cf7ff)" stop-opacity=".95"/><stop offset="1" stop-color="#1b1035"/></linearGradient></defs><rect x="4" y="6" width="56" height="28" rx="14" fill="url(#bg)" stroke="var(--gear,#fff)" stroke-width="1.6"/><path d="M16 20c8-6 24-6 32 0" stroke="#ffffffcc" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="46" cy="14" r="3.2" fill="#fff" fill-opacity=".85"/></svg>',
  flight:
    '<svg viewBox="0 0 64 40" fill="none"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--gear,#5cf7ff)" stop-opacity=".95"/><stop offset="1" stop-color="#1b1035"/></linearGradient></defs><path d="M8 24c10-2 16-7 22-14 3 5 8 8 16 8 5 0 9 2 10 5-5 2-9 3-14 3-6 6-17 9-29 8 3-3 5-6 6-9-4 0-7-1-11-1Z" fill="url(#fg)" stroke="var(--gear,#fff)" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 28c5 2 11 2 16 0" stroke="#ffffffaa" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export class ModUI {
  constructor(mm, store, gameplay, audio, themes, fx, online) {
    this.mm = mm;
    this.store = store;
    this.gameplay = gameplay;
    this.audio = audio;
    this.themes = themes;
    this.fx = fx;
    this.online = online;
    this.view = null;
    this.scope = 'all';
    this.charFilter = null;
    this.equipTab = 'boards';
    this.loadingChar = null;
    this.boardState = { loading: false, error: '', key: '', data: null, me: null, offline: false };
    this._boardToken = 0;
    this.sync = null;
    this.presence = null;
    this.pk = null;
    this._stats = null;
    this.root = document.createElement('div');
    this.root.id = 'mod-root';
    this.root.innerHTML = `
      <div id="mod-fab" class="mod-fab" aria-label="夜跑俱乐部">
        <button type="button" class="mod-fab-btn" data-mod-open="characters" aria-label="角色" title="角色">${ICONS.characters}<span>角色</span></button>
        <button type="button" class="mod-fab-btn" data-mod-open="equipment" aria-label="装备" title="滑板 / 飞行器 / 道具">${ICONS.equipment}<span>装备</span></button>
        <button type="button" class="mod-fab-btn" data-mod-open="themes" aria-label="主题" title="场景主题">${ICONS.themes}<span>主题</span></button>
        <button type="button" class="mod-fab-btn mod-fab-pk" data-mod-open="pk" aria-label="PK 对战" title="PK 对战">${ICONS.pk}<span>PK</span></button>
        <button type="button" class="mod-fab-btn" data-mod-open="leaderboard" aria-label="排行榜" title="全服排行榜">${ICONS.leaderboard}<span>排行</span></button>
      </div>
      <button type="button" id="mod-live-pill" class="mod-live-pill" aria-label="实时在线统计" title="实时在线统计"></button>
      <div id="mod-pk-hud" class="mod-pk-hud" hidden></div>
      <button type="button" id="mod-char-badge" class="mod-clickable" aria-label="当前角色，点击切换"></button>
      <div id="mod-toasts" aria-live="polite"></div>
      <div id="mod-overlay" hidden></div>
      <div id="mod-voice-caption" class="mod-voice-caption" hidden></div>
    `;
    document.body.appendChild(this.root);
    this.fab = this.root.querySelector('#mod-fab');
    this.badge = this.root.querySelector('#mod-char-badge');
    this.overlay = this.root.querySelector('#mod-overlay');
    this.toasts = this.root.querySelector('#mod-toasts');
    this.voiceEl = this.root.querySelector('#mod-voice-caption');
    this._voiceTimer = 0;
    this.livePill = this.root.querySelector('#mod-live-pill');
    this.pkWrap = this.root.querySelector('#mod-pk-hud');
    this.bind();
    this.syncPage();
    this._timer = setInterval(() => this.syncPage(), 120);
    this._observer = new MutationObserver(() => this.syncResultNote());
    this._observer.observe(this.mm.ui.root, { childList: true, subtree: true });
  }

  bind() {
    this.root.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('#mod-live-pill')) {
        this.open('leaderboard');
        return;
      }
      const opener = e.target.closest('[data-mod-open]');
      if (opener) {
        this.open(opener.dataset.modOpen);
        return;
      }
      if (e.target.closest && e.target.closest('#mod-char-badge')) {
        this.open('characters');
        return;
      }
      if (e.target === this.overlay) {
        this.close();
        return;
      }
      if (e.target.closest('[data-mod-close]')) {
        this.close();
        return;
      }
      const actionEl = e.target.closest('[data-mod-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.modAction;
      if (action === 'character') {
        this.selectCharacter(actionEl.dataset.id);
      } else if (action === 'theme') {
        this.selectTheme(actionEl.dataset.id);
      } else if (action === 'equip-tab') {
        this.equipTab = actionEl.dataset.tab || 'boards';
        this.render();
        this.audio.ui('confirm');
      } else if (action === 'equip-board') {
        this.buyOrEquipBoard(actionEl.dataset.id);
      } else if (action === 'equip-flight') {
        this.buyOrEquipFlight(actionEl.dataset.id);
      } else if (action === 'tab') {
        this.scope = actionEl.dataset.scope || 'all';
        this.charFilter = this.scope === 'character' ? this.charFilter || this.gameplay.activeId : null;
        this.render();
        this.audio.ui('confirm');
        this.loadLeaderboard();
      } else if (action === 'char-filter') {
        this.charFilter = actionEl.dataset.id || null;
        this.render();
        this.audio.ui('confirm');
        this.loadLeaderboard();
      } else if (action === 'save-nick') {
        this.saveNickname();
      } else if (action === 'refresh-board') {
        this.loadLeaderboard();
      } else if (action === 'voice-preview') {
        this.speak(actionEl.dataset.event || 'start', { force: true, characterId: this.gameplay.activeId });
      } else if (action === 'pk-create') {
        this.pk?.createRoom();
      } else if (action === 'pk-join') {
        this.pk?.joinRoom();
      } else if (action === 'pk-quick') {
        this.pk?.quickMatch();
      } else if (action === 'pk-start') {
        this.pk?.startMatch();
      } else if (action === 'pk-leave') {
        this.pk?.leave();
      } else if (action === 'pk-rematch') {
        this.pk?.rematch();
      } else if (action === 'pk-copy') {
        this.pk?.copyInvite();
      }
    });
    this.overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.id === 'mod-nickname') {
        e.preventDefault();
        this.saveNickname();
      } else if (e.key === 'Enter' && e.target.id === 'mod-pk-code') {
        e.preventDefault();
        this.pk?.joinRoom(e.target.value);
      }
    });
    window.addEventListener(
      'keydown',
      (e) => {
        if (!this.view) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
          return;
        }
        if (
          ['Enter', ' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyP', 'KeyZ'].includes(e.key) ||
          ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyP', 'KeyZ', 'Enter'].includes(e.code)
        ) {
          e.stopImmediatePropagation();
        }
      },
      true,
    );
  }

  refreshCoreMoney() {
    const el = this.mm.ui.root.querySelector('.tools .money b');
    if (el) el.textContent = String(Math.max(0, Math.floor(this.mm.profile.data.balance || 0)));
  }

  async saveNickname() {
    const input = this.overlay.querySelector('#mod-nickname');
    if (!input) return;
    const name = this.store.setNickname(input.value);
    if (!name) {
      this.toast('名字需要 1–12 个字', 'warn');
      return;
    }
    this.audio.ui('confirm');
    this.toast(`已起名「${name}」`, 'gold');
    try {
      const res = await this.online.submitProfile(name);
      if (res?.name) this.store.setNickname(res.name);
    } catch {
      /* keep local name; retried on next rename/submit */
    }
    if (this.view === 'leaderboard') this.loadLeaderboard();
    else this.render();
  }

  open(view) {
    if (!['characters', 'equipment', 'themes', 'leaderboard', 'pk'].includes(view)) return;
    if (view === 'leaderboard') {
      this.scope = 'all';
      this.charFilter = null;
    }
    this.view = view;
    this.overlay.hidden = false;
    this.overlay.dataset.view = view;
    if (view === 'pk' && this.pk?.room) this.pk.pollRoom().catch(() => {});
    this.render();
    this.syncPage();
    this.audio.ui('confirm');
    if (view === 'leaderboard') this.loadLeaderboard();
  }

  close() {
    if (!this.view) return;
    this.view = null;
    this._boardToken++;
    this.overlay.hidden = true;
    this.overlay.innerHTML = '';
    this.overlay.dataset.view = '';
    this.syncPage();
    this.audio.ui('back');
  }

  toast(text, tone = '') {
    const el = document.createElement('div');
    el.className = `mod-toast ${tone}`;
    el.textContent = text;
    this.toasts.appendChild(el);
    while (this.toasts.children.length > 3) this.toasts.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 260);
    }, 2300);
  }

  // Play a character voice clip and show a short subtitle at the bottom.
  speak(event, opts = {}) {
    const info = this.audio.voice(event, opts);
    if (!info || !this.voiceEl) return info;
    const { char, line } = info;
    this.voiceEl.innerHTML = `<span class="mod-voice-who" style="--v-accent:${char.accent}">${esc(char.name)}</span><span class="mod-voice-text">「${esc(line.text)}」</span><small>${esc(char.voice?.title || '角色语音')}</small>`;
    this.voiceEl.hidden = false;
    this.voiceEl.classList.add('show');
    clearTimeout(this._voiceTimer);
    this._voiceTimer = setTimeout(() => {
      this.voiceEl.classList.remove('show');
      this._voiceTimer = setTimeout(() => {
        if (this.voiceEl) this.voiceEl.hidden = true;
      }, 260);
    }, 3800);
    return info;
  }

  // ── Online services: live stats, server save status & PK ──────────────────
  attachServices({ sync, presence, pk } = {}) {
    this.sync = sync || null;
    this.presence = presence || null;
    this.pk = pk || null;
    if (this.sync) this.sync.onStatus = () => this.refreshStatusUI();
    if (this.presence) {
      this.presence.onStats = (stats, meta) => this.updateLiveUI(stats, meta);
      this.updateLiveUI(this.presence.stats, { online: this.presence.onlineOk !== false });
    }
    this.refreshStatusUI();
  }

  saveStatusText() {
    return `云端存档：${this.sync?.statusText?.() || '本机缓存'}`;
  }

  refreshStatusUI() {
    const text = this.saveStatusText();
    this.overlay?.querySelectorAll?.('[data-save-status]').forEach((el) => {
      el.innerHTML = `${ICONS.check} ${esc(text)} · ID ${esc(this.store.getPlayerId().slice(-6).toUpperCase())}`;
    });
    this.overlay?.querySelectorAll?.('[data-save-badge]').forEach((el) => {
      el.textContent = text;
      el.dataset.state = this.sync?.status || 'local';
    });
  }

  liveStatsHtml() {
    const st = this._stats || {};
    const today = st.today || {};
    const num = (v, f = formatNumber) => (Number.isFinite(v) ? f(v) : '—');
    return `<div class="mod-live-stats" aria-live="polite">
      <div class="mod-live-card"><small>当前在线</small><b><i class="mod-live-dot"></i>${num(st.online)}</b><span>过去 75 秒活跃玩家</span></div>
      <div class="mod-live-card"><small>正在跑酷</small><b>${num(st.playing)}</b><span>实时局中人数</span></div>
      <div class="mod-live-card"><small>今日活跃玩家</small><b>${num(today.players)}</b><span>今日 ${num(today.runs)} 局 · PK ${num(today.pkMatches)} 场</span></div>
      <div class="mod-live-card"><small>累计数据</small><b>${num(st.totalPlayers)}</b><span>玩家 · 总 ${num(st.runsTotal)} 局 · 峰值在线 ${num(st.peakOnline)}</span></div>
      <div class="mod-live-foot"><span><i class="mod-live-dot"></i>实时统计每 8 秒刷新 · PK 房间 ${num(st.pk?.waiting, String)} 等待 / ${num(st.pk?.racing, String)} 竞速中</span><span class="mod-save-badge" data-save-badge data-state="${esc(this.sync?.status || 'local')}">${esc(this.saveStatusText())}</span></div>
    </div>`;
  }

  updateLiveUI(stats, meta = {}) {
    if (stats) this._stats = stats;
    const st = this._stats || {};
    if (this.livePill) {
      if (meta.online === false && !Number.isFinite(st.online)) {
        this.livePill.innerHTML = `<i class="mod-live-dot off"></i><span>实时统计连接中…</span>`;
      } else {
        this.livePill.innerHTML = `<i class="mod-live-dot ${meta.online === false ? 'off' : ''}"></i><span>在线 <b>${Number.isFinite(st.online) ? st.online : '—'}</b></span><span>跑酷 <b>${Number.isFinite(st.playing) ? st.playing : '—'}</b></span><span class="mod-live-today">今日 <b>${st.today && Number.isFinite(st.today.runs) ? st.today.runs : '—'}</b> 局</span>`;
      }
    }
    if (this.view === 'leaderboard') {
      const block = this.overlay.querySelector('.mod-live-stats');
      if (block) {
        const holder = document.createElement('div');
        holder.innerHTML = this.liveStatsHtml();
        block.replaceWith(holder.firstElementChild);
      }
    }
    this.refreshStatusUI();
  }

  getPkCodeInput() {
    return this.overlay?.querySelector('#mod-pk-code')?.value || '';
  }

  pkPlayerCard(side, label, isMe, room) {
    if (!side) {
      return `<div class="mod-pk-player waiting"><span class="mod-pk-avatar placeholder">?</span><div class="mod-pk-player-main"><small>${label}</small><b>等待对手加入…</b><span>把房间码或邀请链接发给好友</span></div></div>`;
    }
    const char = CHARACTER_BY_ID[side.character] || CHARACTER_BY_ID.melody;
    const progress = side.progress || { score: 0, meters: 0 };
    const opp = room[room.you === 'host' ? 'guest' : 'host'];
    const maxMeters = Math.max(100, progress.meters || 0, opp?.progress?.meters || 0);
    const pct = Math.max(0, Math.min(100, Math.round(((progress.meters || 0) / maxMeters) * 100)));
    const who = isMe ? 'self' : 'opp';
    const status = side.done ? `已完成 · ${formatNumber(side.score)} 分 · ${formatNumber(side.meters || 0)} m` : progress.meters > 0 ? `进行中 · ${formatNumber(progress.meters)} m · ${formatNumber(progress.score || 0)} 分` : '尚未出发';
    return `<div class="mod-pk-player ${isMe ? 'me' : ''} ${side.done ? 'done' : ''}" style="--pk-accent:${char.accent}">
      <img class="mod-pk-avatar" src="${char.avatar}" alt="">
      <div class="mod-pk-player-main">
        <small>${label}${isMe ? ' · 你' : ''}</small>
        <b>${esc(side.name)} <em>${esc(char.name)}</em></b>
        <div class="mod-pk-bar"><i data-pk-bar="${who}" style="width:${pct}%"></i></div>
        <span class="mod-pk-player-status" data-pk-info="${who}">${esc(status)}</span>
      </div>
    </div>`;
  }

  pkHtml() {
    const pk = this.pk;
    const room = pk?.room || null;
    const online = this._stats?.online;
    const err = pk?.error ? `<div class="mod-pk-error">${esc(pk.error)}</div>` : '';
    if (!room) {
      const prefill = pk?.pendingInviteCode || '';
      return `<section class="mod-panel mod-panel-pk" role="dialog" aria-modal="true" aria-label="PK 对战">
        ${this.headerHtml('NIGHT RUN CLUB · DUEL', 'PK 对战', 'RACE THE SAME CITY', '和好友或在线玩家跑同一张随机地图：实时看到对手进度，终点分数高者获胜。')}
        ${err}
        <div class="mod-pk-lobby">
          <div class="mod-pk-card">
            <small>FRIEND DUEL</small>
            <h3>好友 PK</h3>
            <p>创建 5 位房间码房间，把邀请链接或房间码发给好友；对方加入后双方点击「开始 PK」，在同一路线种子上竞速一局。</p>
            <div class="mod-pk-actions"><button type="button" class="mod-pk-primary" data-mod-action="pk-create">创建房间</button></div>
            <div class="mod-pk-join"><input id="mod-pk-code" maxlength="6" value="${esc(prefill)}" placeholder="输入房间码" autocomplete="off" spellcheck="false" aria-label="房间码" /><button type="button" class="mod-pk-ghost" data-mod-action="pk-join">加入房间</button></div>
          </div>
          <div class="mod-pk-card">
            <small>QUICK MATCH</small>
            <h3>随机匹配</h3>
            <p>和其他在线玩家自动配对，无需房间码；匹配成功后由任意一方点击开始，开局即进入同一张地图。</p>
            <div class="mod-pk-actions"><button type="button" class="mod-pk-primary" data-mod-action="pk-quick">开始随机匹配</button></div>
            <div class="mod-pk-tip"><i class="mod-live-dot"></i>当前在线 <b>${Number.isFinite(online) ? online : '—'}</b> 人 · 已有 ${Number.isFinite(this._stats?.pk?.waiting) ? this._stats.pk.waiting : '—'} 个房间等待</div>
          </div>
        </div>
        <div class="mod-pk-notes"><span>同一路线种子</span><span>实时进度条</span><span>支持角色 / 装备被动</span><span>赛后自动上传全服榜</span></div>
      </section>`;
    }
    const me = room.you ? room[room.you] : null;
    const opp = room.you ? room[room.you === 'host' ? 'guest' : 'host'] : null;
    const status = room.status;
    const finished = status === 'finished';
    const winner = room.winner;
    const draw = winner === 'draw';
    const iWon = !!winner && winner === room.you;
    let banner = '';
    if (finished) {
      const reason = room.reason === 'timeout' ? '对手超时未完成' : '按终点分数判定';
      banner = `<div class="mod-pk-result ${iWon ? 'win' : draw ? 'draw' : 'lose'}">
        <small>PK RESULT · ${esc(reason)}</small>
        <b>${draw ? '平局！' : iWon ? '胜利！' : '惜败'}</b>
        <div class="mod-pk-result-scores">
          <span><em>${esc(me?.name || '你')}</em><strong>${formatNumber(me?.score ?? 0)}</strong><small>${formatNumber(me?.meters ?? 0)} m</small></span>
          <i>VS</i>
          <span><em>${esc(opp?.name || '对手')}</em><strong>${formatNumber(opp?.score ?? 0)}</strong><small>${formatNumber(opp?.meters ?? 0)} m</small></span>
        </div>
      </div>`;
    } else if (status === 'waiting') {
      banner = `<div class="mod-pk-status"><i class="mod-spinner"></i><b>${room.mode === 'quick' ? '正在为你匹配在线对手…' : '等待好友加入房间…'}</b><span>${room.mode === 'quick' ? '匹配到玩家后会自动就绪' : '复制邀请链接发给好友，或把房间码告诉对方'}</span></div>`;
    } else if (status === 'ready') {
      banner = `<div class="mod-pk-status ready"><b>双方已就位 · 同一张地图</b><span>路线种子 <code>${(room.seed >>> 0).toString(36).toUpperCase()}</code> · 点击开始 PK 后进入同一路线，终点分数高者胜</span></div>`;
    } else if (status === 'racing') {
      const text = me?.done ? '你已完成，等待对手跑完…' : opp?.done ? '对手已完成，轮到你冲刺！' : 'PK 竞速中…';
      banner = `<div class="mod-pk-status racing"><b>${text}</b><span>对手进度每 1.8 秒刷新 · 你的进度每 2.4 秒上报</span></div>`;
    }
    const canStart = !finished && !!room.guest && !!me && !me.done && !pk?.activeRun;
    const startLabel = pk?.activeRun ? 'PK 进行中…' : me?.done ? '等待对手完成…' : opp?.done ? '开始 PK（对手已完成）' : '开始 PK';
    const actions = [];
    if (finished) actions.push(`<button type="button" class="mod-pk-primary" data-mod-action="pk-rematch">再来一局</button>`);
    else if (canStart) actions.push(`<button type="button" class="mod-pk-primary" data-mod-action="pk-start">${startLabel}</button>`);
    else if (room.guest) actions.push(`<button type="button" class="mod-pk-primary" disabled>${esc(startLabel)}</button>`);
    actions.push(`<button type="button" class="mod-pk-ghost" data-mod-action="pk-leave">${status === 'waiting' ? '取消房间' : '离开房间'}</button>`);
    if (!finished) actions.push(`<button type="button" class="mod-pk-ghost" data-mod-action="pk-copy">${ICONS.copy}复制邀请链接</button>`);
    const statusLabel = { waiting: '等待中', ready: '已就绪', racing: '竞速中', finished: '已结束' }[status] || status;
    return `<section class="mod-panel mod-panel-pk" role="dialog" aria-modal="true" aria-label="PK 对战">
      ${this.headerHtml('NIGHT RUN CLUB · DUEL', 'PK 对战', `ROOM ${esc(room.code)}`, '同一路线种子、实时进度 PK；结束后自动记录胜负并可立刻再来一局。')}
      <div class="mod-pk-roomtop">
        <div><small>房间码</small><b class="mod-pk-code">${esc(room.code)}</b></div>
        <span>模式：${room.mode === 'quick' ? '随机匹配' : '好友 PK'} · 状态：${esc(statusLabel)}</span>
      </div>
      ${err}
      ${banner}
      <div class="mod-pk-arena">
        ${this.pkPlayerCard(me, '你', true, room)}
        <span class="mod-pk-vs">VS</span>
        ${this.pkPlayerCard(opp, '对手', false, room)}
      </div>
      <div class="mod-pk-actions">${actions.join('')}</div>
      <div class="mod-pk-notes"><span>房间 30 分钟有效</span><span>中途退出按弃权处理</span><span>PK 成绩仍会上全服排行榜</span></div>
    </section>`;
  }

  updatePkProgress(room) {
    if (!room || this.view !== 'pk') return;
    const me = room.you ? room[room.you] : null;
    const opp = room.you ? room[room.you === 'host' ? 'guest' : 'host'] : null;
    const maxMeters = Math.max(100, me?.progress?.meters || 0, opp?.progress?.meters || 0);
    for (const [who, side] of [['self', me], ['opp', opp]]) {
      if (!side) continue;
      const bar = this.overlay.querySelector(`[data-pk-bar="${who}"]`);
      const info = this.overlay.querySelector(`[data-pk-info="${who}"]`);
      const m = side.progress?.meters || 0;
      if (bar) bar.style.width = `${Math.max(0, Math.min(100, Math.round((m / maxMeters) * 100)))}%`;
      if (info) info.textContent = side.done ? `已完成 · ${formatNumber(side.score)} 分 · ${formatNumber(side.meters || m)} m` : m > 0 ? `进行中 · ${formatNumber(m)} m · ${formatNumber(side.progress?.score || 0)} 分` : '尚未出发';
    }
  }

  updatePkHud(room, own) {
    if (!this.pkWrap || !room) return;
    const me = room.you ? room[room.you] : null;
    const opp = room.you ? room[room.you === 'host' ? 'guest' : 'host'] : null;
    if (!me || !opp) return;
    const myM = own?.meters ?? me.progress?.meters ?? 0;
    const myS = own?.score ?? me.progress?.score ?? 0;
    const oppM = opp.progress?.meters ?? 0;
    const oppS = opp.progress?.score ?? 0;
    this.pkWrap.hidden = false;
    this.pkWrap.innerHTML = `<span class="mod-pk-hud-tag">PK</span>
      <span class="mod-pk-hud-side me"><small>你</small><b>${formatNumber(myM)} m</b><em>${formatNumber(myS)} 分</em></span>
      <span class="mod-pk-hud-vs">VS</span>
      <span class="mod-pk-hud-side opp"><small>${esc(opp.name)}</small><b>${opp.done ? `${formatNumber(opp.score)} 分` : `${formatNumber(oppM)} m`}</b><em>${opp.done ? `${formatNumber(opp.meters)} m` : `${formatNumber(oppS)} 分`}</em></span>
      ${opp.done && !me.done ? '<span class="mod-pk-hud-note">对手已完成</span>' : me.done && !opp.done ? '<span class="mod-pk-hud-note">等待对手…</span>' : ''}`;
  }

  hidePkHud() {
    if (!this.pkWrap) return;
    this.pkWrap.hidden = true;
    this.pkWrap.innerHTML = '';
  }

  syncPage() {
    const { ui, run } = this.mm;
    const page = ui.current || (run.paused ? 'pause' : run.mode);
    if (this.root.dataset.page !== page) this.root.dataset.page = page;
    this.root.classList.toggle('has-overlay', !!this.view);
    const char = this.gameplay.activeChar();
    if (this.badge.dataset.char !== char.id) {
      this.badge.dataset.char = char.id;
      this.badge.innerHTML = `<img src="${char.avatar}" alt=""><span><small>当前角色</small><b>${esc(char.name)}</b><em>${esc(char.passiveShort)}</em></span>`;
      this.badge.style.setProperty('--mod-accent', char.accent);
    }
    this.badge.hidden = this.view !== null || page !== 'menu';
    if (this.livePill) this.livePill.hidden = this.view !== null || page !== 'menu';
    this.syncResultNote();
  }

  syncResultNote() {
    const page = this.mm.ui.current || (this.mm.run.paused ? 'pause' : this.mm.run.mode);
    const results = this.mm.ui.root.querySelector('.results');
    if (page !== 'result' || !results) return;
    if (results.querySelector('.mod-result-note')) return;
    const s = this.store.meta.lastResult;
    if (!s) return;
    const char = CHARACTER_BY_ID[s.character] || CHARACTER_BY_ID.melody;
    const extra = s.modBonus || {};
    const lines = [];
    if (extra.flower) lines.push(`洋紫荆花意 +${extra.flower}`);
    if (extra.box) lines.push(`宝箱加成 +${extra.box}`);
    if (extra.egg) lines.push(`彩蛋饮料 +${extra.egg}`);
    if (extra.settle) lines.push(`金币加成 +${extra.settle}`);
    if (extra.coinExtra) lines.push(`连收星币 +${extra.coinExtra}`);
    const total = extra.total || 0;
    const div = document.createElement('div');
    div.className = 'mod-result-note';
    div.style.setProperty('--mod-accent', char.accent);
    const equip = s.boardName || s.flightName ? `<small>${esc(s.boardName || '')}${s.flightName ? ' · ' + esc(s.flightName) : ''}</small>` : '';
    div.innerHTML = `
      <img src="${char.avatar}" alt="">
      <span><small>本局角色</small><b>${esc(char.name)} · ${esc(char.role)}</b>${equip}<em>${lines.length ? lines.join(' · ') : esc(char.passiveShort)}</em></span>
      ${total > 0 ? `<strong>+${formatNumber(total)}<small>星币</small></strong>` : ''}
    `;
    results.appendChild(div);
  }

  selectCharacter(id) {
    if (!CHARACTER_BY_ID[id] || this.loadingChar) return;
    const char = CHARACTER_BY_ID[id];
    this.loadingChar = id;
    this.audio.ui('confirm');
    this.render();
    const run = async () => {
      try {
        await this.gameplay.applyCharacter(id);
        this.toast(`已切换角色：${char.name} · ${char.passiveShort}`, 'gold');
        this.fx?.burst('set', char.name);
        this.speak('start', { characterId: id, force: true });
      } catch (err) {
        this.toast('角色外观载入失败，请重试', 'warn');
        console.warn(err);
      } finally {
        this.loadingChar = null;
        if (this.view === 'characters') this.render();
        this.syncPage();
      }
    };
    run();
  }

  selectTheme(id) {
    if (!THEME_BY_ID[id]) return;
    const theme = this.themes.apply(id);
    this.audio.ui('confirm');
    this.toast(`场景主题：${theme.name}`, 'gold');
    this.render();
  }

  // ── Equipment actions ─────────────────────────────────────────────────────
  buyOrEquipBoard(id) {
    const b = BOARD_BY_ID[id];
    if (!b) return;
    const profile = this.mm.profile;
    const data = profile.data;
    const owned = this.store.ownsBoard(id);
    if (!owned) {
      const price = b.price || 0;
      const balance = Math.floor(data.balance || 0);
      if (balance < price) {
        this.toast(`还差 ${price - balance} 枚星币`, 'warn');
        this.audio.ui('locked');
        return;
      }
      if (b.core) {
        if (!profile.select('board', b.coreIndex)) {
          this.toast('购买失败，请重试', 'warn');
          return;
        }
      } else {
        data.balance = balance - price;
        this.store.unlockExtraBoard(id);
      }
      this.audio.ui('pay');
    } else {
      this.audio.ui('equip');
    }
    this.gameplay.applyBoard(id);
    this.refreshCoreMoney();
    this.toast(`已装备滑板：${b.name}`, 'gold');
    this.render();
  }

  buyOrEquipFlight(id) {
    const f = FLIGHT_BY_ID[id];
    if (!f) return;
    const profile = this.mm.profile;
    const data = profile.data;
    const owned = this.store.ownsFlight(id);
    if (!owned) {
      const price = f.price || 0;
      const balance = Math.floor(data.balance || 0);
      if (balance < price) {
        this.toast(`还差 ${price - balance} 枚星币`, 'warn');
        this.audio.ui('locked');
        return;
      }
      if (f.core) {
        if (!profile.select('flight', f.coreIndex)) {
          this.toast('购买失败，请重试', 'warn');
          return;
        }
      } else {
        data.balance = balance - price;
        this.store.unlockExtraFlight(id);
      }
      this.audio.ui('pay');
    } else {
      this.audio.ui('equip');
    }
    this.gameplay.applyFlight(id);
    this.refreshCoreMoney();
    try {
      this.mm.sound.audition?.('flight', f.base);
    } catch {
      /* audio may still be locked */
    }
    this.toast(`已装备飞行器：${f.name}`, 'gold');
    this.render();
  }

  // ── Shared leaderboard loading ────────────────────────────────────────────
  async loadLeaderboard() {
    if (this.view !== 'leaderboard') return;
    const token = ++this._boardToken;
    const scope = this.scope;
    const charId = scope === 'character' ? this.charFilter : null;
    const key = `${scope}|${charId || ''}`;
    this.boardState = { loading: true, error: '', key, data: null, me: null, offline: false };
    this.render();
    try {
      await this.online.flushPending();
    } catch {
      /* ignore flush errors */
    }
    try {
      let data;
      let me;
      if (scope === 'me') {
        data = await this.online.fetchMe();
        me = data;
      } else {
        data = await this.online.fetchBoard(scope === 'character' ? 'week' : scope, charId || '');
        me = data.me || null;
      }
      if (token !== this._boardToken || this.view !== 'leaderboard') return;
      this.boardState = { loading: false, error: '', key, data, me, offline: false };
    } catch (err) {
      if (token !== this._boardToken || this.view !== 'leaderboard') return;
      this.boardState = {
        loading: false,
        error: this.online.lastError || '无法连接全服排行榜',
        key,
        data: null,
        me: null,
        offline: true,
      };
    }
    if (this.view === 'leaderboard') this.render();
  }

  // ── Views ─────────────────────────────────────────────────────────────────
  render() {
    if (!this.view) return;
    const scroll = this.overlay.querySelector('.mod-panel')?.scrollTop || 0;
    if (this.view === 'characters') this.overlay.innerHTML = this.charactersHtml();
    else if (this.view === 'themes') this.overlay.innerHTML = this.themesHtml();
    else if (this.view === 'leaderboard') this.overlay.innerHTML = this.leaderboardHtml();
    else if (this.view === 'equipment') this.overlay.innerHTML = this.equipmentHtml();
    else if (this.view === 'pk') this.overlay.innerHTML = this.pkHtml();
    const panel = this.overlay.querySelector('.mod-panel');
    if (panel && scroll) panel.scrollTop = scroll;
  }

  headerHtml(kicker, title, en, sub) {
    return `
      <div class="mod-head">
        <div><small>${kicker}</small><h2>${title}<em>${en}</em></h2><p>${sub}</p></div>
        <button type="button" class="mod-close" data-mod-close aria-label="关闭">${ICONS.close}</button>
      </div>`;
  }

  charactersHtml() {
    const active = this.gameplay.activeChar();
    const cards = CHARACTERS.map((c) => {
      const m = this.store.masteryOf(c.id);
      const lv = this.store.masteryLevel(c.id);
      const current = c.id === active.id;
      const loading = this.loadingChar === c.id;
      return `
        <button type="button" class="mod-char-card ${current ? 'active' : ''} ${loading ? 'loading' : ''}" data-mod-action="character" data-id="${c.id}" aria-pressed="${current}" style="--card-accent:${c.accent};--c-cyan:${c.theme.cyan};--c-gold:${c.theme.gold};--c-magenta:${c.theme.magenta}">
          <span class="mod-char-art"><img src="${c.avatar}" alt="${esc(c.name)}"><i class="mod-char-glow"></i></span>
          <span class="mod-char-info">
            <span class="mod-char-role"><em>${esc(c.en)}</em><b>${esc(c.role)}</b></span>
            <strong>${esc(c.name)}</strong>
            <span class="mod-char-tag">${esc(c.tagline)}</span>
            <span class="mod-passive"><b>${esc(c.passiveTitle)}</b>${esc(c.passiveShort)}</span>
            <span class="mod-char-meta"><span>${ICONS.board}${esc(c.sfxTitle.split(' · ')[0])}音色</span><span>Lv.${lv} · ${m.runs} 局</span></span>
          </span>
          ${current ? `<span class="mod-char-check">${ICONS.check}使用中</span>` : loading ? `<span class="mod-char-check">载入造型…</span>` : ''}
        </button>`;
    }).join('');
    const detail = `
      <div class="mod-char-detail" style="--card-accent:${active.accent}">
        <div class="mod-char-detail-like">
          <img src="${active.avatar}" alt="">
          <span><small>当前角色 · ${esc(active.en)}</small><b>${esc(active.name)}</b><em>${esc(active.tagline)}</em></span>
        </div>
        <div class="mod-detail-grid">
          <div><small>专属被动</small><b>${esc(active.passiveTitle)}</b><p>${esc(active.passiveText)}</p></div>
          <div><small>专属提示音</small><b>${esc(active.sfxTitle)}</b><p>${esc(active.sfxText)}</p></div>
          <div><small>拖尾 / HUD / 装备</small><b>${esc(active.boardNote)}</b><p>角色被动与滑板、飞行器属性叠加生效；所有角色共享等级与熟练度成长。</p></div>
        </div>
        ${active.modelNote ? `<div class="mod-model-note">${ICONS.check}${esc(active.modelNote)} · 独立全身网格与 30 组 PBR 材质</div>` : ''}
        <div class="mod-voice-line" style="--v-accent:${active.accent}">
          <div><small>角色语音 · ${esc(active.voice?.title || 'Kitta Audio')}</small>
            <b>起跑：「${esc(active.voice?.start?.text || '')}」</b>
            <span>终点：「${esc(active.voice?.finish?.text || '')}」</span></div>
          <span class="mod-voice-actions">
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="start">试听起跑语音</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="finish">试听终点语音</button>
          </span>
        </div>
      </div>`;
    return `
      <section class="mod-panel mod-panel-side mod-view-characters" role="dialog" aria-modal="true" aria-label="角色选择">
        ${this.headerHtml('NIGHT RUN CLUB · ROSTER', '夜跑伙伴', '10 RIDERS · 10 STYLES', '10 名角色：大王 Melody（2 套衣橱造型）+ 8 名同骨架换色角色（各带烘焙 3D 造型配件）+ 全新 Blender 从零建模的丸仔；每位都有不同被动、专属提示音与 Kitta 角色语音、拖尾和 HUD 主题，3D 造型按需载入。')}
        <div class="mod-char-grid many">${cards}</div>
        ${detail}
        <div class="mod-foot"><span>双击屏幕也可使用滑板 · 角色熟练度随每局里程成长</span><span>${ICONS.check} 全部角色已解锁</span></div>
      </section>`;
  }

  themesHtml() {
    const active = this.themes.current;
    const cards = THEMES.map((t) => {
      const cur = t.id === active;
      return `
        <button type="button" class="mod-theme-card ${cur ? 'active' : ''}" data-mod-action="theme" data-id="${t.id}" aria-pressed="${cur}" style="--t1:${t.swatch[0]};--t2:${t.swatch[1]};--t3:${t.swatch[2]}">
          <span class="mod-theme-preview"><i></i><i></i><i></i><b></b></span>
          <span class="mod-theme-body">
            <span class="mod-char-role"><em>${esc(t.en)}</em><b>${cur ? '使用中' : '切换主题'}</b></span>
            <strong>${esc(t.name)}</strong>
            <span>${esc(t.desc)}</span>
            <span class="mod-theme-tags">${t.tags.map((x) => `<i>${esc(x)}</i>`).join('')}</span>
          </span>
          ${cur ? `<span class="mod-char-check">${ICONS.check}使用中</span>` : ''}
        </button>`;
    }).join('');
    return `
      <section class="mod-panel mod-panel-theme" role="dialog" aria-modal="true" aria-label="场景主题">
        ${this.headerHtml('NIGHT RUN CLUB · ATMOSPHERE', '夜跑主题', 'SCENE PACKS', '从冷雾暴雨到跨年烟花，即时改变全场景的雾、灯光、辉光与空气粒子，赛道三区不变。')}
        <div class="mod-theme-grid">${cards}</div>
        <div class="mod-foot"><span>主题会同步作用于主界面、跑酷与结算；经典霓虹为主题默认原版夜景。</span><span>${ICONS.check} 即时生效</span></div>
      </section>`;
  }

  equipmentHtml() {
    const tab = this.equipTab;
    const balance = Math.floor(this.mm.profile.data.balance || 0);
    const activeBoard = this.store.getBoardId();
    const activeFlight = this.store.getFlightId();
    const tabs = [
      ['boards', '滑板', '10'],
      ['flights', '飞行器', '10'],
      ['items', '道具 / 彩蛋', '12'],
    ]
      .map(([id, name, n]) => `<button type="button" class="${tab === id ? 'active' : ''}" data-mod-action="equip-tab" data-tab="${id}" aria-pressed="${tab === id}">${name}<em>${n}</em></button>`)
      .join('');
    let body = '';
    if (tab === 'boards') {
      body = `
        <div class="mod-gear-grid">
          ${BOARDS.map((b) => {
            const owned = this.store.ownsBoard(b.id);
            const active = activeBoard === b.id;
            const short = owned ? b.price - (Math.floor(this.mm.profile.data.balance || 0)) : b.price - balance;
            return `
              <button type="button" class="mod-gear-card ${active ? 'active' : ''} ${owned ? '' : 'locked'}" data-mod-action="equip-board" data-id="${b.id}" aria-pressed="${active}" style="--gear:${b.trail?.color || '#5cf7ff'}">
                <span class="mod-gear-icon">${ICONS.board}</span>
                <span class="mod-gear-body">
                  <span class="mod-char-role"><em>${esc(b.en)}</em><b>${active ? '已装备' : owned ? '已拥有' : '未解锁'}</b></span>
                  <strong>${esc(b.name)}${b.legendary ? '<i class="mod-legend">典藏</i>' : ''}</strong>
                  <span class="mod-gear-tag">${esc(b.tagline)}</span>
                  <span class="mod-attr-chips">${boardAttrChips(b).map((x) => `<i>${esc(x)}</i>`).join('')}</span>
                  <span class="mod-gear-foot">${active ? `${ICONS.check}使用中` : owned ? `${ICONS.check}点击装备` : `${ICONS.board}${formatNumber(b.price)} 星币${balance < b.price ? ` · 还差 ${formatNumber(-short)}` : ''}`}</span>
                </span>
              </button>`;
          }).join('')}
        </div>`;
    } else if (tab === 'flights') {
      body = `
        <div class="mod-gear-grid">
          ${FLIGHTS.map((f) => {
            const owned = this.store.ownsFlight(f.id);
            const active = activeFlight === f.id;
            return `
              <button type="button" class="mod-gear-card ${active ? 'active' : ''} ${owned ? '' : 'locked'}" data-mod-action="equip-flight" data-id="${f.id}" aria-pressed="${active}" style="--gear:${f.id === 'core1' ? '#ffb35c' : '#8fe7ff'}">
                <span class="mod-gear-icon">${ICONS.flight}</span>
                <span class="mod-gear-body">
                  <span class="mod-char-role"><em>${esc(f.en)}</em><b>${active ? '已装备' : owned ? '已拥有' : '未解锁'}</b></span>
                  <strong>${esc(f.name)}${f.legendary ? '<i class="mod-legend">典藏</i>' : ''}</strong>
                  <span class="mod-gear-tag">${esc(f.tagline)}</span>
                  <span class="mod-attr-chips">${flightAttrChips(f).map((x) => `<i>${esc(x)}</i>`).join('')}</span>
                  <span class="mod-gear-foot">${active ? `${ICONS.check}使用中` : owned ? `${ICONS.check}点击装备` : `${ICONS.flight}${formatNumber(f.price)} 星币${balance < f.price ? ` · 还差 ${formatNumber(f.price - balance)}` : ''}`}</span>
                </span>
              </button>`;
          }).join('')}
        </div>`;
    } else {
      const eff = this.gameplay.combined();
      const char = this.gameplay.activeChar();
      const board = this.gameplay.activeBoard();
      const flight = this.gameplay.activeFlight();
      const powerVal = (id) => {
        if (id === 'magnet') return `12 + ${eff.magnetBonus} 秒`;
        if (id === 'shoes') return `10 + ${eff.shoesBonus} 秒`;
        if (id === 'double') return `14 + ${eff.doubleBonus} 秒`;
        if (id === 'jet') return `9.6 + ${eff.jetBonus.toFixed(1)} 秒`;
        if (id === 'board') return `${(18 + eff.shieldBonus).toFixed(0)} 秒护盾 · 冷却 ${(8 + eff.cooldownDelta).toFixed(0)} 秒`;
        return null;
      };
      body = `
        <div class="mod-item-summary">
          <div><small>当前配装</small><b>${esc(char.name)} · ${esc(board.name)} · ${esc(flight.name)}</b></div>
          <div class="mod-sum-chips">
            <span>飞行 <b>${(9.6 + eff.jetBonus).toFixed(1)}s</b></span>
            <span>护盾 <b>${(18 + eff.shieldBonus).toFixed(0)}s</b></span>
            <span>冷却 <b>${(8 + eff.cooldownDelta).toFixed(0)}s</b></span>
            <span>空中吸附 <b>${eff.skyBase > 0 ? Math.max(eff.skyBase, char.id === 'moonwing' ? 2.4 : eff.skyBase) * eff.skyMult : 0}m</b></span>
          </div>
        </div>
        <div class="mod-item-grid">
          ${ITEM_GUIDE.map((it) => {
            const val = powerVal(it.id) || (typeof it.base === 'number' ? `${it.base} 秒` : it.base);
            const extra = it.kind === 'egg' ? ` × ${eff.eggMult === 1 ? '1.0' : eff.eggMult.toFixed(2)} 角色倍率` : '';
            return `
              <div class="mod-item-card">
                <div class="mod-item-top"><small>${it.kind === 'power' ? '局内道具' : it.kind === 'egg' ? '彩蛋小食' : '结算奖励'}</small><b>${esc(val)}${extra}</b></div>
                <strong>${esc(it.name)}</strong>
                <p>${esc(it.desc)}</p>
              </div>`;
          }).join('')}
        </div>`;
    }
    return `
      <section class="mod-panel mod-panel-equip" role="dialog" aria-modal="true" aria-label="装备库">
        ${this.headerHtml('NIGHT RUN CLUB · LOCKER', '装备库', 'BOARDS · AIRCRAFT · ITEMS', '10 块滑板 + 10 台飞行器，每件都有属性加成，与角色被动叠加；局内道具与彩蛋效果同步列出。')}
        <div class="mod-board-top">
          <div class="mod-tabs" role="tablist">${tabs}</div>
          <span class="mod-balance">${ICONS.board}<b>${formatNumber(balance)}</b><small>星币</small></span>
        </div>
        ${body}
        <div class="mod-foot"><span>属性直接叠加到角色与道具：护盾 / 冷却 / 飞行时长 / 空中吸附 / 星币结算 / 开局护盾。</span><span>${ICONS.check} 点击卡片购买或装备</span></div>
      </section>`;
  }

  leaderboardHtml() {
    const scope = this.scope;
    const st = this.boardState;
    const chosen = !!this.store.meta.nicknameChosen;
    const nick = esc(this.store.getNickname());
    const cand = this.store.getDisplayName();
    const tabs = [
      ['all', '全服总榜'],
      ['week', '本周榜'],
      ['me', '我的记录'],
      ['character', '角色杯'],
    ]
      .map(([id, name]) => `<button type="button" class="${scope === id ? 'active' : ''}" data-mod-action="tab" data-scope="${id}" aria-pressed="${scope === id}">${name}</button>`)
      .join('');
    const charId = scope === 'character' ? this.charFilter || this.gameplay.activeId : null;
    const filters =
      scope === 'character'
        ? `<div class="mod-char-filters">${[['', '全部角色'], ...CHARACTERS.map((c) => [c.id, c.name])]
            .map(([id, name]) => `<button type="button" class="${(charId || '') === id ? 'active' : ''}" data-mod-action="char-filter" data-id="${id}" aria-pressed="${(charId || '') === id}">${esc(name)}</button>`)
            .join('')}</div>`
        : '';
    const nickBlock = chosen
      ? `<div class="mod-nick-row"><span class="mod-nick-name">榜单昵称 <b>${esc(this.store.getDisplayName())}</b></span>
           <label class="mod-nick"><input id="mod-nickname" maxlength="12" value="${nick}" placeholder="改个名字" autocomplete="off" spellcheck="false"><button type="button" data-mod-action="save-nick">改昵称</button></label></div>`
      : `<div class="mod-name-onboard">
           <div><small>FIRST TIME ON BOARD</small><b>先给自己起个名字</b><p>取一个 1–12 字的夜跑昵称，全服玩家都会在榜上看到你；之后可随时修改。当前默认显示为「${esc(cand)}」。</p></div>
           <label class="mod-nick"><input id="mod-nickname" maxlength="12" value="${nick}" placeholder="输入你的夜跑昵称" autocomplete="off" spellcheck="false"><button type="button" data-mod-action="save-nick">就叫这个</button></label>
         </div>`;

    const rankClass = (n) => (n === 1 ? 'gold' : n === 2 ? 'silver' : n === 3 ? 'bronze' : '');
    const rowHtml = (r, personalIndex = null) => {
      const c = CHARACTER_BY_ID[r.character] || CHARACTER_BY_ID.melody;
      const rank = personalIndex != null ? personalIndex + 1 : r.rank;
      const self = r.self || personalIndex != null;
      const tag = self ? '我' : r.week && r.week === this.store.weekKey ? '本周' : '全服';
      return `
        <div class="mod-rank-row ${self ? 'you' : ''}" style="--row-accent:${c.accent}">
          <span class="mod-rank-no ${rankClass(rank)}">${rank <= 3 ? `<i>${rank}</i>` : rank}</span>
          <span class="mod-rank-who"><img src="${c.avatar}" alt=""><span><b>${esc(r.name || cand)}</b><em>${tag}</em></span></span>
          <span class="mod-rank-char"><i class="mod-dot" style="background:${c.accent}"></i>${esc(c.name)}</span>
          <span class="mod-rank-score"><b>${formatNumber(r.score)}</b><em>${formatNumber(r.meters)} m</em></span>
          <span class="mod-rank-date">${esc(r.date || r.week || '')}</span>
        </div>`;
    };

    let content = '';
    if (st.loading) {
      content = `<div class="mod-board-state loading"><i class="mod-spinner"></i><b>正在连接全服排行榜…</b><span>读取所有玩家的最佳成绩</span></div>`;
    } else if (st.error) {
      content = `<div class="mod-board-state error"><b>全服排行榜暂不可用</b><span>${esc(st.error)} · 你仍可跑酷，成绩会先保存在本机，联网后自动补交。</span><button type="button" class="mod-ghost-btn" data-mod-action="refresh-board">${ICONS.refresh}重新连接</button></div>`;
      const local = this.store.localEntries(scope === 'me' ? 'all' : scope === 'character' ? 'week' : scope, charId).slice(0, 8);
      if (local.length) {
        content += `<div class="mod-offline-title">本机最近成绩（离线显示）</div><div class="mod-rank-list">${local.map((r, i) => rowHtml({ ...r, self: true }, i)).join('')}</div>`;
      }
    } else if (st.data) {
      if (scope === 'me') {
        const me = st.data;
        const stats = me.stats || { runs: 0, bestScore: 0, totalMeters: 0 };
        const best = me.bestAll;
        const bestCard = `<div class="mod-my-best ${best ? '' : 'empty'}" style="--row-accent:${this.gameplay.activeChar().accent}">
          <div><small>我的夜跑档案</small><b>${best ? formatNumber(best.score) + '<em>分</em>' : '还没有成绩'}</b>
            <span>${best ? `${formatNumber(best.meters)} m · ${esc((CHARACTER_BY_ID[best.character] || CHARACTER_BY_ID.melody).name)} · 历史第 ${best.rank || '—'} 名` : '完成一局夜跑后，成绩会自动记入这里与全服榜。'}</span></div>
          <div class="mod-my-stats"><span>累计 <b>${stats.runs}</b> 局</span><span>累计 <b>${formatNumber(stats.totalMeters)}</b> m</span><span>最高 <b>${formatNumber(stats.bestScore)}</b> 分</span></div>
        </div>`;
        content = `${bestCard}<div class="mod-rank-head"><span>序号</span><span>玩家</span><span>角色</span><span>分数 / 里程</span><span>日期</span></div>
          <div class="mod-rank-list">${me.entries && me.entries.length ? me.entries.map((r, i) => rowHtml(r, i)).join('') : '<div class="mod-empty">还没有记录，去跑第一局夜跑吧。</div>'}</div>`;
      } else {
        const entries = st.data.entries || [];
        const me = st.data.me || null;
        const bestCard = me
          ? `<div class="mod-my-best" style="--row-accent:${(CHARACTER_BY_ID[me.character] || CHARACTER_BY_ID.melody).accent}">
               <div><small>我的最佳 · ${scope === 'all' ? '全服总榜' : scope === 'character' ? '角色杯' : '本周榜'}</small>
                 <b>${formatNumber(me.score)}<em>分</em></b><span>${formatNumber(me.meters)} m · ${esc((CHARACTER_BY_ID[me.character] || CHARACTER_BY_ID.melody).name)} · 第 ${me.rank || '—'} 名</span></div>
               <button type="button" class="mod-ghost-btn" data-mod-open="characters">换个角色再来</button>
             </div>`
          : `<div class="mod-my-best empty"><div><small>我的最佳</small><b>还没有上榜成绩</b><span>完成一局夜跑就会自动提交到全服排行榜。</span></div><button type="button" class="mod-ghost-btn" data-mod-close>去跑一局</button></div>`;
        const rows = entries.map((r) => rowHtml(r)).join('');
        content = `${bestCard}
          <div class="mod-board-sub"><span>${scope === 'all' ? '所有玩家历史最佳' : scope === 'character' ? `${esc(CHARACTER_BY_ID[charId]?.name || '角色')} · 本周角色杯` : '本周所有玩家最佳'} · 共 ${formatNumber(st.data.total || entries.length)} 人上榜</span><span>${ICONS.check} 实时共享</span></div>
          <div class="mod-rank-head"><span>名次</span><span>玩家</span><span>角色</span><span>分数 / 里程</span><span>日期</span></div>
          <div class="mod-rank-list">${rows || '<div class="mod-empty">全服榜还没有成绩，跑一局抢下第一名！</div>'}</div>`;
      }
    }

    return `
      <section class="mod-panel mod-panel-board" role="dialog" aria-modal="true" aria-label="全服排行榜">
        ${this.headerHtml('NIGHT RUN CLUB · GLOBAL RANKING', '全服排行榜', 'ALL PLAYERS · ONE CITY', '全服玩家共享同一张榜：起个自己的名字，成绩自动上传。全服总榜、本周榜、我的记录与角色杯都在这里。')}
        ${this.liveStatsHtml()}
        <div class="mod-board-top">
          <div class="mod-tabs" role="tablist">${tabs}</div>
          <button type="button" class="mod-icon-btn" data-mod-action="refresh-board" aria-label="刷新排行榜" title="刷新">${ICONS.refresh}<span>刷新</span></button>
        </div>
        ${filters}
        ${nickBlock}
        ${content}
        <div class="mod-foot"><span>全服共享：访问同一服务器的所有玩家都会出现在同一张排行榜；成绩、昵称与存档保存在同一台服务器。</span><span class="mod-save-status" data-save-status>${ICONS.check} ${esc(this.saveStatusText())} · ID ${esc(this.store.getPlayerId().slice(-6).toUpperCase())}</span></div>
      </section>`;
  }
}
