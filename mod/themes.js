// Atmosphere packs: tweaks the existing scene lights/fog/bloom and lets the
// FX overlay add rain, fireworks or sky lanterns. No geometry is replaced, so
// the classic theme stays exactly the golden look.

import { CLASSIC_ENV, DEFAULT_THEME, THEMES, THEME_BY_ID } from './content.js';

export class ThemeManager {
  constructor(mm, store, hooks = {}) {
    this.mm = mm;
    this.store = store;
    this.hooks = hooks;
    this.current = DEFAULT_THEME;
  }

  apply(id, { silent = false } = {}) {
    const theme = THEME_BY_ID[id] || THEME_BY_ID[DEFAULT_THEME];
    this.current = theme.id;
    this.store.setTheme(theme.id);
    this.applyEnv(theme.env || CLASSIC_ENV);
    document.documentElement.dataset.modTheme = theme.id;
    document.body.dataset.modTheme = theme.id;
    window.dispatchEvent(new CustomEvent('mm-theme-change', { detail: { id: theme.id } }));
    if (!silent) this.hooks.onThemeChanged?.(theme);
    return theme;
  }

  applyEnv(env) {
    const v = this.mm?.view;
    if (!v) return;
    try {
      if (v.scene?.fog) {
        v.scene.fog.color.set(env.fogColor);
        v.scene.fog.density = env.fogDensity;
      }
      if (v.renderer) v.renderer.toneMappingExposure = env.exposure;
      if (v.bloom) {
        v.bloom.strength = env.bloomStrength;
        v.bloom.radius = env.bloomRadius;
        v.bloom.threshold = env.bloomThreshold;
      }
      if (v.key) {
        v.key.color.set(env.keyColor);
        v.key.intensity = env.keyIntensity;
      }
      if (v.neon) {
        v.neon.color.set(env.neonColor);
        v.neon.intensity = env.neonIntensity;
      }
    } catch (err) {
      console.warn('[mod] theme apply failed', err);
    }
  }

  currentTheme() {
    return THEME_BY_ID[this.current] || THEME_BY_ID[DEFAULT_THEME];
  }

  static list() {
    return THEMES;
  }
}
