# 验收与对拍记录

- 验收日期：2026-12-16（UTC+8）
- 环境：Windows 11 x64；Node v24.22.3；Chrome for Testing/稳定版（`C:\Program Files\Google\Chrome\Application\chrome.exe`）；Playwright Python；无头 SwiftShader 软件 WebGL（测试机无 GPU 直通）
- 统一视口：1440×900，DSE 1
- 本地地址：`http://127.0.0.1:4173/`
- 源站：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（抓取时公开可访问）

## 1. 文件完整性门

命令：`npm run verify`（零依赖）

```
manifest files verified : 59/59
runtime asset parity    : 29/29
index.html asset refs   : 12

OK — local replica is self-contained and matches the captured manifest.
```

- 59 = `mirror/` 下 1 个 HTML + 29 个资源，加根目录 `assets/` 下 29 个运行时资源。
- 每个条目核对字节数与 SHA-256；`assets/` 与 `mirror/assets/` 逐字节相等。
- HTML 已无 `cdn-cgi/challenge-platform`、无 `src="http…"`/`href="http…"` 运行时外链，包含 `noindex,nofollow`。

## 2. 首页像素对拍（源站 vs 本地）

方法：同一 Chrome、同一 1440×900 视口、同一等待条件（`#boot` 移除 + 1.5 s 稳定）分别截图 `screenshots/live.png` 与 `screenshots/local.png`，逐像素求 RGB 绝对差（0–255）。

| 指标 | R | G | B |
| --- | ---: | ---: | ---: |
| 平均绝对差（全图） | 0.240 | 0.386 | 0.631 |
| 最大通道差 > 3 的像素占比 | 3.784% | — | — |
| 最大通道差 > 8 的像素占比 | 2.288% | — | — |
| 最大通道差 > 16 的像素占比 | 1.289% | — | — |
| 最大通道差 > 32 的像素占比 | 0.571% | — | — |

差异集中在动态元素：雨滴、霓虹窗闪、星星闪烁、水面反光与 Logo 跑马灯相位。静态排版、3D 角色、字体、色彩曲线与构图肉眼与像素统计均一致；运行时 JS/CSS/模型/贴图逐字节一致，因此该差异属于**时间相位噪声**而非实现差异。

> 未做“冻结时钟”的逐像素门：源站使用真实 `requestAnimationFrame` + `Date.now()` 种子，且未暴露控制接口；对活场景做确定性冻结需要向双方注入同一 shim，这会改变源站的执行路径，超出静态复刻的验证范围。

## 3. 冷启动与状态流走查

### 3.1 源站（黑盒基准）

- 冷启动无登录、无 API 请求；启动后进入 `#ui[data-page=menu]`，`#boot` 被移除。
- 点击 `[data-do=start]` → `intro` → `play` → 撞车 → `crash` → `result`；无控制台错误/页面异常。
- 源站上的“设置 / 衣橱 / 滑板 / 飞行 / 每日集字”弹窗文字与本地渲染相同（见 `screenshots/live-settings.png`、`screenshots/live-play1.png`、`screenshots/page-*.png` 等探索截图）。

### 3.2 本地（完整流程）

`tools/fullrun.py` 本地跑通一局并到达结算页：

```
page=menu  → page=intro → page=play (旺角 | 16 m | 000012 | 1)
           → page=crash → page=result (新纪录！ / 最长连收 ×9 / 46 m / +9)
```

截图：`screenshots/run-menu.png`、`run-intro.png`、`run-play.png`、`run-crash.png`、`run-result.png`、`run-result-settled.png`。

本地最终全流程自动化脚本 `tools/qa.py`（Playwright，全新浏览器上下文 + 自动接受下载）覆盖：

1. `boot removed + menu rendered`：冷启动、`#boot` 移除、菜单渲染
2. `audio bank decoded (sound ready)`：声音库解码就绪、静音按钮可用
3. `settings page`：设置页打开
4. `quality switch to medium`：画质切“中”→ 存档 `quality="medium"`
5. `quality switch to high`：画质切“高”→ 存档 `quality="high"`
6. `fps meter visible`：帧率显示开启 → `output.meter` 出现并显示 `… FPS · 高`
7. `help page from settings`：从设置进入玩法说明
8. `help lists controls + items`：玩法说明包含键位与道具图鉴（默认飞行伙伴为“守宫坐骑”）
9. `back to settings`：帮助返回设置
10. `back to menu`：设置返回菜单
11. `daily page`：每日集字页（`MELODY` 字母格）
12. `look page`：衣橱页
13. `photo page`：拍照页
14. `photo pose toggles`：拍照“献花”姿态切换（`aria-pressed=true`）
15. `photo download generated`：拍照保存触发下载 `大王 · 藍調玫瑰 · 旺角.png`
16. `back from photo to look`：拍照返回衣橱
17. `localStorage persisted look=0`：切换第一套造型并穿上 → 存档 `look=0`
18. `localStorage restored look=1`：切回第二套造型并穿上 → 存档 `look=1`
19. `board page`：滑板工房页
20. `insufficient funds message`：未解锁滑板购买失败显示“还差 260 枚”
21. `board trial active`：试滑开关进入试滑镜头（`aria-pressed=true`）
22. `flight page`：飞行伙伴页
23. `equip flight partner 1`：切换并装备喷气背包 → `localStorage.flight=1`（随后切回守宫）
24. `intro state entered`：点击开始进入 `intro`
25. `play state entered`：进入 `play`
26. `HUD shows zone/meters/score`：HUD 显示区域/米数/分数/星币
27. `pause page on Escape`：键盘 `↑` 跳跃、`←` 变道后 `Esc` 进入暂停页
28. `help reachable from pause`：暂停页打开玩法说明
29. `exit confirm dialog`：暂停页“结束本局”确认弹窗
30. `settle returns to menu`：结算并返回菜单
31. `run saved races>=1 and balance>0`：存档写入 `races≥1` 且 `balance>0`
32. `stats page`：统计页（最高分/最远距离/累计夜跑）
33. `ticket page`：从统计页进入环线票票面页并返回
34. `no external requests`：全程 0 外部网络请求
35. `no console/page errors`：全程 0 控制台错误 / 0 页面异常

**结果：全部通过（见 `docs/qa-report.json` 中 `checks` 数组）。** 运行日志：

```
SUMMARY passed 35 / 35 errors 0
```

> 说明：逐项计数把“设置页打开/返回”等独立断言拆开；`qa-report.json` 为机器可读原始结果。

## 4. 音频验证

- 运行时网络日志确认 `assets/night-foley-BKa8I_26.wav` 被请求并 `decodeAudioData` 解码成功（启动 `Promise.all` 包含 `L0.ready`，`#boot` 只有在解码完成后才移除）。
- 首页初始化后静音按钮保持可用且 `aria-label="静音"`；若音频库状态为 `loading/retry/unsupported`，`showSoundIssue()` 会把该按钮禁用并把标签改为“正在加载声音/重新加载声音/浏览器不支持声音”。因此冷启动通过即证明音频库已就绪。
- 运行 `tools/audio-check.py` 结果：

```
mute aria-label: 静音 disabled: False
wav resource: [{'name': 'night-foley-BKa8I_26.wav', 'bytes': 1528024, 'duration': 5}]
settings sound row: 游戏声音 checked: true
sound logs: []
```

- 音乐/音效未做声学录音比对（无头环境无法“听”）；但音频源码、合成参数、WAV 切片与源站逐字节一致，因此听感等价由“同源代码”保证，而非重新合成。

## 5. 已知边界与未覆盖面

| 项 | 状态 | 说明 |
| --- | --- | --- |
| 真实 GPU 帧率 | 未在带硬件 WebGL 的浏览器中量化 | 无头 SwiftShader 下帧率极低，但 `Jh` 的自动画质逻辑在软件渲染下正常触发/可手动切换；源站与本地代码相同，性能特征应一致 |
| 浏览器矩阵 | 仅 Chrome（Windows） | 代码只使用标准 ES2022、WebGL2、AudioContext、Pointer Events、CSS `roundRect` 等；Safari/Firefox 的 Wasm/媒体差异未实测 |
| 移动端/竖屏 | 已做 Chrome 移动模拟（390×844、DPR 2、`has_touch`、iPhone UA） | `tools/mobile-shot.py` 验证 `#ui[data-controls=touch]`、菜单与跑酷 HUD 正常（“点按”提示）、0 页面异常；截图 `screenshots/mobile-menu.png`、`screenshots/mobile-play.png`。未在真机 Safari 实测 |
| 触屏手势 | 仅代码级审阅 + 移动模拟下用 `tap` 启动成功 | 滑动/长按手势未在真机逐项实测；`t3()` 的 pointer/swipe/tap 逻辑保持原样 |
| 长局（> 265 m 的正式路线、三区切换、喷气、宝箱开奖、520/1314 m 纪念票解锁） | 静态代码核对 + 中局模拟；未在测试里完整跑 1314 m | 路线生成器、结算、票面生成代码原样保留；自动化仅跑到短局结算 |
| 所有美术/模型的版权归属 | 未逐项确认 | 默认私有、noindex、不公开部署；公开前请按 README 版权段处理 |

