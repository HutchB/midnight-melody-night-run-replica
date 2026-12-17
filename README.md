# 霓虹夜跑 · Midnight Melody（复刻 + v2.1 夜跑俱乐部）

对公开站点 <https://midnight-melody-night-run.jaoz9657.chatgpt.site/> 的取证式本地复刻，并在其上完成 **v2.1 夜跑俱乐部扩展**：10 名角色、10 块属性滑板、10 台属性飞行器、12 项道具/彩蛋图鉴、全服共享排行榜（全服总榜 / 本周榜 / 我的记录 / 角色杯 + 自己起名）、4 套场景主题、滑板双击与 4 种港式彩蛋。

原版 29 个资源与 `mirror/` 证据树保持逐字节不变；扩展通过确定性桥接 + 独立 `mod/` 模块 + `server.mjs` 排行榜 API 实现，随时可回到纯原版。

**丸仔（Wonton）现已是全新 Blender 3D 建模角色**（不是换色）：从零建模的头/五官/头发/红夹克/短裤/球鞋/鱼蛋碗帽，沿用原 151 根骨骼驱动原版动作，详见 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md)。

**公网地址（ZCode Sites 托管）**：<https://midnight-melody-run-2sj6.zai.site>。页面仍带 `noindex,nofollow`；排行榜存在云端实例的临时 `$DATA_DIR`，实例重启后会清零（见「公网部署」）。

> **非官方学习复刻**：原站及其角色、美术、音频、文案、模型的权利归原作者所有；公开或再分发前请自行完成版权确认。详见文末「版权与使用边界」。

## 界面预览

| 主菜单（角色 / 装备 / 主题 / 排行） | 10 名夜跑角色（按需载入 3D 造型） |
| --- | --- |
| ![v2.1 主菜单](screenshots/v21/01-menu.png) | ![角色](screenshots/v21/02-characters.png) |
| **装备库 · 10 滑板 / 10 飞行器 / 道具** | **全服共享排行榜（真实双玩家）** |
| ![装备](screenshots/v21/03-equipment-boards.png) | ![全服榜](screenshots/v21/09-leaderboard-two-players.png) |
| **道具 / 彩蛋图鉴（12 项）** | **跑酷 · 午夜黑膠开局护盾 + 角色拖尾** |
| ![道具](screenshots/v21/05-equipment-items.png) | ![跑酷](screenshots/v21/06-play-vinyl-shield.png) |

更多截图在 `screenshots/v21/`（角色、滑板、飞行器、道具、全服榜、我的记录、跑酷）、`screenshots/accessories/`（换色角色的烘焙 3D 配件实拍）、`screenshots/wonton-3d/`（全新 Blender 3D 角色丸仔：五视图渲染 + 游戏内菜单/跑酷/滑板实拍）与 `screenshots/v21-mobile-*.png`（移动端）。

## 快速开始

```bash
npm start
# prestart 自动重建开发用 v2 bridge，然后打开 http://127.0.0.1:4173/
```

- 运行与 `npm run verify` **不需要 `npm install`**（服务器零依赖，Node 22+；本机 Node 24 已验证）；只有重新构建安全包时才需要 `npm install` 安装 `esbuild` / `javascript-obfuscator` 两个开发依赖。
- 生产入口 `index.html` 只加载 `assets/app.<hash>.js` 与 `assets/app.<hash>.css`（已构建并入库）；读取 `mod/` 源码的 QA 页面 `qa.html` 只有在 `MM_QA=1` 时才可访问。
- 自定义端口/监听地址：`PORT=8080 HOST=0.0.0.0 npm start`；排行榜数据目录：`MM_DATA_DIR=/path/to/data npm start`。
- 必须经 HTTP 访问；直接双击 `index.html`（`file://`）会被浏览器的 ES Module CORS 策略拦截。
- 修改 `mod/*.js` 或 `mod/main.css` 后必须运行 `npm run build:secure` 重新生成安全包，否则 `npm run verify` 会报构建过期。

