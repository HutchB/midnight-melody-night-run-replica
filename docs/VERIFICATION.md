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

## 7. v2 扩展层验收（2026-12-17）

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

`tools/v2-qa.py`（全新浏览器上下文，`docs/v2-qa-report.json`）结果 **33/33 通过，0 错误**：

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
