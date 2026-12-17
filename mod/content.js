// Data-driven content for the v2.1 night-run club.
// Roster (13), skateboards (10), aircraft (10), eggs (4), atmosphere packs (4).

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
    avatar: 'assets/avatar-melody.webp',
    glb: null,
    expr: 1,
    sfx: 'melody',
    trail: 'rose',
    effects: { flowerBonus: 5 },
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
    passiveText: '飞行类道具基础 +1.8 秒；高空星币吸附范围再 +25%。',
    passiveShort: '飞行 +1.8s · 空中吸币 +25%',
    sfxTitle: '木琴 · 云铃 · 空灵滑音',
    sfxText: '金币如风铃叠响，起跳与滑板带月光滑音。',
    boardNote: '月光星屑拖尾与冰蓝 HUD；滑板工房仍可自由换板',
    avatar: 'assets/avatar-moonwing.webp',
    glb: 'assets/char-moonwing.glb',
    expr: 0,
    sfx: 'moonwing',
    trail: 'moon',
    effects: { jetBonus: 1.8, skyMult: 1.25 },
    accent: '#8fe7ff',
    theme: { cyan: '#9fe8ff', gold: '#e8f7ff', magenta: '#7d8cff' },
    color: '#8fe7ff',
  },
  {
    id: 'wonton',
    name: '丸仔',
    en: 'WONTON',
    role: '生存 · 铁壁',
    tagline: '车长的铁壁，滑板更持久',
    passiveTitle: '铁壁',
    passiveText: '悬浮滑板护盾额外 +4 秒；破板/自然结束冷却缩短 2 秒。',
    passiveShort: '护盾 +4s · 冷却 −2s',
    sfxTitle: '鼓点 · 铁轨 · 木鱼',
    sfxText: '金币是木鱼与铜锣，滑板起飞带低沉鼓点。',
    boardNote: '蒸汽尾焰与暖橙 HUD；可叠加任意滑板属性',
    avatar: 'assets/avatar-wonton.webp',
    glb: 'assets/char-wonton.glb',
    expr: 1,
    sfx: 'wonton',
    trail: 'steam',
    effects: { shieldBonus: 4, cooldownDelta: -2 },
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
    passiveText: '每拾 10 枚星币多得 1 枚；宝箱金币 +15%；彩蛋奖励 ×1.5。',
    passiveShort: '金币 +10% · 宝箱 +15% · 彩蛋 ×1.5',
    sfxTitle: '拨弦 · 杯碟 · 收银铃',
    sfxText: '金币像碰杯，起跑有收银机与汽水声。',
    boardNote: '柠檬/茶叶拖尾与奶油绿 HUD',
    avatar: 'assets/avatar-chacha.webp',
    glb: 'assets/char-chacha.glb',
    expr: 0,
    sfx: 'chacha',
    trail: 'tea',
    effects: { coinRate: 10, boxBoostPct: 0.15, eggMult: 1.5 },
    accent: '#c9e56b',
    theme: { cyan: '#ffe9a6', gold: '#ffd76a', magenta: '#a6e07a' },
    color: '#c9e56b',
  },
  {
    id: 'redvan',
    name: '红Van',
    en: 'RED VAN',
    role: '冲刺 · 双倍',
    tagline: '红 Van 一脚油门，双倍时间更久',
    passiveTitle: '地板油',
    passiveText: '双倍积分道具时长额外 +4 秒。',
    passiveShort: '双倍积分 +4s',
    sfxTitle: '电子拨弦 · 引擎低鸣',
    sfxText: '金币像加速换挡，滑板起飞有引擎轰鸣。',
    boardNote: '疾风速度线拖尾与红黄 HUD',
    avatar: 'assets/avatar-redvan.webp',
    glb: 'assets/char-redvan.glb',
    expr: 1,
    sfx: 'redvan',
    trail: 'speed',
    effects: { doubleBonus: 4 },
    accent: '#ffcb45',
    theme: { cyan: '#ffd45c', gold: '#fff1c2', magenta: '#ff4f5e' },
    color: '#ffcb45',
  },
  {
    id: 'star',
    name: '星仔',
    en: 'STAR CHASER',
    role: '收集 · 磁铁',
    tagline: '把整条街的星币都吸过来',
    passiveTitle: '引力星',
    passiveText: '磁铁道具时长额外 +3 秒；飞行器高空吸附范围再 +15%。',
    passiveShort: '磁铁 +3s · 空中吸附 +15%',
    sfxTitle: '玻璃铃 · 星河回响',
    sfxText: '金币是上行琶音，起跳像流星划过。',
    boardNote: '星河光点拖尾与紫青 HUD',
    avatar: 'assets/avatar-star.webp',
    glb: 'assets/char-star.glb',
    expr: 0,
    sfx: 'star',
    trail: 'galaxy',
    effects: { magnetBonus: 3, skyMult: 1.15 },
    accent: '#c2a4ff',
    theme: { cyan: '#c2a4ff', gold: '#e9e1ff', magenta: '#5ce1ff' },
    color: '#c2a4ff',
  },
  {
    id: 'eggtart',
    name: '蛋挞',
    en: 'EGG TART',
    role: '烘焙 · 宝箱',
    tagline: '酥皮宝箱，开出来的星币更多',
    passiveTitle: '酥皮福利',
    passiveText: '神秘宝箱结算金币额外 +20%。',
    passiveShort: '宝箱金币 +20%',
    sfxTitle: '木琴 · 烤箱叮声',
    sfxText: '金币像蛋挞出炉的叮声，温暖酥脆。',
    boardNote: '金酥碎屑拖尾与焦糖金 HUD',
    avatar: 'assets/avatar-eggtart.webp',
    glb: 'assets/char-eggtart.glb',
    expr: 1,
    sfx: 'eggtart',
    trail: 'crumb',
    effects: { boxBoostPct: 0.2 },
    accent: '#ffbf62',
    theme: { cyan: '#ffcf7a', gold: '#ffeab0', magenta: '#f59b4a' },
    color: '#ffbf62',
  },
  {
    id: 'dingding',
    name: '叮叮',
    en: 'DING DING',
    role: '生存 · 稳健',
    tagline: '叮叮车长，稳稳到站',
    passiveTitle: '准点到站',
    passiveText: '踉跄时间缩短 35%；滑板冷却额外缩短 1 秒。',
    passiveShort: '踉跄 −35% · 冷却 −1s',
    sfxTitle: '铜铃 · 铁轨回响',
    sfxText: '金币是清脆车铃，滑板起飞像电车出站。',
    boardNote: '水波涟漪拖尾与电车青 HUD',
    avatar: 'assets/avatar-dingding.webp',
    glb: 'assets/char-dingding.glb',
    expr: 1,
    sfx: 'dingding',
    trail: 'wave',
    effects: { stumbleGuard: 0.65, cooldownDelta: -1 },
    accent: '#6fe3d2',
    theme: { cyan: '#8ff2e4', gold: '#e8fff9', magenta: '#3fc4b0' },
    color: '#6fe3d2',
  },
  {
    id: 'tongsu',
    name: '糖水',
    en: 'TONG SUI',
    role: '彩蛋 · 甜品',
    tagline: '夜糖水铺，彩蛋饮料多一碗',
    passiveTitle: '糖水自由',
    passiveText: '每局额外多一杯彩蛋饮料，彩蛋奖励 +25%。',
    passiveShort: '彩蛋 +1 杯 · 奖励 +25%',
    sfxTitle: '钢片琴 · 糖水勺',
    sfxText: '金币像糖水冒泡，提示音清甜柔软。',
    boardNote: '糖霜花瓣拖尾与莓紫 HUD',
    avatar: 'assets/avatar-tongsu.webp',
    glb: 'assets/char-tongsu.glb',
    expr: 0,
    sfx: 'tongsu',
    trail: 'sweet',
    effects: { extraEgg: 1, eggMult: 1.25 },
    accent: '#ff9ad5',
    theme: { cyan: '#ffb3e2', gold: '#fff0fa', magenta: '#a88bff' },
    color: '#ff9ad5',
  },
  {
    id: 'nightingale',
    name: '夜莺',
    en: 'NIGHTINGALE',
    role: '节拍 · 精准',
    tagline: '踩准每一个正拍与擦身',
    passiveTitle: '夜莺和声',
    passiveText: '每次正拍 / 擦身额外 +10 分（受双倍积分倍率影响）。',
    passiveShort: '正拍/擦身 +10 分',
    sfxTitle: '夜莺啼鸣 · 拨弦',
    sfxText: '金币像鸟鸣转音，完美动作有清亮和声。',
    boardNote: '音符光点拖尾与青柠粉 HUD',
    avatar: 'assets/avatar-nightingale.webp',
    glb: 'assets/char-nightingale.glb',
    expr: 0,
    sfx: 'nightingale',
    trail: 'note',
    effects: { beatBonus: 10 },
    accent: '#b8f36b',
    theme: { cyan: '#c8ff8a', gold: '#f6ffd9', magenta: '#ff7fc4' },
    color: '#b8f36b',
  },
  {
    id: 'doubao',
    name: '豆包',
    en: 'DOUBAO',
    role: '辅助 · 贴心',
    tagline: '贴心小助手，一出门就有磁铁拿',
    passiveTitle: '贴心外送',
    passiveText: '开局自动获得 14 秒磁铁（基础 12s + 角色 2s）；每拾取 15 枚星币额外 +1。',
    passiveShort: '开场磁铁 14s · 每 15 币 +1',
    sfxTitle: '风铃 · 软萌提示音',
    sfxText: '金币像清脆风铃，起跑与滑板带温柔提示音。',
    boardNote: '樱粉花瓣拖尾与暖红 HUD',
    avatar: 'assets/avatar-doubao.webp',
    glb: 'assets/char-doubao.glb',
    custom: true,
    expr: 1,
    sfx: 'doubao',
    trail: 'petal',
    effects: { magnetBonus: 2, coinRate: 15, startMagnet: 1 },
    accent: '#ff7d78',
    theme: { cyan: '#ff9a8f', gold: '#ffe0b8', magenta: '#ff5f6d' },
    color: '#ff7d78',
  },
  {
    id: 'dounailong',
    name: '豆奶',
    en: 'DOUNAI',
    role: '生存 · 吃货',
    tagline: '白饭能量满格，护盾更持久',
    passiveTitle: '干饭护盾',
    passiveText: '悬浮滑板护盾额外 +3 秒；每吃一杯彩蛋饮料，额外展开 2 秒白饭护膜。',
    passiveShort: '护盾 +3s · 彩蛋 +2s 护膜',
    sfxTitle: '木鱼 · 铜锣 · 饱嗝',
    sfxText: '金币像木鱼轻敲，吃到彩蛋有满足的铜锣声。',
    boardNote: '白饭蒸汽尾迹与暖黄 HUD',
    avatar: 'assets/avatar-dounailong.webp',
    glb: 'assets/char-dounailong.glb',
    custom: true,
    expr: 0,
    expression: 'assets/expression-dounailong.webp',
    restMap: { scale: 1.9, offset: [0, 0.416999, 0] },
    sfx: 'dounailong',
    trail: 'steam',
    effects: { shieldBonus: 3, eggShield: 2 },
    accent: '#ffd24a',
    theme: { cyan: '#ffe37a', gold: '#fff3c2', magenta: '#ffb347' },
    color: '#ffd24a',
  },
  {
    id: 'whalegirl',
    name: '鲸鱼娘',
    en: 'WHALE-CHAN',
    role: '飞行 · 摸鱼',
    tagline: '深海鲸吞，飞得久也吸得多',
    passiveTitle: '鲸吞',
    passiveText: '飞行道具时长额外 +1 秒；高空星币吸附范围 +20%；踉跄时间缩短 20%。',
    passiveShort: '飞行 +1s · 空中吸币 +20%',
    sfxTitle: '水泡 · 鲸歌 · 风铃',
    sfxText: '金币像水泡上浮，滑板起飞带清亮鲸歌声。',
    boardNote: '深海气泡尾迹与冰蓝 HUD',
    avatar: 'assets/avatar-whalegirl.webp',
    glb: 'assets/char-whalegirl.glb',
    custom: true,
    expr: 0,
    expression: 'assets/expression-whalegirl.webp',
    restMap: { scale: 1.55, offset: [0, 0.300871, 0.045097] },
    sfx: 'whalegirl',
    trail: 'bubble',
    effects: { jetBonus: 1.0, skyMult: 1.2, stumbleGuard: 0.8 },
    accent: '#73cfff',
    theme: { cyan: '#8fe6ff', gold: '#f2fbff', magenta: '#5c8fff' },
    color: '#73cfff',
  },
];