```bash
npm run verify             # 基线完整性 + 黄金资产 + bridge 确定性 + 扩展文件 + 安全构建哈希/SRI/新鲜度
npm run build:secure       # 生产构建：合并 + 混淆 + 哈希资源 + 更新 index.html SRI（需 npm install）
npm run package:public     # 生成 dist/ 纯部署目录（仅 index.html、公开 assets、server.mjs）
npm run qa                 # 原版 35 项全流程回归（生产入口，DOM 断言）
npm run qa:prod            # 生产安全与功能验收 51 项（CSP/封禁路径/限流/无调试全局/UI/语音/共享榜）
npm run qa:v21             # v2.1 功能 51 项检查（MM_QA 隔离服务器 + /qa.html + 双玩家共享榜 + 3D 配件）
npm run qa:mobile          # 移动端 390×844 截图走查（MM_QA 隔离服务器）
npm run build              # 仅重建开发用 assets/index-Dee0T0XJ.v2.js
npm run build:characters   # 重建 9 个配色 GLB 与 10 张头像（Python + Pillow + numpy）
npm run build:accessories  # 向 8 个换色角色 GLB 烘焙 66 个 3D 造型配件（纯 Python，可重复执行；跳过全新建模的丸仔）
npm run voices:generate    # 用服务端环境变量 FISHAUDIO_API_KEY 重新生成 20 条角色语音（可选）
```

> 语音 API Key **不写入仓库、不进入浏览器**：仅在需要重新生成语音时通过 `FISHAUDIO_API_KEY` 环境变量提供；页面只加载已生成的 `assets/voice-*.mp3`，服务器仅白名单放行 `.mp3`。

## v2.1 新增内容

### 10 名角色（不同被动 / 提示音 / 拖尾 / HUD / 真人语音 / 3D 配件）
大王 Melody（花意：洋紫荆 +5/朵）、月白（飞行 +1.8s、吸附 +25%）、丸仔（护盾 +4s、冷却 −2s）、茶茶（每 10 币 +1、宝箱 +15%、彩蛋 ×1.5）、红Van（双倍 +4s）、星仔（磁铁 +3s、吸附 +15%）、蛋挞（宝箱 +20%）、叮叮（踉跄 −35%、冷却 −1s）、糖水（多 1 杯彩蛋、彩蛋 ×1.25）、夜莺（正拍/擦身额外 +10 分）。

- 每名角色独立 3D 模型（`assets/char-*.glb`）、头像、专属 WebAudio 音色包、拖尾粒子与 HUD 主色；3D 造型按需加载，启动时仍只加载原版 2 个 rig。
- **全新全身 3D 角色：丸仔（Wonton）**：由 Blender 4.5.4 LTS 便携版 + `scripts/build-new-character-blender.py` 从零程序化建模（头、分层大眼五官、栗色短发、红夹克、奶油衬衫、鱼蛋胸章、松石绿短裤、白袜红白球鞋、蓝白瓷鱼蛋碗帽），含 30 个 PBR 材质 primitive、27,991 顶点、沿用原版 151 根骨骼，直接复用全部原版动作；见 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md) 与 `screenshots/wonton-3d/`。
- **其余 8 名换色角色：66 个烘焙 3D 造型配件**：`scripts/add-accessories.py` 给 8 名角色分别烘焙了挂在 `head` / `chest` 骨骼上的独立 3D 网格，随原版程序化动作一起运动 —— 月白（金色光环 + 冰蓝双翼）、茶茶（珍珠奶茶背包 + 茶叶发夹）、红Van（红Van司机帽 + 红色小巴背包）、星仔（星环 + 侧星 + 彗星拖尾）、蛋挞（鸡蛋仔帽 + 奶油 + 黄油）、叮叮（金色电车铃帽 + 电车路线牌）、糖水（糖水杯帽 + 芒果 + 勺子）、夜莺（紫羽冠 + 渐变羽翼）。这些是真正写入 GLB 的 3D 网格与 PBR 材质，不只是贴图换色。
- **角色语音（Kitta Audio）**：10 名角色各 2 条由 Kitta Audio API 生成的 MP3 语音（起跑 + 终点，共 20 条，约 1.1 MB，`assets/voice-<角色>-<start|finish>.mp3`）；切换角色/点击试听/起跑 `go`/终点 `finish` 时播放并在底部显示字幕条，支持音效滑杆与静音；粤语/普通话按角色人设分配。
- 语音生成脚本 `scripts/generate-voices.py` 只从服务端 `FISHAUDIO_API_KEY` 读取密钥，密钥不入库、不打进前端；角色面板「角色语音」行可分别试听起跑/终点语音。
- **说明**：丸仔已是**从零建模的全新全身 3D 角色**；其余 8 名新角色仍是原骨架换色 + 烘焙 3D 配件 + 新人设/被动/音色/语音/拖尾（基础身体仍复用 Melody 原蒙皮）。如果要继续把其他角色也做成全新全身模型，方案见下方「模型是怎么做的 / 真正的新角色需要什么」。

