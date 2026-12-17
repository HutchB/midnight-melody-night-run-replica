// Data-driven content for the v2 extension layer.
// Character roster, atmosphere packs and collectible eggs live here so the
// runtime hooks stay small and content can be edited without touching core.

export const META_KEY = 'hk.midnight-melody.meta.v2';
export const BOARD_KEY = 'hk.midnight-melody.leaderboard.v2';
export const CORE_SAVE_KEY = 'hk.midnight-melody.save.v1';

export const CHARACTERS = [
  {
    id: 'melody',
    name: '大王 Melody',
    en: 'MIDNIGHT MELODY',
    role: '均衡 · 花意',
    tagline: '蓝玫瑰在手，洋紫荆更值钱',
    passiveTitle: '花意',
    passiveText: '每朵洋紫荆结算 +20 星币（原 15 + 角色 5）。',
    passiveShort: '洋紫荆 +5 星币/朵',
    sfxTitle: '钢琴 · 玻璃风铃 · 玫瑰',
    sfxText: '金币清亮和弦、起跑钟声与蓝玫瑰提示音。',
    boardNote: '默认滑板 / 衣橱可换「可可晚風」「藍調玫瑰」',
    avatar: 'mod/assets/avatar-melody.webp',
    rigIndex: null,
    glb: null,
    expr: 1,
    sfx: 'melody',
    trail: 'rose',
    accent: '#ff6fae',
    theme: { cyan: '#5cf7ff', gold: '#ffdd70', magenta: '#fc6caa' },
    color: '#ff6fae',
  },
  {
    id: 'moonwing',
    name: '月白',
    en: 'MOONWING',
    role: '飞行 · 驭风',
    tagline: '月光精灵，乘风多滑翔 1.8 秒',
    passiveTitle: '驭风',
    passiveText: '喷气背包 / 守宫坐骑飞行 +1.8 秒；高空星币吸附范围 +25%。',
    passiveShort: '飞行 +1.8s · 空中吸币',
    sfxTitle: '木琴 · 云铃 · 空灵滑音',
    sfxText: '金币如风铃叠响，起跳与滑板带月光滑音。',
    boardNote: '专属「月白羽翼」尾焰与冰蓝 HUD；滑板工房仍可自由换板',
    avatar: 'mod/assets/avatar-moonwing.webp',
    rigIndex: 2,
    glb: 'assets/char-moonwing.glb',
    expr: 0,
    sfx: 'moonwing',
    trail: 'moon',
    accent: '#8fe7ff',
    theme: { cyan: '#9fe8ff', gold: '#e8f7ff', magenta: '#7d8cff' },
    color: '#8fe7ff',
  },
  {
    id: 'wonton',
    name: '丸仔',
    en: 'WONTON',
    role: '生存 · 铁壁',
    tagline: '车长的铁壁，滑板护盾 22 秒',
    passiveTitle: '铁壁',
    passiveText: '悬浮滑板护盾 22 秒（+4 秒），破板/自然结束冷却缩短 2 秒。',
    passiveShort: '护盾 +4s · 冷却 −2s',
    sfxTitle: '鼓点 · 铁轨 · 木鱼',
    sfxText: '金币是木鱼与铜锣，滑板起飞带低沉鼓点。',
    boardNote: '专属「蒸笼号」蒸汽尾焰与暖橙 HUD',
    avatar: 'mod/assets/avatar-wonton.webp',
    rigIndex: 3,
    glb: 'assets/char-wonton.glb',
    expr: 1,
    sfx: 'wonton',
    trail: 'steam',
    accent: '#ff9a57',
    theme: { cyan: '#ffb35c', gold: '#ffd36b', magenta: '#ff6b5c' },
    color: '#ff9a57',
  },
  {
    id: 'chacha',
    name: '茶茶',
    en: 'CHACHA',
    role: '经济 · 茶记',
    tagline: '茶记小富婆，星币与宝箱都多一点',
    passiveTitle: '茶记小富婆',
    passiveText: '每拾 10 枚星币多得 1 枚；宝箱金币 +15%；每局多一杯彩蛋饮料。',
    passiveShort: '金币 +10% · 宝箱 +15%',
    sfxTitle: '拨弦 · 杯碟 · 收银铃',
    sfxText: '金币像碰杯，起跑有收银机与汽水声。',
    boardNote: '专属「奶茶波波」柠檬茶拖尾与奶油绿 HUD',
    avatar: 'mod/assets/avatar-chacha.webp',
    rigIndex: 4,
    glb: 'assets/char-chacha.glb',
    expr: 0,
    sfx: 'chacha',
    trail: 'tea',
    accent: '#c9e56b',
    theme: { cyan: '#ffe9a6', gold: '#ffd76a', magenta: '#a6e07a' },
    color: '#c9e56b',
  },
];

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
export const DEFAULT_CHARACTER = 'melody';

export const CLASSIC_ENV = {
  fogColor: '#2a3946',
  fogDensity: 0.0151,
  exposure: 0.93,
  bloomStrength: 0.223,
  bloomRadius: 0.434,
  bloomThreshold: 1.147,
  keyColor: '#ffdfc5',
  keyIntensity: 2.57,
  neonColor: '#ff8b78',
  neonIntensity: 5.8,
};

