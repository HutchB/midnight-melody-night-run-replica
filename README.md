# 霓虹夜跑 · Midnight Melody（本地复刻工程）

对公开站点 <https://midnight-melody-night-run.jaoz9657.chatgpt.site/> 的取证式本地复刻。
目标站是一个纯客户端、无登录、无后端 API 的静态 ESM + Three.js (r178) 三轨跑酷游戏；本工程把它的运行时资源完整取回、逐字节登记、离线化，并在本地随时可启动。

> **非官方学习复刻**：默认 `noindex`、私有、不公开部署。原站及其角色、美术、音频、文案、模型的权利归原作者所有；公开或再分发前请自行完成版权确认。详见文末「版权与使用边界」。

## 界面预览

| 首页 | 衣橱 |
| --- | --- |
| ![首页](screenshots/local.png) | ![衣橱](screenshots/page-look.png) |
| **跑酷** | **结算** |
| ![跑酷](screenshots/qa/12-play.png) | ![结算](screenshots/run-result-settled.png) |

更多截图在 `screenshots/qa/`（设置、帮助、每日集字、拍照、滑板、飞行、暂停、统计、票面等 17 张）。

## 快速开始

```bash
npm start
# 打开 http://127.0.0.1:4173/
```

- 不需要 `npm install`（零依赖，Node 22+；本机 Node 24 已验证）。
- 自定义端口/监听地址：`PORT=8080 HOST=0.0.0.0 npm start`。
- 必须经 HTTP 访问；直接双击 `index.html`（`file://`）会被浏览器的 ES Module CORS 策略拦截。

```bash
npm run verify     # 校验 59 个取证文件的 SHA-256、29 个资产本地一致性、index.html 自包含
npm run qa         # 可选：Playwright + 本机 Chrome 全流程走查（需 Python playwright）
```

## 复刻保证

运行时文件与源站的关系：

| 文件 | 处理 |
| --- | --- |
| `assets/` 下 29 个资源（JS / CSS / GLB / 贴图 / WAV / 字体） | **与源站逐字节一致**；`mirror/assets/` 保留取证副本 |
| `index.html` | 仅删除源站响应里 Cloudflare 注入的 beacon `<script>`；新增 `noindex`、`replica-of`、`description` 三个 `<meta>`；其余 DOM 引用原样保留 |
| `server.mjs` | 本地新增的零依赖静态服务器，只做 MIME / 缓存 / 路径安全检查，不参与游戏逻辑 |

因此 UI、音效、动作、数值、状态机、存档格式与源站完全同源，不存在“照着截图重写”带来的偏差。`npm run verify` 当前输出：

```
manifest files verified : 59/59
runtime asset parity    : 29/29
index.html asset refs   : 12
OK — local replica is self-contained and matches the captured manifest.
```

## 它包含什么

目标站比“三轨跑酷”更完整，本工程原样保留了全部内容：

- **首页**：动态霓虹招牌 Logo、3D 主角「大王 Melody」、蓝玫瑰互动、场景雨夜旺角、衣橱/滑板/飞行/每日集字入口。
- **完整跑酷**：`menu → intro → play → crash → result` 状态机；三轨变道、跳跃、翻滚/空中急坠、悬浮滑板护盾、被车长追一次再撞即结束。
- **香港环线**：旺角 → 庙街 → 维港 三区，每区 600 m，一圈 1800 m；520 m / 1314 m 纪念票；重复绕圈纪录。
- **道具与收集**：星币、磁铁、超级跑鞋、双倍积分、喷气背包/守宫坐骑、洋紫荆、神秘宝箱、每日集字 `MELODY`（+180 星币）。
- **养成与商店**：2 套衣橱造型（可可针织衫 / 藍調玫瑰）、4 块滑板（含典藏「玉露飛餃」与 18 秒免费试滑）、2 个飞行伙伴；价格、解锁、装备与 `localStorage` 存档。
- **拍照与纪念**：柔光/旺角双场景、特写、献花/放下互动、旋转、1600×2000 PNG 导出下载；环线票与明信片两种票面。
- **界面**：设置（总声音、音乐/音效滑杆、自动/高/中画质、帧率显示、玩法说明）、统计、暂停路线图、结算动画、宝箱开奖页、Toast、新手操作提示。
- **音频**：运行时程序化合成采样库 + 106.67 BPM 生成的 Synthwave 曲目，叠加 32 kHz `night-foley` 切片组（脚步、金币、滑板、喷气、镜头快门等），支持总线压缩、延迟回声、闪避与暂停/结算变奏。
- **渲染**：Three.js r178、WebGL2、ACES Filmic、EffectComposer + UnrealBloomPass + 自定义镜头后期（抗锯齿、景深、速度线、残影、暗角）、动态分辨率与按帧率自动降/升画质。