// ── Character voice lines (standard Mandarin neural voices) ──────────────────
// 65 clips live in public assets/voice-<id>-<event>.mp3; generated by
// scripts/generate-voices.py with Microsoft Edge neural voices (no API key,
// standard Mandarin — no dialect). Events: start / finish / board / egg / poke.
export const CHARACTER_VOICES = {
  melody: {
    title: '温暖主持女声',
    start: { text: '我是今晚的领跑，大王 Melody，跟我一起出发吧！', src: 'assets/voice-melody-start.mp3' },
    finish: { text: '今晚跑得真痛快，下一场，我们继续发光！', src: 'assets/voice-melody-finish.mp3' },
    board: { text: '滑板护盾开启，放心往前冲！', src: 'assets/voice-melody-board.mp3' },
    egg: { text: '哇，彩蛋被你发现了，运气真好！', src: 'assets/voice-melody-egg.mp3' },
    poke: { text: '别眨眼，今晚的星光都为你亮着。', src: 'assets/voice-melody-poke.mp3' },
  },
  moonwing: {
    title: '清柔月光女声',
    start: { text: '月白，出发。今晚的风，刚刚好。', src: 'assets/voice-moonwing-start.mp3' },
    finish: { text: '今晚就到这里，月光会记得你。', src: 'assets/voice-moonwing-finish.mp3' },
    board: { text: '月光护盾，为你挡下所有风雨。', src: 'assets/voice-moonwing-board.mp3' },
    egg: { text: '小彩蛋，是月亮送给你的礼物。', src: 'assets/voice-moonwing-egg.mp3' },
    poke: { text: '抬头看看，今晚的月色真美。', src: 'assets/voice-moonwing-poke.mp3' },
  },
  wonton: {
    title: '元气少年音',
    start: { text: '丸仔出发！吃饱喝足，今晚跑得更快！', src: 'assets/voice-wonton-start.mp3' },
    finish: { text: '跑完啦，走，请你吃一碗鱼蛋粉！', src: 'assets/voice-wonton-finish.mp3' },
    board: { text: '铁壁护盾上线，稳稳冲过去！', src: 'assets/voice-wonton-board.mp3' },
    egg: { text: '哈哈，加餐彩蛋到手！', src: 'assets/voice-wonton-egg.mp3' },
    poke: { text: '要不要来一碗热腾腾的鱼蛋粉？', src: 'assets/voice-wonton-poke.mp3' },
  },
  chacha: {
    title: '元气少女音',
    start: { text: '茶茶报到！一杯奶茶，冲线不累！', src: 'assets/voice-chacha-start.mp3' },
    finish: { text: '收工啦，这杯奶茶算我的！', src: 'assets/voice-chacha-finish.mp3' },
    board: { text: '护盾加满，就像奶茶加满料！', src: 'assets/voice-chacha-board.mp3' },
    egg: { text: '彩蛋到手，今天甜度超标啦！', src: 'assets/voice-chacha-egg.mp3' },
    poke: { text: '三分糖还是全糖？我请客！', src: 'assets/voice-chacha-poke.mp3' },
  },
  redvan: {
    title: '沉稳活力男声',
    start: { text: '红Van到站，坐稳扶好，今晚一路狂飙！', src: 'assets/voice-redvan-start.mp3' },
    finish: { text: '到站啦，下车记得来杯冰柠檬茶。', src: 'assets/voice-redvan-finish.mp3' },
    board: { text: '老司机开护盾，稳稳带你飞！', src: 'assets/voice-redvan-board.mp3' },
    egg: { text: '哟，路上还捡到宝了！', src: 'assets/voice-redvan-egg.mp3' },
    poke: { text: '上车吧，系好安全带，我带你飞！', src: 'assets/voice-redvan-poke.mp3' },
  },
  star: {
    title: '清爽少年音',
    start: { text: '星仔上线！今晚和我一起追着星星跑！', src: 'assets/voice-star-start.mp3' },
    finish: { text: '今晚的星星，全都为你闪烁！', src: 'assets/voice-star-finish.mp3' },
    board: { text: '星环护盾启动，冲进星河！', src: 'assets/voice-star-board.mp3' },
    egg: { text: '发现一颗隐藏彩蛋，收进我的星图！', src: 'assets/voice-star-egg.mp3' },
    poke: { text: '透过我的眼镜，能看到你身上的星光哦。', src: 'assets/voice-star-poke.mp3' },
  },
  eggtart: {
    title: '甜脆可爱女声',
    start: { text: '蛋挞出炉啦，热乎乎的，今晚我要跑第一！', src: 'assets/voice-eggtart-start.mp3' },
    finish: { text: '跑完啦，奖励自己一个香喷喷的蛋挞！', src: 'assets/voice-eggtart-finish.mp3' },
    board: { text: '护盾像蛋挞皮一样酥脆又可靠！', src: 'assets/voice-eggtart-board.mp3' },
    egg: { text: '甜甜的彩蛋，和蛋挞最配啦！', src: 'assets/voice-eggtart-egg.mp3' },
    poke: { text: '刚出炉的蛋挞，要不要来一个？', src: 'assets/voice-eggtart-poke.mp3' },
  },
  dingding: {
    title: '温柔电铃女声',
    start: { text: '叮叮，下一站，旺角。请坐稳，出发。', src: 'assets/voice-dingding-start.mp3' },
    finish: { text: '叮叮，终点站到了，请慢走。', src: 'assets/voice-dingding-finish.mp3' },
    board: { text: '叮叮护盾已挂挡，一路平安。', src: 'assets/voice-dingding-board.mp3' },
    egg: { text: '叮咚，彩蛋到站，请查收。', src: 'assets/voice-dingding-egg.mp3' },
    poke: { text: '欢迎乘坐今晚的叮叮夜班车。', src: 'assets/voice-dingding-poke.mp3' },
  },
  tongsu: {
    title: '清甜糖水女声',
    start: { text: '糖水煮好啦，慢慢地跑，甜甜蜜蜜过今晚。', src: 'assets/voice-tongsu-start.mp3' },
    finish: { text: '跑完啦，来一碗糖水润润喉。', src: 'assets/voice-tongsu-finish.mp3' },
    board: { text: '甜甜的护盾，帮你挡住疲惫。', src: 'assets/voice-tongsu-board.mp3' },
    egg: { text: '哎呀，捡到一颗甜滋滋的彩蛋。', src: 'assets/voice-tongsu-egg.mp3' },
    poke: { text: '今天的糖水是芒果西米露，要尝尝吗？', src: 'assets/voice-tongsu-poke.mp3' },
  },
  nightingale: {
    title: '优雅御姐女声',
    start: { text: '夜莺开嗓，整条街都安静下来听我唱歌。', src: 'assets/voice-nightingale-start.mp3' },
    finish: { text: '曲终，但今晚的夜色还很长。', src: 'assets/voice-nightingale-finish.mp3' },
    board: { text: '华彩护盾，为我的舞台亮灯。', src: 'assets/voice-nightingale-board.mp3' },
    egg: { text: '这颗彩蛋，是今晚最特别的掌声。', src: 'assets/voice-nightingale-egg.mp3' },
    poke: { text: '想听我为你唱一首只属于夜晚的歌吗？', src: 'assets/voice-nightingale-poke.mp3' },
  },
  doubao: {
    title: '温柔知性女声',
    start: { text: '豆包来啦，今晚让我陪你一起出发吧！', src: 'assets/voice-doubao-start.mp3' },
    finish: { text: '今晚辛苦啦，回家记得好好休息。', src: 'assets/voice-doubao-finish.mp3' },
    board: { text: '小助手护盾已就位，放心往前冲！', src: 'assets/voice-doubao-board.mp3' },
    egg: { text: '发现惊喜彩蛋，今天的运气真不错！', src: 'assets/voice-doubao-egg.mp3' },
    poke: { text: '有什么想对我说的吗？我一直在听哦。', src: 'assets/voice-doubao-poke.mp3' },
  },
  dounailong: {
    title: '元气吃货少年音',
    start: { text: '豆奶出动！吃饱白饭，跑得飞快！', src: 'assets/voice-dounailong-start.mp3' },
    finish: { text: '跑完啦，再来一碗大米饭！', src: 'assets/voice-dounailong-finish.mp3' },
    board: { text: '圆滚滚护盾，弹走所有障碍！', src: 'assets/voice-dounailong-board.mp3' },
    egg: { text: '嘿嘿，彩蛋加餐，太香啦！', src: 'assets/voice-dounailong-egg.mp3' },
    poke: { text: '白饭管够吗？我还能再吃三碗！', src: 'assets/voice-dounailong-poke.mp3' },
  },
  whalegirl: {
    title: '元气鲸鱼少女',
    start: { text: '鲸鱼娘登场，今晚一起游向终点吧！', src: 'assets/voice-whalegirl-start.mp3' },
    finish: { text: '到终点啦，奖励自己一碗白米饭！', src: 'assets/voice-whalegirl-finish.mp3' },
    board: { text: '鲸尾护盾展开，水花四溅！', src: 'assets/voice-whalegirl-board.mp3' },
    egg: { text: '咕噜咕噜，捡到一颗小彩蛋！', src: 'assets/voice-whalegirl-egg.mp3' },
    poke: { text: '主人，今天的白饭准备好了吗？', src: 'assets/voice-whalegirl-poke.mp3' },
  },
};
for (const c of CHARACTERS) {
  if (CHARACTER_VOICES[c.id]) c.voice = CHARACTER_VOICES[c.id];
}

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
export const DEFAULT_CHARACTER = 'melody';

