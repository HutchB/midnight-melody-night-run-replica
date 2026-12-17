// v2 extension bootstrap. Runs after the golden bundle exposes window.__MM.
import { CHARACTER_BY_ID, EGG_TYPES } from './content.js';
import { ModStore } from './store.js';
import { ModAudio } from './audio.js';
import { ThemeManager } from './themes.js';
import { GameplayExtension } from './gameplay.js';
import { FxOverlay } from './fx.js';
import { ModUI } from './ui.js';

async function boot() {
  const mm = window.__MM;
  if (!mm || mm.version < 2) {
    console.warn('[mod] runtime bridge missing; v2 layer skipped.');
    return;
  }

  const store = new ModStore();
  const audio = new ModAudio(mm, store);
  const themes = new ThemeManager(mm, store);
  const hooks = {
    onCue(event, data, run) {
      audio.cue(event, data, run);
    },
    onEgg(egg, bonus, type, run) {
      const char = gameplay.activeChar();
      const total = Math.round(bonus * (char.id === 'chacha' ? 1.5 : 1));
      ui.toast(`拾到「${type.name}」 · 彩蛋 +${total} 星币${char.id === 'chacha' ? '（茶茶 ×1.5）' : ''}`, 'gold');
      fx.burst(egg.type, type.name);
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
    onRunFinished(summary) {
      // Leaderboard is already recorded; refresh if the overlay is open.
      if (ui?.view === 'leaderboard') ui.render();
      void summary;
    },
  };

  const gameplay = new GameplayExtension(mm, store, audio, hooks);
  const fx = new FxOverlay(mm, store, gameplay, themes);
  const ui = new ModUI(mm, store, gameplay, audio, themes, fx);

  // Apply saved theme immediately, then wait for the roster rigs.
  themes.apply(store.getTheme(), { silent: true });
  await gameplay.init();
  store.setCharacter(gameplay.activeId);
  document.documentElement.dataset.modReady = 'true';
  window.__MOD = { store, audio, themes, gameplay, fx, ui, mm, EGG_TYPES, CHARACTER_BY_ID };
}

boot().catch((err) => {
  console.error('[mod] init failed', err);
  document.documentElement.dataset.modReady = 'error';
});