### 10 块滑板 + 10 台飞行器 + 12 项道具/彩蛋
- 每件装备都有属性加成并与角色被动叠加；在「装备」面板用星币购买/装备（原版 4 板 / 2 飞行器沿用核心存档，新增 6 板 / 8 飞行器独立拥有）。
- 滑板：护盾、冷却、喷气、每 N 币 +1、开局自动护盾、金币结算 %；飞行器：飞行时长、高空吸附范围、落地无敌、金币结算 %。
- 新增彩蛋：菠萝油 +18、鸡蛋仔 +20（与柠檬茶 +12、零卡拿铁 +24 合计 4 种，每局按角色投放 4–5 杯）；「装备 → 道具 / 彩蛋」实时列出当前配装的有效数值。
- 叠加示例：月白 + 火箭布丁 + 星月鳳凰 = 9.6 + 1.8 + 1.6 + 3.0 = **16.0 秒**飞行；叮叮 + 雨夜渡輪 = 冷却 8 − 1 − 2 = **5 秒**。

### 全服共享排行榜（真实多人，不是本地假对手）
- `server.mjs` 新增零依赖排行榜 API，数据存 `data/leaderboard.json`（不入库）；所有访问同一服务器的玩家共享同一张榜。
- 四个标签：**全服总榜 / 本周榜 / 我的记录 / 角色杯**；无 NPC 基准，全是真实玩家成绩；每人每个榜单取最佳一局，自己那行高亮。
- **自己起名**：首次打开排行榜弹出“先给自己起个名字”（1–12 字）；改名会同步更新你在全服榜的全部历史成绩；未起名前用 `车手XXXX` 占位。
- 每局结算自动提交；离线/弱网自动进入本地补交队列，下次打开排行榜或启动时补交。
- 本地 `npm start` 默认只监听本机；局域网用 `HOST=0.0.0.0`。公网已部署到 ZCode Sites（见「公网部署」）。
- API：`GET /api/health`、`GET /api/leaderboard?scope=all|week&character=&playerId=`、`GET /api/me?playerId=`、`POST /api/scores`、`POST /api/profile`。

### 保留的 v2 内容
- 4 套场景主题（经典霓虹 / 暴雨夜 / 跨年烟花 / 中秋灯夜）；
- 跑酷中双击画面使用滑板（330 ms 内双击/双触，位移 <28 px）；
- 结算页“本局角色”加成卡片；角色熟练度 Lv。

## 模型是怎么做的 / 真正的新角色需要什么

