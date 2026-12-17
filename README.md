# 霓虹夜跑 · Midnight Melody（复刻 + v2 扩展）

对公开站点 <https://midnight-melody-night-run.jaoz9657.chatgpt.site/> 的取证式本地复刻，并在其上完成 **v2 夜跑俱乐部扩展层**：多角色、角色专属被动/音效/拖尾/HUD 主题、本地排行榜、滑板双击、柠檬茶/零卡拿铁彩蛋与 4 套场景氛围主题。

原版 29 个资源与 `mirror/` 证据树保持逐字节不变；v2 通过确定性桥接 + 独立 `mod/` 模块实现，随时可回退到纯原版。

> **非官方学习复刻**：默认 `noindex`、私有、不公开部署。原站及其角色、美术、音频、文案、模型的权利归原作者所有；公开或再分发前请自行完成版权确认。详见文末「版权与使用边界」。

## 界面预览

| v2 主菜单 | 角色选择（实时切换 3D 造型） |
| --- | --- |
| ![v2 主菜单](screenshots/v2/01-menu-v2.png) | ![角色选择](screenshots/v2/08-character-moonwing.png) |
| **场景主题 · 暴雨夜** | **跑酷 · 柠檬茶彩蛋 + 角色拖尾** |
| ![暴雨夜](screenshots/v2/03-theme-storm.png) | ![跑酷彩蛋](screenshots/v2/15-play-egg-token.png) |

更多截图：`screenshots/v2/`（角色、主题、排行榜、跑酷、结算角色卡片）与 `screenshots/qa/`（原版 17 张回归走查）。

## 快速开始

```bash
npm start
# prestart 自动重建 v2 bridge，然后打开 http://127.0.0.1:4173/
```

- 不需要 `npm install`（零依赖，Node 22+；本机 Node 24 已验证）。
- 自定义端口/监听地址：`PORT=8080 HOST=0.0.0.0 npm start`。
- 必须经 HTTP 访问；直接双击 `index.html`（`file://`）会被浏览器的 ES Module CORS 策略拦截。

```bash
npm run verify            # 基线完整性 + 黄金资产一致性 + v2 bridge 确定性 + 扩展文件
npm run qa                # 原版 35 项全流程回归（v2 开启下）
npm run qa:v2             # v2 功能 33 项检查
npm run build             # 仅重建 assets/index-Dee0T0XJ.v2.js
npm run build:characters  # 重新生成 3 个配色 GLB 与 4 张头像（Python + Pillow + numpy）
```

## v2 新增内容

- **四名夜跑角色**（主菜单右侧「角色」）：
  - **大王 Melody**：均衡/收集 — 洋紫荆结算 +20 星币/朵；钢琴 + 玻璃风铃音色；玫瑰拖尾；衣橱两套造型自由切换。
  - **月白**：飞行/驭风 — 喷气/守宫飞行 +1.8 秒，高空星币吸附 +25%；木琴 + 云铃音色；月光星屑拖尾；冰蓝 HUD。
  - **丸仔**：生存/铁壁 — 滑板护盾 22 秒（+4），破板/结束冷却 −2 秒；鼓点 + 木鱼音色；蒸汽尾焰；暖橙 HUD。
  - **茶茶**：经济/茶记 — 每 10 枚星币多得 1 枚，宝箱金币 +15%，每局多一杯彩蛋饮料，彩蛋奖励 ×1.5；拨弦 + 杯碟音色；柠檬/茶叶拖尾；奶油绿 HUD。
  - 3 名新角色均拥有独立 3D 配色模型（同骨架重制贴图）、专属头像、角色熟练度（局数/里程/Lv）与持久化选择；选中实时换装、换 HUD 主色、换拖尾。