## 6. 复跑方式

```bash
# 1) 完整性（零依赖）
npm run verify

# 2) 启动本地服务（保持运行）
npm start

# 3) 另开终端做全流程走查（需 Python + playwright；脚本默认调用本机 Chrome）
npm run qa

# 可选：单测音频就绪
python tools/audio-check.py
```

`npm run qa` 会覆盖 `screenshots/qa/` 下 17 张截图与 `docs/qa-report.json`，使用全新浏览器上下文（不污染你的本地存档）。

---

## 7. v2 扩展层验收（2026-12-17，历史记录；已被 §8 v2.1 取代）

### 7.1 构建与完整性

- `scripts/runtime-build.mjs` 从 `mirror/assets/index-Dee0T0XJ.js`（未修改，仍通过 59/59 基线哈希）末尾追加 `window.__MM` 桥接，生成 `assets/index-Dee0T0XJ.v2.js`（437,770 字节，比原件 +250 字节；sha256 前缀 `16f7db3d8db8`）；`--check` 重新生成并逐字节比对通过。
- 原始 29 个资源与 `mirror/assets/` 逐字节一致（29/29）。
- `npm run verify` 输出：

```
baseline manifest files : 59/59
golden asset parity     : 29/29
v2 runtime bridge       : OK (437770 bytes, sha256 16f7db3d8db8…)
v2 modules + assets     : 16/16
index.html local refs   : 14

OK — golden replica intact, v2 bridge deterministic and extension layer complete.
```

### 7.2 原版回归（35/35）

在 v2 启用的页面（v2 bundle + mod 层）上完整重跑 `tools/qa.py`：**35/35 通过，0 控制台/页面错误，0 外部请求**。覆盖原版设置、帮助、每日集字、衣橱换装与存档、拍照下载、滑板试滑、飞行伙伴、跑酷、暂停、退出结算、统计、票面；`docs/qa-report.json` 已由本次回归覆盖。

### 7.3 v2 功能 QA（33/33）

> 历史记录：v2 的 33 项脚本与报告已由 v2.1（§8）取代；本节保留当时的验收结论。

| 组 | 覆盖断言 |
|---|---|
| 启动 | `modReady`、5 个 hero rig（2 原始 + 3 新角色）、菜单悬浮按钮与当前角色徽章 |
| 场景主题 | 4 个主题卡片；暴雨/烟花/灯夜环境参数（雾色/密度/曝光/Bloom）生效并写入 `meta.theme`；切回经典后雾 `2a3946` / 0.0151 / 曝光 0.93 与原版一致；面板关闭 |
| 排行榜 | 12 名传说车手基准；3 个标签；角色杯 5 个筛选；昵称保存；玩家真实成绩入榜并高亮 |
| 角色系统 | 4 张角色卡；月白 / 丸仔 / 茶茶切换后 `hero.selection=2/3/4`、HUD `--cyan` 变更、徽章同步；切回 Melody 恢复衣橱 rig（1） |
| 跑酷新玩法 | 非茶茶角色开局规划 2 杯彩蛋（柠檬茶/零卡拿铁）；丸仔滑板护盾 22 s；合成双击（<330 ms / <28 px）触发滑板护盾；柠檬茶拾取 `+12` 并写入 `eggStats`；结算将彩蛋加成 +12 计入 `bonus` 与余额；榜单与熟练度入账 |
| 被动数值 | 月白在剩余 10.2 s 时仍保持 21.7 m 高度与 `flightMix 0.587`（原版 9.6 s 已落地 `y=0`）；茶茶第 10 枚星币额外 +1；茶茶结算宝箱 +15%（38→44，+6）、彩蛋 ×1.5（12→18）、余额增量 = `coins + bonus` |
| 结算 UI | 结算页注入角色卡片：`茶茶 · 经济 · 茶记 / 宝箱加成 +16 · 彩蛋饮料 +18 · 茶记星币 +2 / +34 星币`，截图 `screenshots/v2/18-result-note.png` |
| 网络/错误 | 0 外部请求、0 控制台/页面错误 |

说明：双击测试使用合成 `PointerEvent`，测试中临时桩掉 `Element.prototype.setPointerCapture`（合成事件没有活动 pointer，属测试环境限制；真实触摸/鼠标无需该桩）。双指/双击真实设备手感仍建议人工复测；专属于角色的音色由 WebAudio 合成，功能走查只验证 AudioContext 处于 `running` 且无异常，未做声学录音比对。

### 7.4 v2 截图与移动模拟

- 桌面 1440×900：`screenshots/v2/`（01 主菜单、02-05 主题、06/06b 排行榜、07-10 角色、11-16 丸仔跑酷/滑板/彩蛋、06/06b 榜单（含玩家成绩/角色杯）、18 结算角色卡片）。
- 移动 390×844 / DPR 2 / `has_touch`：`tools/v2-shots.py` 验证菜单悬浮按钮、触屏打开角色面板、选中月白并返回菜单，0 页面错误；截图 `screenshots/v2-mobile-menu.png`、`screenshots/v2-mobile-characters.png`、`screenshots/v2-mobile-moonwing.png`。

### 7.5 复跑 v2

```bash
npm run verify
npm start            # 另开终端保持运行
npm run qa           # 原版 35 项回归
npm run qa:v2        # v2 33 项检查
npm run build:characters   # 可选：重建 3 个配色 GLB 与头像（需 Pillow + numpy）
```


---

## 8. v2.1 验收（2026-12-17）

### 8.1 完整性

`npm run verify`：

```
baseline manifest files : 59/59
golden asset parity     : 29/29
v2 runtime bridge       : OK (437770 bytes, sha256 16f7db3d8db8…)
v2 modules + assets     : 29/29
index.html local refs   : 14

OK — golden replica intact, v2 bridge deterministic and extension layer complete.
```

- 原始 59 个基线文件、29 个黄金资产逐字节未变；v2 bundle 仍只比原件多 250 字节桥接。
- 新增 6 个配色 GLB（`assets/char-{redvan,star,eggtart,dingding,tongsu,nightingale}.glb`）与 6 张头像 + `mod/online.js` 均纳入校验。

### 8.2 原版回归与移动端

- `npm run qa`（v2.1 开启下）：**35/35 通过，0 错误**；`docs/qa-report.json` 已更新。
- 移动端 390×844 / DPR 2 / `has_touch`（`tools/v21-mobile.py`）：4 个悬浮按钮可见、10 张滑板卡片、角色按需加载、排行榜 onboarding 正常，0 页面错误；截图 `screenshots/v21-mobile-*.png`。

### 8.3 v2.1 自动化验收（50/50）

`tools/v21-qa.py` 启动独立测试服务器（端口 4188 + 临时 `MM_DATA_DIR`，不污染正式 `data/leaderboard.json`），结果 **50/50 通过，0 错误**（`docs/v21-qa-report.json`）：