**当前技术四层（丸仔的新全身模型已用免费 Blender 完成，零额度、零外部 3D 服务）**：
1. **换色层（其余 8 名角色）**：`scripts/build-characters.py` 读取原版 `melody-B2SFoUNW.glb` / `blue-rose-CBKbfkJM.glb`，对 4096² 内嵌贴图分区重新着色（保护肤色/五官）、降采样到 1536²/2048² 并重打包 GLB；头像同规则生成。
2. **烘焙 3D 配件层（其余 8 名角色，66 个部件）**：`scripts/add-accessories.py` 用纯 Python 程序化建模（球、圆柱、圆环、五角星棱柱、盒体等，带法线与 PBR 材质），把 66 个 3D 网格追加进 8 个角色 GLB，作为 `head` / `chest` 骨骼的子节点；加载后随原版动作摆动，支持幂等重跑（`extras.mmAccBase`）。
3. **全新全身 3D 建模层（丸仔）**：下载便携版 **Blender 4.5.4 LTS（Windows x64，381.4 MB zip，解压到忽略目录 `tools/_tmp/blender/`，不提交）**，用 `scripts/build-new-character-blender.py` 在 Blender 里从零建模并导出 `assets/char-wonton.glb`：
   - 设计全套由 agent 完成：Q 版鱼蛋铺少东「丸仔」——圆脸大眼、栗色蓬松短发、红夹克 + 奶油衬衫 + 金扣 + 鱼蛋胸章、松石绿短裤、白袜红白球鞋、蓝白瓷碗鱼蛋碗帽（汤 + 三颗鱼蛋 + 葱花 + 筷子）。
   - 纯 Python 程序化生成 27,991 顶点 / 29,984 面的 30 组 PBR 材质网格；导入原版 GLB 仅保留 151 根骨骼，每个部件按骨骼权重组绑定并合并为单一蒙皮网格；复用原版全部程序化动作（跑/跳/翻滚/滑板/飞行/踉跄/撞车/坐姿）。
   - 自测：Blender Cycles CPU 渲染正面/3/4/背面/侧面/脸部特写 5 张预览 + 游戏内主菜单/跑酷背面/悬浮滑板实拍，修正了刘海/眉毛旋转偏移、碗帽高度、翻领尺寸与嘴型；`verify` 与 `v21-qa` 增加 GLB 结构/蒙皮 primitive 检查。完整记录见 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md)。
4. **绑定与动画层**：角色 GLB 沿用 Melody 的 151 根骨骼命名；按需载入原 `hero.rigs` 后直接复用原版程序化动作。滑板/飞行器复用原版板模/坐骑模（`base` 映射）。

**现在是什么水平**：丸仔 = **全新全身 3D 模型**（非换色、非换皮，服装/配饰/五官/身体轮廓全部重建）；其余 8 名新角色 = 原骨架换色 + 烘焙 3D 造型配件 + 新人设/被动/音色/语音/拖尾。要继续把其他角色也做成全新全身模型，可选：

1. **方案 A：Blender 脚本建模（免费，已验证可行，我可全程用 agent/命令行操作）**
   - 无需你安装软件；设计可完全交给我，也可以给参考图/关键词（我会先出 3D 草模 + Cycles 多视图渲染自检，再进入游戏验证）。
   - 当前环境已下载 Blender 4.5.4 LTS 便携版；命令：`tools/_tmp/blender/blender-4.5.4-windows-x64/blender.exe -b --python scripts/build-new-character-blender.py -- --out assets/char-wonton.glb --render screenshots/wonton-3d`。
   - 单个全新角色约 1–2 天（含设计、建模、绑定、渲染迭代、游戏内验证）；丸仔为第 1 个样板，红Van/星仔等可沿用同一管线。
2. **方案 B：图生 3D 服务（可选，需账号/额度）**
   - Tripo / Meshy / Rodin 等通常有少量免费网页额度（要注册/登录，可能有水印、导出或并发限制；API 一般另计费，具体以各站当前政策为准）。若你提供 API Key 或可登录账号 + 参考图，我可生成贴图网格再用 Blender 清理、重定向到原骨架并接入。
3. **方案 C：直接给现成带骨骼 3D 模型（最直接）**
   - `.glb` / `.fbx`（带贴图与骨骼）。推荐骨骼命名：`pelvis, waist, spine, chest, neck, head, hip_r/l, knee_r/l, ankle_r/l, toe_r/l, upper_r/l, collar_r/l, elbow_r/l, palm_r/l, fingers_r/l`；可选 `wave0..3_r/l`、`rose` + `corolla`。骨骼不同也可 retarget，但成本更高；接入约 1–2 小时/角色。