// ── Equipment: 10 boards ────────────────────────────────────────────────────
export const BOARDS = [
  {
    id: 'core0', name: '銀燕逐風', en: 'SILVER SWALLOW', price: 0, base: 0, core: true, coreIndex: 0,
    tagline: '螺钿银燕 · 冰蓝尾焰', attrs: {}, trail: { kind: 'petal', color: '#bfe3ff' },
  },
  {
    id: 'core1', name: '紫荊流金', en: 'BAUHINIA GOLD', price: 260, base: 1, core: true, coreIndex: 1,
    tagline: '紫荆花雨 · 每 12 枚星币额外 +1', attrs: { coinRate: 12 }, trail: { kind: 'petal', color: '#ffd76a' },
  },
  {
    id: 'core2', name: '月下游鱗', en: 'MOON KOI', price: 520, base: 2, core: true, coreIndex: 2,
    tagline: '斗鱼伴游 · 喷气时长 +1.2 秒', attrs: { jetBonus: 1.2 }, trail: { kind: 'bubble', color: '#7be7e0' },
  },
  {
    id: 'core3', name: '玉露飛餃', en: 'JADE DUMPLING', price: 1314, base: 3, core: true, coreIndex: 3, legendary: true,
    tagline: '蒸气传奇 · 护盾 +2 秒，冷却 −1 秒', attrs: { shield: 2, cooldown: -1 }, trail: { kind: 'steam', color: '#ffe1a6' },
  },
  {
    id: 'neon', name: '霓虹脈衝', en: 'NEON PULSE', price: 680, base: 0,
    tagline: '电流板身 · 护盾 +1 秒，冷却 −1 秒', attrs: { shield: 1, cooldown: -1 }, trail: { kind: 'spark', color: '#5cf7ff' },
  },
  {
    id: 'gold', name: '金箔招財', en: 'GOLD LEAF', price: 460, base: 1,
    tagline: '招财金箔 · 每 10 枚星币额外 +1', attrs: { coinRate: 10 }, trail: { kind: 'petal', color: '#ffd76a' },
  },
  {
    id: 'ferry', name: '雨夜渡輪', en: 'NIGHT FERRY', price: 390, base: 2,
    tagline: '海风甲板 · 滑板冷却 −2 秒', attrs: { cooldown: -2 }, trail: { kind: 'bubble', color: '#8fd7ff' },
  },
  {
    id: 'rocket', name: '火箭布丁', en: 'ROCKET PUDDING', price: 520, base: 0,
    tagline: '焦糖推进器 · 喷气时长 +1.6 秒', attrs: { jetBonus: 1.6 }, trail: { kind: 'flame', color: '#ff8a3d' },
  },
  {
    id: 'vinyl', name: '午夜黑膠', en: 'MIDNIGHT VINYL', price: 720, base: 1,
    tagline: '开场即播 · 开局自动展开一块护盾', attrs: { startBoard: true }, trail: { kind: 'note', color: '#b48cff' },
  },
  {
    id: 'lucky', name: '招財貓貓', en: 'LUCKY PAW', price: 888, base: 2,
    tagline: '招财猫爪 · 本局星币结算 +8%', attrs: { settlePct: 0.08 }, trail: { kind: 'star', color: '#ffd76a' },
  },
];

