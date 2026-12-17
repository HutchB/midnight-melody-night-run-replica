// Development / QA entry (qa.html only). Production uses the merged bundle
// built by scripts/build-secure.mjs, which has no window.__MM global.
import { bootMod } from './app.js';

const mm = window.__MM;
bootMod(mm, { debug: true }).catch((err) => {
  console.error('[mod] init failed', err);
  document.documentElement.dataset.modReady = 'error';
});