4. **补充**：角色语音已用你给的 Kitta Audio 密钥生成 20 条，无需额外素材；若以后要真人录音，每角色 3–6 条 1–2 秒 wav/ogg/mp3 可替换。

**我的建议**：剩下 8 名角色继续走免费的 **方案 A**（用已就位的 Blender + 同一套程序化建模管线，我可以自己做设计、出多视图渲染、自己测试验收），不需要注册第三方或花额度；只有想快速得到写实贴图模型时才考虑方案 B。

## 公网部署（ZCode Sites）

- 线上地址：<https://midnight-melody-run-2sj6.zai.site>（站点 ID `2133416273953677312`，部署记录见 `.zcode-site.json`）。
- 构建方式：用 `scripts/package-public` 同样的公开面打包到 `.zcode-site/stage/`（`index.html` + 69 个公开 `assets/*` + `server.mjs` + 极简 `package.json` + `start.sh`），**不含** `mod/` 源码、`qa.html`、开发 bundle、文档、分析、镜像、工具、数据与任何密钥；打包后约 67 MB（解包约 94 MB），满足 ZCode Sites ≤200 MB 限制。
- 云端启动：`start.sh` 以 `HOST=0.0.0.0 PORT=3000` 前台启动 `node server.mjs`，`MM_DATA_DIR` 指向云端可写的 `$DATA_DIR`；`/qa.html`、`/mod/*`、开发 bundle 全部 404，CSP / SRI / 安全头 / API 限流保持生效。
- 已验证：ZCode `check` 本地健康检查 `{"status":"live","httpStatus":200}`；部署成功且 `GET /` 返回 200；线上探测 `/`、`/api/health`、安全 JS、语音 MP3、头像均 200，`/qa.html`、`/mod/main.js`、`/server.mjs`、`/docs/VERIFICATION.md` 均 404。云平台健康检查通过、`site is live`。
- **已知限制**：ZCode Sites 为单实例、`$DATA_DIR` 为临时存储，实例重启/回收后**全服排行榜数据会清零**；截图/文件不会持久化。如果要把排行榜做成永久存档，需要接入外部数据库/对象存储（当前未接）。站点保留 `noindex,nofollow`，不主动进搜索引擎；版权与公开决定由你承担。
- 后续更新：修改源码 → `npm run build:secure` → 重建 `.zcode-site/stage/`（或 `npm run package:public` 后同步公开文件）→ `zcode-site deploy .zcode-site/stage`。

## 原版复刻保证

| 文件 | 处理 |
| --- | --- |
| `assets/` 下原始 29 个资源 | **与源站逐字节一致**；`mirror/assets/` 保留取证副本；`npm run verify` 持续校验 |
| `assets/index-Dee0T0XJ.v2.js` | 由 `scripts/runtime-build.mjs` 从原始 `mirror/assets/index-Dee0T0XJ.js` 末尾追加 `window.__MM` 桥接生成（+250 字节，可 `--check` 复现）；**仅开发/QA 使用，生产不加载且被服务器禁止访问** |
| `assets/app.<hash>.js` / `.css` | `scripts/build-secure.mjs` 生成的生产包：黄金包与扩展层合并、扩展部分混淆、无 sourcemap、无调试全局；哈希文件名 + `index.html` SRI |
| `mod/` | 扩展层源码：内容数据、存档、在线榜客户端、角色音色、主题、被动玩法、2D 粒子、UI；生产环境不直接提供这些源码文件 |
| `assets/char-wonton.glb` | **全新 Blender 从零建模**（`scripts/build-new-character-blender.py`，30 个 PBR 材质 primitive / 151 骨骼 / 27,991 顶点） |
| `assets/char-{moonwing,chacha,redvan,star,eggtart,dingding,tongsu,nightingale}.glb` | `scripts/build-characters.py` 生成的同骨架换色 GLB，再由 `scripts/add-accessories.py` 烘焙 66 个 3D 造型配件（骨骼子节点） |
| `assets/avatar-*.webp`、`assets/voice-*.mp3` | 10 张角色头像；Kitta Audio 生成的 20 条角色语音（起跑/终点），由 `scripts/generate-voices.py` 产出 |
| `server.mjs` | 零依赖静态服务器（白名单 + CSP/安全头 + QA 隔离）+ 共享排行榜 API（`data/leaderboard.json` + 限流） |
| `index.html` | 生产入口：去 Cloudflare 注入脚本；新增 `noindex` / `replica-of` / `description`；只加载带 SRI 的安全哈希包 |
| `qa.html` | 开发/QA 入口：加载 v2 bundle + 可读 `mod/main.js` + `mod/main.css`；仅 `MM_QA=1` 可访问 |