| 组 | 覆盖内容 |
|---|---|
| API 校验 | 非法 playerId 400、分数超出里程合理上限 422、昵称清洗 `<`/`>`（`<b>坏人</b>` → `b坏人/b`）、空昵称 400 |
| 角色（10） | 启动仅 2 个核心 rig；10 张角色卡；红 Van 按需加载为第 3 个 rig；其余 8 名新角色全部加载绑定成功（共 11 个 rig：2 原版造型 + 9 新角色） |
| 装备购买/装备 | 10 滑板 / 10 飞行器 / 12 道具；买+装紫荊流金 260（余额 5000→4740，核心 `profile.board=1`）；买+装霓虹脈衝 680（`meta.boardId=neon`，映射板模 base 0，护盾 +1/冷却 −1）；余额 0 买火箭布丁被拦截并提示“还差 520”；充值后买+装火箭布丁 520（喷气 +1.6）；买+装星月鳳凰 1314（`profile.flight=1`，`meta.flightId=phoenix`，jetBonus 2.1+3.0、skyBase 2.0、落地无敌 0.4）；道具页 12 项并显示叠加后的飞行 14.2s |
| 角色被动 | 星仔磁铁 12→15、skyMult 1.15；红 Van 双倍 14→18；叮叮踉跄 4.7→3.055、冷却 −1 与雨夜渡輪 −2 叠加后结束冷却 5s / 破板 7s；夜莺正拍 +10、双倍擦身 +20；月白+火箭布丁+星月鳳凰飞行 16.0s；茶茶 10 币 + 紫荊 12 币在 12 枚内累计 +2；彩蛋数量 4 / 糖水 5 / 茶茶 5，倍率 1.25 / 1.5 |
| 结算被动 | 蛋挞宝箱 +20% 且彩蛋正常；糖水彩蛋 ×1.25（20→25）；招財貓貓 8% + 招財貓飛艇 6% 结算 = 14；大王洋紫荆 +5 |
| 局内玩法 | 午夜黑膠开局自动护盾（play 首帧 17.86s ≈ 18s）；实际 updateEggs 拾取柠檬茶 +12；合成双击触发护盾；暂停退出结算后成绩自动提交服务端且 bonus ≥12 |
| 全服共享榜 | 玩家 A 首次打开见“先给自己起个名字” onboarding、起名“阿明”同步到榜；玩家 B 为独立 playerId/独立浏览器上下文，打开全服榜即看到“阿明”，随后起名“小美”并以 4321 分超过 600 分排第 1，A 刷新后看到“小美 #1 / 阿明 #2（自己高亮）”；本周榜显示 2 人；我的记录只显示自己的 5 局与累计统计（不含小美）；角色杯 11 个筛选芯片；A 改名“阿明哥”后 B 刷新看到新名字 |
| 网络/错误 | 0 外联、0 控制台/页面错误 |

说明：双击滑板测试使用合成 `PointerEvent` 并临时桩掉 `setPointerCapture`（合成事件无活动 pointer）；真实触摸/鼠标双击手感建议人工复测。共享榜测试覆盖的是同一服务端下的多浏览器独立玩家；跨设备/公网需要部署 `server.mjs`。

### 8.4 v2.1 复跑

```bash
npm run verify
npm start
npm run qa          # 原版 35 项回归
npm run qa:v21      # v2.1 50 项验收（自动启停 4188 测试服务与临时数据目录）
python tools/v21-mobile.py   # 可选：移动端截图
```

---

## 9. 安全加固与防逆向验收（2026-12-17）

### 9.1 构建拆分与完整性

- `mod/app.js` 导出 `bootMod(mm, { debug })`，不再顶层自执行；`mod/main.js` 为唯一开发入口（`qa.html` 使用，debug 时挂载 `window.__MOD`）。
- `scripts/build-secure.mjs`：esbuild 0.28.2 将 `mod/app.js` 及依赖打包为 IIFE 并压缩，再经 javascript-obfuscator 5.12.1 混淆（hex 标识符、字符串数组 base64、自防护、禁用 console 输出、无 sourcemap），与未改动的黄金包合并为单个 ES Module；桥接引用改存构建时随机命名的私有常量（不再有 `window.__MM`），生产不挂载 `window.__MOD`。
- 产物：`assets/app.<sha256前10位>.js` + `assets/app.<hash>.css`（当前为 `app.8c33c66e92.js`，628,063 字节；`app.0bca4a0a6e.css`，31,034 字节），文件名带内容哈希；`index.html` 的 `MM-SECURE` 块带 `integrity="sha384-…"` SRI；`build/secure-manifest.json` 记录产物哈希、全部输入哈希与工具版本；`verify` 会检测源码变更后的构建过期与产物篡改。
- 角色头像从 `mod/assets/` 移到公开静态目录 `assets/avatar-*.webp`，避免生产页面请求被白名单拦截的 `/mod/` 路径；`scripts/build-characters.py` 与 `verify.mjs` 已同步。`mod/assets/` 移除。

`npm run verify`（当前）：

```
baseline manifest files : 59/59
golden asset parity     : 29/29
v2 runtime bridge       : OK (437770 bytes, sha256 16f7db3d8db8…)
v2 modules + assets     : 30/30
secure production build : OK (app.8c33c66e92.js, 628063 bytes)
index.html local refs   : 13

OK — golden replica intact, v2 bridge deterministic and extension layer complete.
```

### 9.2 服务端加固

- 静态白名单：`/`、`/index.html`、`/assets/<安全文件名>`（`js/css/png/webp/jpg/jpeg/glb/wav/woff2/svg`）；`/qa.html`、`/mod/*`、开发 bundle `index-Dee0T0XJ*.js` 仅在 `MM_QA=1` 开放。敏感路径与路径穿越（`../`、`%2e%2e`）统一 404。
- 响应头：CSP `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:; connect-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`；`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: no-referrer`、`Permissions-Policy`；HTML 带 `X-Robots-Tag: noindex, nofollow`。
- API：默认同源（无 CORS 头，`OPTIONS` 404；跨域需显式 `MM_ALLOW_ORIGIN`）；按 IP 固定窗口限流（写 20 次/10 秒、读 180 次/10 秒，超限 429 + `Retry-After`）；原有字段/范围/合理性校验与 runId 幂等保留；未预期错误只回通用 500。

### 9.3 自动化验收结果

- 新增 `tools/prod-qa.py`（`npm run qa:prod`）：自启生产服务器（端口 4190，独立临时数据目录，不设 `MM_QA`），**48/48 通过，0 错误**（`docs/prod-qa-report.json`）：
  - HTTP 面：首页 200、CSP 与安全头存在、SRI/哈希引用、无开发引用；25 个敏感路径（`/qa.html`、`/mod/*` 五个、`/analysis/...`、`/docs/...`、`/README.md`、`/mirror/...` 两个、`/server.mjs`、`/package.json`、`/package-lock.json`、`/manifest.json`、`/data/leaderboard.json`、`/.git/config`、`/.gitignore`、`/tools/v21-qa.py`、`/scripts/verify.mjs`、两个开发 bundle）与 3 个路径穿越全部 404；API 无通配 CORS、无配置时 `OPTIONS` 404；连续 25 次非法写请求后 20 次 400 → 5 次 429，健康检查仍 200。
  - 真实 CSP（不绕过）：生产页面完整启动（`data-mod-ready=true`、4 个悬浮按钮、0 页面错误）；通过注入内联脚本验证被 CSP 拒绝执行。
  - 生产运行时：`window.__MM` 与 `window.__MOD` 均为 `undefined`，无相似桥接全局；页面只加载 `app.<hash>.js` 与 CSS，无 `/mod/` 或开发 bundle 请求；角色 10 卡、红 Van 懒加载切换、装备 10 板/10 飞行器/12 道具、主题切换、起名 onboarding、向 `/api/scores` 提交并刷新显示共享榜条目、我的记录、进入跑酷 intro 全部通过；0 控制台/页面错误。
- 回归：
  - `python tools/qa.py`（生产入口，Playwright 测试侧开启 `bypass_csp` 以允许其内部 `wait_for_function`，CSP 本身由 `prod-qa` 单独断言）：**35/35，0 错误**，`docs/qa-report.json` 更新。
  - `python tools/v21-qa.py`（`MM_QA=1` 隔离服务器 + `/qa.html` + 临时数据目录）：**50/50，0 错误**，`docs/v21-qa-report.json` 更新。
  - `python tools/v21-mobile.py`（已改为自启 `MM_QA=1` 端口 4189 服务并访问 `/qa.html`）：4 个悬浮按钮可见、10 张滑板卡、角色按需加载、排行榜正常，0 页面错误。
- 部署打包：`npm run package:public` 生成 `dist/`（当前 49 个公开资源 + `index.html` + `server.mjs` + 极简 `package.json`，88.4 MB；排除两个开发 bundle 与所有源码/文档/镜像/工具/数据）。在 `dist/` 内独立启动服务验证：`/`、安全 JS/CSS、头像、角色 GLB、engine chunk 均 200；`/mod/main.js`、`/qa.html`、`/server.mjs`、`/analysis/app.pretty.js` 均 404。

### 9.4 残余风险与复跑

- 客户端 JS/模型/音频必然可被下载分析；当前措施是提高逆向成本 + 收缩公开面 + 服务端校验/限流 + 纯部署产物，**不是绝对 DRM**。原版代码为满足逐字节基线保持明文；排行榜仍是匿名昵称 + 客户端上报，公网大规模使用前应增加账号/签名令牌/服务端回放校验与 HTTPS 反向代理。
- 复跑：

