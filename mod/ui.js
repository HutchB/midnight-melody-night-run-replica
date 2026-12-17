// v2 UI: menu launcher, character roster, atmosphere themes and leaderboard.
// All overlays live outside #ui so the original page stack stays untouched.

import {
  CHARACTERS,
  CHARACTER_BY_ID,
  EGG_TYPES,
  THEMES,
  THEME_BY_ID,
  formatNumber,
} from './content.js';

const ICONS = {
  characters:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2c.5-3.4 3-5.2 6.5-5.2s6 1.8 6.5 5.2"/><path d="M4.6 5.7c0-.8.6-1.4 1.4-1.4M19.4 5.7c0-.8-.6-1.4-1.4-1.4" stroke-width="1.7"/></svg>',
  themes:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.5 2.6 1.9 4 4.5 4.5-2.6.5-4 1.9-4.5 4.5-.5-2.6-1.9-4-4.5-4.5C10.1 7 11.5 5.6 12 3Z"/><path d="M18.4 13.2c.3 1.5 1.1 2.3 2.6 2.6-1.5.3-2.3 1.1-2.6 2.6-.3-1.5-1.1-2.3-2.6-2.6 1.5-.3 2.3-1.1 2.6-2.6Z"/><path d="M5.6 13.6c.3 1.5 1.1 2.3 2.6 2.6-1.5.3-2.3 1.1-2.6 2.6-.3-1.5-1.1-2.3-2.6-2.6 1.5-.3 2.3-1.1 2.6-2.6Z"/></svg>',
  board:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 4.8c-5.6-.8-10.6 1-13.4 4.4-2.3 2.8-2 5.6-.7 7.4 1.9 2.7 5.8 2.9 8.9.8 3.8-2.6 5.4-7.5 5.2-12.6Z"/><path d="M5.2 20.2c2.2-3.2 5.1-5.6 8.9-7.3"/><circle cx="14.3" cy="9.5" r="1.25" fill="currentColor" stroke="none"/><circle cx="16.7" cy="8.6" r=".8" fill="currentColor" stroke="none"/></svg>',
  leaderboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v4.5c0 3-1.6 5.3-4 5.3s-4-2.3-4-5.3V4Z"/><path d="M8 6H4.5v1.4C4.5 9.5 6 11 8.5 11M16 6h3.5v1.4c0 2.1-1.5 3.6-4 3.6M12 13.8V18M8.5 20h7M9.5 18h5"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"><path d="M5.8 5.8l12.4 12.4m0-12.4L5.8 18.2"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5L19.5 6.5"/></svg>',
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export class ModUI {
  constructor(mm, store, gameplay, audio, themes, fx) {
    this.mm = mm;
    this.store = store;
    this.gameplay = gameplay;
    this.audio = audio;
    this.themes = themes;
    this.fx = fx;
    this.view = null;
    this.scope = 'week';
    this.charFilter = null;
    this.root = document.createElement('div');
    this.root.id = 'mod-root';
    this.root.innerHTML = `
      <div id="mod-fab" class="mod-fab" aria-label="夜跑俱乐部">
        <button type="button" class="mod-fab-btn" data-mod-open="characters" aria-label="角色" title="角色">${ICONS.characters}<span>角色</span></button>
        <button type="button" class="mod-fab-btn" data-mod-open="themes" aria-label="主题" title="场景主题">${ICONS.themes}<span>主题</span></button>
        <button type="button" class="mod-fab-btn" data-mod-open="leaderboard" aria-label="排行榜" title="排行榜">${ICONS.leaderboard}<span>排行</span></button>
      </div>
      <button type="button" id="mod-char-badge" class="mod-clickable" aria-label="当前角色，点击切换"></button>
      <div id="mod-toasts" aria-live="polite"></div>
      <div id="mod-overlay" hidden></div>
    `;
    document.body.appendChild(this.root);
    this.fab = this.root.querySelector('#mod-fab');
    this.badge = this.root.querySelector('#mod-char-badge');
    this.overlay = this.root.querySelector('#mod-overlay');
    this.toasts = this.root.querySelector('#mod-toasts');
    this.bind();
    this.syncPage();
    this._timer = setInterval(() => this.syncPage(), 120);
    this._observer = new MutationObserver(() => this.syncResultNote());
    this._observer.observe(this.mm.ui.root, { childList: true, subtree: true });
  }

  bind() {
    this.root.addEventListener('click', (e) => {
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
      const closer = e.target.closest('[data-mod-close]');
      if (closer) {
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
      } else if (action === 'tab') {
        this.scope = actionEl.dataset.scope || 'week';
        this.charFilter = actionEl.dataset.scope === 'character' ? this.charFilter || this.gameplay.activeId : null;
        this.render();
        this.audio.ui('confirm');
      } else if (action === 'char-filter') {
        this.charFilter = actionEl.dataset.id || null;
        this.render();
        this.audio.ui('confirm');
      } else if (action === 'save-nick') {
        this.saveNickname();
      }
    });
    this.overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.id === 'mod-nickname') {
        e.preventDefault();
        this.saveNickname();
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
        // Keep menu hotkeys (Enter/Space/WASD) from leaking to the game while
        // an overlay is open; form controls still receive the native event.
        if (['Enter', ' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyP', 'KeyZ'].includes(e.key) || ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyP', 'KeyZ', 'Enter'].includes(e.code)) {
          e.stopImmediatePropagation();
        }
      },
      true,
    );
  }

  saveNickname() {
    const input = this.overlay.querySelector('#mod-nickname');
    if (!input) return;
    const name = this.store.setNickname(input.value);
    this.toast(`榜单昵称已改为「${name}」`);
    this.audio.ui('confirm');
    this.render();
  }

  open(view) {
    if (!['characters', 'themes', 'leaderboard'].includes(view)) return;
    if (view === 'leaderboard') {
      this.scope = 'week';
      this.charFilter = null;
    }
    this.view = view;
    this.overlay.hidden = false;
    this.overlay.dataset.view = view;
    this.render();
    this.syncPage();
    this.audio.ui('confirm');
  }

  close() {
    if (!this.view) return;
    this.view = null;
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
    }, 2100);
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
    if (extra.coinExtra) lines.push(`茶记星币 +${extra.coinExtra}`);
    const total = extra.total || 0;
    const div = document.createElement('div');
    div.className = 'mod-result-note';
    div.style.setProperty('--mod-accent', char.accent);
    div.innerHTML = `
      <img src="${char.avatar}" alt="">
      <span><small>本局角色</small><b>${esc(char.name)} · ${esc(char.role)}</b>${lines.length ? `<em>${lines.join(' · ')}</em>` : `<em>${esc(char.passiveShort)}</em>`}</span>
      ${total > 0 ? `<strong>+${formatNumber(total)}<small>星币</small></strong>` : ''}
    `;
    results.appendChild(div);
  }

  selectCharacter(id) {
    if (!CHARACTER_BY_ID[id]) return;
    const char = CHARACTER_BY_ID[id];
    this.gameplay.applyCharacter(id);
    this.audio.ui('confirm');
    this.toast(`已切换角色：${char.name} · ${char.passiveShort}`, 'gold');
    this.fx?.burst('set', char.name);
    this.render();
  }

  selectTheme(id) {
    if (!THEME_BY_ID[id]) return;
    const theme = this.themes.apply(id);
    this.audio.ui('confirm');
    this.toast(`场景主题：${theme.name}`, 'gold');
    this.render();
  }

  // ---- Views -------------------------------------------------------------
  render() {
    if (!this.view) return;
    if (this.view === 'characters') this.overlay.innerHTML = this.charactersHtml();
    else if (this.view === 'themes') this.overlay.innerHTML = this.themesHtml();
    else if (this.view === 'leaderboard') this.overlay.innerHTML = this.leaderboardHtml();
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
      return `
        <button type="button" class="mod-char-card ${current ? 'active' : ''}" data-mod-action="character" data-id="${c.id}" aria-pressed="${current}" style="--card-accent:${c.accent};--c-cyan:${c.theme.cyan};--c-gold:${c.theme.gold};--c-magenta:${c.theme.magenta}">
          <span class="mod-char-art"><img src="${c.avatar}" alt="${esc(c.name)}"><i class="mod-char-glow"></i></span>
          <span class="mod-char-info">
            <span class="mod-char-role"><em>${esc(c.en)}</em><b>${esc(c.role)}</b></span>
            <strong>${esc(c.name)}</strong>
            <span class="mod-char-tag">${esc(c.tagline)}</span>
            <span class="mod-passive"><b>${esc(c.passiveTitle)}</b>${esc(c.passiveShort)}</span>
            <span class="mod-char-meta"><span>${ICONS.board}${esc(c.sfxTitle.split(' · ')[0])}音色</span><span>Lv.${lv} · ${m.runs} 局</span></span>
          </span>
          ${current ? `<span class="mod-char-check">${ICONS.check}使用中</span>` : ''}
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
          <div><small>滑板 / 装饰</small><b>${esc(active.boardNote)}</b><p>专属拖尾、HUD 主色、头像与角色主题；滑板工房与衣橱仍可自由搭配。</p></div>
        </div>
      </div>`;
    return `
      <section class="mod-panel mod-panel-side mod-view-characters" role="dialog" aria-modal="true" aria-label="角色选择">
        ${this.headerHtml('NIGHT RUN CLUB · ROSTER', '夜跑伙伴', 'CHOOSE YOUR RIDER', '每位角色都有不同被动、专属提示音、拖尾与 HUD 主题；选中即切换 3D 造型。')}
        <div class="mod-char-grid">${cards}</div>
        ${detail}
        <div class="mod-foot"><span>双击屏幕也可使用滑板 · 角色熟练度随每局里程成长</span><span>${ICONS.check} 已解锁全部角色</span></div>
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

  leaderboardHtml() {
    const scope = this.scope;
    const charId = scope === 'character' ? this.charFilter : null;
    const rows = this.store.leaderboard(scope === 'character' ? 'week' : scope, charId);
    const best = this.store.personalBest(scope === 'character' ? 'week' : scope, charId);
    const top = rows.slice(0, 24);
    const myRank = best ? rows.find((r) => r.id === best.id)?.rank : null;
    const rankClass = (n) => (n === 1 ? 'gold' : n === 2 ? 'silver' : n === 3 ? 'bronze' : '');
    const rowHtml = (r) => {
      const c = CHARACTER_BY_ID[r.character] || CHARACTER_BY_ID.melody;
      return `
        <div class="mod-rank-row ${r.you ? 'you' : ''}" style="--row-accent:${c.accent}">
          <span class="mod-rank-no ${rankClass(r.rank)}">${r.rank <= 3 ? `<i>${r.rank}</i>` : r.rank}</span>
          <span class="mod-rank-who"><img src="${c.avatar}" alt=""><span><b>${esc(r.name)}</b>${r.you ? '<em>你</em>' : `<em>${esc(r.title || '传说车手')}</em>`}</span></span>
          <span class="mod-rank-char"><i class="mod-dot" style="background:${c.accent}"></i>${esc(c.name)}</span>
          <span class="mod-rank-score"><b>${formatNumber(r.score)}</b><em>${formatNumber(r.meters)} m</em></span>
          <span class="mod-rank-date">${esc(r.date || '')}</span>
        </div>`;
    };
    const tabs = [
      ['week', '本周榜'],
      ['all', '历史总榜'],
      ['character', '角色杯'],
    ]
      .map(([id, name]) => `<button type="button" class="${scope === id ? 'active' : ''}" data-mod-action="tab" data-scope="${id}" aria-pressed="${scope === id}">${name}</button>`)
      .join('');
    const filters =
      scope === 'character'
        ? `<div class="mod-char-filters">${[['', '全部角色'], ...CHARACTERS.map((c) => [c.id, c.name])]
            .map(([id, name]) => `<button type="button" class="${(charId || '') === id ? 'active' : ''}" data-mod-action="char-filter" data-id="${id}" aria-pressed="${(charId || '') === id}">${name}</button>`)
            .join('')}</div>`
        : '';
    const bestHtml = best
      ? `<div class="mod-my-best" style="--row-accent:${(CHARACTER_BY_ID[best.character] || CHARACTER_BY_ID.melody).accent}">
           <div><small>我的最佳 · ${scope === 'character' ? '角色杯' : scope === 'all' ? '历史总榜' : '本周榜'}</small>
             <b>${formatNumber(best.score)}<em>分</em></b><span>${formatNumber(best.meters)} m · ${esc((CHARACTER_BY_ID[best.character] || CHARACTER_BY_ID.melody).name)} · 第 ${myRank || '—'} 名</span></div>
           <button type="button" class="mod-ghost-btn" data-mod-open="characters">换个角色再来</button>
         </div>`
      : `<div class="mod-my-best empty"><div><small>我的最佳</small><b>还没有成绩</b><span>完成一局夜跑后，成绩会自动记入本周榜与角色杯。</span></div><button type="button" class="mod-ghost-btn" data-mod-close>去跑一局</button></div>`;
    const myInTop = best && top.some((r) => r.id === best.id);
    const extraMe = best && !myInTop ? `<div class="mod-rank-sep">···</div>${rowHtml({ ...best, rank: myRank || rows.length + 1 })}` : '';
    return `
      <section class="mod-panel mod-panel-board" role="dialog" aria-modal="true" aria-label="排行榜">
        ${this.headerHtml('NIGHT RUN CLUB · RANKING', '夜跑排行榜', 'MIDNIGHT LEADERBOARD', '本周榜每周一自动刷新；总榜保留历史最佳；角色杯按角色分别排名。')}
        <div class="mod-board-top">
          <div class="mod-tabs" role="tablist">${tabs}</div>
          <label class="mod-nick"><span>榜单昵称</span><input id="mod-nickname" maxlength="12" value="${esc(this.store.getNickname())}" autocomplete="off" spellcheck="false"><button type="button" data-mod-action="save-nick">保存</button></label>
        </div>
        ${filters}
        ${bestHtml}
        <div class="mod-rank-head"><span>名次</span><span>玩家</span><span>角色</span><span>分数 / 里程</span><span>日期</span></div>
        <div class="mod-rank-list">${top.map(rowHtml).join('')}${extraMe}</div>
        <div class="mod-foot"><span>含本地传说车手基准成绩，与你的真实成绩同榜排序；所有数据仅保存在此浏览器。</span><span>本周 ${esc(this.store.weekKey)}</span></div>
      </section>`;
  }
}