// ── Equipment: 10 aircraft ──────────────────────────────────────────────────
export const FLIGHTS = [
  {
    id: 'core0', name: '月白小翼', en: 'MOONWING', price: 0, base: 0, core: true, coreIndex: 0,
    tagline: '遇见小守宫，骑上它飞过维港', attrs: { jetBonus: 0.5, skyRadius: 1.2 },
  },
  {
    id: 'core1', name: '星際引擎', en: 'STAR ENGINE', price: 0, base: 1, core: true, coreIndex: 1,
    tagline: '拾取喷气背包，双引擎升空', attrs: { jetBonus: 1.0, skyRadius: 1.6 },
  },
  {
    id: 'crane', name: '紙鶴滑翔翼', en: 'PAPER CRANE', price: 360, base: 0,
    tagline: '纸鹤乘风 · 飞行 +1.8 秒', attrs: { jetBonus: 1.8, skyRadius: 1.4 },
  },
  {
    id: 'flyfish', name: '霓虹飛魚', en: 'NEON FLYFISH', price: 480, base: 1,
    tagline: '飞鱼掠空 · 高空吸附范围 3.0 m', attrs: { jetBonus: 0.8, skyRadius: 3.0 },
  },
  {
    id: 'goldfish', name: '金魚燈籠機', en: 'GOLDFISH LANTERN', price: 520, base: 0,
    tagline: '金鱼灯笼 · 飞行 +1.2 秒，吸附 2.2 m', attrs: { jetBonus: 1.2, skyRadius: 2.2 },
  },
  {
    id: 'ferryair', name: '渡輪晴空號', en: 'FERRY SKYLINE', price: 640, base: 1,
    tagline: '渡轮汽笛 · 飞行 +2.2 秒', attrs: { jetBonus: 2.2, skyRadius: 1.0 },
  },
  {
    id: 'rocketair', name: '天星火箭', en: 'TSTAR ROCKET', price: 780, base: 1,
    tagline: '天星火箭 · 飞行 +2.6 秒，落地额外无敌 0.3 秒', attrs: { jetBonus: 2.6, skyRadius: 0.8, landInvincible: 0.3 },
  },
  {
    id: 'vinylair', name: '黑膠唱片機', en: 'VINYL SPINNER', price: 600, base: 0,
    tagline: '黑胶盘旋 · 飞行 +1.4 秒，吸附 1.8 m', attrs: { jetBonus: 1.4, skyRadius: 1.8 },
  },
  {
    id: 'luckyair', name: '招財貓飛艇', en: 'LUCKY AIRSHIP', price: 888, base: 0,
    tagline: '招财猫飞艇 · 飞行 +1.0 秒，吸附 2.4 m，星币结算 +6%', attrs: { jetBonus: 1.0, skyRadius: 2.4, settlePct: 0.06 },
  },
  {
    id: 'phoenix', name: '星月鳳凰', en: 'STAR PHOENIX', price: 1314, base: 1, legendary: true,
    tagline: '星月凤凰 · 飞行 +3.0 秒，吸附 2.0 m，落地无敌 +0.4 秒', attrs: { jetBonus: 3.0, skyRadius: 2.0, landInvincible: 0.4 },
  },
];

