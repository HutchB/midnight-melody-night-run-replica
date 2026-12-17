// v2.1 extension entry. Called by the dev entry (mod/main.js) with
// window.__MM, or by the merged production build with a private in-scope
// bridge object (no window.__MM / window.__MOD globals in production).
import { CHARACTER_BY_ID, DIFFICULTY_TIERS, EGG_TYPES } from './content.js';
import { ModStore } from './store.js';
import { ModAudio } from './audio.js';
import { ThemeManager } from './themes.js';
import { LeaderboardClient } from './online.js';
import { GameplayExtension } from './gameplay.js';
import { FxOverlay } from './fx.js';
import { ModUI } from './ui.js';
import { SaveSync, PresenceClient } from './sync.js';
import { PkController } from './pk.js';

export async function bootMod(mm, { debug = false } = {}) {
  if (!mm || mm.version < 2) {
    throw new Error('runtime bridge missing');
  }

  const store = new ModStore(mm);
  const audio = new ModAudio(mm, store);
  const themes = new ThemeManager(mm, store);
  const online = new LeaderboardClient(store);
  const sync = new SaveSync(mm, store, online);
  try {
    if (await sync.hydrate()) {
      window.location.reload();
      return null;
    }
  } catch {
    /* offline: keep local cache */
  }
  let ui = null;
  let gameplay = null;
  let fx = null;
  let pk = null;
  let presence = null;

  const hooks = {
    onCue(event, data, run) {
      audio.cue(event, data, run);
      if (event === 'go') ui?.speak('start');
      else if (event === 'finish') ui?.speak('finish');
      else if (event === 'board') ui?.speak('board', { priority: 'low' });
    },
    onEgg(egg, bonus, type, run) {
      const char = gameplay.activeChar();
      const mult = gameplay.combined().eggMult || 1;
      const total = Math.round(bonus * mult);
      const extra = char.id === 'chacha' ? '（茶茶 ×1.5）' : char.id === 'tongsu' ? '（糖水 ×1.25）' : '';
      ui.toast(`拾到「${type.name}」 · 彩蛋 +${total} 星币${extra}`, 'gold');
      fx.burst(egg.type, type.name);
      ui?.speak('egg', { priority: 'low' });
      void run;
    },
    onDoubleTapBoard() {
      if (!store.meta.doubleTapHint) {
        store.meta.doubleTapHint = true;
        store.saveMeta();
        ui.toast('双击屏幕 = 使用滑板 · 冷却时会自动排队');
      }
    },
    onCharacterChanged(char) {
      themes.apply(store.getTheme(), { silent: true });
      void char;
    },
    onRigError(id) {
      ui.toast(`角色「${CHARACTER_BY_ID[id]?.name || id}」造型载入失败`, 'warn');
    },
    onEquipmentChanged() {
      if (ui?.view === 'equipment') ui.render();
    },
    onScoreSubmitted(res, summary) {
      if (!store.meta.nicknameChosen) {
        ui.toast('成绩已上全服榜 · 打开「排行」给自己起个名字', 'gold');
      } else if (res?.rankWeek) {
        ui.toast(`成绩已上全服榜 · 本周第 ${res.rankWeek} 名`, 'gold');
      }
      if (ui?.view === 'leaderboard') ui.loadLeaderboard();
      void summary;
    },
    onScoreFailed() {
      // Score is already queued in localStorage by LeaderboardClient.
    },
    onRunFinished(summary) {
      if (ui?.view === 'leaderboard') ui.loadLeaderboard();
      sync.requestPush(300);
      void summary;
    },
    onRunFrame(run) {
      pk?.onPlayFrame(run);
    },
    onDifficultyTier(tier) {
      const info = DIFFICULTY_TIERS[tier];
      if (!info) return;
      const coinPct = Math.round(info.coinMult * 100);
      ui?.toast(`${info.name} · 难度提升 · 积分 ×${info.scoreMult} · 结算星币 +${coinPct}%`, 'gold');
    },
    onPkRunFinished(summary) {
      pk?.onRunFinished(summary);
    },
  };

  gameplay = new GameplayExtension(mm, store, audio, online, hooks);
  fx = new FxOverlay(mm, store, gameplay, themes);
  ui = new ModUI(mm, store, gameplay, audio, themes, fx, online);
  pk = new PkController(mm, store, online, gameplay, audio);
  pk.attachUI(ui);
  pk.captureInvite();
  presence = new PresenceClient(mm, store, online);
  ui.attachServices({ sync, presence, pk });

  themes.apply(store.getTheme(), { silent: true });
  await gameplay.init();
  store.setCharacter(gameplay.activeId);

  sync.start();
  presence.start();

  online
    .flushPending()
    .then(() => {
      if (store.meta.nicknameChosen) return online.submitProfile(store.getNickname());
    })
    .catch(() => {});

  document.documentElement.dataset.modReady = 'true';
  pk.afterBoot();
  if (pk.pendingInviteCode) setTimeout(() => { if (!ui.view) ui.open('pk'); }, 300);
  const handle = { store, audio, themes, online, gameplay, fx, ui, mm, EGG_TYPES, CHARACTER_BY_ID, sync, presence, pk };
  if (debug) window.__MOD = handle;
  return handle;
}