```bash
npm run verify
npm run build:secure              # 仅在修改 mod/* 后需要（需 npm install）
npm run qa                        # 需先 npm start 保持 4173 生产服务运行
npm run qa:prod                   # 自启 4190 生产服务 + 临时数据
npm run qa:v21                    # 自启 4188 QA 服务 + /qa.html + 临时数据
npm run qa:mobile                 # 自启 4189 QA 服务 + /qa.html + 临时数据
npm run package:public            # 生成/刷新 dist/（已在 .gitignore）
```

---

## 10. 角色语音（Kitta Audio）、烘焙 3D 造型与公网部署验收（2026-12-17）

### 10.1 角色语音（Kitta Audio）

- 使用服务端 `FISHAUDIO_API_KEY` 调用 `POST https://fishaudio.org/api/open/v1/speech/tts`，为 10 名角色各生成 2 条 MP3（起跑 `start` + 终点 `finish`），共 20 条，合计约 1.1 MB，存放 `assets/voice-<角色>-<start|finish>.mp3`；生成脚本 `scripts/generate-voices.py`（`npm run voices:generate`），Key 只从环境变量读取，不写入仓库/前端/构建产物。
- 选角时先用 `GET /api/open/v1/voices/{id}` 校验音色存在与语言/描述，再锁定 10 个音色（粤语 6 名：大王 Melody / 丸仔 / 红Van / 星仔 / 蛋挞 / 叮叮；普通话 4 名：月白 / 茶茶 / 糖水 / 夜莺）。首个星仔候选 `a980c144…` 虽详情存在但 TTS 返回 `ERR_VOICE_NOT_FOUND`，已替换为粤语少年音色 `75580460…`；20 条全部生成成功（HTTP 200、`Content-Type: audio/mpeg`、128 kbps 44.1 kHz 单声道）。
- 集成：`mod/content.js` 新增 `CHARACTER_VOICES` 并挂到每个角色对象；`mod/audio.js#voice()` 负责懒加载/复用 `Audio`、受静音与音效滑杆音量控制、节流防重播；`mod/app.js` 在 `go` 时播放起跑语音、`finish` 时播放终点语音；`mod/ui.js` 在角色切换时自动播放起跑语音、角色详情提供「试听起跑语音」「试听终点语音」按钮，并在底部显示角色名 + 台词 + 音色名字幕条。
- 服务端白名单加入 `.mp3`（`audio/mpeg`），CSP `media-src 'self' blob:` 放行；安全构建重新生成（`app.f6a54a7ece.js` / `app.496ad131bf.css`）。
- `verify` 将 20 条语音纳入必需资源（v2 modules + assets 30/30 → 50/50）。

### 10.2 烘焙 3D 造型配件

- 新增 `scripts/add-accessories.py`（纯 Python，无额外依赖/无需下载建模软件）：直接解析 GLB，用程序化几何（球、圆柱、圆环、五角星棱柱、盒体）生成 74 个带法线与 PBR 材质的 3D 网格部件，追加为角色 GLB 中 `head` / `chest` 骨骼的子节点，随原版程序化动作一起运动；通过 glTF `extras.mmAccBase` 支持幂等重跑。
- 配件分布：月白 8（光环 + 冰蓝双翼）、丸仔 8（鱼蛋碗帽 + 筷子 + 鱼蛋）、茶茶 8（珍珠奶茶背包 + 茶叶发夹）、红Van 11（司机帽 + 红色小巴背包/车窗/车轮/顶牌）、星仔 6（星环 + 侧星 + 彗星）、蛋挞 8（鸡蛋仔帽 + 奶油 + 黄油）、叮叮 7（电车铃帽 + 电车路线牌）、糖水 8（糖水杯帽 + 芒果 + 勺子）、夜莺 10（羽冠 + 羽翼）；`assets/char-*.glb` 单文件 3.8–6.0 MB。
- 实拍截图：`screenshots/accessories/acc-<角色>-menu.png` 9 张；另验证跑酷背面视角（`redvan` 小巴背包与帽子、`chacha` 珍珠奶茶背包）在骨骼动画中正常跟随，0 错误。
- `verify` 新增 GLB 解析检查：`3D signature accessories : 9/9 characters (74 baked parts)`；`v21-qa` 新增检查「9 roster characters carry baked 3D accessories」并验证每个 rig 中 `acc-*` 网格数量（6–11）。

### 10.3 最新验收汇总

| 验收 | 结果 |
|---|---|
| `npm run verify` | 通过：基线 59/59、黄金资产 29/29、v2 bridge OK、扩展模块+资源 50/50、3D 配件 9/9（74 parts）、安全构建 OK（`app.f6a54a7ece.js`, 634,902 bytes） |
| `python tools/qa.py`（原版 35 项，生产入口） | **35/35**，0 错误，0 外联 |
| `python tools/prod-qa.py`（生产安全与功能） | **51/51**，0 错误；新增 3 项语音检查：切换 RedVan 自动播放语音 MP3 + 字幕、试听终点语音按钮触发 `voice-redvan-finish.mp3`、角色详情语音行与 2 个试听按钮 |
| `python tools/v21-qa.py`（MM_QA 隔离服务器 + `/qa.html`） | **51/51**，0 错误；新增烘焙 3D 配件检查 |
| `python tools/v21-mobile.py`（390×844） | 通过：4 个悬浮按钮、10 张滑板卡、角色按需加载、排行榜正常，0 页面错误（回归时曾出现一次偶发超时，复跑 51/51 通过） |

### 10.4 公网部署（ZCode Sites）

- 用 ZCode Sites skill 构建 stage（`.zcode-site/stage/`，已 `.gitignore`）：`index.html` + 69 个公开 `assets/*`（含 9 个角色 GLB、10 头像、20 语音、3 个安全构建文件与核心资源，排除两个开发 bundle）+ `server.mjs` + 极简 `package.json` + `start.sh`（`HOST=0.0.0.0 PORT=3000 MM_DATA_DIR=$DATA_DIR` 前台 `exec node server.mjs`）。
- `zcode-site check .zcode-site/stage` → `{"status":"live","httpStatus":200}`。
- `zcode-site deploy .zcode-site/stage --new --name "霓虹夜跑 Midnight Melody" --prefix midnight-melody-run`：打包 67,263,279 字节（解包 93,797,791 字节，73 文件），创建站点 `2133416273953677312`，部署 `2133416274385690624` 状态 success，站点 URL <https://midnight-melody-run-2sj6.zai.site>（`.zcode-site.json` 记录 siteId / domainLabel）。
- 线上探测：`/` 200、`/api/health` 200（players 0）、安全 JS 200、`voice-melody-start.mp3` 200、`avatar-melody.webp` 200；`/qa.html`、`/mod/main.js`、`/server.mjs`、`/docs/VERIFICATION.md` 均 404。
- 首次部署（12:17）后，将语音、烘焙 3D 配件与最新安全构建（`app.f6a54a7ece.js`）重新打包 stage（`package.json` 记录 73 文件 / 94,143,414 字节解包）并二次部署（deploymentId `2133424406646218752`，status success）；随后为放行平台徽标图标域微调 `img-src` 并再次部署（deploymentId `2133426943369666560`，status success），线上已是最新版本。
- 公网真实 CSP 无绕过探测（Playwright）：`data-mod-ready=true`、`window.__MM/__MOD` 均为 `undefined`、只加载 `app.f6a54a7ece.js` 与平台注入的 `zcode-site.js`、4 个悬浮按钮；切换「星仔」后底部字幕出现「星仔「星仔上線！今晚同你追住啲星跑！」Kitta · 粤语少年」，请求 `assets/voice-star-start.mp3`；页面右下角显示 ZCode 平台徽标。平台注入的 `https://zcode.z.ai/favicon-48x48.png` 图标因 CSP 被拦，已把该平台图标域加入 `img-src`（不改动其它 CSP 指令）。
- 说明：ZCode Sites 单实例 `$DATA_DIR` 为临时存储，实例回收/重启会清空排行榜数据；若需永久榜单要接入外部数据库。

---

## 11. 丸仔全新 Blender 3D 建模验收（2026-12-17）

### 11.1 建模与构建