export const BOARD_BY_ID = Object.fromEntries(BOARDS.map((b) => [b.id, b]));
export const FLIGHT_BY_ID = Object.fromEntries(FLIGHTS.map((f) => [f.id, f]));
export const DEFAULT_BOARD = 'core0';
export const DEFAULT_FLIGHT = 'core0';

export function boardAttrChips(b) {
  const a = b.attrs || {};
  const chips = [];
  if (a.shield) chips.push(`护盾 +${a.shield}s`);
  if (a.cooldown) chips.push(`冷却 ${a.cooldown}s`);
  if (a.jetBonus) chips.push(`喷气 +${a.jetBonus}s`);
  if (a.coinRate) chips.push(`每 ${a.coinRate} 币 +1`);
  if (a.startBoard) chips.push('开局自带护盾');
  if (a.settlePct) chips.push(`金币结算 +${Math.round(a.settlePct * 100)}%`);
  if (!chips.length) chips.push('均衡 · 原版手感');
  return chips;
}

export function flightAttrChips(f) {
  const a = f.attrs || {};
  const chips = [];
  if (a.jetBonus) chips.push(`飞行 +${a.jetBonus}s`);
  if (a.skyRadius) chips.push(`空中吸附 ${a.skyRadius}m`);
  if (a.landInvincible) chips.push(`落地无敌 +${a.landInvincible}s`);
  if (a.settlePct) chips.push(`金币结算 +${Math.round(a.settlePct * 100)}%`);
  if (!chips.length) chips.push('均衡');
  return chips;
}