- **角色专属音效层**：独立 WebAudio 合成器覆盖金币、起跳、翻滚、变道、滑板、破板、喷气、踉跄、结算、UI 与彩蛋提示；新角色启用时核心 SFX 自动压低到 56%，专属音色为主导，仍受全局音效滑杆控制。
- **本地排行榜**（主菜单「排行」）：本周榜（ISO 周自动重置）/ 历史总榜 / 角色杯（按角色筛选），含本地传说车手基准成绩与玩家真实成绩同榜排序、我的最佳、昵称编辑（最多 12 字）、你的成绩高亮；每局结算自动入榜。
- **结算角色卡片**：结算页自动追加本局角色、加成明细（花意 / 宝箱 / 彩蛋 / 茶记星币）与合计星币；加成真实写入存档余额。
- **滑板双击**：跑酷中在画面上 330 ms 内双击/双触（位移 <28 px）即使用滑板，与空格/左下角按钮共用护盾、冷却与排队逻辑。
- **柠檬茶 / 零卡拿铁彩蛋**：每局赛道投放两杯（茶茶多一杯），带 3D 投影图标、名称与奖励；拾取触发粒子爆裂、专属音效与 Toast。柠檬茶 +12、零卡拿铁 +24 星币，计入结算加成。
- **4 套场景主题**（主菜单「主题」）：经典霓虹（原版参数）、暴雨夜（冷雾/暴雨/低曝光）、跨年烟花（紫粉夜空/烟花/高辉光）、中秋灯夜（暖金孔明灯/浮尘）；实时作用于主界面、跑酷与结算并持久化。
- **存档**：核心进度仍用 `hk.midnight-melody.save.v1`；扩展数据使用 `hk.midnight-melody.meta.v2` 与 `hk.midnight-melody.leaderboard.v2`，与旧档兼容。

更细的设计、被动数值、钩子与扩展方式见 [docs/V2_EXTENSION.md](docs/V2_EXTENSION.md)。

## 原版复刻保证

| 文件 | 处理 |
| --- | --- |
| `assets/` 下原始 29 个资源 | **与源站逐字节一致**；`mirror/assets/` 保留取证副本；`npm run verify` 持续校验 |
| `assets/index-Dee0T0XJ.v2.js` | 由 `scripts/runtime-build.mjs` 从原始 `mirror/assets/index-Dee0T0XJ.js` 末尾追加 `window.__MM` 桥接生成（+250 字节，可 `--check` 复现） |
| `mod/` | v2 扩展层：角色、音频、主题、排行榜、彩蛋、UI；仅覆盖实例方法，不改核心源码 |
| `assets/char-*.glb`、`mod/assets/avatar-*.webp` | `scripts/build-characters.py` 从原站 GLB/头像二次加工生成的同骨架配色变体 |
| `index.html` | 去 Cloudflare 注入脚本；新增 `noindex`/`replica-of`/`description`；入口换为 v2 bundle + `mod/main.css` + `mod/main.js` |
| `server.mjs` | 本地零依赖静态服务器（MIME / 缓存 / 路径穿越检查），不参与逻辑 |

因此原版 UI、音效、动作、数值、状态机、存档与源站同源；v2 只做增量扩展，经典主题 + Melody 默认状态下保持原版体验。

## 操作

| 动作 | 键盘 | 触屏 / 鼠标 |
| --- | --- | --- |
| 左 / 右变道 | `←` / `→` 或 `A` / `D` | 左右滑 |
| 跳跃 | `↑` 或 `W` | 上滑 |
| 翻滚 / 空中急坠 | `↓` 或 `S` | 下滑 |
| 悬浮滑板（基础 18 s，丸仔 22 s） | `空格` | 左下角按钮 / **双击画面** |
| 暂停 / 返回 | `Esc` 或 `P` | 左上角暂停 / 返回 |
| 确认 / 开始 / 再跑一次 | `Enter` | 点击按钮 |
| 衣橱 / 拍照细节 | `Z` | 滚轮 / 按钮 |
| 角色 / 主题 / 排行 | 点击主菜单右侧悬浮按钮 | 同左 |