- 下载并解压 **Blender 4.5.4 LTS** Windows x64 便携版（381.4 MB zip → 忽略目录 `tools/_tmp/blender/`，不提交仓库）。
- 新增 `scripts/build-new-character-blender.py`：导入 `mirror/assets/melody-B2SFoUNW.glb` 仅保留 151 根原骨骼；删除原网格后用纯 Python 程序化生成全新角色（头/耳朵/分层大眼/眉/腮红/微笑/短发/呆毛/脖子/奶油衬衫/红夹克/翻领/金扣/鱼蛋胸章/松石绿短裤/腿/白袜/红白球鞋/手/鱼蛋碗帽含汤、鱼蛋、葱花、筷子）；每个部件绑定对应原骨骼顶点组（权重 1.0），合并为单一蒙皮网格并导出 `assets/char-wonton.glb`。
- 产物：`assets/char-wonton.glb` **1,621,664 字节**，27,991 顶点 / 29,984 面，1 个 mesh、30 个 PBR 材质 primitive，1 个 skin（151 joints），无动画，关键骨骼（pelvis/chest/head/upper_r/elbow_r/palm_r/hip_r/knee_r/ankle_r/toe_r）齐全。sha256 `25c87aa9907882da2e64b57b1889f50939ed917054df95a3fff495d8644eb34a`。
- `scripts/add-accessories.py` 跳过丸仔，其余 8 个换色角色仍烘焙 66 个配件；`scripts/verify.mjs` 检查 `3D accessories (8 chars) : 8/8 characters (66 baked parts)` 与 `3D custom model (Blender): wonton OK (30 primitives, 151 bones, 30 materials, 27991 verts)`（均通过）。

### 11.2 自测与渲染

- Blender Cycles CPU 自检渲染 5 张：`screenshots/wonton-3d/wonton-new-{front,three,back,side,face}.png`；首轮预览发现球体旋转+平移顺序导致刘海/眉毛飞出，以及碗帽过高、翻领过大、嘴型生硬，修正后定稿。
- 游戏接入：`mod/content.js` 加 `custom: true` / `modelNote`；`mod/gameplay.js#ensureRig` 对 `custom` 多材质蒙皮网格：遍历 30 个 `SkinnedMesh`，跳过 `hero.outfit.fit()`（新网格无 `_fabric` 顶点属性与 Melody 表情 UV），按几何包围盒最低点（鞋底 primitive）升序挑选并重命名为 `MelodyOriginal` 以满足原版 `Rig` 的接触探针；其余 rig 挂载/切换逻辑不变。
- 游戏内实拍：`screenshots/wonton-3d/wonton-game-menu.png`（主菜单展示姿态）、`wonton-game-run.png`（跑酷背面，鱼蛋碗帽俯视可见）、`wonton-game-board.png`（悬浮滑板 + 护盾）；0 页面/控制台错误。单页自动化 `tools/_tmp/test-wonton.py` 校验：`isSkinned=true, prims=30, sel=2, rigs=3`，F12 无报错；`test-wonton-actions.py` 开跑 + 空格滑板后 `shield≈21.4`、0 错误。
- 说明：本验收期间工作区同时存在并行任务（PK 对战 / 云存档 / 在线统计）的未提交改动；合并状态下 `npm run verify` 通过（v2 模块+资源 52/52 + 3D 两项检查通过），`v21-qa` 的单页/3D 断言均通过，但双浏览器上下文测试受本机 SwiftShader 软件 WebGL 资源限制出现第二上下文启动超时（与 3D 模型无关，另有并行 PK QA 脚本覆盖）。丸仔 3D 功能在单页/游戏内已验证；最终合并提交以当前工作区为准。

### 11.3 复现

```bash
# 需本机有便携 Blender 4.5.x（见 docs/WONTON_3D_MODEL.md §2）
tools/_tmp/blender/blender-4.5.4-windows-x64/blender.exe -b \
  --python scripts/build-new-character-blender.py -- \
  --out assets/char-wonton.glb --render screenshots/wonton-3d
npm run verify
```

---

## 11. v2.2 验收：SQLite 存储 / 在线统计 / PK 对战 / 云存档（2026-12-17）

### 11.1 存储切换 SQLite
- `server.mjs` 使用 Node 24 内置 `node:sqlite`（`DatabaseSync`）替换 `leaderboard.json`；数据库文件 `MM_DATA_DIR/midnight-melody.sqlite`，WAL 模式、事务与索引；首次启动自动建表并迁移旧 `leaderboard.json`。本机 Node v24.22.3 验证 `node:sqlite` 可用；ZCode 云端 Node 24 同样支持内置模块（无原生 npm 依赖）。
- 表：`players`、`runs`（玩家+run_id 幂等、索引 week/character/score 与 ts）、`saves`（rev 乐观锁）、`daily_stats`、`daily_counters`、`counters`。
- 新增 `GET /api/stats`、`POST /api/presence`、`GET/POST /api/save`、`POST /api/pk/room`、`/api/pk/join`、`/api/pk/quick`、`GET /api/pk/room`、`/api/pk/progress`、`/api/pk/score`、`/api/pk/rematch`、`/api/pk/leave`；限流改为分桶（成绩/资料写 20/10s、存档 60/10s、心跳 60/10s、PK 120/10s、读 300/10s）。
- 仍保留的 localStorage 用途：匿名 `playerId` 身份、离线缓存、`pendingScores` 待补交队列；游戏核心存档与扩展 meta 以服务器 SQLite 为权威并通过 `rev` 同步。

### 11.2 自动化结果

| 验收 | 结果 |
|---|---|
| `npm run verify` | 通过：基线 59/59、黄金资产 29/29、v2 bridge OK、扩展模块+资源 52/52（含 `mod/sync.js`、`mod/pk.js`）、8/8 换色角色 66 个烘焙 3D 配件、丸仔全新 3D 模型 OK、安全构建 OK（`app.14d250cad8.js`, 691,295 bytes） |
| `npm run qa`（原版 35 项，生产入口） | **35/35**，0 错误，0 外联 |
| `npm run qa:prod`（生产安全/功能，SQLite 版） | **51/51**，0 错误（真实 CSP、封禁路径、限流 20→429、无调试全局、语音、共享榜、开跑） |
| `npm run qa:v21`（MM_QA 隔离 + `/qa.html`） | **52/52**，0 错误（为避免 SwiftShader 同时渲染两页，Player B 测试前后将另一页暂切到 `about:blank` 再恢复；双玩家共享榜、改名、3D/丸仔模型全部通过） |
| `npm run qa:v22`（新增，4199 端口 + SQLite 临时目录） | **56/56**，0 错误（见下） |
| `npm run qa:mobile`（390×844） | 5 个悬浮按钮可见、10 张滑板卡、按需加载、排行榜正常，0 页面错误 |

`tools/v22-qa.py`（`docs/v22-qa-report.json`）覆盖：
- **在线统计**：`/api/stats` 初始态；心跳 A(play)+B(menu) → online 2 / playing 1；每日活跃玩家与峰值在线；leave 后归零；浏览器主菜单实时胶囊显示真实在线/跑酷统计（与 `/api/stats` 一致）；排行榜 4 张实时统计卡。
- **SQLite 云存档**：`/api/save` 缺失→exists=false；POST 创建 rev=1；GET 回读昵称/余额；旧 rev 提交 → 409 + current 快照；当前 rev → rev=2；非法 playerId → 400；浏览器改名后防抖推送到 SQLite（`meta.nickname=云存档阿明`）；服务端外部更新 rev=3 后，新浏览器上下文带着同一 `playerId` 的旧本地缓存启动 → 自动拉取服务器快照并刷新 → localStorage 变为 `best=4321 / balance=9876 / nickname=云端恢复号 / character=redvan / saveRev=3`。
- **PK 后端**：好友房创建（5 位房间码、seed、waiting）→ 客人加入（ready、同 seed）→ 第三人 409 满员 → 进度上报（racing、guest 150m）→ host 提交 1000/200 分 → 重复提交幂等（分数不变）→ guest 提交 900/180 → finished、winner=host → 每日 PK 场数 +1 → 合理性校验 422 → rematch（ready、新 seed、分数/完成态清零）→ guest 离开（waiting、可再邀请）→ 新 guest 加入 → host 离开（关闭房间、GET 404）；快速匹配：A 等待→B 配对同房间 ready→A 重查同房间→离开关闭房间；非法房间码 404。
- **PK 浏览器 UI**：两独立上下文 C/D（测试期间用 `bring_to_front` 并仅保留单 WebGL 页面）：C 创建房间显示 5 位房间码/复制链接/等待态；D 输入房间码加入，双方看到「双方已就位」和「开始 PK」；C 点击开始 → 进入 play，`gameplay.pkSeed === room.seed`、路线 blocks=8、顶部 PK HUD 可见；C 局中进度上报到服务器且 D 面板进入「竞速中」并显示进度；C 暂停退出结算 → 房间 host 分数 42；D 通过 `/api/pk/score` 提交 1 分 → 房间 finished/winner=host → C 自动弹出 PK 结果面板「胜利！42 vs 1」、HUD 隐藏；点击「再来一局」→ ready、seed 变化、分数清零；离开房间回到 PK 大厅；邀请链接 `?pk=ABCDE` 打开自动弹出 PK 面板并预填房间码；全程 0 控制台/页面错误。
- **截图**：`screenshots/v22/01-live-leaderboard.png`、`02-pk-lobby.png`、`03-pk-ready.png`、`04-pk-hud-play.png`、`05-pk-guest-racing.png`、`06-pk-result.png`。