// ── Theme packs ─────────────────────────────────────────────────────────────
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
    id: 'classic', name: '经典霓虹', en: 'NEON CLASSIC',
    desc: '原版旺角、庙街与维港夜色，最熟悉的霓虹雨夜。',
    swatch: ['#5cf7ff', '#ffdd70', '#fc6caa'], tags: ['标准', '雨夜', '维港烟花'],
    env: CLASSIC_ENV, overlay: null,
  },
  {
    id: 'storm', name: '暴雨夜', en: 'STORM NIGHT',
    desc: '更浓的冷雾、更深的街影和斜织雨幕，速度感更狠。',
    swatch: ['#7fd7ff', '#b8d7ee', '#33405f'], tags: ['冷雾', '暴雨', '低曝光'],
    env: {
      ...CLASSIC_ENV, fogColor: '#1b2b38', fogDensity: 0.026, exposure: 0.84,
      bloomStrength: 0.18, bloomRadius: 0.46, bloomThreshold: 1.18,
      keyColor: '#cfe3f2', keyIntensity: 1.95, neonColor: '#7fd7ff', neonIntensity: 6.4,
    },
    overlay: 'rain',
  },
  {
    id: 'fireworks', name: '跨年烟花', en: 'NEW YEAR FIREWORKS',
    desc: '紫粉夜空、更亮的霓虹与整点烟花，像跑进倒数现场。',
    swatch: ['#ff7ac8', '#ffd36b', '#7f6cff'], tags: ['紫粉', '烟花', '高辉光'],
    env: {
      ...CLASSIC_ENV, fogColor: '#33204f', fogDensity: 0.0118, exposure: 1.01,
      bloomStrength: 0.29, bloomRadius: 0.48, bloomThreshold: 1.06,
      keyColor: '#ffd9e8', keyIntensity: 2.65, neonColor: '#ff7ac8', neonIntensity: 7.0,
    },
    overlay: 'fireworks',
  },
  {
    id: 'lantern', name: '中秋灯夜', en: 'LANTERN NIGHT',
    desc: '琥珀色暖灯、上升的孔明灯与桂花金粉，温柔又热闹。',
    swatch: ['#ffb357', '#ffe6a8', '#c94f6d'], tags: ['暖金', '灯笼', '孔明灯'],
    env: {
      ...CLASSIC_ENV, fogColor: '#3a2634', fogDensity: 0.0185, exposure: 0.98,
      bloomStrength: 0.265, bloomRadius: 0.45, bloomThreshold: 1.11,
      keyColor: '#ffc27a', keyIntensity: 2.8, neonColor: '#ffb357', neonIntensity: 6.6,
    },
    overlay: 'lantern',
  },
];

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));
export const DEFAULT_THEME = 'classic';

