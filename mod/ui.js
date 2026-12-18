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
  UPGRADES,
  UPGRADE_BY_ID,
  UPGRADE_MAX_LEVEL,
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
  save:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10m0 0 3.6-3.6M12 14l-3.6-3.6"/><path d="M4.8 16.4v2.1c0 .8.7 1.5 1.5 1.5h11.4c.8 0 1.5-.7 1.5-1.5v-2.1"/></svg>',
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
    this.recoverOpen = false;
    this.recoverDraft = '';
    this.recoverError = '';
    this._recoverBusy = false;
    this.recoverEditOpen = false;
    this.recoverEditDraft = '';
    this.recoverEditError = '';
    this._recoverEditBusy = false;
    this.cardOpen = false;
    this._cardUrl = '';
    this._boardToken = 0;
    this.sync = null;
    this.presence = null;
    this.pk = null;
    this.pkMaxPlayers = 2;
    this.pkFullscreen = false;
    this.pkLiveAudioEnabled = false;
    this._suppressFsExit = false;
    this.nickError = '';
    this.nickDraft = '';
    this._nickBusy = false;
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
      <div id="mod-pk-danmaku-top" class="mod-pk-danmaku-top" aria-live="polite" hidden></div>
      <div id="mod-pk-invite" class="mod-pk-invite" role="alertdialog" aria-label="随机匹配邀请" hidden></div>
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
    this._pokeTimer = 0;
    this._voiceQuietUntil = 0;
    this._voicePlayingUntil = 0;
    this._voiceNextAt = {};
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
      } else if (action === 'recover-toggle') {
        this.recoverOpen = !this.recoverOpen;
        this.recoverError = '';
        this.audio.ui('confirm');
        this.render();
      } else if (action === 'recover-save') {
        this.applyRecoverCode();
      } else if (action === 'recover-card') {
        this.exportRecoverCard();
      } else if (action === 'recover-card-download') {
        this.downloadRecoverCard();
      } else if (action === 'recover-card-share') {
        this.shareRecoverCard();
      } else if (action === 'recover-card-close') {
        this.cardOpen = false;
        this.syncRecoverCardLayer();
      } else if (action === 'recover-edit') {
        this.recoverEditOpen = !this.recoverEditOpen;
        this.recoverEditError = '';
        this.audio.ui('confirm');
        this.render();
      } else if (action === 'recover-save-code') {
        this.applySetRecoverCode();
      } else if (action === 'refresh-board') {
        this.loadLeaderboard();
      } else if (action === 'voice-preview') {
        const ev = actionEl.dataset.event || 'start';
        if (ev === 'poke') this.pokeActive();
        else this.speak(ev, { force: true, characterId: this.gameplay.activeId });
      } else if (action === 'pk-size') {
        this.pkMaxPlayers = actionEl.dataset.size === '4' ? 4 : 2;
        this.render();
        this.audio.ui('confirm');
      } else if (action === 'pk-create') {
        this.pk?.createRoom(this.getPkMaxPlayers());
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
      } else if (action === 'pk-watch') {
        this.pk?.watchPlayer(actionEl.dataset.target);
      } else if (action === 'live-audio-toggle') {
        this.togglePkLiveAudio();
      } else if (action === 'pk-danmaku-send') {
        this.pk?.sendDanmaku();
      } else if (action === 'pk-fullscreen-enter') {
        this.enterPkFullscreen();
      } else if (action === 'pk-fullscreen-toggle') {
        if (this.pkFullscreen) this.exitPkFullscreen();
        else this.enterPkFullscreen();
      } else if (action === 'pk-fullscreen-exit') {
        this.exitPkFullscreen();
      } else if (action === 'pk-invite-accept') {
        this.pk?.acceptInvite(actionEl.dataset.id);
      } else if (action === 'pk-invite-decline') {
        this.pk?.declineInvite(actionEl.dataset.id);
      } else if (action === 'upgrade-item') {
        this.upgradeItem(actionEl.dataset.id);
      }
    });
    this.overlay.addEventListener('input', (e) => {
      if (e.target?.id === 'mod-nickname') {
        // Keep the in-progress nickname across async leaderboard re-renders.
        this.nickDraft = e.target.value;
      } else if (e.target?.id === 'mod-pk-danmaku-input' && this.pk) {
        this.pk._danmakuDraft = e.target.value.slice(0, 60);
      }
    });
    this.overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.id === 'mod-nickname') {
        e.preventDefault();
        this.saveNickname();
      } else if (e.key === 'Enter' && e.target.id === 'mod-pk-code') {
        e.preventDefault();
        this.pk?.joinRoom(e.target.value);
      } else if (e.key === 'Enter' && e.target.id === 'mod-recover-code') {
        e.preventDefault();
        this.applyRecoverCode();
      } else if (e.key === 'Enter' && e.target.id === 'mod-recover-new') {
        e.preventDefault();
        this.applySetRecoverCode();
      } else if (e.key === 'Enter' && e.target.id === 'mod-pk-danmaku-input') {
        e.preventDefault();
        this.pk?.sendDanmaku();
      }
    });
    window.addEventListener(
      'keydown',
      (e) => {
        if (!this.view) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (this.pkFullscreen) this.exitPkFullscreen();
          else this.close();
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
    this._onFsChange = () => {
      if (this._suppressFsExit) return;
      if (!this.pkFullscreen) return;
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl) this.exitPkFullscreen();
    };
    document.addEventListener('fullscreenchange', this._onFsChange);
    document.addEventListener('webkitfullscreenchange', this._onFsChange);
  }

  refreshCoreMoney() {
    const el = this.mm.ui.root.querySelector('.tools .money b');
    if (el) el.textContent = String(Math.max(0, Math.floor(this.mm.profile.data.balance || 0)));
  }

  async saveNickname() {
    if (this._nickBusy) return;
    const input = this.overlay.querySelector('#mod-nickname');
    if (!input) return;
    const draft = input.value;
    const clean = this.store.normalizeNickname(draft);
    if (!clean) {
      this.nickError = '名字需要 1–12 个字';
      this.toast(this.nickError, 'warn');
      this.render();
      return;
    }
    this._nickBusy = true;
    this.nickError = '';
    try {
      // Server is authoritative for uniqueness: only persist the local name
      // after the profile endpoint accepts it.
      const res = await this.online.submitProfile(clean);
      const finalName = this.store.setNickname(res?.name || clean);
      if (res?.recoverCode) {
        this.store.meta.recoverCode = res.recoverCode;
        this.store.saveMeta();
      }
      this.nickDraft = '';
      this.audio.ui('confirm');
      this.toast(`已起名「${finalName}」`, 'gold');
      if (res?.recoverCode) {
        this.exportRecoverCard({ auto: true });
      }
    } catch (err) {
      const taken = err?.status === 409 || err?.data?.code === 'name_taken';
      if (taken) {
        this.nickError = '该昵称已被占用：若是自己之前用过的昵称，输入存档恢复码即可找回原进度；否则请换一个';
        this.recoverOpen = true;
      }
      else if (err?.status === 400) this.nickError = err?.message || '名字需要 1–12 个字';
      else if (err?.status) this.nickError = err?.message || '改名失败，请重试';
      else this.nickError = '网络异常，无法验证昵称是否重复，请稍后重试';
      this.nickDraft = draft;
      this.audio.ui('locked');
      this.toast(this.nickError, 'warn');
    } finally {
      this._nickBusy = false;
    }
    if (this.view === 'leaderboard') this.loadLeaderboard();
    else this.render();
  }

  // v2.8: 凭 6 位存档恢复码在新浏览器 / 设备上找回云端身份与全部进度。
  async applyRecoverCode() {
    if (this._recoverBusy) return;
    const input = this.overlay.querySelector('#mod-recover-code');
    if (input) this.recoverDraft = input.value;
    const code = String(this.recoverDraft || '').replace(/\D/g, '');
    if (code.length !== 6) {
      this.recoverError = '请输入 6 位数字存档恢复码';
      this.audio.ui('locked');
      this.render();
      return;
    }
    this._recoverBusy = true;
    this.recoverError = '';
    this.render();
    try {
      const res = await this.online.recoverSave(code);
      if (!this.store.applyIdentity(res.playerId, res.name)) throw new Error('恢复失败，请重试');
      this.toast('已找到云端存档，正在同步全部进度…', 'gold');
      window.location.reload();
    } catch (err) {
      this.recoverError = err?.message || '恢复失败，请稍后重试';
      this._recoverBusy = false;
      this.audio.ui('locked');
      this.render();
    }
  }

  // v2.8: 把随机恢复码改成自己记得住的 4–8 位数字。
  async applySetRecoverCode() {
    if (this._recoverEditBusy) return;
    const input = this.overlay.querySelector('#mod-recover-new');
    if (input) this.recoverEditDraft = input.value;
    const code = String(this.recoverEditDraft || '').replace(/\D/g, '');
    if (code.length < 4 || code.length > 8) {
      this.recoverEditError = '恢复码需要 4–8 位数字';
      this.audio.ui('locked');
      this.render();
      return;
    }
    this._recoverEditBusy = true;
    this.recoverEditError = '';
    this.render();
    try {
      const res = await this.online.setRecoverCode(code);
      this.store.meta.recoverCode = res?.recoverCode || code;
      this.store.saveMeta();
      this._recoverEditBusy = false;
      this.recoverEditOpen = false;
      this.recoverEditDraft = '';
      this.audio.ui('confirm');
      this.toast('存档恢复码已更新，请记住新的数字', 'gold');
      this.render();
    } catch (err) {
      this.recoverEditError = err?.message || '保存失败，请稍后重试';
      this._recoverEditBusy = false;
      this.audio.ui('locked');
      this.render();
    }
  }

  // v2.8: 把「昵称 + 存档恢复码」画成一张存档卡，供玩家下载 / 长按保存到相册。
  buildRecoverCard() {
    const code = String(this.store.meta.recoverCode || '').replace(/\D/g, '');
    const name = this.store.getDisplayName();
    const W = 900;
    const H = 1200;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const g = cv.getContext('2d');
    const font = (size, weight = '700') =>
      `${weight} ${size}px "Noto Sans SC","Microsoft YaHei","PingFang SC",sans-serif`;

    // 背景：深夜霓虹渐变 + 光斑
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0a0a1f');
    bg.addColorStop(0.45, '#141a3a');
    bg.addColorStop(1, '#25123a');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    for (const [cx, cy, r, col] of [
      [120, 150, 260, 'rgba(92,247,255,0.16)'],
      [820, 300, 300, 'rgba(255,111,174,0.14)'],
      [450, 1080, 340, 'rgba(255,221,112,0.10)'],
    ]) {
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);
    }

    // 边框
    g.strokeStyle = 'rgba(143,231,255,0.45)';
    g.lineWidth = 4;
    const rr = (x, y, w, h, r) => {
      g.beginPath();
      g.moveTo(x + r, y);
      g.arcTo(x + w, y, x + w, y + h, r);
      g.arcTo(x + w, y + h, x, y + h, r);
      g.arcTo(x, y + h, x, y, r);
      g.arcTo(x, y, x + w, y, r);
      g.closePath();
    };
    rr(24, 24, W - 48, H - 48, 32);
    g.stroke();

    // 标题
    g.textAlign = 'center';
    g.fillStyle = '#ffdd70';
    g.font = font(30);
    g.fillText('霓虹夜跑 · MIDNIGHT MELODY', W / 2, 118);
    g.fillStyle = '#eaf4ff';
    g.font = font(46);
    g.fillText('我的存档卡', W / 2, 188);
    g.fillStyle = '#8fa4c8';
    g.font = font(22, '400');
    g.fillText('换浏览器 / 换手机时，凭下面这张卡找回全部进度与成绩', W / 2, 232);

    // 昵称
    g.fillStyle = '#9fb2d8';
    g.font = font(24, '400');
    g.fillText('榜单昵称', W / 2, 320);
    g.fillStyle = '#ffffff';
    g.font = font(52);
    g.fillText(name, W / 2, 382);

    // 恢复码卡片
    rr(90, 440, W - 180, 330, 28);
    g.fillStyle = 'rgba(8,10,24,0.72)';
    g.fill();
    g.strokeStyle = 'rgba(255,227,122,0.55)';
    g.lineWidth = 3;
    g.stroke();

    g.fillStyle = '#9fb2d8';
    g.font = font(24, '400');
    g.fillText('存档恢复码', W / 2, 500);
    const shown = code || '------';
    const spaced = shown.split('').join(' ');
    g.fillStyle = '#ffe37a';
    g.font = font(96);
    g.fillText(spaced, W / 2, 620);
    g.fillStyle = '#7d8bb4';
    g.font = font(20, '400');
    g.fillText('在「排行榜 → 用存档码找回进度」输入这串数字', W / 2, 700);

    // 步骤
    g.textAlign = 'left';
    const steps = [
      '1  打开游戏，进入「排行榜」面板',
      '2  点「用存档码找回进度」，输入上面的恢复码',
      '3  确认后自动同步云端存档、个人成绩与星币',
    ];
    g.fillStyle = '#dfe9ff';
    g.font = font(26, '500');
    steps.forEach((t, i) => g.fillText(t, 110, 850 + i * 58));

    // 提示
    g.fillStyle = 'rgba(255,120,120,0.92)';
    g.font = font(22, '500');
    g.fillText('※ 恢复码等同于账号钥匙，请不要公开分享给他人', 110, 1060);

    // 页脚
    g.textAlign = 'center';
    g.fillStyle = '#6b7ba3';
    g.font = font(20, '400');
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    g.fillText(`生成于 ${stamp} · 进度以服务器存档为准`, W / 2, 1120);

    return cv;
  }

  exportRecoverCard(opts = {}) {
    const code = String(this.store.meta.recoverCode || '').replace(/\D/g, '');
    if (!code) {
      this.toast('还没有恢复码，请先起名', 'warn');
      return;
    }
    const cv = this.buildRecoverCard();
    const name = this.store.getDisplayName().replace(/[\\/:*?"<>|\s]/g, '_');
    const file = `夜跑存档卡-${name}-${code}.png`;

    // 面板内预览：可长按保存（移动端）/ 右键另存
    this.cardOpen = true;
    this.render();

    try {
      const url = cv.toDataURL('image/png');
      this._cardUrl = url;
      const wrap = this.overlay.querySelector('.mod-card-preview');
      if (wrap) {
        const img = new Image();
        img.src = url;
        img.alt = '存档卡';
        wrap.innerHTML = '';
        wrap.appendChild(img);
        const dl = wrap.parentElement.querySelector('[data-mod-action=recover-card-download]');
        if (dl) dl.href = url;
        if (dl) dl.download = file;
      }
    } catch (err) {
      console.warn('[mod] card preview failed', err);
    }
    this.toast(opts.auto ? '已生成存档卡：请下载或长按图片保存' : '存档卡已生成', 'gold');
  }

  downloadRecoverCard() {
    const url = this._cardUrl;
    if (!url) return;
    const name = this.store.getDisplayName().replace(/[\\/:*?"<>|\s]/g, '_');
    const code = String(this.store.meta.recoverCode || '').replace(/\D/g, '');
    const a = document.createElement('a');
    a.href = url;
    a.download = `夜跑存档卡-${name}-${code}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    this.toast('已开始下载存档卡', 'gold');
  }

  async shareRecoverCard() {
    const url = this._cardUrl;
    if (!url) return;
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], '夜跑存档卡.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: '霓虹夜跑存档卡' });
        return;
      }
    } catch {
      /* 用户取消或不支持 */
    }
    this.downloadRecoverCard();
  }

  open(view) {
    if (!['characters', 'equipment', 'themes', 'leaderboard', 'pk'].includes(view)) return;
    if (view !== 'pk' && this.pkFullscreen) this.exitPkFullscreen();
    if (view === 'leaderboard') {
      this.scope = 'all';
      this.charFilter = null;
    }
    this.view = view;
    this.overlay.hidden = false;
    this.overlay.dataset.view = view;
    if (view === 'pk') {
      if (this.pk?.room) this.pk.pollRoom().catch(() => {});
      else this.pk?.restoreCurrentRoom?.({ silent: false }).catch(() => {});
    }
    this.render();
    if (view === 'pk') this.pk?.kickLive?.();
    this.syncPage();
    this.audio.ui('confirm');
    if (view === 'leaderboard') this.loadLeaderboard();
  }

  close() {
    this.cardOpen = false;
    if (!this.view) return;
    if (this.pkFullscreen) this.exitPkFullscreen();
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

  // Play a character voice clip and show a short animated subtitle at the bottom.
  speak(event, opts = {}) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const low = opts.priority === 'low';
    if (!opts.force && low) {
      if (now < this._voiceQuietUntil || now < this._voicePlayingUntil) return null;
      if (now < (this._voiceNextAt[event] || 0)) return null;
    }
    const info = this.audio.voice(event, { force: opts.force, characterId: opts.characterId });
    if (!info || !this.voiceEl) return info;
    const { char, line } = info;
    const label = { start: '起跑', finish: '冲线', board: '滑板', egg: '彩蛋', poke: '互动' }[event] || '语音';
    const ms = Math.max(2600, Math.min(6200, 1400 + line.text.length * 150));
    this.gameplay.faceEvent?.(event, ms);
    if (low) {
      this._voiceNextAt[event] = now + (event === 'board' ? 11000 : 16000);
      this._voiceQuietUntil = now + 1400;
    }
    this._voicePlayingUntil = now + ms;
    this.voiceEl.style.setProperty('--v-accent', char.accent);
    this.voiceEl.innerHTML = `<span class="mod-voice-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mod-voice-who" style="--v-accent:${char.accent}">${esc(char.name)}</span><span class="mod-voice-text">「${esc(line.text)}」</span><small>${esc(label)} · ${esc(char.voice?.title || '角色语音')}</small>`;
    this.voiceEl.hidden = false;
    this.voiceEl.classList.remove('show');
    void this.voiceEl.offsetWidth;
    this.voiceEl.classList.add('show');
    clearTimeout(this._voiceTimer);
    this._voiceTimer = setTimeout(() => {
      this.voiceEl.classList.remove('show');
      this._voiceTimer = setTimeout(() => {
        if (this.voiceEl) this.voiceEl.hidden = true;
      }, 260);
    }, ms);
    return info;
  }

  // Interactive poke: voice line + bounce/glow on the active rider portrait.
  pokeActive() {
    const info = this.speak('poke', { force: true, characterId: this.gameplay.activeId });
    const card = this.overlay?.querySelector('.mod-char-detail-like');
    if (card) {
      card.classList.remove('poked');
      void card.offsetWidth;
      card.classList.add('poked');
      clearTimeout(this._pokeTimer);
      this._pokeTimer = setTimeout(() => card.classList.remove('poked'), 950);
    }
    this.audio.ui?.('confirm');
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

  updatePkNet(state, pk = this.pk) {
    const text = pk?.netText?.() || (state === 'offline' ? '连接中断 · 自动重连' : state === 'weak' ? '网络波动 · 自动重试' : '实时连接正常');
    this.overlay?.querySelectorAll?.('[data-pk-net]').forEach((el) => {
      el.dataset.state = state;
      el.textContent = text;
    });
    const hud = this.pkWrap?.querySelector?.('[data-pk-hud-net]');
    if (hud) {
      hud.dataset.state = state;
      hud.textContent = text;
      hud.hidden = state === 'ok';
    }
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

  getPkMaxPlayers() {
    return this.pkMaxPlayers === 4 ? 4 : 2;
  }

  pkMembers(room) {
    if (Array.isArray(room?.members) && room.members.length) return room.members;
    const out = [];
    if (room?.host) out.push({ ...room.host, slot: room.host.slot || 'host' });
    if (room?.guest) out.push({ ...room.guest, slot: room.guest.slot || 'guest' });
    return out;
  }

  pkMe(room) {
    const pid = this.store.getPlayerId?.();
    const list = this.pkMembers(room);
    return list.find((m) => m.playerId === pid) || (room?.you ? room[room.you] : null) || null;
  }

  pkSlotLabel(slot) {
    return { host: '房主', guest: '对手', third: '玩家 3', fourth: '玩家 4' }[slot] || '玩家';
  }

  pkStateLabel(state) {
    return { run: '跑酷中', jump: '跳跃', roll: '翻滚', jet: '喷气飞行', board: '滑板', stumble: '踉跄', crash: '摔倒', done: '已完成', idle: '待命' }[state] || '跑酷中';
  }

  pkPlayerCard(side, label, isMe, room) {
    if (!side) {
      return `<div class="mod-pk-player waiting"><span class="mod-pk-avatar placeholder">?</span><div class="mod-pk-player-main"><small>${esc(label)}</small><b>等待玩家加入…</b><span>把房间码或邀请链接发给好友</span></div></div>`;
    }
    const char = CHARACTER_BY_ID[side.character] || CHARACTER_BY_ID.melody;
    const all = this.pkMembers(room);
    const maxMeters = Math.max(100, ...all.map((m) => (m.done ? m.meters : m.progress?.meters) || 0));
    const progress = side.progress || { score: 0, meters: 0 };
    const meters = side.done ? side.meters || 0 : progress.meters || 0;
    const pct = Math.max(0, Math.min(100, Math.round((meters / maxMeters) * 100)));
    const key = side.slot || (isMe ? 'host' : 'guest');
    const state = side.done ? 'done' : progress.state || 'idle';
    const viewerCount = Number(side.viewers) || 0;
    const status = `${side.done
      ? `已完成 · ${formatNumber(side.score)} 分 · ${formatNumber(side.meters || 0)} m`
      : meters > 0
        ? `${this.pkStateLabel(state)} · ${formatNumber(meters)} m · ${formatNumber(progress.score || 0)} 分`
        : '尚未出发'}${viewerCount > 0 ? ` · 👁 ${viewerCount} 人观战` : ''}`;
    const stale = !side.done && Number(progress.at || 0) > 0 && Date.now() - Number(progress.at) > 7000;
    return `<div class="mod-pk-player ${isMe ? 'is-me' : ''} ${side.done ? 'done' : ''}" data-pk-card="${esc(key)}" data-state="${esc(state)}" data-stale="${stale ? '1' : '0'}" style="--pk-accent:${char.accent}">
      <img class="mod-pk-avatar" src="${char.avatar}" alt="">
      <div class="mod-pk-player-main">
        <small>${esc(label)}${isMe && label !== '你' ? ' · 你' : ''}</small>
        <b>${esc(side.name)} <em>${esc(char.name)}</em></b>
        <div class="mod-pk-bar"><i data-pk-bar="${esc(key)}" style="width:${pct}%"></i></div>
        <span class="mod-pk-player-status" data-pk-info="${esc(key)}">${esc(status)}</span>
      </div>
    </div>`;
  }

  pkLiveTrack(room) {
    const members = this.pkMembers(room);
    const me = this.pkMe(room);
    const maxMeters = Math.max(200, ...members.map((m) => (m.done ? m.meters : m.progress?.meters) || 0));
    const watching = !!me?.done && members.some((m) => m.playerId !== me.playerId && !m.done);
    const lanes = members
      .map((m) => {
        const char = CHARACTER_BY_ID[m.character] || CHARACTER_BY_ID.melody;
        const isMe = m.playerId === me?.playerId;
        const meters = m.done ? m.meters || 0 : m.progress?.meters || 0;
        const pct = m.done ? 100 : Math.max(0, Math.min(100, (meters / maxMeters) * 100));
        const state = m.done ? 'done' : m.progress?.state || 'idle';
        const stateText = m.done ? '已完成' : meters > 0 || m.progress?.state ? this.pkStateLabel(state) : '待命';
        return `<div class="mod-pk-lane ${isMe ? 'is-me' : ''}" data-pk-lane="${esc(m.slot)}" data-state="${esc(state)}" style="--pk-accent:${char.accent}">
          <span class="mod-pk-lane-who"><img src="${char.avatar}" alt=""><b>${esc(m.name)}</b>${isMe ? '<em>你</em>' : ''}<small>${esc(stateText)}</small></span>
          <div class="mod-pk-lane-road"><span class="mod-pk-lane-finish"></span><i class="mod-pk-runner" data-pk-runner="${esc(m.slot)}" style="left:${pct.toFixed(1)}%"><img src="${char.avatar}" alt=""></i></div>
          <span class="mod-pk-lane-stat"><b data-pk-lane-m="${esc(m.slot)}">${formatNumber(meters)}</b><small>m</small></span>
        </div>`;
      })
      .join('');
    return `<div class="mod-pk-track ${watching ? 'watching' : ''}" aria-label="实时赛道">
      <div class="mod-pk-track-head"><small>${watching ? 'SPECTATE · 观战画面同步' : 'LIVE TRACK · 实时赛道'}</small><span>${watching ? '你已完成 · 正在同步其他玩家的跑酷进度' : '每 1.8 秒同步走位 / 动作 / 进度'}</span></div>
      <div class="mod-pk-lanes">${lanes}</div>
    </div>`;
  }

  pkLiveHtml(room, me, members) {
    const pk = this.pk;
    const rivals = members.filter((m) => m.playerId !== me?.playerId);
    if (!rivals.length) return '';
    const targetId = pk?.ensureWatchTarget?.(room) || rivals[0].playerId;
    const target = members.find((m) => m.playerId === targetId) || rivals[0];
    const info = pk?.liveInfo && pk.liveInfo.target === targetId ? pk.liveInfo : null;
    const viewers = Number(info?.viewers ?? target.viewers ?? 0) || 0;
    const targetMeters = target.done ? target.meters || 0 : target.progress?.meters || 0;
    const targetScore = target.done ? target.score || 0 : target.progress?.score || 0;
    const targetState = target.done ? 'done' : target.progress?.state || 'idle';
    const progressText = target.done
      ? `已完成 · ${formatNumber(targetScore)} 分 · ${formatNumber(targetMeters)} m`
      : `${this.pkStateLabel(targetState)} · ${formatNumber(targetMeters)} m · ${formatNumber(targetScore)} 分`;
    const tabs = rivals
      .map((m) => {
        const char = CHARACTER_BY_ID[m.character] || CHARACTER_BY_ID.melody;
        const state = m.done ? 'done' : m.progress?.state || 'idle';
        const mText = m.done ? `已完成 · ${formatNumber(m.score)} 分` : `${this.pkStateLabel(state)} · ${formatNumber(m.progress?.meters || 0)} m`;
        const active = m.playerId === targetId;
        return `<button type="button" class="mod-pk-live-tab ${active ? 'active' : ''}" data-mod-action="pk-watch" data-target="${esc(m.playerId)}" data-pk-live-tab aria-pressed="${active}" style="--pk-accent:${char.accent}">
          <img src="${char.avatar}" alt="">
          <span><b>${esc(m.name)}</b><em>${esc(mText)}</em></span>
          <i class="mod-pk-live-eye">${Number(m.viewers) > 0 ? `👁 ${m.viewers}` : ''}</i>
        </button>`;
      })
      .join('');
    const frame = info?.frame?.image ? info.frame.image : '';
    const rtcActive = !!(pk?.rtcActive && pk?.rtcWatchTarget === targetId);
    const fs = !!this.pkFullscreen;
    const audioOn = this.pkLiveAudioEnabled === true;
    const canSend = targetId !== me?.playerId;
    const statsText = rtcActive ? (pk?.rtcStatsText?.() || 'WebRTC 直连 · 协商高清音视频') : '正在建立 WebRTC 高清音视频';
    return `<div class="mod-pk-live ${fs ? 'is-fullscreen' : ''} ${rtcActive ? 'is-rtc' : ''}" data-pk-live style="--pk-accent:${(CHARACTER_BY_ID[target.character] || CHARACTER_BY_ID.melody).accent}">
      <div class="mod-pk-live-head">
        <div class="mod-pk-live-title"><span class="mod-pk-live-dot"></span><small>LIVE · 实时观战直播</small><b data-pk-live-name>${esc(target.name)}</b></div>
        <div class="mod-pk-live-head-actions">
          <span class="mod-pk-live-stats" data-pk-live-stats data-state="${rtcActive ? 'live' : 'connect'}">${esc(statsText)}</span>
          <span class="mod-pk-live-viewers" data-pk-live-viewers>${viewers} 人正在观战 ${esc(target.name)}</span>
          <button type="button" class="mod-pk-live-fs-btn" data-mod-action="pk-fullscreen-toggle" data-pk-live-fs-btn aria-label="全屏直播" aria-pressed="${fs ? 'true' : 'false'}">${fs ? '✕ 退出全屏' : '⛶ 全屏直播'}</button>
        </div>
      </div>
      <div class="mod-pk-live-tabs" role="tablist" aria-label="切换观战玩家">${tabs}</div>
      <div class="mod-pk-live-stage" data-pk-live-stage data-mod-action="${fs ? 'pk-fullscreen-noop' : 'pk-fullscreen-enter'}" role="button" tabindex="0" title="点击画面进入全屏直播" aria-label="实时直播画面，点击进入全屏">
        <video class="mod-pk-live-video" data-pk-live-video autoplay playsinline ${audioOn ? '' : 'muted'} hidden></video>
        <canvas class="mod-pk-live-frame" data-pk-live-frame aria-label="${esc(target.name)} 的实时跑酷画面" hidden></canvas>
        <div class="mod-pk-live-placeholder" data-pk-live-placeholder>正在接收 ${esc(target.name)} 的实时画面…</div>
        <div class="mod-pk-live-danmaku" data-pk-live-danmaku aria-live="polite"></div>
        <div class="mod-pk-live-hud">
          <span class="mod-pk-live-badge"><i></i>LIVE</span>
          <b>${esc(target.name)}</b>
          <span data-pk-live-progress>${esc(progressText)}</span>
        </div>
      </div>
      <div class="mod-pk-live-foot">
        <div class="mod-pk-live-foot-main">
          <span data-pk-live-mode>${rtcActive ? 'WebRTC 高清高帧直播 · 音效同步' : '正在建立 WebRTC 高清高帧直播 · 自动回退兼容画面流'}</span>
          <button type="button" class="mod-pk-live-audio ${audioOn ? 'on' : ''}" data-mod-action="live-audio-toggle" aria-pressed="${audioOn ? 'true' : 'false'}" title="${audioOn ? '关闭直播声音' : '开启直播声音'}">${audioOn ? '🔊 直播声音' : '🔇 开启声音'}</button>
        </div>
        ${canSend ? `<div class="mod-pk-danmaku-send">
          <input id="mod-pk-danmaku-input" maxlength="60" value="${esc(pk?._danmakuDraft || '')}" placeholder="给 ${esc(target.name)} 发弹幕（60 字内）" autocomplete="off" spellcheck="false" aria-label="观战弹幕">
          <button type="button" data-mod-action="pk-danmaku-send" ${pk?._danmakuSending ? 'disabled' : ''}>${pk?._danmakuSending ? '发送中…' : '发送'}</button>
          ${pk?._danmakuError ? `<small class="mod-pk-danmaku-error" role="alert">${esc(pk._danmakuError)}</small>` : ''}
        </div>` : '<span class="mod-pk-danmaku-note">你的直播顶部会轻量显示观众弹幕，不会遮挡操作。</span>'}
        <span class="mod-pk-live-tip">点击画面或「全屏直播」铺满整个屏幕 · 点上方玩家切换</span>
      </div>
    </div>`;
  }

  updatePkLive(info, room) {
    if (!info || !info.target || this.view !== 'pk') return;
    const box = this.overlay.querySelector('[data-pk-live]');
    if (!box) return;
    const members = this.pkMembers(room);
    const target = members.find((m) => m.playerId === info.target);
    const name = target?.name || info.targetProgress?.name || '玩家';
    box.querySelectorAll('[data-pk-live-tab]').forEach((el) => {
      const on = el.dataset.target === info.target;
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) {
        const eye = el.querySelector('.mod-pk-live-eye');
        if (eye) eye.textContent = info.viewers > 0 ? `👁 ${info.viewers}` : '';
      }
    });
    const nameEl = box.querySelector('[data-pk-live-name]');
    if (nameEl) nameEl.textContent = name;
    const videoEl = box.querySelector('[data-pk-live-video]');
    const frameBox = box.querySelector('[data-pk-live-frame]');
    const ph = box.querySelector('[data-pk-live-placeholder]');
    const rtcActive = !!(info.rtc && this.pk?.rtcActive && this.pk?.rtcWatchTarget === info.target);
    box.classList.toggle('is-rtc', rtcActive);
    const modeEl = box.querySelector('[data-pk-live-mode]');
    const statsEl = box.querySelector('[data-pk-live-stats]');
    if (statsEl) {
      statsEl.dataset.state = rtcActive ? 'live' : 'connect';
      statsEl.textContent = rtcActive ? (this.pk?.rtcStatsText?.() || 'WebRTC 直连 · 协商高清音视频') : '正在建立 WebRTC 高清音视频';
    }
    if (modeEl) {
      modeEl.textContent = rtcActive
        ? (this.pk?.rtcStatsText?.() || 'WebRTC 高清高帧直播 · 音效同步')
        : '兼容画面流（JPEG 长轮询）· 正在尝试建立 WebRTC 高清视频';
    }
    if (rtcActive && videoEl) {
      videoEl.muted = this.pkLiveAudioEnabled !== true;
      videoEl.hidden = false;
      if (this.pk?.rtcRemoteStream && videoEl.srcObject !== this.pk.rtcRemoteStream) {
        try {
          videoEl.srcObject = this.pk.rtcRemoteStream;
        } catch {
          /* ignore */
        }
        try {
          const p = videoEl.play?.();
          if (p?.catch) p.catch(() => {});
        } catch {
          /* ignore */
        }
      }
      if (frameBox) frameBox.hidden = true;
      if (ph) ph.hidden = true;
      box.classList.remove('is-offline');
    } else if (videoEl) {
      videoEl.hidden = true;
    }
    if (!rtcActive && frameBox && ph) {
      const hasFrame = !frameBox.hidden && frameBox.dataset.hasFrame === '1';
      if (info.frame?.image && info.frame.image !== frameBox.dataset.src) {
        // Legacy data-URL frame fallback (kept for API compatibility).
        const img = new Image();
        img.onload = () => {
          if (frameBox.width !== img.naturalWidth || frameBox.height !== img.naturalHeight) {
            frameBox.width = img.naturalWidth;
            frameBox.height = img.naturalHeight;
          }
          try {
            frameBox.getContext('2d').drawImage(img, 0, 0);
            frameBox.hidden = false;
            frameBox.dataset.hasFrame = '1';
            ph.hidden = true;
          } catch {
            /* ignore */
          }
        };
        img.src = info.frame.image;
        frameBox.dataset.src = info.frame.image;
      } else if (info.frame?.blob || hasFrame) {
        frameBox.hidden = false;
        ph.hidden = true;
        if (info.online === false) frameBox.classList.add('stale');
        else frameBox.classList.remove('stale');
      } else {
        frameBox.hidden = true;
        ph.hidden = false;
        ph.textContent = info.online === false ? `观战连接中断，正在重连 ${name}…` : `正在接收 ${name} 的实时画面…`;
      }
    }
    const progEl = box.querySelector('[data-pk-live-progress]');
    if (progEl) {
      const p = rtcActive ? {} : info.targetProgress || {};
      const done = p.done ?? target?.done;
      const meters = p.meters ?? (done ? target?.meters : target?.progress?.meters) ?? 0;
      const score = p.score ?? (done ? target?.score : target?.progress?.score) ?? 0;
      const state = p.state || (done ? 'done' : target?.progress?.state) || 'idle';
      progEl.textContent = done ? `已完成 · ${formatNumber(score)} 分 · ${formatNumber(meters)} m` : `${this.pkStateLabel(state)} · ${formatNumber(meters)} m · ${formatNumber(score)} 分`;
    }
    const viewEl = box.querySelector('[data-pk-live-viewers]');
    if (viewEl) viewEl.textContent = `${Number(info.viewers) || 0} 人正在观战 ${name}`;
    box.classList.toggle('is-offline', info.online === false);
  }

  async paintPkLiveBlob(blob, info, room) {
    this._pendingLiveBlob = blob;
    this._pendingLiveInfo = info || this.pk?.liveInfo;
    if (this._paintingLive) return;
    this._paintingLive = true;
    try {
      while (this._pendingLiveBlob) {
        const b = this._pendingLiveBlob;
        const inf = this._pendingLiveInfo;
        this._pendingLiveBlob = null;
        if (this.view !== 'pk') continue;
        if (inf?.target && this.pk?.watchTarget && inf.target !== this.pk.watchTarget) continue;
        if (this.pk?.rtcActive && (!inf?.target || this.pk.rtcWatchTarget === inf.target)) continue;
        const box = this.overlay.querySelector('[data-pk-live]');
        if (!box) continue;
        const canvas = box.querySelector('[data-pk-live-frame]');
        const ph = box.querySelector('[data-pk-live-placeholder]');
        if (!canvas) continue;
        let source = null;
        let isBitmap = false;
        try {
          if (window.createImageBitmap) {
            source = await createImageBitmap(b);
            isBitmap = true;
          } else {
            const url = URL.createObjectURL(b);
            const img = new Image();
            img.src = url;
            await new Promise((resolve, reject) => {
              img.onload = resolve;
              img.onerror = reject;
            });
            URL.revokeObjectURL(url);
            source = img;
          }
          const sw = source.naturalWidth || source.width || 1;
          const sh = source.naturalHeight || source.height || 1;
          if (canvas.width !== sw || canvas.height !== sh) {
            canvas.width = sw;
            canvas.height = sh;
          }
          const ctx = canvas.getContext('2d');
          ctx.drawImage(source, 0, 0, sw, sh);
          canvas.hidden = false;
          canvas.dataset.hasFrame = '1';
          canvas.classList.remove('stale');
          if (ph) ph.hidden = true;
        } catch {
          /* decode failure: wait for next frame */
        } finally {
          if (isBitmap && source?.close) {
            try {
              source.close();
            } catch {
              /* ignore */
            }
          }
        }
      }
    } finally {
      this._paintingLive = false;
    }
  }

  attachPkLiveVideo(stream) {
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (!box || !stream) return null;
    const video = box.querySelector('[data-pk-live-video]');
    if (!video) return null;
    try {
      if (video.srcObject !== stream) video.srcObject = stream;
    } catch {
      /* ignore */
    }
    video.muted = this.pkLiveAudioEnabled !== true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.hidden = false;
    try {
      const p = video.play?.();
      if (p?.catch) p.catch(() => {});
    } catch {
      /* ignore */
    }
    return video;
  }

  showPkLiveVideo(stream, info, room) {
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (!box || !stream) return null;
    const video = this.attachPkLiveVideo(stream);
    if (!video) return null;
    const canvas = box.querySelector('[data-pk-live-frame]');
    if (canvas) canvas.hidden = true;
    const ph = box.querySelector('[data-pk-live-placeholder]');
    if (ph) ph.hidden = true;
    box.classList.add('is-rtc');
    box.classList.remove('is-offline');
    const modeEl = box.querySelector('[data-pk-live-mode]');
    const statsEl = box.querySelector('[data-pk-live-stats]');
    if (modeEl) modeEl.textContent = this.pk?.rtcStatsText?.() || 'WebRTC 高清高帧直播 · 音效同步';
    if (statsEl) {
      statsEl.dataset.state = 'live';
      statsEl.textContent = this.pk?.rtcStatsText?.() || 'WebRTC 直连 · 协商高清音视频';
    }
    return video;
  }

  async togglePkLiveAudio() {
    this.pkLiveAudioEnabled = !this.pkLiveAudioEnabled;
    const video = this.overlay?.querySelector('[data-pk-live-video]');
    if (video) {
      video.muted = !this.pkLiveAudioEnabled;
      try {
        const p = video.play?.();
        if (p?.catch) p.catch(() => {});
      } catch {
        /* ignore */
      }
    }
    this.overlay?.querySelectorAll('[data-mod-action=live-audio-toggle]').forEach((btn) => {
      const on = this.pkLiveAudioEnabled;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.title = on ? '关闭直播声音' : '开启直播声音';
      btn.textContent = on ? '🔊 直播声音' : '🔇 开启声音';
    });
    const modeEl = this.overlay?.querySelector('[data-pk-live-mode]');
    if (modeEl && this.pk?.rtcActive) modeEl.textContent = this.pk.rtcStatsText?.() || 'WebRTC 高清高帧直播 · 音效同步';
    this.audio?.ui?.(this.pkLiveAudioEnabled ? 'confirm' : 'back');
  }

  updatePkLiveStats(stats, role = this.pk?.rtcStatsRole || '') {
    if (!stats && role) return;
    const modeEl = this.overlay?.querySelector('[data-pk-live-mode]');
    const statsEl = this.overlay?.querySelector('[data-pk-live-stats]');
    const text = this.pk?.rtcStatsText?.() || '';
    if (modeEl && this.pk?.rtcActive) modeEl.textContent = text;
    if (statsEl && this.pk?.rtcActive) {
      statsEl.dataset.state = stats ? 'live' : 'connect';
      statsEl.textContent = text || 'WebRTC 直连 · 协商高清音视频';
    }
  }

  hidePkLiveVideo() {
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (!box) return;
    const video = box.querySelector('[data-pk-live-video]');
    if (video) {
      video.hidden = true;
      try {
        video.srcObject = null;
      } catch {
        /* ignore */
      }
    }
    box.classList.remove('is-rtc');
    const frameBox = box.querySelector('[data-pk-live-frame]');
    if (frameBox) frameBox.hidden = true;
    const ph = box.querySelector('[data-pk-live-placeholder]');
    if (ph) {
      ph.hidden = false;
      ph.textContent = '正在重新连接直播画面…';
    }
  }

  syncPkLiveVideo() {
    if (this.view !== 'pk') return;
    const pk = this.pk;
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (box && pk?.rtcActive && pk.rtcRemoteStream) {
      const targetId = pk.rtcWatchTarget || pk.watchTarget;
      const onTarget = !pk.liveInfo?.target || pk.liveInfo.target === targetId;
      if (onTarget) {
        const canvas = box.querySelector('[data-pk-live-frame]');
        if (canvas) canvas.hidden = true;
        const ph = box.querySelector('[data-pk-live-placeholder]');
        if (ph) ph.hidden = true;
        this.showPkLiveVideo(pk.rtcRemoteStream, pk.liveInfo, pk.room);
      }
    }
    this.applyPkFullscreenDom();
  }

  danmakuTop() {
    return this.root.querySelector('#mod-pk-danmaku-top');
  }

  clearPkDanmaku() {
    const top = this.danmakuTop();
    if (top) {
      top.hidden = true;
      top.innerHTML = '';
    }
    const stage = this.overlay?.querySelector('[data-pk-live-danmaku]');
    if (stage) {
      stage.innerHTML = '';
      stage.hidden = true;
    }
  }

  appendPkDanmaku(item, target, pk = this.pk) {
    if (!item?.text || !pk || target !== pk.danmakuTarget()) return;
    const me = this.pkMe(pk.room);
    if (item.to === me?.playerId) {
      // 被观看者：只做顶部轻提示，pointer-events:none，不会吃输入/点击。
      const top = this.danmakuTop();
      if (!top) return;
      const div = document.createElement('div');
      div.className = 'mod-pk-danmaku-top-item';
      div.innerHTML = `<b>${esc(item.fromName)}</b><span>${esc(item.text)}</span>`;
      top.appendChild(div);
      while (top.children.length > 3) top.firstElementChild?.remove();
      top.hidden = false;
      setTimeout(() => {
        div.classList.add('out');
        setTimeout(() => div.remove(), 360);
        if (!top.children.length) top.hidden = true;
      }, 4600);
      return;
    }
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (!box || (pk.rtcWatchTarget || pk.watchTarget) !== item.to) return;
    const stage = box.querySelector('[data-pk-live-danmaku]');
    if (!stage) return;
    const div = document.createElement('div');
    div.className = `mod-pk-danmaku-msg ${item.local ? 'mine' : ''}`;
    div.style.setProperty('--dm-row', String(Number(item.id || Date.now()) % 4));
    div.innerHTML = `<small>${esc(item.fromName)}</small><span>${esc(item.text)}</span>`;
    stage.appendChild(div);
    stage.hidden = false;
    while (stage.children.length > 8) stage.firstElementChild?.remove();
    setTimeout(() => {
      div.remove();
      if (!stage.children.length) stage.hidden = true;
    }, 5000);
  }

  setPkDanmakuState(pk = this.pk) {
    const input = this.overlay?.querySelector('#mod-pk-danmaku-input');
    if (input) input.value = pk?._danmakuDraft || '';
    const send = this.overlay?.querySelector('[data-mod-action=pk-danmaku-send]');
    if (send) {
      send.disabled = !!pk?._danmakuSending;
      send.textContent = pk?._danmakuSending ? '发送中…' : '发送';
    }
    const err = this.overlay?.querySelector('.mod-pk-danmaku-error');
    if (err) err.textContent = pk?._danmakuError || '';
    else if (pk?._danmakuError && this.view === 'pk') this.render();
  }

  clearPkLiveDanmaku() {
    const stage = this.overlay?.querySelector('[data-pk-live-danmaku]');
    if (stage) {
      stage.innerHTML = '';
      stage.hidden = true;
    }
  }

  applyPkFullscreenDom() {
    const box = this.overlay?.querySelector('[data-pk-live]');
    const on = !!(this.pkFullscreen && box);
    if (box) {
      box.classList.toggle('is-fullscreen', on);
      const stage = box.querySelector('[data-pk-live-stage]');
      if (stage) stage.dataset.modAction = on ? 'pk-fullscreen-noop' : 'pk-fullscreen-enter';
    }
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('pk-live-fs-open', on);
    }
    this.updatePkFullscreenButtons();
  }

  updatePkFullscreenButtons() {
    this.overlay?.querySelectorAll('[data-pk-live-fs-btn]').forEach((btn) => {
      btn.textContent = this.pkFullscreen ? '✕ 退出全屏' : '⛶ 全屏直播';
      btn.setAttribute('aria-pressed', this.pkFullscreen ? 'true' : 'false');
      btn.setAttribute('aria-label', this.pkFullscreen ? '退出全屏直播' : '全屏直播');
    });
  }

  enterPkFullscreen() {
    if (this.view !== 'pk') return;
    const box = this.overlay?.querySelector('[data-pk-live]');
    if (!box) return;
    this.pkFullscreen = true;
    this.applyPkFullscreenDom();
    const req = box.requestFullscreen || box.webkitRequestFullscreen;
    if (req && !(document.fullscreenElement || document.webkitFullscreenElement)) {
      try {
        const p = req.call(box);
        if (p?.catch) p.catch(() => {});
      } catch {
        /* CSS fixed fullscreen still covers the viewport */
      }
    }
    this.audio?.ui?.('confirm');
  }

  exitPkFullscreen() {
    const was = this.pkFullscreen;
    this.pkFullscreen = false;
    this._suppressFsExit = false;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      try {
        if (document.exitFullscreen) {
          const p = document.exitFullscreen();
          if (p?.catch) p.catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch {
        /* ignore */
      }
    }
    this.applyPkFullscreenDom();
    if (was) this.audio?.ui?.('back');
  }

  renderPkInviteBanner(invite, pk) {
    const el = this.root.querySelector('#mod-pk-invite');
    if (!el) return;
    if (!invite || !invite.id || !invite.fromPlayerId) {
      el.hidden = true;
      el.innerHTML = '';
      el.dataset.key = '';
      el.dataset.id = '';
      return;
    }
    const key = `${invite.id}|${invite.fromName || ''}|${invite.character || ''}`;
    const busy = pk?._inviteBusy === invite.id;
    if (el.dataset.key === key && !el.hidden) {
      el.querySelectorAll('button').forEach((b) => {
        b.disabled = !!busy;
      });
      const acc = el.querySelector('.mod-pk-invite-accept');
      if (acc) acc.textContent = busy ? '接受中…' : '接受';
      return;
    }
    el.dataset.key = key;
    el.dataset.id = invite.id;
    const char = CHARACTER_BY_ID[invite.character] || CHARACTER_BY_ID.melody;
    el.innerHTML = `<img src="${char.avatar}" alt="">
      <div class="mod-pk-invite-main">
        <small>QUICK MATCH · 随机匹配广播</small>
        <b>${esc(invite.fromName || '在线玩家')} 邀请你参与随机匹配 PK</b>
        <span>1v1 同图竞速 · 接受后立即进入房间；拒绝后不会再次收到这条邀请。</span>
      </div>
      <div class="mod-pk-invite-actions">
        <button type="button" class="mod-pk-invite-accept" data-mod-action="pk-invite-accept" data-id="${esc(invite.id)}" ${busy ? 'disabled' : ''}>${busy ? '接受中…' : '接受'}</button>
        <button type="button" class="mod-pk-invite-decline" data-mod-action="pk-invite-decline" data-id="${esc(invite.id)}" ${busy ? 'disabled' : ''}>拒绝</button>
      </div>`;
    el.hidden = false;
  }

  setPkInviteBusy(id, busy) {
    const el = this.root.querySelector('#mod-pk-invite');
    if (!el || !el.dataset.id || (id && el.dataset.id !== id)) return;
    el.querySelectorAll('button').forEach((b) => {
      b.disabled = !!busy;
    });
    const acc = el.querySelector('.mod-pk-invite-accept');
    if (acc) acc.textContent = busy ? '接受中…' : '接受';
  }

  updatePkWaitingInfo(pk) {
    if (!pk || this.view !== 'pk') return;
    const el = this.overlay?.querySelector('[data-pk-wait-info]');
    if (!el) return;
    if (pk.room?.mode === 'quick' && pk.room?.status === 'waiting') el.textContent = pk.quickWaitText();
  }

  pkResultHtml(room, me) {
    const members = this.pkMembers(room);
    const multi = members.length > 2 || (room.maxPlayers || 2) > 2;
    const ranking = (Array.isArray(room.ranking) && room.ranking.length
      ? room.ranking.map((r) => ({ ...r }))
      : members.map((m, i) => ({ ...m, rank: i + 1 }))
    ).sort((a, b) => a.rank - b.rank);
    const winner = room.winner;
    const draw = winner === 'draw';
    const myRank = ranking.find((r) => r.playerId === me?.playerId)?.rank || (winner && winner === room.you ? 1 : ranking.length || 2);
    const iWon = multi ? myRank === 1 && !draw : !!winner && winner === room.you;
    const reason = room.reason === 'timeout' ? '超时判定：未完成玩家按当前进度排名' : '按终点分数判定（同分看距离）';
    if (multi) {
      const title = draw ? '平局！' : iWon ? '冠军！胜利！' : `第 ${myRank} 名`;
      const rows = ranking
        .map((r) => {
          const char = CHARACTER_BY_ID[r.character] || CHARACTER_BY_ID.melody;
          const isMe = r.playerId === me?.playerId;
          const medal = r.rank === 1 ? '1' : r.rank === 2 ? '2' : r.rank === 3 ? '3' : String(r.rank);
          return `<div class="mod-pk-rank ${isMe ? 'is-me' : ''}" style="--pk-accent:${char.accent}">
            <span class="mod-pk-rank-medal r${r.rank}">${medal}</span>
            <img src="${char.avatar}" alt="">
            <b>${esc(r.name)}${isMe ? ' <em>你</em>' : ''}</b>
            <span><strong>${formatNumber(r.score || 0)}</strong> 分 · ${formatNumber(r.meters || 0)} m</span>
          </div>`;
        })
        .join('');
      return `<div class="mod-pk-result ${iWon ? 'win' : draw ? 'draw' : 'lose'}">
        <small>MULTI PK RESULT · ${esc(reason)}</small>
        <b>${esc(title)}</b>
        <div class="mod-pk-ranking">${rows}</div>
      </div>`;
    }
    const opp = members.find((m) => m.playerId !== me?.playerId) || null;
    const title = draw ? '平局！' : iWon ? '胜利！' : '惜败';
    return `<div class="mod-pk-result ${iWon ? 'win' : draw ? 'draw' : 'lose'}">
      <small>PK RESULT · ${esc(reason)}</small>
      <b>${title}</b>
      <div class="mod-pk-result-scores">
        <span><em>${esc(me?.name || '你')}</em><strong>${formatNumber(me?.score ?? 0)}</strong><small>${formatNumber(me?.meters ?? 0)} m</small></span>
        <i>VS</i>
        <span><em>${esc(opp?.name || '对手')}</em><strong>${formatNumber(opp?.score ?? 0)}</strong><small>${formatNumber(opp?.meters ?? 0)} m</small></span>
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
      const size = this.getPkMaxPlayers();
      return `<section class="mod-panel mod-panel-pk" role="dialog" aria-modal="true" aria-label="PK 对战">
        ${this.headerHtml('NIGHT RUN CLUB · DUEL', 'PK 对战', 'RACE THE SAME CITY', '和好友或在线玩家跑同一张随机地图：2–4 人好友房同屏赛道，实时同步每位玩家的进度与动作；结束后可继续观战，终点分数高者获胜。')}
        ${err}
        <div class="mod-pk-lobby">
          <div class="mod-pk-card">
            <small>FRIEND ROOM · 2–4 PLAYERS</small>
            <h3>好友 PK</h3>
            <p>创建 5 位房间码房间，可选 2 人经典对决或 4 人多人竞速；把邀请链接或房间码发给好友。2 人即可开跑，最多 4 人同图竞速，所有玩家使用同一路线种子。</p>
            <div class="mod-pk-size" role="group" aria-label="房间人数">
              <button type="button" class="${size === 2 ? 'active' : ''}" data-mod-action="pk-size" data-size="2" aria-pressed="${size === 2}"><b>2 人房</b><small>经典 1v1</small></button>
              <button type="button" class="${size === 4 ? 'active' : ''}" data-mod-action="pk-size" data-size="4" aria-pressed="${size === 4}"><b>4 人房</b><small>多人同屏赛道</small></button>
            </div>
            <div class="mod-pk-actions"><button type="button" class="mod-pk-primary" data-mod-action="pk-create">${size === 4 ? '创建 4 人房' : '创建房间'}</button></div>
            <div class="mod-pk-join"><input id="mod-pk-code" maxlength="6" value="${esc(prefill)}" placeholder="输入房间码" autocomplete="off" spellcheck="false" aria-label="房间码" /><button type="button" class="mod-pk-ghost" data-mod-action="pk-join">加入房间</button></div>
          </div>
          <div class="mod-pk-card">
            <small>QUICK MATCH · 1V1</small>
            <h3>随机匹配</h3>
            <p>和其他在线玩家自动配成 1v1，无需房间码；匹配成功后由任意一方点击开始，开局即进入同一张地图。想 3–4 人同跑请创建 4 人好友房。</p>
            <div class="mod-pk-actions"><button type="button" class="mod-pk-primary" data-mod-action="pk-quick">开始随机匹配</button></div>
            <div class="mod-pk-tip"><i class="mod-live-dot"></i>当前在线 <b>${Number.isFinite(online) ? online : '—'}</b> 人 · 已有 ${Number.isFinite(this._stats?.pk?.waiting) ? this._stats.pk.waiting : '—'} 个房间等待</div>
          </div>
        </div>
        <div class="mod-pk-notes"><span>2–4 人好友房</span><span>同一路线种子</span><span>实时走位 / 动作同步</span><span>赛后观战与实时排名</span><span>支持角色 / 装备被动</span><span>赛后自动上传全服榜</span></div>
      </section>`;
    }
    const members = this.pkMembers(room);
    const me = this.pkMe(room);
    const maxPlayers = room.maxPlayers || 2;
    const multi = maxPlayers > 2 || members.length > 2;
    const rivals = members.filter((m) => m.playerId !== me?.playerId);
    const doneRivals = rivals.filter((m) => m.done);
    const racingRivals = rivals.filter((m) => !m.done);
    const status = room.status;
    const finished = status === 'finished';
    let banner = '';
    if (finished) {
      banner = this.pkResultHtml(room, me);
    } else if (status === 'waiting') {
      const quickWait = pk?.quickWaitText?.() || '正在向在线玩家广播随机匹配邀请，等待对方接受；也可点「取消房间」停止匹配';
      banner = `<div class="mod-pk-status"><i class="mod-spinner"></i><b>${room.mode === 'quick' ? '正在为你匹配在线对手…' : `等待玩家加入房间…（${members.length}/${maxPlayers}）`}</b><span data-pk-wait-info>${room.mode === 'quick' ? esc(quickWait) : multi ? `复制邀请链接发给好友，2 人即可开跑，最多 ${maxPlayers} 人同图竞速` : '复制邀请链接发给好友，或把房间码告诉对方'}</span></div>`;
    } else if (status === 'ready') {
      const full = members.length >= maxPlayers;
      const readyTitle = multi ? (full ? `${members.length} 人已就位 · 同一张地图` : `已就位 ${members.length}/${maxPlayers} 人 · 可开跑或继续等人`) : '双方已就位 · 同一张地图';
      banner = `<div class="mod-pk-status ready"><b>${readyTitle}</b><span>路线种子 <code>${(room.seed >>> 0).toString(36).toUpperCase()}</code> · ${multi ? '2 人即可开跑，所有玩家同图竞速，终点分数高者胜' : '点击开始 PK 后进入同一路线，终点分数高者胜'}</span></div>`;
    } else if (status === 'racing') {
      const names = racingRivals.map((m) => m.name).join('、');
      const text = me?.done
        ? racingRivals.length
          ? `你已完成，正在观战 ${names}…`
          : '你已完成，等待其他玩家跑完…'
        : doneRivals.length
          ? `有 ${doneRivals.length} 名玩家已完成，全力冲刺！`
          : 'PK 竞速中…';
      banner = `<div class="mod-pk-status racing"><b>${esc(text)}</b><span>实时直播画面每 0.6 秒投射 · 可切换查看任意玩家 · 你的进度每 2.4 秒上报</span></div>`;
    }
    const canStart = !finished && members.length >= 2 && !!me && !me.done && !pk?.activeRun && !pk?.pendingPkScore;
    const startLabel = pk?.pendingPkScore ? '成绩补交中…' : pk?.activeRun ? 'PK 进行中…' : me?.done ? '等待其他玩家…' : status === 'racing' ? '加入竞速（同图）' : '开始 PK';
    const actions = [];
    if (finished) {
      actions.push(`<button type="button" class="mod-pk-primary" data-mod-action="pk-rematch">再来一局</button>`);
    } else if (canStart) {
      actions.push(`<button type="button" class="mod-pk-primary" data-mod-action="pk-start">${startLabel}</button>`);
    } else if (members.length >= 2 && me && !me.done) {
      actions.push(`<button type="button" class="mod-pk-primary" disabled>${esc(startLabel)}</button>`);
    }
    actions.push(`<button type="button" class="mod-pk-ghost" data-mod-action="pk-leave">${status === 'waiting' ? '取消房间' : '离开房间'}</button>`);
    if (!finished) actions.push(`<button type="button" class="mod-pk-ghost" data-mod-action="pk-copy">${ICONS.copy}复制邀请链接</button>`);
    const statusLabel = { waiting: '等待中', ready: '已就绪', racing: '竞速中', finished: '已结束' }[status] || status;
    const slots = ['host', 'guest', 'third', 'fourth'].slice(0, maxPlayers);
    let arena;
    if (multi) {
      arena = slots
        .map((slot) => {
          const side = members.find((m) => m.slot === slot) || null;
          if (!side) return this.pkPlayerCard(null, this.pkSlotLabel(slot), false, room);
          const isMe = side.playerId === me?.playerId;
          return this.pkPlayerCard(side, isMe ? '你' : this.pkSlotLabel(slot), isMe, room);
        })
        .join('');
    } else {
      const opp = members.find((m) => m.playerId !== me?.playerId) || null;
      arena = `${this.pkPlayerCard(me, '你', true, room)}<span class="mod-pk-vs">VS</span>${this.pkPlayerCard(opp, '对手', false, room)}`;
    }
    const live = status === 'racing' ? this.pkLiveHtml(room, me, members) : '';
    const track = status === 'racing' ? this.pkLiveTrack(room) : '';
    const watchNote = me?.done && !finished ? '<span class="mod-pk-watch-badge">观战中</span>' : '';
    return `<section class="mod-panel mod-panel-pk" role="dialog" aria-modal="true" aria-label="PK 对战">
      ${this.headerHtml('NIGHT RUN CLUB · DUEL', 'PK 对战', `ROOM ${esc(room.code)}`, '同一路线种子、实时走位与动作同步；结束后自动排名并可直接观战其他玩家冲线。')}
      <div class="mod-pk-roomtop">
        <div><small>房间码</small><b class="mod-pk-code">${esc(room.code)}</b>${watchNote}</div>
        <div class="mod-pk-room-meta">
          <span>模式：${room.mode === 'quick' ? '随机匹配 1v1' : `好友 PK ${maxPlayers} 人房`} · 状态：${esc(statusLabel)} · ${members.length}/${maxPlayers} 人</span>
          <span class="mod-pk-net" data-pk-net data-state="${esc(pk?.net || 'ok')}">${esc(pk?.netText?.() || '实时连接正常')}</span>
        </div>
      </div>
      ${err}
      ${banner}
      ${live}
      ${track}
      <div class="mod-pk-arena ${multi ? 'multi' : ''}" data-count="${members.length}" style="--pk-cols:${Math.min(4, maxPlayers)}">${arena}</div>
      <div class="mod-pk-actions">${actions.join('')}</div>
      <div class="mod-pk-notes"><span>房间 30 分钟有效</span><span>中途退出按弃权处理</span><span>PK 成绩仍会上全服排行榜</span></div>
    </section>`;
  }

  updatePkProgress(room) {
    if (!room || this.view !== 'pk') return;
    const members = this.pkMembers(room);
    const maxMeters = Math.max(100, ...members.map((m) => (m.done ? m.meters : m.progress?.meters) || 0));
    for (const side of members) {
      const key = side.slot || 'host';
      const m = side.done ? side.meters || 0 : side.progress?.meters || 0;
      const s = side.done ? side.score || 0 : side.progress?.score || 0;
      // 对手超过 7 秒没有新进度：标记「信号不稳」，便于区分掉线与落后。
      const stale = !side.done && Number(side.progress?.at || 0) > 0 && Date.now() - Number(side.progress.at) > 7000;
      const pct = side.done ? 100 : Math.max(0, Math.min(100, Math.round((m / maxMeters) * 100)));
      const state = side.done ? 'done' : side.progress?.state || 'idle';
      const bar = this.overlay.querySelector(`[data-pk-bar="${key}"]`);
      const info = this.overlay.querySelector(`[data-pk-info="${key}"]`);
      const runner = this.overlay.querySelector(`[data-pk-runner="${key}"]`);
      const laneM = this.overlay.querySelector(`[data-pk-lane-m="${key}"]`);
      const card = this.overlay.querySelector(`[data-pk-card="${key}"]`);
      if (bar) bar.style.width = `${pct}%`;
      if (runner) {
        runner.style.left = `${pct.toFixed(1)}%`;
        const lane = runner.closest('.mod-pk-lane');
        if (lane) lane.dataset.state = state;
      }
      if (laneM) laneM.textContent = formatNumber(m);
      if (card) {
        card.dataset.state = state;
        card.dataset.stale = stale ? '1' : '0';
      }
      if (info) {
        const vTxt = Number(side.viewers) > 0 ? ` · 👁 ${side.viewers} 人观战` : '';
        const staleTxt = stale ? ' · 信号不稳' : '';
        info.textContent = `${side.done ? `已完成 · ${formatNumber(side.score || 0)} 分 · ${formatNumber(side.meters || m)} m` : m > 0 ? `${this.pkStateLabel(state)} · ${formatNumber(m)} m · ${formatNumber(s)} 分` : '尚未出发'}${vTxt}${staleTxt}`;
      }
      const laneWho = this.overlay.querySelector(`[data-pk-lane="${key}"] .mod-pk-lane-who small`);
      if (laneWho) laneWho.textContent = side.done ? '已完成' : m > 0 || side.progress?.state ? this.pkStateLabel(state) : '待命';
    }
  }

  updatePkHud(room, own, viewers = this.pk?.viewers || 0) {
    if (!this.pkWrap || !room) return;
    const members = this.pkMembers(room);
    const me = this.pkMe(room);
    const rivals = members.filter((m) => m.playerId !== me?.playerId);
    if (!me || !rivals.length) return;
    const watching = Math.max(0, Number(viewers) || 0);
    const myM = own?.meters ?? me.progress?.meters ?? 0;
    const order = (m) => (m.done ? 1e9 + (m.score || 0) : m.progress?.meters || 0);
    const sorted = [...rivals].sort((a, b) => order(b) - order(a));
    const hudRivals = sorted
      .map((r, i) => {
        const m = r.done ? r.meters || 0 : r.progress?.meters || 0;
        const s = r.done ? r.score || 0 : r.progress?.score || 0;
        const st = r.done ? 'done' : r.progress?.state || 'idle';
        return `<span class="mod-pk-hud-rival ${i > 0 ? 'extra' : ''}" data-state="${esc(st)}"><i class="mod-pk-hud-dot"></i><small>${esc(r.name)}</small><b>${r.done ? `✓${formatNumber(s)}分` : `${formatNumber(m)}m`}</b></span>`;
      })
      .join('');
    const leader = sorted[0];
    const note = leader?.done && !me.done ? '<span class="mod-pk-hud-note">有人完成</span>' : '';
    const net = this.pk?.net || 'ok';
    const netChip = net === 'ok' ? '' : `<span class="mod-pk-hud-net" data-pk-hud-net data-state="${esc(net)}">${esc(this.pk?.netText?.() || '网络波动')}</span>`;
    this.pkWrap.hidden = false;
    this.pkWrap.dataset.count = String(members.length);
    this.pkWrap.innerHTML = `<span class="mod-pk-hud-tag">PK</span><span class="mod-pk-hud-me">你 <b>${formatNumber(myM)}m</b></span>${watching > 0 ? `<span class="mod-pk-hud-watch">👁 观战 <b>${watching}</b></span>` : ''}<span class="mod-pk-hud-vs">VS</span>${hudRivals}${note}${netChip}`;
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
    if (s.difficulty && s.difficulty.tier > 0) lines.push(`${s.difficulty.name} · 积分 ×${s.difficulty.scoreMult}`);
    if (extra.difficulty) lines.push(`轮回结算 +${extra.difficulty}`);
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
      if (scope === 'me' && data?.recoverCode && data.recoverCode !== this.store.meta.recoverCode) {
        this.store.meta.recoverCode = data.recoverCode;
        this.store.saveMeta();
      }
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
    if (this.view !== 'pk' && this.pkFullscreen) this.exitPkFullscreen();
    const scroll = this.overlay.querySelector('.mod-panel')?.scrollTop || 0;
    const keepFs = this.view === 'pk' && this.pkFullscreen;
    if (keepFs) this._suppressFsExit = true;
    if (this.view === 'characters') this.overlay.innerHTML = this.charactersHtml();
    else if (this.view === 'themes') this.overlay.innerHTML = this.themesHtml();
    else if (this.view === 'leaderboard') this.overlay.innerHTML = this.leaderboardHtml();
    else if (this.view === 'equipment') this.overlay.innerHTML = this.equipmentHtml();
    else if (this.view === 'pk') this.overlay.innerHTML = this.pkHtml();
    if (keepFs) {
      setTimeout(() => {
        this._suppressFsExit = false;
      }, 80);
    }
    const panel = this.overlay.querySelector('.mod-panel');
    if (panel && scroll) panel.scrollTop = scroll;
    if (this.view === 'pk') this.syncPkLiveVideo();
    this.syncRecoverCardLayer();
  }

  // 存档卡预览层（叠在面板之上，可下载 / 长按保存 / 系统分享）
  syncRecoverCardLayer() {
    const old = this.overlay.querySelector('.mod-card-layer');
    if (!this.cardOpen) {
      if (old) old.remove();
      return;
    }
    const code = String(this.store.meta.recoverCode || '').replace(/\D/g, '');
    const name = this.store.getDisplayName().replace(/[\\/:*?"<>|\s]/g, '_');
    const html = `<div class="mod-card-layer" role="dialog" aria-label="存档卡">
        <div class="mod-card-box">
          <div class="mod-card-head"><b>存档卡已生成</b><span>下载保存或长按图片存到相册，换设备时凭恢复码找回进度</span></div>
          <div class="mod-card-preview"><img src="${this._cardUrl || ''}" alt="存档卡"></div>
          <div class="mod-card-actions">
            <button type="button" class="mod-primary-btn" data-mod-action="recover-card-download">下载图片</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="recover-card-share">分享 / 存相册</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="recover-card-close">关闭</button>
          </div>
          <div class="mod-card-foot">恢复码 ${code || '------'} · 昵称 ${esc(this.store.getDisplayName())}</div>
        </div>
      </div>`;
    if (old) old.outerHTML = html;
    else this.overlay.insertAdjacentHTML('beforeend', html);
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
        ${active.custom ? `<div class="mod-model-note">${ICONS.check}原版高精度雕刻基底 + 专属重绘与 3D 配饰 · 骨骼动画 + 眨眼 / 眼神 / 说话 / 表情可动</div>` : ''}
        <div class="mod-voice-line" style="--v-accent:${active.accent}">
          <div><small>角色语音 · ${esc(active.voice?.title || '标准普通话')} · 标准普通话</small>
            <b>起跑：「${esc(active.voice?.start?.text || '')}」</b>
            <span>冲线：「${esc(active.voice?.finish?.text || '')}」</span>
            <span class="mod-voice-sub">滑板：「${esc(active.voice?.board?.text || '')}」 · 彩蛋：「${esc(active.voice?.egg?.text || '')}」</span>
            <span class="mod-voice-sub">互动：「${esc(active.voice?.poke?.text || '')}」</span></div>
          <span class="mod-voice-actions">
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="start">起跑</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="finish">冲线</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="board">滑板</button>
            <button type="button" class="mod-ghost-btn" data-mod-action="voice-preview" data-event="egg">彩蛋</button>
            <button type="button" class="mod-ghost-btn mod-poke-btn" data-mod-action="voice-preview" data-event="poke">互动一下</button>
          </span>
        </div>
      </div>`;
    return `
      <section class="mod-panel mod-panel-side mod-view-characters" role="dialog" aria-modal="true" aria-label="角色选择">
        ${this.headerHtml('NIGHT RUN CLUB · ROSTER', '夜跑伙伴', `${CHARACTERS.length} RIDERS · ${CHARACTERS.length} STYLES`, `${CHARACTERS.length} 名角色：大王 Melody（2 套衣橱造型）+ 9 名同骨架换色角色（各带烘焙 3D 造型配件）+ 3 名原版雕塑级角色（豆包 / 豆奶 / 鲸鱼娘，沿用原版手绘质感与表情着色器，专属重绘配色与 3D 配饰）；每位都有不同被动、专属提示音与 5 条标准普通话角色语音、拖尾和 HUD 主题，3D 造型按需载入。`)}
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

  upgradeItem(id) {
    const def = UPGRADE_BY_ID[id];
    if (!def) return;
    const res = this.store.upgradeItem(id);
    if (res.ok) {
      this.audio.ui('pay');
      this.refreshCoreMoney();
      this.toast(`已强化「${def.name}」至 Lv.${res.level}`, 'gold');
      this.render();
    } else if (res.reason === 'funds') {
      this.audio.ui('locked');
      this.toast(`还差 ${formatNumber(res.short)} 枚星币`, 'warn');
    } else if (res.reason === 'max') {
      this.toast('该道具已经满级', 'warn');
    }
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
      const fmtSec = (v) => `${(+v.toFixed(2)).toFixed(2).replace(/\.?0+$/, '')} 秒`;
      const powerVal = (id) => {
        if (id === 'magnet') return fmtSec(12 + eff.magnetBonus);
        if (id === 'shoes') return fmtSec(10 + eff.shoesBonus);
        if (id === 'double') return fmtSec(14 + eff.doubleBonus);
        if (id === 'jet') return fmtSec(9.6 + eff.jetBonus);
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
        <div class="mod-upgrade-head"><small>道具强化 · ITEM UPGRADES</small><span>用星币永久升级 5 种局内道具（Lv.1–${UPGRADE_MAX_LEVEL}，越往后越贵），效果与角色 / 滑板 / 飞行器加成叠加</span></div>
        <div class="mod-upgrade-grid">
          ${UPGRADES.map((u) => {
            const lv = this.store.getUpgradeLevel(u.id);
            const cost = this.store.upgradeCost(u.id);
            const cur = +(u.base + (lv - 1) * u.step).toFixed(2);
            const next = +(u.base + lv * u.step).toFixed(2);
            const pips = Array.from({ length: UPGRADE_MAX_LEVEL }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('');
            return `
              <div class="mod-upgrade-card ${cost == null ? 'maxed' : ''}" style="--up:${u.color}">
                <div class="mod-upgrade-top"><small>${esc(u.en)}</small><b>Lv.${lv} / ${UPGRADE_MAX_LEVEL}</b></div>
                <strong>${esc(u.name)}</strong>
                <div class="mod-upgrade-pips">${pips}</div>
                <p>当前 <b>${cur}${u.unit}</b>${cost != null ? ` · 下一级 <b>${next}${u.unit}</b>` : ' · 已满级'}</p>
                <span class="mod-upgrade-desc">${esc(u.desc)}</span>
                <button type="button" class="mod-upgrade-btn" data-mod-action="upgrade-item" data-id="${u.id}" ${cost == null ? 'disabled' : ''}>${cost == null ? '已满级' : `强化 · ${formatNumber(cost)} 星币`}</button>
              </div>`;
          }).join('')}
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
    const nick = esc(this.nickDraft || this.store.getNickname());
    const cand = this.store.getDisplayName();
    const nickError = this.nickError ? `<div class="mod-nick-error" role="alert">${esc(this.nickError)}</div>` : '';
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
    const recoverCode = esc(this.store.meta.recoverCode || '');
    const recoverRow = this.recoverOpen
      ? `<div class="mod-recover-row">
           <input id="mod-recover-code" maxlength="8" value="${esc(this.recoverDraft || '')}" placeholder="输入存档恢复码（4–8 位数字）" autocomplete="off" spellcheck="false" inputmode="numeric">
           <button type="button" data-mod-action="recover-save" ${this._recoverBusy ? 'disabled' : ''}>${this._recoverBusy ? '找回中…' : '找回进度'}</button>
           ${this.recoverError ? `<div class="mod-nick-error" role="alert">${esc(this.recoverError)}</div>` : ''}
         </div>`
      : '';
    const editRow = this.recoverEditOpen
      ? `<div class="mod-recover-row">
           <input id="mod-recover-new" maxlength="8" value="${esc(this.recoverEditDraft || '')}" placeholder="设置新的恢复码（4–8 位数字，自己记得住）" autocomplete="off" spellcheck="false" inputmode="numeric">
           <button type="button" data-mod-action="recover-save-code" ${this._recoverEditBusy ? 'disabled' : ''}>${this._recoverEditBusy ? '保存中…' : '保存恢复码'}</button>
           ${this.recoverEditError ? `<div class="mod-nick-error" role="alert">${esc(this.recoverEditError)}</div>` : ''}
         </div>`
      : '';
    const editBtn = chosen
      ? `<button type="button" class="mod-ghost-btn" data-mod-action="recover-edit">${this.recoverEditOpen ? '收起' : '自定义'}</button>${editRow}`
      : '';
    const saveCardBtn = recoverCode
      ? `<button type="button" class="mod-ghost-btn" data-mod-action="recover-card">${ICONS.save}保存存档卡</button>`
      : '';
    const recoverBlock = `<div class="mod-recover"><span class="mod-recover-code">存档恢复码 <b>${recoverCode || '------'}</b><em>换浏览器 / 设备时凭它找回全部进度与成绩</em></span>
         ${saveCardBtn}
         <button type="button" class="mod-ghost-btn" data-mod-action="recover-toggle">${this.recoverOpen ? '收起' : '↩ 用存档码找回进度'}</button>${recoverRow}${editBtn}</div>`;
    const nickBlock = chosen
      ? `<div class="mod-nick-row"><span class="mod-nick-name">榜单昵称 <b>${esc(this.store.getDisplayName())}</b></span>
           <label class="mod-nick"><input id="mod-nickname" maxlength="12" value="${nick}" placeholder="改个名字" autocomplete="off" spellcheck="false"><button type="button" data-mod-action="save-nick">改昵称</button></label>${nickError}</div>${recoverBlock}`
      : `<div class="mod-name-onboard">
           <div><small>FIRST TIME ON BOARD</small><b>先给自己起个名字</b><p>取一个 1–12 字的夜跑昵称（全服唯一，不能与其他玩家重复，忽略大小写与空格）；全服玩家都会在榜上看到你，之后可随时修改。当前默认显示为「${esc(cand)}」。</p></div>
           <label class="mod-nick"><input id="mod-nickname" maxlength="12" value="${nick}" placeholder="输入你的夜跑昵称" autocomplete="off" spellcheck="false"><button type="button" data-mod-action="save-nick">就叫这个</button></label>${nickError}
         </div>${recoverBlock}`;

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