### 11.3 SQLite 在 ZCode 云端的使用与边界
- 云端启动脚本继续使用 `HOST=0.0.0.0 PORT=3000 MM_DATA_DIR=$DATA_DIR`；SQLite 文件落在 `$DATA_DIR/midnight-melody.sqlite`，部署包无需增加任何 `node_modules`（内置模块）。
- **重要**：ZCode Sites 的 `$DATA_DIR` 是临时存储，实例回收/重启后 SQLite 中的排行榜、在线统计、云存档都会清零；客户端本地缓存会在下次启动时把个人存档快照补传回服务器，但排行榜历史无法自动恢复。永久化需持久化卷 / 外部托管数据库（Turso/libSQL、Postgres 等）或定时备份。
- 仍为匿名 `playerId` 身份，无登录账号；换设备恢复同一进度需保留同一 `playerId`（localStorage 中），后续可加“存档码/登录绑定”入口。

### 11.4 公网最新部署（SQLite 版）

- 将最新公开面包（`index.html` + 公开 assets + SQLite 版 `server.mjs` + `start.sh`）重新打包为 148 文件 / 100,986,981 字节（约 97 MB 包体），部署 `deploymentId 2133464761777250304`（version 5）成功；URL <https://midnight-melody-run-2sj6.zai.site>。
- 云平台验证：`GET /api/health` 返回 `{"ok":true,"service":"midnight-melody-leaderboard","storage":"sqlite","players":0,...}`，说明 ZCode 云端 Node 24 正常运行内置 `node:sqlite`；`GET /api/stats` 200；`POST /api/presence` 返回 `online:1, playing:1`；`POST /api/pk/room` 成功创建 5 位房间码；`/`、安全 JS 200；`/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。云实例上的 SQLite 文件位于 `$DATA_DIR/midnight-melody.sqlite`，同样受 `$DATA_DIR` 临时存储限制。
- 说明：工作区同时存在并行的角色/语音扩展任务（新增豆包/豆奶龙/鲸鱼娘等候选、50 条标准普通话语音与 9 角色 74 配件），本验收聚焦 SQLite 存储/在线统计/PK/云存档与公网部署；相关最新角色模型以并行任务文档 `docs/AI_CANDIDATES_AND_VOICES.md` 为准。


## 12. v2.3 验收：多人 PK / 观战 / 道具强化 / 移动端防遮挡（2026-12-17）

### 12.1 新增内容
- 2–4 人好友房 PK（`maxPlayers: 2|4`、成员 `members[]`、4 人结算排名与 rematch、4 人房房主离开晋级）。
- 实时赛道 / 观战：进度附带动作状态 `state/lane/y`，PK 面板显示 LIVE TRACK 头像跑道，自己完成后自动进入 `SPECTATE · 观战画面同步`，结束后自动展示 4 人排名。
- 道具永久强化：磁铁 / 喷气 / 跑鞋 / 双倍 / 护盾 **Lv.1–10**（高成本曲线，单道具满级累计 19,160–34,760 星币；旧版 Lv.5 仅 ~1,460），星币购买，效果并入 `combined()` 与局内时长公式（Lv.10 加成为 +6.75s / +4.5s / +5.4s / +8.1s / +9.0s），本地与云存档（`meta.upgrades` 1–10 白名单）同步。
- 移动端防遮挡：超薄顶部 PK HUD（桌面 22.5px 高、移动 20.5px 高），局内 toast 与语音字幕移到左下角技能键上方且不重叠；修复 `.me` 与黄金 CSS 类名冲突。

### 12.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run verify` | **OK** | 基线 59/59、黄金资产 29/29、bridge 437,770 bytes/sha256 `16f7db3d8db8…`、v2 模块+资源 128/128、3D 配件 9/9(74) + 3 个 Blender 模型、安全构建哈希/SRI/新鲜度 |
| `npm run qa:v22` | **56/56** | SQLite/在线统计/云存档/2 人 PK 回归，0 错误 |
| `npm run qa:v23` | **31/31** | 4 人房 API、排名/rematch/离开、进度状态清洗、云存档升级白名单、强化 UI/效果/云同步、4 人 UI/紧凑 HUD/观战赛道/排名、移动端 390×844 几何断言、0 错误 |
| `npm run qa:prod` | **53/53** | 生产 CSP/封禁路径/限流/无调试全局/13 角色/装备/主题/共享榜/语音 0 错误 |

- v23 移动端实测几何（390×844）：PK HUD `y=56, h=20.5, w=149.8`；toast `x=13.9, y=669.1, h=24.1`；语音字幕 `x=10, y=701.5, h=56.5`；toast 底部 693.2 < 字幕顶部 701.5（不重叠）。
- 截图归档：`screenshots/v23/00-pk-lobby-4p.png`、`01-upgrades.png`、`02-pk-4p-ready.png`、`03-pk-4p-hud.png`、`04-pk-spectate.png`、`05-pk-4p-result.png`、`06-mobile-pk-ready.png`、`07-mobile-pk-hud.png`。
- 报告：`docs/v23-qa-report.json`（31 项全部 pass）。

### 12.3 公网部署（v2.3，version 6）
- 从提交树（`4e50fd8`，已修正为 3 个带表情贴图的 Blender 角色 GLB + `app.7dc13fbbb1.js`）重新打包公开面：150 文件 / 101,109,568 字节解包（包体 70,422,592 字节），部署 `deploymentId 2133490691295928320`（version 6）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check .zcode-site/stage` 返回 `{"status":"live","httpStatus":200}`；线上复测：`/` 200 且引用 `assets/app.7dc13fbbb1.js`，JS/CSS 200（735,080 / 57,372 字节），`/api/health` 200（`storage:"sqlite"`），`/api/stats` 200，`POST /api/pk/room` 返回 `maxPlayers:4, status:waiting`，`char-doubao.glb`（1,569,312 字节）、`avatar-whalegirl.webp`、`voice-doubao-start.mp3`、`face-doubao-neutral.png` 均 200；`/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。
- 说明：部署后工作区仍有并行角色建模会话继续尝试 hybrid 角色实验（未提交）；本次提交/部署固定使用已验证的 `4e50fd8` 快照，不包含其实验中的临时文件。


## 13. v2.4 验收：昵称唯一性（2026-12-17）

### 13.1 规则
- 昵称 1–12 字符（NFKC 归一化、去首尾/合并空白、过滤控制/零宽字符与 `< >`）；全服唯一，忽略大小写与空白；改名释放旧名；默认名自动避让；启动时自动修复历史重复昵称。

### 13.2 自动化结果
- `npm run qa:v24`：**28/28** 通过（4207 端口 + SQLite 临时目录），0 浏览器错误：
  - API：`夜跑小明` 重复 409 `name_taken`、前后空格/中间空格/大小写 `abc`/全角 `ＡＢＣ` 均判重、本人大小写修改允许、改名后旧名可用、空名 400、超长截为 12 字、`<b>坏人</b>` 仍清洗为 `b坏人/b`、零宽字符被去除。
  - 防绕过：`/api/scores` 使用他人昵称时榜上只出现唯一默认名 `车手XXXX`；`/api/save` 占用他人昵称返回 `nameAdjusted:true` 并存为唯一 fallback；本人改名云存档正常。
  - 浏览器：`#mod-nickname` `maxlength=12`；输入「占用昵称」显示内联「该昵称已被占用，请换一个」，本地 `nicknameChosen=false`、`nickname=''`；改为「我的唯一昵称」后 `.mod-nick-row` / 榜单头更新并同步进云存档；另一玩家再取同名被 409 拒绝。
- 报告：`docs/v24-qa-report.json`；截图：`screenshots/v24/01-duplicate-name-error.png`、`02-name-saved.png`。


### 13.3 公网部署（v2.4，version 7）
- 从提交 `9e8a670` 快照重新打包公开面（150 文件 / 101,117,394 字节解包，包体 70,421,639 字节），部署 `deploymentId 2133498320287154176`（version 7）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check .zcode-site/stage` 返回 `{"status":"live","httpStatus":200}`；线上复测：`/` 200 引用 `assets/app.dc954e2b22.js`，JS 728,809 字节 / CSS 57,611 字节均 200，`/api/health` 返回 `storage:"sqlite"`；`POST /api/profile` 首次占用「部署唯一昵称」200，第二玩家同名与加空格版本均返回 409 `{"ok":false,"error":"昵称已被占用，请换一个","code":"name_taken"}`；`/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。