export const THEMES = [
  {
    id: 'classic',
    name: '经典霓虹',
    en: 'NEON CLASSIC',
    desc: '原版旺角、庙街与维港夜色，最熟悉的霓虹雨夜。',
    swatch: ['#5cf7ff', '#ffdd70', '#fc6caa'],
    tags: ['标准', '雨夜', '维港烟花'],
    env: CLASSIC_ENV,
    overlay: null,
  },
  {
    id: 'storm',
    name: '暴雨夜',
    en: 'STORM NIGHT',
    desc: '更浓的冷雾、更深的街影和斜织雨幕，速度感更狠。',
    swatch: ['#7fd7ff', '#b8d7ee', '#33405f'],
    tags: ['冷雾', '暴雨', '低曝光'],
    env: {
      ...CLASSIC_ENV,
      fogColor: '#1b2b38',
      fogDensity: 0.026,
      exposure: 0.84,
      bloomStrength: 0.18,
      bloomRadius: 0.46,
      bloomThreshold: 1.18,
      keyColor: '#cfe3f2',
      keyIntensity: 1.95,
      neonColor: '#7fd7ff',
      neonIntensity: 6.4,
    },
    overlay: 'rain',
  },
  {
    id: 'fireworks',
    name: '跨年烟花',
    en: 'NEW YEAR FIREWORKS',
    desc: '紫粉夜空、更亮的霓虹与整点烟花，像跑进倒数现场。',
    swatch: ['#ff7ac8', '#ffd36b', '#7f6cff'],
    tags: ['紫粉', '烟花', '高辉光'],
    env: {
      ...CLASSIC_ENV,
      fogColor: '#33204f',
      fogDensity: 0.0118,
      exposure: 1.01,
      bloomStrength: 0.29,
      bloomRadius: 0.48,
      bloomThreshold: 1.06,
      keyColor: '#ffd9e8',
      keyIntensity: 2.65,
      neonColor: '#ff7ac8',
      neonIntensity: 7.0,
    },
    overlay: 'fireworks',
  },
  {
    id: 'lantern',
    name: '中秋灯夜',
    en: 'LANTERN NIGHT',
    desc: '琥珀色暖灯、上升的孔明灯与桂花金粉，温柔又热闹。',
    swatch: ['#ffb357', '#ffe6a8', '#c94f6d'],
    tags: ['暖金', '灯笼', '孔明灯'],
    env: {
      ...CLASSIC_ENV,
      fogColor: '#3a2634',
      fogDensity: 0.0185,
      exposure: 0.98,
      bloomStrength: 0.265,
      bloomRadius: 0.45,
      bloomThreshold: 1.11,
      keyColor: '#ffc27a',
      keyIntensity: 2.8,
      neonColor: '#ffb357',
      neonIntensity: 6.6,
    },
    overlay: 'lantern',
  },
];

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));
export const DEFAULT_THEME = 'classic';

export const EGG_TYPES = {
  lemon: { id: 'lemon', name: '柠檬茶', en: 'LEMON TEA', coins: 12, color: '#ffe45c', glow: '#fff6a8', text: '#5b4300' },
  latte: { id: 'latte', name: '零卡拿铁', en: 'ZERO LATTE', coins: 24, color: '#ead7c3', glow: '#fff1d9', text: '#4d3321' },
};

// Deterministic weekly "legend" benchmarks for the local leaderboard.
export const RIVALS = [
  { name: '旺角小巴', character: 'wonton', score: 26840, meters: 1128, title: '夜班车神' },
  { name: '庙街玫瑰', character: 'melody', score: 22470, meters: 986, title: '蓝玫瑰收藏家' },
  { name: '月白观察员', character: 'moonwing', score: 19920, meters: 902, title: '云上散步' },
  { name: '半糖茶茶', character: 'chacha', score: 17650, meters: 815, title: '少冰走甜' },
  { name: '叮叮120', character: 'wonton', score: 15110, meters: 702, title: '上环方向' },
  { name: '花墟阿姐', character: 'melody', score: 12360, meters: 604, title: '今日有花' },
  { name: '维港夜风', character: 'moonwing', score: 9880, meters: 512, title: '追风筝的人' },
  { name: '零卡拿铁', character: 'chacha', score: 7640, meters: 418, title: '走冰零卡' },
  { name: '旺角天桥', character: 'melody', score: 5320, meters: 326, title: '桥上等人' },
  { name: '庙街花灯', character: 'moonwing', score: 3180, meters: 238, title: '灯下看鱼' },
  { name: '新手大王', character: 'melody', score: 1460, meters: 142, title: '第一次夜跑' },
  { name: '饺子车长', character: 'wonton', score: 820, meters: 96, title: '别跑！' },
];

// Small deterministic RNG for seasonal benchmark jitter and egg placement.
export function seededRandom(seed) {
  let t = seed | 0;
  return () => {
    t = (Math.imul(t, 1664525) + 1013904223) | 0;
    return (t >>> 0) / 4294967296;
  };
}

export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function isoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function todayKey(date = new Date()) {
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
}

export function formatNumber(n) {
  return Math.floor(n || 0).toLocaleString('en-US');
}