## 防逆向与安全加固

> **先说实话**：浏览器端 JS / WASM / 模型 / 音频最终都要被客户端执行或下载，**不存在能绝对阻止逆向的纯前端方案**。这里的加固目标是：① 大幅提高“看源码、抄结构、改数值、找隐藏接口”的成本；② 不把源码、文档、分析稿、开发 bundle、数据文件和 QA 工具暴露在公网；③ 把排行榜防作弊与密钥类保障放到服务端/部署层，而不是依赖前端。

当前已落地的分层加固：

1. **构建期合并 + 混淆（`scripts/build-secure.mjs`）**
   - 生产只发布一个合并后的 ES Module：原始黄金 bundle + 内联扩展 IIFE；扩展部分用 `esbuild` 压缩后再经 `javascript-obfuscator` 混淆（十六进制标识符、字符串数组 base64、自防护、禁用 console 输出等）。
   - 桥接对象改为构建时随机的**私有变量**（`__mmBridge_<hex>`），不再是 `window.__MM`；生产入口以 `debug:false` 启动，`window.__MOD` 不挂载。运行时验证 `window.__MM`、`window.__MOD` 均为 `undefined`。
   - 输出无 sourcemap，文件名带内容哈希（`app.<sha256前10位>.js/css`），旧构建自动清理；`index.html` 通过 `MM-SECURE` 块引用并带 `integrity="sha384-…"` 的 SRI。
   - 说明：黄金原版部分为保持 29 个基线资源逐字节不变而保留原始代码；被混淆的是 v2.1 扩展部分（角色/装备/排行榜/UI 逻辑）。这既满足原版对拍与可回滚，也避免把新增业务逻辑以明文源码直接送到浏览器。

2. **服务端只暴露白名单（`server.mjs`）**
   - 只允许 `/`、`/index.html` 与 `/assets/<安全文件名>`（白名单扩展名）；`/qa.html`、`/mod/*`、开发 bundle（`index-Dee0T0XJ.js`、`index-Dee0T0XJ.v2.js`）仅在 `MM_QA=1` 时开放。
   - `mirror/`、`analysis/`、`docs/`、`README.md`、`manifest.json`、`scripts/`、`tools/`、`package*.json`、`server.mjs`、`data/`、`.git/` 等一律 404；路径穿越（`../`、`%2e%2e`）返回 404。
   - 响应头：严格 `Content-Security-Policy`（`default-src 'self'`、`script-src 'self'`、`connect-src 'self' blob:`、`object-src 'none'`、`frame-ancestors 'none'` 等）、`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: no-referrer`、`Permissions-Policy`，HTML 另带 `X-Robots-Tag: noindex, nofollow`。
   - 排行榜 API：同源优先（默认不返回 CORS 头，跨域需显式 `MM_ALLOW_ORIGIN`）；按 IP 限流（写 20 次/10 秒、读 180 次/10 秒，超限 429 + `Retry-After`）；字段/长度/分数合理性校验与 runId 幂等；未预期异常只返回通用 500，不泄露堆栈；数据写入 `MM_DATA_DIR`（默认 `data/`，位于静态白名单之外）。

3. **QA 与生产隔离**
   - `qa.html` 与 `mod/` 源码只在 `MM_QA=1` 的开发/测试服务器上可用；生产启动（默认）不暴露任何调试入口。
   - 自动化测试：`npm run qa:prod` 对新起生产服务验证封禁路径、CSP/安全头、无调试全局、内联脚本被 CSP 拦截、限流、生产 UI/角色懒加载/装备/主题/全服榜与开跑；`npm run verify` 校验安全构建产物哈希、输入新鲜度、SRI 与 `index.html` 无开发引用。