### 13.4 道具强化等级扩展（Lv.1–Lv.10）
- `UPGRADE_MAX_LEVEL` 从 5 提升到 10；`costs` 扩为 9 项并采用陡增费用曲线：磁铁累计 21,780、喷气 31,570、跑鞋 19,160、双倍 26,910、护盾 34,760 星币（旧版 Lv.5 满级约 1,460）。
- UI 升级卡片自动显示 10 格点阵与 `Lv.x / 10`，满级禁用；`server.mjs#sanitizeMetaSave` 接受 1–10、拒绝 11；`store.loadMeta()` 过滤非法等级。
- `qa:v23` 同步更新：云存档 `jet:10` 保留、`double:11` 丢弃；浏览器测试磁铁 Lv.2（扣 180）、跑鞋连续 9 次升至 Lv.10（逐级核对费用 160+280+490+800+1280+1950+2950+4450+6800=19,160，加成 +5.4s，按钮「已满级」）、余额不足双倍提示「还差 220 枚星币」。


### 13.5 公网部署（Lv.1–Lv.10，version 8）
- 从提交 `7f15cd8` 快照重新打包（150 文件 / 101,117,517 字节解包，包体 70,420,953 字节），部署 `deploymentId 2133500459919065088`（version 8）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check` 返回 live/200；线上 `/` 200 且引用 `assets/app.352ead2c25.js` 与 `assets/app.8890e853b5.css`，JS 资源 200（738,777 字节，含 Lv.1–10 升级逻辑），`/api/health` 200（sqlite），封禁路径 404。
- `npm run verify`：通过（130/130 资源、3/3 hybrid 3D 模型、安全构建 `app.352ead2c25.js`）；`npm run qa:v23`：31/31 通过（含 Lv.10 逐级费用、满级禁用、加成 +5.4s、云存档等级 1–10 白名单）。


## 14. v2.5 验收：难度曲线优化（2026-12-17）

### 14.1 方案落地
- 连续加权解锁：基础 8 组合常驻，junction/transfer/doublet/blossom 分别从 240/340/480/600m 渐入，到 1080/1180/1450/1580m 满权重，且每轮回 ×(1+0.18×tier)。
- 时间间距：`timeGap = max(lerp(2.12,1.14,d/1700),1.12)×gapMult`，`gap = clamp(timeGap×speed, 20, 36)`；不再固定 28m。
- 1800m 轮回档位：0 旺角热身 ×1.00/×1.00/+0%，1 第一轮回 ×1.04/×1.05/+8%，2 第二轮回 ×1.08/×1.12/+16%，3 第三轮回 ×1.12/×1.22/+26%，4 第四轮回·夜魔 ×1.16/×1.35/+40%（速度/积分/星币）。
- 结算积分倍率 + 星币加成 + 新轮回 toast + 结果页明细；PK 同 seed 仍确定性一致。

### 14.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run verify` | OK | 安全构建 `app.5fe2afd762.js`（754,192 bytes）、3/3 hybrid 模型、130/130 资源 |
| `npm run qa:v25` | 11/11 | 路线确定性/不同种子、高级组合渐入、时间间距收紧且 20–36m、5 档倍率、speed 访问器 20→21.6→23.2、4000m 结算 10000→11200/+16 币、1000m 原版 5000/0/50、7300m 10000→13500/+80 币、0 错误 |
| `npm run qa:v23` | 31/31 | 真实 PK 起跑同种子/进度/结算/观战/移动端回归 |
| `npm run qa:prod` | 53/53 | 生产安全构建与完整 UI/榜/开跑回归，0 错误 |
- 报告：`docs/v25-qa-report.json`。


### 14.3 公网部署（v2.5 难度优化，version 9）
- 从提交 `60cac72` 快照重新打包（150 文件 / 101,132,206 字节解包，包体 70,423,231 字节），部署 `deploymentId 2133507720485781504`（version 9）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check` 返回 live/200；线上 `/` 200 引用 `assets/app.b196d58677.js` / `assets/app.8890e853b5.css`，JS 753,466 字节可访问，`/api/health` 200（sqlite），封禁路径 404。
- 回归汇总：verify OK（app.b196d58677.js）；`qa:v25` 11/11；`qa:v23` 31/31；`qa:v22` 56/56；`qa:prod` 53/53。


## 15. v2.6 验收：PK 实时观战直播（2026-12-17）

### 15.1 实现摘要
- 真实画面投射：参赛者每 ~620ms 采集 `#world` WebGL 画布（JPEG ≤640×360）上传 `POST /api/pk/frame`；观战者轮询 `GET /api/pk/live`（~560ms）获取目标帧、进度、观战人数；服务端内存帧 TTL 房间生命周期、watcher TTL 8s。
- 观战面板：LIVE 大画面 + 对手切换标签（可看任意参赛玩家，包括实时切换、占位/断线提示）+ 实时动作/分数叠加；完成后自动打开观战。
- 被观战者提示：HUD `👁 观战 N` 徽标 + 人数增加 toast「有 N 人正在观战你」+ 玩家卡片/标签观战人数。
- 安全/限流：仅成员、帧格式与 160KB 上限、独立 360/10s 桶、离开前等待在途请求避免 404。

### 15.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run qa:v26` | **23/23** | API 帧校验/403/413、自动/手动观战目标、多人计数增减、rematch 清帧；浏览器双页 4 人房真实帧 >4KB、解码平均亮度 53.5 / 非黑 93.3%、3 切换标签、切到 C 占位再切回 A 恢复、被观战者 HUD `👁 观战 1` + toast、0 错误 |
| `npm run qa:v23` | 31/31 | 多人 PK/移动端回归 |
| `npm run qa:v22` | 56/56 | 双人 PK/云存档/在线统计回归 |
| `npm run qa:prod` | 53/53 | 生产安全构建/UI/榜/开跑回归 |
- 报告：`docs/v26-qa-report.json`；截图：`screenshots/v26/01-spectator-live.png`、`02-spectator-live-switch.png`。


### 15.3 公网部署（v2.6 实时观战直播，version 10）
- 从提交 `5d82fac` 快照重新打包（150 文件 / 101,162,665 字节解包，包体 70,431,220 字节），部署 `deploymentId 2133521441751818240`（version 10）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check` 返回 live/200；线上 `/` 200 引用 `assets/app.8de7dd9dfd.js` 与 `assets/app.1fbe33c0a1.css`，JS/CSS 均 200；`/api/health` 200（sqlite）；线上实测创建 PK 房、加入、上报进度、上传帧均 200，`GET /api/pk/live` 返回目标帧且 `viewers:1`；封禁路径 `/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。


## 16. v2.7 验收：观战流畅度优化（2026-12-17）

### 16.1 改动摘要
- 二进制帧上传 `/api/pk/frame-bin` + 长轮询 `/api/pk/live/frame`（无新帧挂起 1.2s，新帧立即唤醒，元数据随响应头返回）。
- 主播端只在有观众（viewers>0）时采集/编码/上传；48ms 间隔、448×252 JPEG q0.42、toBlob 异步 + 单帧背压。
- 观战端 createImageBitmap + Canvas 绘制 + 最新帧去重队列；保留旧接口兼容。

### 16.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run qa:v26` | **31/31** | 二进制帧上传/非法字节/非法 content-type；长轮询 headers + 立即唤醒；legacy 兼容；real canvas 388×252 亮度 52/非黑 93.7%；合成流 2 秒 9–12 帧；切换/被观战提示/计数/rematch，0 错误 |
| `npm run qa:v23` | 31/31 | 多人 PK/移动端回归 |
| `npm run qa:prod` | 53/53 | 生产安全构建/UI/榜/开跑回归 |
| `npm run verify` | OK | `app.54ba5c09b0.js`、资源 130/130、3/3 模型 |
- 报告：`docs/v26-qa-report.json`。