## 目录

```
.
├── index.html                      # 本地入口（v2 bundle + mod 资源）
├── server.mjs / package.json       # 零依赖服务器与脚本
├── assets/                         # 原始 29 个资源（未改） + v2 bundle + 3 个角色 GLB
├── mirror/                         # 只读取证：原始 HTML + assets/
├── manifest.json                   # 59 个基线取证文件的 SHA-256
├── mod/
│   ├── main.js / main.css          # 扩展启动与样式
│   ├── content.js                  # 角色 / 主题 / 彩蛋 / 榜单基准数据
│   ├── store.js                    # meta、排行榜、周榜、熟练度
│   ├── audio.js                    # 角色专属合成音色层 + 原 SFX duck
│   ├── themes.js                   # 4 套环境参数（雾/曝光/Bloom/灯光）
│   ├── gameplay.js                 # 角色 GLB rig、被动、滑板双击、彩蛋、结算钩子
│   ├── fx.js                       # 2D 覆盖层：拖尾、彩蛋投影、暴雨/烟花/孔明灯
│   ├── ui.js                       # 角色/主题/排行榜面板、Toast、结算注记
│   └── assets/avatar-*.webp        # 角色头像（4 张）
├── analysis/                       # 展开后的 bundle、CSS、材质/角色预览
├── docs/
│   ├── REVERSE_ENGINEERING.md      # 原版逆向分析（架构、状态机、常量、音频、渲染）
│   ├── V2_EXTENSION.md             # v2 设计、数值、钩子与边界
│   ├── VERIFICATION.md             # 基线 + v2 验证记录
│   ├── qa-report.json              # 原版 35 项回归结果
│   └── v2-qa-report.json           # v2 33 项检查结果
├── scripts/
│   ├── runtime-build.mjs           # 生成/校验 v2 bridge bundle
│   ├── build-characters.py         # 生成配色 GLB 与头像
│   ├── verify.mjs                  # 完整性门
│   └── make-manifest.mjs
├── screenshots/                    # 原版与 v2 截图（v2/、qa/、mobile-*.png）
└── tools/                          # Playwright 走查脚本（qa.py、v2-qa.py 等）
```

## 验证结论（摘要）

- `npm run verify`：基线 59/59 哈希通过、黄金资产 29/29 与取证镜像一致、v2 bridge 确定性通过、16/16 扩展文件齐全、14 条本地引用全部存在。
- `npm run qa`：原版 **35/35** 回归通过（v2 开启下），0 控制台错误、0 页面异常、0 外联。
- `npm run qa:v2`：v2 **33/33** 通过；覆盖 4 角色切换与被动、22 s 护盾、双击滑板、彩蛋拾取与结算加成、排行榜/角色杯/昵称、4 套主题与经典环境还原、月白飞行包络、茶茶金币/宝箱、结算角色卡片。
- 原版：同一 1440×900 视口下，本地与源站首页截图平均绝对通道差 `[0.24, 0.386, 0.631]`（0–255），差异仅来自动态雨滴/霓虹/Logo 相位。

详细记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)、[docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md)、[docs/V2_EXTENSION.md](docs/V2_EXTENSION.md)。

## 版权与使用边界

- 来源：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（2026-12-16 抓取）。
- 本仓库不是官方版本，与原作者无关联；未获得再分发授权。
- 当前默认：本地私有、`noindex,nofollow`、不部署、不对外分发。
- v2 的新角色模型、头像、配色、主题均由原站资产二次加工；沿用原素材的版权与限制。若需公开部署或商业使用，请先逐项确认角色模型（`melody-*`、`blue-rose-*`、`moonwing-*`、`jade-dumpling-*`、`char-*`）、美术贴图、字体（Outfit，SIL OFL）、Three.js（MIT）与音频素材许可，并取得原作者明确同意。公开决定由你做出。