4. **纯部署产物（`npm run package:public`）**
   - 生成 `dist/`：只有 `index.html`、公开 `assets/`（排除两个开发 bundle）、`server.mjs` 和极简 `package.json`；不含源码、文档、分析、镜像、工具、脚本、构建清单或数据。`dist/` 已在 `.gitignore`。
   - 部署建议：放在 HTTPS 反向代理后；用 `MM_DATA_DIR` 指向持久化目录；不要设 `MM_QA=1`；只有确有跨域前端时才设置 `MM_ALLOW_ORIGIN`；对公网开放前请评估排行榜账号体系/服务端回放校验等更强的防作弊措施（当前排行榜是匿名昵称 + 客户端上报，服务端只做合理性与幂等校验，不能替代账号与权威判定）。

**残余风险（明确告知）**：混淆与合并只能提高逆向门槛，不能阻止有决心的人抓包、还原行为或直接改本地存档/伪造请求；原版部分代码仍为明文（为保证基线逐字节）。若需要更强保护，下一步应做：服务端权威计分/回放校验、账号与签名令牌、关键资源按需鉴权下发、WASM/原生壳等——这些都会增加部署与维护成本，且仍非绝对防护，需要你确认是否继续投入。

## 操作

| 动作 | 键盘 | 触屏 / 鼠标 |
| --- | --- | --- |
| 左 / 右变道 | `←` / `→` 或 `A` / `D` | 左右滑 |
| 跳跃 | `↑` 或 `W` | 上滑 |
| 翻滚 / 空中急坠 | `↓` 或 `S` | 下滑 |
| 悬浮滑板（基础 18s，随角色/滑板叠加） | `空格` | 左下角按钮 / **双击画面** |
| 暂停 / 返回 | `Esc` 或 `P` | 左上角暂停 / 返回 |
| 确认 / 开始 / 再跑一次 | `Enter` | 点击按钮 |
| 衣橱 / 拍照细节 | `Z` | 滚轮 / 按钮 |
| 角色 / 装备 / 主题 / 排行 | 主菜单右侧悬浮按钮（4 个） | 同左 |

## 目录

```
.
├── index.html                      # 生产入口（只加载哈希安全包 app.<hash>.js/css + SRI）
├── qa.html                         # 开发/QA 入口（v2 bundle + mod 源码；仅 MM_QA=1 可访问）
├── server.mjs                      # 白名单静态服务 + CSP/安全头 + 全服排行榜 API + 限流
├── package.json                    # start / build:secure / package:public / verify / qa:* / build:characters
├── build/secure-manifest.json      # 安全构建清单：产物哈希、输入哈希、工具版本
├── assets/                         # 原始 29 个资源（不改）+ 9 个角色 GLB + 10 头像 + 20 条语音 + 安全哈希包 + 开发 bundle
├── mirror/                         # 只读取证：原始 HTML + assets/（生产 404）
├── manifest.json                   # 59 个基线取证文件的 SHA-256（生产 404）
├── data/                           # 运行时排行榜数据（不入库，可删，生产 404）
├── mod/
│   ├── app.js / main.js / main.css # 扩展入口（bootMod）/ 开发入口 / 样式源
│   ├── content.js                  # 10 角色 / 10 滑板 / 10 飞行器 / 4 彩蛋 / 4 主题
│   ├── store.js                    # meta v3、装备所有权、本地回退记录、离线队列
│   ├── online.js                   # 共享排行榜 API 客户端
│   ├── audio.js                    # 10 套角色音色 + 原 SFX duck + 彩蛋和弦
│   ├── themes.js                   # 4 套环境参数
│   ├── gameplay.js                 # 懒加载 rig、被动叠加、双击滑板、彩蛋、结算
│   ├── fx.js                       # 2D 覆盖层：拖尾、4 彩蛋投影、暴雨/烟花/孔明灯
│   └── ui.js                       # 角色 / 装备 / 主题 / 全服榜 / 结算注记
├── analysis/                       # 展开后的 bundle、CSS、角色调色预览（生产 404）
├── docs/
│   ├── REVERSE_ENGINEERING.md      # 原版逆向分析
│   ├── V2_EXTENSION.md             # v2.1 内容、数值、共享榜 API、建模与素材需求
│   ├── VERIFICATION.md             # 验收记录（含 §9 安全加固验收）
│   ├── WONTON_3D_MODEL.md          # 丸仔全新 Blender 3D 建模：设计、管线、复现与自测
│   ├── qa-report.json              # 原版 35 项回归结果
│   ├── v21-qa-report.json          # v2.1 50 项检查结果
│   └── prod-qa-report.json         # 生产安全与功能 48 项结果
├── scripts/                        # runtime-build / build-secure / package-public / build-characters / add-accessories / build-new-character-blender / generate-voices / verify / make-manifest
├── screenshots/                    # 原版、v2、v2.1、生产验收截图 + accessories/ 3D 配件实拍 + wonton-3d/ 全新建模五视图与游戏实拍
└── tools/                          # Playwright 走查脚本（qa.py、prod-qa.py、v21-qa.py、v21-mobile.py 等）
```