### 16.3 公网部署（v2.7 流畅观战直播，version 11）
- 从提交 `6287d8f` 快照重新打包（150 文件 / 101,181,483 字节解包，包体 70,438,510 字节），部署 `deploymentId 2133569998504583168`（version 11）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- `zcode-site check` 返回 live/200；线上 `/` 200 引用 `assets/app.54ba5c09b0.js` 与 `assets/app.d234854e4e.css`，JS/CSS 均 200（783,967 / 62,303 字节）；`/api/health` 200（sqlite）；线上实测建房/加入/进度 200，`POST /api/pk/frame-bin` 200，`GET /api/pk/live/frame?since=0` 返回 200 二进制 PNG（68 字节）；封禁路径 `/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。

## 17. v2.8 验收：WebRTC 低延时直播 / 全屏观战 / 提示上移（2026-12-17）

### 17.1 改动摘要
- WebRTC P2P 视频主链路：`canvas.captureStream(30)` + `RTCPeerConnection`，SDP/ICE 信令走 `POST/GET /api/pk/rtc` HTTP 长轮询内存队列；媒体 SRTP/UDP 端到端直连不经过服务器；`/api/pk/watch` 与 RTC 心跳区分 `viewers`/`frameViewers`，纯 RTC 观众下主播停止 JPEG 采集。
- 无法连接/不支持时自动回退 v2.7 二进制 JPEG 长轮询；切人重建；被观战者人数与 toast/HUD 保持。
- 点击直播画面或「⛶ 全屏直播」进入全屏（CSS fixed + Fullscreen API），视频 `object-fit: contain` 铺满屏幕，保留切换标签/观众数/进度；退出按钮与 Esc 先退全屏再关面板。
- 黄金 HUD `#ui .news`/`#ui .extra` 提示上移到顶栏下方（桌面 80/120px、手机竖屏 76/80px、矮横屏 44/82px），避开道路地平线与障碍物。

### 17.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run qa:v27` | **26/26** | RTC 非法 kind/非成员拒绝、request/answer 长轮询立即唤醒、纯 RTC 观众 `viewers=1/frameViewers=0`、watch/dropFrames；真实双页 WebRTC 视频 336×210 解码播放且 currentTime 前进、隐藏 JPEG 画布并停止兜底轮询、主播 `frameViewers=0` 零图片编码、HUD `👁 观战 1`；点击舞台全屏 844×390 铺满、视频 844×285、原生全屏、退出按钮/Esc 分层退出；手机/桌面提示坐标 76/80px 与 80/120px；0 错误 |
| `npm run qa:v26` | 31/31 | v2.7 二进制/长轮询兜底流、4 人观战、切换/人数，0 错误 |
| `npm run qa:v24` | 28/28 | 昵称唯一性/输入草稿保持，0 错误 |
| `npm run qa:v25` | 11/11 | 难度轮回回归，0 错误 |
| `npm run qa:v23` | 31/31 | 多人 PK/升级/移动端回归，0 错误 |
| `npm run qa:v22` | 56/56 | 双人 PK/云存档/在线统计/观战回归，0 错误 |
| `npm run qa:prod` | 53/53 | 生产 CSP/SRI/封禁路径/限流/无调试全局/UI/开跑，0 错误 |
| `npm run verify` | OK | `app.6a46a2c09c.js`（821,131 字节）+ `app.88186c4cbd.css`（65,918 字节），资源 130/130，基线 59/59，黄金 29/29 |
- 报告：`docs/v27-qa-report.json`；截图：`screenshots/v27/01-rtc-live.png`、`02-fullscreen-live.png`、`03-prompts-mobile.png`、`03-prompts-desktop.png`。

### 17.3 公网部署（v2.8 WebRTC 低延时直播 / 全屏 / 提示上移，version 12）
- 从提交 `6c27bdc` 快照重新打包（150 文件 / 107,597,844 字节解包，包体 75,402,499 字节），部署 `deploymentId 2133590722099273728`（version 12）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- 线上验证：`/` 200 引用 `assets/app.6a46a2c09c.js`（821,131 字节）与 `assets/app.88186c4cbd.css`（65,918 字节），JS/CSS 均 200；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/room` 建房 200、`POST /api/pk/leave` 200，`POST /api/pk/rtc`、`POST /api/pk/watch`、`GET /api/pk/rtc` 校验 400（端点已上线且拒绝非法参数）；封禁路径 `/qa.html`、`/mod/main.js`、`/server.mjs`、`/assets/index-Dee0T0XJ.v2.js` 均 404。

## 18. v2.9 验收：随机匹配广播邀请与房间自动恢复（2026-12-18）

### 18.1 改动摘要
- 随机匹配广播：`/api/pk/invites` 推送等待中的快速房邀请给所有在线玩家（`/api/presence` 心跳名单），客户端全局轮询并弹出带邀请者信息与「接受 / 拒绝」按钮的横幅；接受后直接成为快速房 guest 并进入 ready 房间，拒绝仅对本人隐藏并回显拒绝人数；邀请 45s 有效、等待中每 16s 自动续期，接受/取消/过期后所有端横幅收敛。
- 房间恢复：新增 `GET /api/pk/current`；客户端用 `localStorage['mm_pk_room_v1']` 缓存房间码并在启动时通过服务器当前房间 + 本地码双通道恢复，自动打开 PK 房间面板显示房间与「离开房间 / 取消房间」按钮；离开后清理房间与本地缓存，随机匹配/创建/加入不再被 `already in a pk room` 卡住；房间冲突 409 携带当前房间视图自动恢复。

### 18.2 自动化结果
| 脚本 | 结果 | 覆盖 |
| --- | --- | --- |
| `npm run qa:v29` | **37/37** | API：广播邀请长轮询立即唤醒、多人在线同时收到、拒绝仅隐藏本人且邀请者看到拒绝人数、接受进入 ready 房间、重复接受 409/非法 id 400、刷新邀请保留 id 与拒绝记录、已在房间 409 带当前房间、离开清理邀请与恢复状态；浏览器双页：等待界面广播状态+取消入口、在线玩家收到带邀请者昵称与接受/拒绝按钮的横幅、拒绝隐藏并回显 `1 人拒绝`、重新广播后接受自动进入 ready 房间、退出后重新随机匹配不卡 409、邀请链接加入后无参数刷新自动恢复房间且显示「离开房间」、离开后重新随机匹配、房主刷新恢复并关闭房间，0 错误 |
| `npm run qa:v27` | 26/26 | WebRTC 低延时直播/全屏/提示上移回归 |
| `npm run qa:v26` | 31/31 | JPEG 长轮询观战回归 |
| `npm run qa:v25` | 11/11 | 难度轮回回归 |
| `npm run qa:v24` | 28/28 | 昵称唯一性回归 |
| `npm run qa:v23` | 31/31 | 多人 PK/升级/移动端回归 |
| `npm run qa:v22` | 56/56 | 双人 PK/云存档/在线统计回归 |
| `npm run qa:prod` | 53/53 | 生产 CSP/SRI/封禁/限流/UI 回归 |
| `npm run verify` | OK | `app.9ddbbb9e58.js`（839,736 字节）+ `app.7979d52bbd.css`（68,016 字节），资源 130/130，基线 59/59，黄金 29/29 |
- 报告：`docs/v29-qa-report.json`；截图：`screenshots/v29/01-invite-banner-mobile.png`、`02-quick-accepted.png`、`03-restored-room-mobile.png`。

### 18.3 公网部署（v2.9 随机匹配广播与房间恢复，version 13）
- 从提交 `b428e13` 快照重新打包（150 文件 / 107,627,487 字节解包，包体 75,411,694 字节），部署 `deploymentId 2133603766259924992`（version 13）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- 线上验证：`/` 200 引用 `assets/app.9ddbbb9e58.js`（839,736 字节）与 `assets/app.7979d52bbd.css`（68,016 字节），JS/CSS 均 200；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/quick` 创建广播邀请 200，`POST /api/pk/invite/accept` 接受进入 ready 房间 200，`GET /api/pk/current` 返回 `inRoom:true` 与房间码，`POST /api/pk/leave` 200；`/api/pk/invites` 与 `/api/pk/current` 非法参数 400；封禁路径 `/qa.html`、`/mod/app.js`、`/server.mjs` 均 404。

### 18.4 公网部署（v2.8 存档恢复码 + v2.9 随机匹配广播/房间恢复合并发布，version 14）
- 从提交 `45dae55` 快照重新打包（150 文件 / 107,633,978 字节解包，包体 75,413,282 字节），部署 `deploymentId 2133727050866614272`（version 14）成功，URL <https://midnight-melody-run-2sj6.zai.site>。
- 线上验证：`/` 200 引用 `assets/app.1cbb1e0fc6.js`（844,254 字节）与 `assets/app.7979d52bbd.css`（68,016 字节），JS/CSS 均 200；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/quick` 广播邀请 200、`POST /api/pk/invite/accept` 200、`GET /api/pk/current` 返回 `inRoom:true`、`POST /api/pk/leave` 200；`POST /api/recover` 对不存在恢复码返回业务 404（恢复码接口已上线）；封禁路径 `/qa.html`、`/mod/app.js`、`/server.mjs` 均 404。