// ── Collectible eggs (drinks / HK snacks) ───────────────────────────────────
export const EGG_TYPES = {
  lemon: { id: 'lemon', name: '柠檬茶', en: 'LEMON TEA', coins: 12, color: '#ffe45c', glow: '#fff6a8', text: '#5b4300' },
  latte: { id: 'latte', name: '零卡拿铁', en: 'ZERO LATTE', coins: 24, color: '#ead7c3', glow: '#fff1d9', text: '#4d3321' },
  pineapple: { id: 'pineapple', name: '菠萝油', en: 'PINEAPPLE BUN', coins: 18, color: '#ffc65c', glow: '#ffe6a8', text: '#5a3400' },
  eggwaffle: { id: 'eggwaffle', name: '鸡蛋仔', en: 'EGG WAFFLE', coins: 20, color: '#ffd98a', glow: '#fff0c4', text: '#5a3a10' },
};
export const EGG_ORDER = ['lemon', 'latte', 'pineapple', 'eggwaffle'];

// Guide for the equipment "道具" tab.
export const ITEM_GUIDE = [
  { id: 'board', name: '悬浮滑板', kind: 'power', base: '18 秒护盾', desc: '抵挡一次碰撞；护盾/冷却受角色与滑板属性叠加。' },
  { id: 'magnet', name: '磁铁', kind: 'power', base: 12, desc: '吸取三轨星币；星仔与部分装备可延长时长。' },
  { id: 'shoes', name: '超级跑鞋', kind: 'power', base: 10, desc: '跳得更高更远，可跃上的士与车顶。' },
  { id: 'jet', name: '喷气背包 / 守宫坐骑', kind: 'power', base: 9.6, desc: '飞升高空收星币；飞行时长与吸附范围受角色、滑板、飞行器叠加。' },
  { id: 'double', name: '双倍积分', kind: 'power', base: 14, desc: '得分翻倍；红 Van 可额外延长 4 秒。' },
  { id: 'box', name: '神秘宝箱', kind: 'settle', base: '38 / 68 / 128', desc: '结算开出星币（67% / 26% / 7%）；茶茶 +15%，蛋挞 +20%。' },
  { id: 'flower', name: '洋紫荆', kind: 'settle', base: '+15/朵', desc: '结算每朵 15 星币；大王 Melody 额外 +5。' },
  { id: 'letter', name: '每日集字', kind: 'settle', base: '+180', desc: '每天沿路拾取金色字母，拼出 MELODY 得 180 星币。' },
  { id: 'lemon', name: '柠檬茶', kind: 'egg', base: '+12', desc: '彩蛋饮料，结算计入加成；茶茶/糖水/特定装备有额外倍率。' },
  { id: 'latte', name: '零卡拿铁', kind: 'egg', base: '+24', desc: '彩蛋饮料，高价值；每局与其它彩蛋一起随机投放。' },
  { id: 'pineapple', name: '菠萝油', kind: 'egg', base: '+18', desc: '港式茶记彩蛋：热菠萝包夹冰冻牛油。' },
  { id: 'eggwaffle', name: '鸡蛋仔', kind: 'egg', base: '+20', desc: '街头小食彩蛋：外脆内软的鸡蛋仔。' },
];