## 验证结论（摘要）

- `npm run verify`：基线 59/59、黄金资产 29/29、v2 bridge 确定性 OK、扩展模块+资源 52/52（含 20 条语音与 PK/云存档模块）、8/8 换色角色共 66 个烘焙 3D 配件、丸仔全新 3D 模型（30 primitives / 151 bones / 30 materials / 27,991 verts）OK、安全构建（哈希/SRI/输入新鲜度）OK、本地引用 13 条全部通过。
- `npm run qa`：原版 **35/35** 回归通过（生产入口、v2.1 开启下），0 控制台错误、0 页面异常、0 外联。
- `npm run qa:prod`（语音/3D 模型合并前一轮结果，51 项）：生产 **51/51** 通过：真实 CSP 下安全包完整启动、注入内联脚本被拦截、`window.__MM/__MOD` 不存在、25 个敏感路径与 3 个穿越请求全部 404、安全头与 SRI、写接口限流 429、生产 UI/角色懒加载/装备/主题/全服榜/开跑正常；**切换角色自动播放 RedVan 语音 + 字幕、试听终点语音按钮、详情语音行** 均通过（语音 MP3 实际请求 200），0 错误。
- `npm run qa:v21`：角色/3D 检查在合并工作区中通过：10 角色渲染与 9 个新 GLB 全部加载绑定（8 名换色角色 66 个烘焙 3D 配件节点 + 丸仔 30 个蒙皮 primitive 检查）、10 滑板/10 飞行器购买装备与余额、道具页 12 项、全部被动与叠加数值、午夜黑膠开局护盾、彩蛋拾取、双击滑板、双玩家全服榜/本周榜/我的记录/角色杯/起名改名、API 校验、0 错误。
- 全服榜与生产验收均使用独立测试端口与临时数据目录，不影响正式 `data/leaderboard.json`。

详细记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)、[docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md)、[docs/V2_EXTENSION.md](docs/V2_EXTENSION.md)。

## 版权与使用边界

- 来源：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（2026-12-16 抓取）。
- 本仓库不是官方版本，与原作者无关联；未获得再分发授权。
- 当前状态：已按你的要求部署到 ZCode Sites 公网（<https://midnight-melody-run-2sj6.zai.site>），页面保留 `noindex,nofollow`；公网可见性不代表取得原作者授权，如收到权利人异议应下线或替换素材。
- v2.1 的新角色模型、头像、配色、主题、滑板/飞行器派生视觉均由原站资产二次加工；沿用原素材的版权与限制。若需公开部署或商业使用，请先逐项确认角色模型（`melody-*`、`blue-rose-*`、`moonwing-*`、`jade-dumpling-*`、`char-*`）、美术贴图、字体（Outfit，SIL OFL）、Three.js（MIT）与音频素材许可，并取得原作者明确同意。公开决定由你做出。