## 操作

| 动作 | 键盘 | 触屏 / 鼠标 |
| --- | --- | --- |
| 左 / 右变道 | `←` / `→` 或 `A` / `D` | 左右滑 |
| 跳跃 | `↑` 或 `W` | 上滑 |
| 翻滚 / 空中急坠 | `↓` 或 `S` | 下滑 |
| 悬浮滑板（护盾 18 s） | `空格` | 左下角滑板按钮 / 界面上滑 |
| 暂停 / 返回 | `Esc` 或 `P` | 左上角暂停 / 返回按钮 |
| 确认 / 开始 / 再跑一次 | `Enter` | 点击按钮 |
| 衣橱 / 拍照细节 | `Z`（特写开关） | 滚轮 / 按钮 |

触屏判定阈值：`clamp(0.043 × min(视口宽,高), 17, 31) px`；鼠标悬停会让角色视线跟随；点击 Logo 或主角会触发互动音效。

## 目录

```
.
├── index.html                  # 本地运行入口（源站 HTML 去 CF 脚本 + noindex/归属 meta）
├── assets/                     # 29 个运行时资源（与源站逐字节一致）
├── server.mjs                  # 零依赖静态服务器（npm start）
├── package.json                # start / verify / qa 等脚本
├── manifest.json               # 59 个取证文件的路径、字节数、SHA-256
├── mirror/                     # 只读取证：原始 HTML + assets/ 副本
├── analysis/
│   ├── app.pretty.js           # 应用 bundle 展开（20,824 行，全项目行号坐标系）
│   ├── engine.pretty.js        # 图形/加载器 addon chunk 展开（16,536 行）
│   └── index.pretty.css        # 样式展开（4,001 行）
├── docs/
│   ├── REVERSE_ENGINEERING.md  # 逆向分析：架构、状态机、常量、配方、音频、渲染
│   ├── VERIFICATION.md         # 对拍与自动化验收记录
│   └── qa-report.json          # 35 项自动化检查的原始结果
├── screenshots/                # 本地走查截图（qa/ 下 17 张 + 源站/local 首页对比）
├── scripts/
│   ├── verify.mjs              # 完整性门
│   └── make-manifest.mjs       # 重新生成 manifest
└── tools/                      # 可选的探索/走查脚本（shot.py / pages.py / fullrun.py / qa.py）
```

## 验证结论（摘要）

- `npm run verify`：59/59 哈希通过，29/29 运行时资产与取证镜像一致，12 条 HTML 资源引用全部存在，无外部运行时请求。
- `npm run qa`：35/35 通过，0 控制台错误、0 页面异常、0 外联请求；覆盖设置/帮助/每日集字/衣橱/拍照下载/滑板/飞行/跑酷/暂停/退出结算/统计/纪念票。
- 同一 1440×900 视口下，本地首页与源站首页截图的平均绝对通道差为 `[0.24, 0.386, 0.631]`（0–255），差异全部来自雨滴、霓虹闪烁与跑马灯相位；代码与资产逐字节一致。
- 目标站运行期请求只落在自身的 `/assets/` 静态资源与 Cloudflare 注入脚本上；无 API、无 WebSocket、无字体/图片 CDN。本地运行不请求 `latin-ext` 字体（无对应字符），其余资源按需加载，无任何外联。

详细逆向与验证见 [docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md) 与 [docs/VERIFICATION.md](docs/VERIFICATION.md)。

## 版权与使用边界

- 来源：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（2026-12-16 抓取）。
- 本仓库不是官方版本，与原作者无关联；未获得再分发授权。
- 当前默认：本地私有、`noindex,nofollow`、不部署、不对外分发。
- 若需公开部署或商业使用，请先逐项确认角色模型（`melody-*.glb`、`blue-rose-*.glb`、`moonwing-*.glb`、`jade-dumpling-*.glb`）、美术贴图、字体（Outfit，SIL OFL）、Three.js（MIT）与音频素材的许可，并取得原作者的明确同意。法务判断与公开决定由你做出。