// ── In-run item upgrades (permanent levels 1-5, bought with star coins) ─────
export const UPGRADES = [
  { id: 'magnet', name: '磁铁', en: 'MAGNET', base: 12, step: 0.75, unit: 's', color: '#5cf7ff', desc: '每级 +0.75 秒吸附时长', costs: [180, 320, 560, 920, 1450, 2250, 3400, 5100, 7600] },
  { id: 'jet', name: '喷气飞行', en: 'JETPACK', base: 9.6, step: 0.5, unit: 's', color: '#ffb35c', desc: '每级 +0.5 秒飞行时长', costs: [260, 460, 800, 1300, 2050, 3200, 4900, 7400, 11200] },
  { id: 'shoes', name: '超级跑鞋', en: 'SUPER SHOES', base: 10, step: 0.6, unit: 's', color: '#9df5b1', desc: '每级 +0.6 秒跑鞋时长', costs: [160, 280, 490, 800, 1280, 1950, 2950, 4450, 6800] },
  { id: 'double', name: '双倍积分', en: 'DOUBLE SCORE', base: 14, step: 0.9, unit: 's', color: '#ff7fc4', desc: '每级 +0.9 秒双倍时长', costs: [220, 390, 680, 1120, 1750, 2700, 4150, 6300, 9600] },
  { id: 'shield', name: '滑板护盾', en: 'BOARD SHIELD', base: 18, step: 1.0, unit: 's', color: '#ffd76a', desc: '每级 +1 秒护盾时长', costs: [280, 500, 860, 1420, 2250, 3500, 5350, 8100, 12500] },
];
export const UPGRADE_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));
export const UPGRADE_MAX_LEVEL = 10;

// ── Difficulty progression: continuous unlock + 1800m night cycles ──────────
export const DIFFICULTY_CYCLE_METERS = 1800;
export const DIFFICULTY_TIERS = [
  { index: 0, min: 0, name: '旺角热身', en: 'WARM UP', scoreMult: 1.0, coinMult: 0.0, speedMult: 1.0, gapMult: 1.0 },
  { index: 1, min: 1800, name: '第一轮回', en: 'CYCLE I', scoreMult: 1.05, coinMult: 0.08, speedMult: 1.04, gapMult: 0.955 },
  { index: 2, min: 3600, name: '第二轮回', en: 'CYCLE II', scoreMult: 1.12, coinMult: 0.16, speedMult: 1.08, gapMult: 0.91 },
  { index: 3, min: 5400, name: '第三轮回', en: 'CYCLE III', scoreMult: 1.22, coinMult: 0.26, speedMult: 1.12, gapMult: 0.865 },
  { index: 4, min: 7200, name: '第四轮回 · 夜魔', en: 'CYCLE IV · NIGHTMARE', scoreMult: 1.35, coinMult: 0.4, speedMult: 1.16, gapMult: 0.82 },
];
export function difficultyTierIndex(distance) {
  const d = Number.isFinite(distance) ? Math.max(0, distance) : 0;
  return Math.min(DIFFICULTY_TIERS.length - 1, Math.floor(d / DIFFICULTY_CYCLE_METERS));
}
export function difficultyTier(distance) {
  return DIFFICULTY_TIERS[difficultyTierIndex(distance)];
}


// Small deterministic RNG for egg placement.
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
