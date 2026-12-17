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
