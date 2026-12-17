# 霓虹夜跑 · Midnight Melody（复刻 + v2.1 夜跑俱乐部 + v2.2 在线/PK/云存档）

对公开站点 <https://midnight-melody-night-run.jaoz9657.chatgpt.site/> 的取证式本地复刻，并在其上完成 **v2.1 夜跑俱乐部扩展**（10 名角色、10 块属性滑板、10 台属性飞行器、12 项道具/彩蛋图鉴、全服共享排行榜、4 套场景主题、滑板双击与 4 种港式彩蛋）与 **v2.2 在线扩展**（实时在线人数/统计、好友/随机匹配 PK 对战、SQLite 服务器存档同步）。

原版 29 个资源与 `mirror/` 证据树保持逐字节不变；扩展通过确定性桥接 + 独立 `mod/` 模块 + `server.mjs` 排行榜 API 实现，随时可回到纯原版。

**当前角色与语音状态**：9 名新角色均为「同骨架换色 + 烘焙 3D 配件」（共 74 个配件，含丸仔鱼蛋碗帽）；Blender 从零建模实验（丸仔与 4 个新候选）已归档在 `build/candidates/`、`screenshots/candidates/`，当前运行时仍用配件版角色以保证原版表情/动画兼容。语音为 10 角色 × 5 事件共 50 条标准普通话神经语音（Edge TTS，无需 API Key），详见 [docs/AI_CANDIDATES_AND_VOICES.md](docs/AI_CANDIDATES_AND_VOICES.md) 与 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md)。

**公网地址（ZCode Sites 托管）**：<https://midnight-melody-run-2sj6.zai.site>。页面仍带 `noindex,nofollow`；排行榜、在线统计与云端存档保存在云端实例的 SQLite 文件（位于临时 `$DATA_DIR`），实例重启/回收后会清零（见「公网部署」与「SQLite 存储建议」）。

> **非官方学习复刻**：原站及其角色、美术、音频、文案、模型的权利归原作者所有；公开或再分发前请自行完成版权确认。详见文末「版权与使用边界」。

## 界面预览

| 主菜单（角色 / 装备 / 主题 / 排行） | 10 名夜跑角色（按需载入 3D 造型） |
| --- | --- |
| ![v2.1 主菜单](screenshots/v21/01-menu.png) | ![角色](screenshots/v21/02-characters.png) |
| **装备库 · 10 滑板 / 10 飞行器 / 道具** | **全服共享排行榜（真实双玩家）** |
| ![装备](screenshots/v21/03-equipment-boards.png) | ![全服榜](screenshots/v21/09-leaderboard-two-players.png) |
| **道具 / 彩蛋图鉴（12 项）** | **跑酷 · 午夜黑膠开局护盾 + 角色拖尾** |
| ![道具](screenshots/v21/05-equipment-items.png) | ![跑酷](screenshots/v21/06-play-vinyl-shield.png) |

更多截图在 `screenshots/v21/`（角色、滑板、飞行器、道具、全服榜、我的记录、跑酷）、`screenshots/accessories/`（换色角色烘焙 3D 配件实拍）、`screenshots/v22/`（实时统计、PK 大厅/就绪/局内 HUD/结果）、`screenshots/candidates/`（Blender 候选模型实验渲染）与 `screenshots/v21-mobile-*.png`（移动端）。

## 快速开始

```bash
npm start
# prestart 自动重建开发用 v2 bridge，然后打开 http://127.0.0.1:4173/
```

- 运行与 `npm run verify` **不需要 `npm install`**（服务器零依赖、JSON 已升级为 Node 内置 `node:sqlite`：**需要 Node 24+**（Node 22.5+ 需 `--experimental-sqlite`）；本机 Node 24.22.3 与 ZCode 云端 Node 24 已验证）；只有重新构建安全包时才需要 `npm install` 安装 `esbuild` / `javascript-obfuscator` 两个开发依赖。
- 生产入口 `index.html` 只加载 `assets/app.<hash>.js` 与 `assets/app.<hash>.css`（已构建并入库）；读取 `mod/` 源码的 QA 页面 `qa.html` 只有在 `MM_QA=1` 时才可访问。
- 自定义端口/监听地址：`PORT=8080 HOST=0.0.0.0 npm start`；SQLite 数据目录：`MM_DATA_DIR=/path/to/data npm start`（数据库文件 `midnight-melody.sqlite`，首次启动会自动创建表并迁移旧 `leaderboard.json`）。
- 必须经 HTTP 访问；直接双击 `index.html`（`file://`）会被浏览器的 ES Module CORS 策略拦截。
- 修改 `mod/*.js` 或 `mod/main.css` 后必须运行 `npm run build:secure` 重新生成安全包，否则 `npm run verify` 会报构建过期。

```bash
npm run verify             # 基线完整性 + 黄金资产 + bridge 确定性 + 扩展文件 + 安全构建哈希/SRI/新鲜度
npm run build:secure       # 生产构建：合并 + 混淆 + 哈希资源 + 更新 index.html SRI（需 npm install）
npm run package:public     # 生成 dist/ 纯部署目录（仅 index.html、公开 assets、server.mjs）
npm run qa                 # 原版 35 项全流程回归（生产入口，DOM 断言）
npm run qa:prod            # 生产安全与功能验收 53 项（CSP/封禁路径/限流/无调试全局/UI/5 事件语音/共享榜）
npm run qa:v21             # v2.1 功能 51 项检查（MM_QA 隔离服务器 + /qa.html + 双玩家共享榜 + 3D 配件）
npm run qa:v22             # v2.2 功能 56 项验收（SQLite 云存档/在线统计/PK 房间与快速匹配/双人 PK UI）
npm run qa:mobile          # 移动端 390×844 截图走查（MM_QA 隔离服务器）
npm run build              # 仅重建开发用 assets/index-Dee0T0XJ.v2.js
npm run build:characters   # 重建 9 个配色 GLB 与 10 张头像（Python + Pillow + numpy）
npm run build:accessories  # 向 9 个角色 GLB 烘焙 74 个 3D 造型配件（纯 Python，可重复执行）
npm run build:wonton3d     # 实验归档：用本地 Blender 生成丸仔新模型到 tools/_tmp/candidates（不覆盖游戏模型）
npm run voices:generate    # 用 edge-tts 重新生成 50 条标准普通话角色语音（需 pip install edge-tts，无需 API Key）
```

> 语音说明：当前 50 条语音由免费 `edge-tts` 标准普通话神经语音生成（无 API Key、仓库无密钥）；更早的 Kitta Audio 20 条粤语/普通话混合版本已由 5 事件标准普通话版替代（生成脚本保留在历史记录中，若需换回可接入外部 TTS 服务）。页面只加载已生成的 `assets/voice-*.mp3`，服务器仅白名单放行 `.mp3`。

## v2.1 新增内容

### 10 名角色（不同被动 / 提示音 / 拖尾 / HUD / 真人语音 / 3D 配件）
大王 Melody（花意：洋紫荆 +5/朵）、月白（飞行 +1.8s、吸附 +25%）、丸仔（护盾 +4s、冷却 −2s）、茶茶（每 10 币 +1、宝箱 +15%、彩蛋 ×1.5）、红Van（双倍 +4s）、星仔（磁铁 +3s、吸附 +15%）、蛋挞（宝箱 +20%）、叮叮（踉跄 −35%、冷却 −1s）、糖水（多 1 杯彩蛋、彩蛋 ×1.25）、夜莺（正拍/擦身额外 +10 分）。

- 每名角色独立 3D 模型（`assets/char-*.glb`）、头像、专属 WebAudio 音色包、拖尾粒子与 HUD 主色；3D 造型按需加载，启动时仍只加载原版 2 个 rig。
- **9 名换色角色共 74 个烘焙 3D 造型配件**：`scripts/add-accessories.py` 给 9 名角色分别烘焙了挂在 `head` / `chest` 骨骼上的独立 3D 网格，随原版程序化动作一起运动 —— 月白（金色光环 + 冰蓝双翼）、丸仔（鱼蛋碗帽 + 筷子 + 鱼蛋）、茶茶（珍珠奶茶背包 + 茶叶发夹）、红Van（红Van司机帽 + 红色小巴背包）、星仔（星环 + 侧星 + 彗星拖尾）、蛋挞（鸡蛋仔帽 + 奶油 + 黄油）、叮叮（金色电车铃帽 + 电车路线牌）、糖水（糖水杯帽 + 芒果 + 勺子）、夜莺（紫羽冠 + 渐变羽翼）。这些是真正写入 GLB 的 3D 网格与 PBR 材质，不只是贴图换色。
- **角色语音（50 条标准普通话神经语音）**：10 名角色 × 5 事件（`start` 起跑 / `finish` 冲线 / `board` 滑板 / `egg` 彩蛋 / `poke` 互动），共 50 条 MP3（约 1.0 MB，`assets/voice-<角色>-<事件>.mp3`），由 `scripts/generate-voices.py` 通过免费 `edge-tts` 生成（无需 API Key、仓库无密钥）。起跑/切换角色/冲线/开滑板/拾蛋自动播放并显示字幕声波；角色面板提供 5 个试听按钮与「互动一下」头像弹跳动画；低优先级语音带节流避免打断。
- **Blender 实验建模（已归档，未在当前运行时启用）**：已用便携 Blender 4.5.4 从零构建丸仔实验模型与 4 个新候选（豆包娘、豆奶龙、鲸鱼娘女仆/大肥鱼摸鱼版），产物在 `build/candidates/`、预览在 `screenshots/candidates/`，记录见 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md) 与 [docs/AI_CANDIDATES_AND_VOICES.md](docs/AI_CANDIDATES_AND_VOICES.md)。当前运行时已把丸仔恢复为配件版模型，保持原版表情/动作兼容；候选是否接入待你挑选。
- **说明**：当前 9 名新角色仍是原骨架换色 + 烘焙 3D 配件 + 新人设/被动/音色/语音/拖尾；Blender 全新全身模型已验证可跑通，如需正式接入候选角色可继续。

### 10 块滑板 + 10 台飞行器 + 12 项道具/彩蛋
- 每件装备都有属性加成并与角色被动叠加；在「装备」面板用星币购买/装备（原版 4 板 / 2 飞行器沿用核心存档，新增 6 板 / 8 飞行器独立拥有）。
- 滑板：护盾、冷却、喷气、每 N 币 +1、开局自动护盾、金币结算 %；飞行器：飞行时长、高空吸附范围、落地无敌、金币结算 %。
- 新增彩蛋：菠萝油 +18、鸡蛋仔 +20（与柠檬茶 +12、零卡拿铁 +24 合计 4 种，每局按角色投放 4–5 杯）；「装备 → 道具 / 彩蛋」实时列出当前配装的有效数值。
- 叠加示例：月白 + 火箭布丁 + 星月鳳凰 = 9.6 + 1.8 + 1.6 + 3.0 = **16.0 秒**飞行；叮叮 + 雨夜渡輪 = 冷却 8 − 1 − 2 = **5 秒**。

### 全服共享排行榜（真实多人，不是本地假对手）
- `server.mjs` 提供零依赖排行榜 API，数据存服务器端 SQLite（`MM_DATA_DIR/midnight-melody.sqlite`，WAL 模式；`players` / `runs` / `saves` / `daily_stats` / `daily_counters` / `counters` 表）；所有访问同一服务器的玩家共享同一张榜。
- 四个标签：**全服总榜 / 本周榜 / 我的记录 / 角色杯**；无 NPC 基准，全是真实玩家成绩；每人每个榜单取最佳一局，自己那行高亮。
- **自己起名**：首次打开排行榜弹出“先给自己起个名字”（1–12 字）；改名会同步更新你在全服榜的全部历史成绩；未起名前用 `车手XXXX` 占位。
- 每局结算自动提交；离线/弱网自动进入本地补交队列，下次打开排行榜或启动时补交。
- 本地 `npm start` 默认只监听本机；局域网用 `HOST=0.0.0.0`。公网已部署到 ZCode Sites（见「公网部署」）。
- API：`GET /api/health`、`GET /api/leaderboard?scope=all|week&character=&playerId=`、`GET /api/me?playerId=`、`POST /api/scores`、`POST /api/profile`；v2.2 新增 `GET /api/stats`、`POST /api/presence`、`GET/POST /api/save`、`/api/pk/room|join|quick|progress|score|rematch|leave`（详见下文与 `docs/V2_EXTENSION.md`）。

### 保留的 v2 内容
- 4 套场景主题（经典霓虹 / 暴雨夜 / 跨年烟花 / 中秋灯夜）；
- 跑酷中双击画面使用滑板（330 ms 内双击/双触，位移 <28 px）；
- 结算页“本局角色”加成卡片；角色熟练度 Lv。

## v2.2 新功能：在线统计 / PK 对战 / SQLite 云存档

### 在线人数与实时统计
- 客户端 `PresenceClient`（`mod/sync.js`）每 20 秒向 `POST /api/presence` 发送心跳（`menu / play / result`，进入/退出跑酷时 1.5 秒内立即上报）；页面关闭用 `keepalive` 发 `leave`；服务端内存记录 `playerId → {lastSeen,state}`，TTL 75 秒，过期自动剔除。
- `GET /api/stats` 返回：`online`（在线人数）、`playing`（正在跑酷）、`today.{players,runs,pkMatches}`（今日活跃玩家/局数/PK 场数）、`totalPlayers`、`runsTotal`、`peakOnline`、`pk.{rooms,waiting,racing}`、`recent`（最近 8 条成绩）。每日活跃/计数/峰值持久化进 SQLite（`daily_stats`、`daily_counters`、`counters` 表，保留最近 30 天每日明细）；在线状态与 PK 房间是内存态，重启即清空。
- UI：主菜单顶部新增实时胶囊 **「在线 X · 跑酷 Y · 今日 Z 局」**（点击打开排行榜，每 8 秒刷新）；排行榜顶部新增 4 张实时统计卡片（当前在线 / 正在跑酷 / 今日活跃玩家 / 累计数据）与云端存档状态徽标。

### PK 对战（好友房 + 随机匹配）
- 主菜单新增第 5 个悬浮按钮「PK」，面板提供：
  - **好友 PK**：创建 5 位房间码（去除了 0/1/I/O 的易混字符），生成邀请链接 `?pk=CODE`（打开自动弹出 PK 面板并预填房间码），好友输入房间码或点链接加入。
  - **随机匹配**：`POST /api/pk/quick` 进入内存等待队列，下一位点击匹配的在线玩家自动配对同一房间；支持取消。
- **同图竞速**：房间创建时生成 32 位路线种子 `seed`，客户端 `GameplayExtension.setPkSeed()` 在 `run.reset('intro')` 之后强制 `run.route.reset(seed, opening)`，双方跑同一张随机地图；彩蛋位置种子也按 PK seed 固定（角色额外彩蛋数量差异保留）。
- **实时进度**：局中每 2.4 秒 `POST /api/pk/progress` 上报当前分数/米数，房间状态每 1.8 秒轮询一次；局内顶部显示 PK HUD（双方名字/米数/分数/对手已完成提示），PK 面板显示双方进度条；对手/自己的进度约 2 秒内可见。
- **结算与再来一局**：完成一局（撞车结算或暂停退出结算）时随正常成绩提交同时 `POST /api/pk/score`（同一 runId 幂等、同样的分数合理性校验）；双方都提交后服务端比较分数（同分比米数，再同则平局）判定 `winner`，客户端自动弹出结果面板（胜利/惜败/平局 + 双方分数 + 再来一局/离开房间）；`POST /api/pk/rematch` 重置双方成绩并换新 seed。一方完成 120 秒后对手仍未完成则超时判负（`reason: timeout`）。
- 房间存在内存（30 分钟过期，已完成保留 15 分钟）；好友房房主离开或随机房任一成员离开即关闭房间；好友房客人离开则房间回到等待状态。PK 成绩仍会正常上传全服排行榜。
- 服务端 PK 接口：`POST /api/pk/room`（创建好友房）、`POST /api/pk/join`（加入）、`GET /api/pk/room?code=&playerId=`（轮询）、`POST /api/pk/quick`（快速匹配）、`POST /api/pk/progress`、`POST /api/pk/score`、`POST /api/pk/rematch`、`POST /api/pk/leave`。

### 服务器存档（SQLite）与本地缓存
- **权威存档在服务器**：`saves` 表按 `player_id` 保存 `rev`、`updated_at`、`core_json`（原版核心存档：星币/最高分/已购/设置等）与 `meta_json`（角色/装备/主题/熟练度/昵称/上一局等）；接口 `GET /api/save?playerId=`、`POST /api/save`（带乐观版本号 `rev`，旧版本提交返回 409 + 当前快照；单次快照上限 24 KB，字段白名单 + 递归清洗 + 拒绝原型污染键）。
- **双向同步**（`mod/sync.js#SaveSync`）：
  - 启动时 `hydrate()` 拉取服务器快照；若服务器 `rev` 更新且内容不同，写入本地缓存并自动刷新一次页面让核心游戏从服务器存档启动；若服务器无记录/云端被清空而本地有数据，会把本地快照补传回服务器。
  - 运行中包装 `profile.save()`、监听 `store.onSave`、每 4 秒比对快照哈希并在 `pagehide` 用 `keepalive` 兜底推送；1 秒防抖；冲突 409 时采用服务器快照并刷新。
  - 排行榜底部/实时统计区显示「云端存档：已同步 / 同步中… / 离线 · 本机缓存」状态；`localStorage` 仍保留 `playerId` 身份、离线缓存与待补交成绩队列（纯浏览器没有本地标识就无法知道“你是谁”，因此完全去掉 localStorage 不现实；但游戏进度不再只存在本地）。
- 存储位置：`MM_DATA_DIR/midnight-melody.sqlite`（默认 `data/`，位于静态白名单外、生产 404）。
- **局限**：目前是匿名 `playerId` 身份（无登录/密码）；清空浏览器或换设备后要恢复同一存档，需要保留同一个 `playerId`（后续可加“存档码/账号登录”迁移入口）。ZCode 云端 `$DATA_DIR` 是临时存储，实例回收会丢失 SQLite 文件（见下节建议）。

### SQLite 存储建议
- **推荐用 SQLite**（本实现已切换）：单实例 Node 服务、零运维、ACID 事务、WAL 并发读、索引查询、备份就是一个文件；比 JSON 整文件重写更安全、更适合多玩家/存档/统计。
- 选 **Node 24 内置 `node:sqlite`（`DatabaseSync`）** 而不是 `better-sqlite3`：无需 `npm install` 原生编译依赖，本地 Windows 与 ZCode 云端 Linux x64 的 Node 24 都能直接运行（`server.mjs` 保持零外部依赖）；本机 Node 24.22.3 已验证。若部署环境只能提供 Node 22.5–23，需要加 `--experimental-sqlite` 或改用 `better-sqlite3` 并按目标平台预编译安装。
- 表结构：`players(id,name,created_at,updated_at)`、`runs(player_id,run_id,...,score,meters,coins,bonus,week,ts,date)`（索引 week/character/score、ts）、`saves(player_id,rev,updated_at,core_json,meta_json)`、`daily_stats(day,player_id)`、`daily_counters(day,runs,pk_matches)`、`counters(key,value)`；旧 `leaderboard.json` 首次启动自动迁移导入。
- **重要边界**：SQLite 解决的是服务器端一致性/查询/事务问题，**不会让 ZCode 的临时盘变成持久盘**。当前 ZCode 单实例的 `$DATA_DIR` 在实例重启/回收后清空，SQLite 文件也会一起丢；要真正永久保存，需要：① 挂载持久化卷/磁盘；或 ② 换成托管数据库（Turso/libSQL、Postgres、Supabase 等）并配置 `DATABASE_URL` 类密钥；或 ③ 定时把 SQLite 备份到对象存储。当前代码已把存储封装在 `server.mjs` 的 DB 函数里，未来切托管库改动集中。

## 模型是怎么做的 / 真正的新角色需要什么

**当前运行时（3D 角色）**：
1. **换色层**：`scripts/build-characters.py` 读取原版 `melody-B2SFoUNW.glb` / `blue-rose-CBKbfkJM.glb`，对 4096² 内嵌贴图分区重新着色（保护肤色/五官）、降采样到 1536²/2048² 并重打包 GLB；头像同规则生成。
2. **烘焙 3D 配件层**：`scripts/add-accessories.py` 用纯 Python 程序化建模（球、圆柱、圆环、五角星棱柱、盒体等，带法线与 PBR 材质），把 74 个 3D 网格追加进 9 个角色 GLB，作为 `head` / `chest` 骨骼子节点；随原版动作摆动，支持幂等重跑（`extras.mmAccBase`）。当前游戏即此方案。
3. **绑定与动画层**：角色 GLB 沿用 Melody 的 151 根骨骼命名；按需载入原 `hero.rigs` 后直接复用原版程序化动作（跑、跳、翻滚、滑板、飞行、踉跄、撞车、坐姿）。滑板/飞行器复用原版板模/坐骑模（`base` 映射）。

**Blender 全新建模实验（已跑通并归档）**：
- 环境已下载便携版 Blender 4.5.4 LTS（`tools/_tmp/blender/`，不提交）；`scripts/build-new-character-blender.py` 与 `scripts/build-candidate-characters.py` 可从原版 151 骨骼出发，用程序化网格 + 2D 手绘脸部贴图从零建模并导出 GLB。
- 实验产物：丸仔实验模型（`screenshots/wonton-3d/`、`docs/WONTON_3D_MODEL.md`）与 4 个新候选（`build/candidates/char-{doubao,dounailong,whalegirl,whalechibi}.glb`，`screenshots/candidates/`）；目前均**未接入**游戏阵容，运行时丸仔已恢复为配件版角色，以保持原版表情 shader 与全部动作最佳兼容。
- 若要把某个候选/新模型正式接入：需要走 `mod/content.js` 的 `custom` 分支 + `mod/gameplay.js#ensureRig` 多 primitive 蒙皮处理（提交 1787025 中实现过），并补一套渲染/动作/碰撞探针/自动化检查。

**角色语音**：已从 Kitta Audio 20 条（粤语/普通话混合，额度已用完）升级为 **50 条标准普通话 neural TTS**（10 角色 × 5 事件，`edge-tts`，无需 Key）；生成脚本 `scripts/generate-voices.py --force`，若不希望依赖外部 TTS，可保留已提交的 50 条 MP3 直接运行。若要真人录音，每角色按 start/finish/board/egg/poke 各 1 条替换即可。

**建议**：当前 9 角色配件版 + 50 条语音已经稳定；如果想把 Blender 候选正式变成游戏角色，先从 4 个候选里挑 1 个（看 `screenshots/candidates/lineup-ai.png`），再按上面的 custom 分支接入并跑完整 QA；后续新角色可继续用免费 Blender 管线（agent 可全程操作），无需购买额度。

## 公网部署（ZCode Sites）

- 线上地址：<https://midnight-melody-run-2sj6.zai.site>（站点 ID `2133416273953677312`，部署记录见 `.zcode-site.json`）。
- 构建方式：用 `scripts/package-public` 同样的公开面打包到 `.zcode-site/stage/`（`index.html` + 公开 `assets/*` + `server.mjs` + 极简 `package.json` + `start.sh`），**不含** `mod/` 源码、`qa.html`、开发 bundle、文档、分析、镜像、工具、数据与任何密钥；当前版本打包 148 文件（解包约 101 MB），满足 ZCode Sites ≤200 MB 限制。
- 云端启动：`start.sh` 以 `HOST=0.0.0.0 PORT=3000` 前台启动 `node server.mjs`，`MM_DATA_DIR` 指向云端可写的 `$DATA_DIR`（SQLite 文件 `$DATA_DIR/midnight-melody.sqlite`）；`/qa.html`、`/mod/*`、开发 bundle 全部 404，CSP / SRI / 安全头 / API 限流保持生效。
- 已验证（最新部署 `2133464761777250304`，version 5）：ZCode `check` 本地健康检查 `{"status":"live","httpStatus":200}`；部署成功且 `GET /` 返回 200；线上探测 `/`、`/api/health`（返回 `storage:"sqlite"`）、`/api/stats`、安全 JS、语音 MP3、头像均 200；`POST /api/presence` 返回在线 1/跑酷 1，`POST /api/pk/room` 成功创建房间；`/qa.html`、`/mod/main.js`、`/server.mjs`、`/docs/VERIFICATION.md` 均 404。云平台健康检查通过、`site is live`。
- **已知限制**：ZCode Sites 为单实例、`$DATA_DIR` 为临时存储，实例重启/回收后 **SQLite 里的排行榜、在线统计与云端存档都会清零**（本地浏览器缓存会在下次启动时把个人存档快照补传回去，但排行榜历史与昵称记录不能恢复）。要永久保存，需要接入持久化卷/外部数据库或定时备份。站点保留 `noindex,nofollow`，不主动进搜索引擎；版权与公开决定由你承担。
- 后续更新：修改源码 → `npm run build:secure` → 重建 `.zcode-site/stage/`（或 `npm run package:public` 后同步公开文件）→ `zcode-site deploy .zcode-site/stage`。

## 原版复刻保证

| 文件 | 处理 |
| --- | --- |
| `assets/` 下原始 29 个资源 | **与源站逐字节一致**；`mirror/assets/` 保留取证副本；`npm run verify` 持续校验 |
| `assets/index-Dee0T0XJ.v2.js` | 由 `scripts/runtime-build.mjs` 从原始 `mirror/assets/index-Dee0T0XJ.js` 末尾追加 `window.__MM` 桥接生成（+250 字节，可 `--check` 复现）；**仅开发/QA 使用，生产不加载且被服务器禁止访问** |
| `assets/app.<hash>.js` / `.css` | `scripts/build-secure.mjs` 生成的生产包：黄金包与扩展层合并、扩展部分混淆、无 sourcemap、无调试全局；哈希文件名 + `index.html` SRI |
| `mod/` | 扩展层源码：内容数据、存档、在线榜客户端、角色音色、主题、被动玩法、2D 粒子、UI；生产环境不直接提供这些源码文件 |
| `assets/char-{moonwing,wonton,chacha,redvan,star,eggtart,dingding,tongsu,nightingale}.glb` | `scripts/build-characters.py` 生成的同骨架换色 GLB，再由 `scripts/add-accessories.py` 烘焙 74 个 3D 造型配件（骨骼子节点） |
| `assets/avatar-*.webp`、`assets/voice-*.mp3` | 10 张角色头像；50 条标准普通话角色语音（10 角色 × start/finish/board/egg/poke），由 `scripts/generate-voices.py`（edge-tts）产出 |
| `build/candidates/`、`screenshots/candidates/` | Blender 全新建模实验产物（丸仔实验模型 + 豆包娘/豆奶龙/鲸鱼娘×2 候选，尚未接入运行时） |
| `server.mjs` | 零依赖静态服务器（白名单 + CSP/安全头 + QA 隔离）+ SQLite（内置 `node:sqlite`）排行榜/云存档/在线统计/PK 房间 API + 分桶限流 |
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
   - 排行榜 API：同源优先（默认不返回 CORS 头，跨域需显式 `MM_ALLOW_ORIGIN`）；按 IP 分桶限流（成绩/资料写 20 次/10 秒、存档同步 60 次/10 秒、在线心跳 60 次/10 秒、PK 接口 120 次/10 秒、读 300 次/10 秒，超限 429 + `Retry-After`）；字段/长度/分数合理性校验与 runId 幂等；未预期异常只返回通用 500，不泄露堆栈；数据写入 `MM_DATA_DIR`（默认 `data/`，位于静态白名单之外）。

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
├── assets/                         # 原始 29 个资源（不改）+ 9 个角色 GLB + 10 头像 + 50 条语音 + 安全哈希包 + 开发 bundle
├── mirror/                         # 只读取证：原始 HTML + assets/（生产 404）
├── manifest.json                   # 59 个基线取证文件的 SHA-256（生产 404）
├── data/                           # 运行时排行榜数据（不入库，可删，生产 404）
├── mod/
│   ├── app.js / main.js / main.css # 扩展入口（bootMod）/ 开发入口 / 样式源
│   ├── content.js                  # 10 角色 / 10 滑板 / 10 飞行器 / 4 彩蛋 / 4 主题
│   ├── store.js                    # meta v3、装备所有权、本地回退记录、离线队列
│   ├── online.js                   # 共享排行榜 / 统计 / 存档 / PK API 客户端
│   ├── sync.js                     # SQLite 云存档双向同步 + 在线心跳统计
│   ├── pk.js                       # PK 房间/匹配控制器、进度轮询、同种子与结算
│   ├── audio.js                    # 10 套角色音色 + 原 SFX duck + 彩蛋和弦
│   ├── themes.js                   # 4 套环境参数
│   ├── gameplay.js                 # 懒加载 rig、被动叠加、双击滑板、彩蛋、结算
│   ├── fx.js                       # 2D 覆盖层：拖尾、4 彩蛋投影、暴雨/烟花/孔明灯
│   └── ui.js                       # 角色 / 装备 / 主题 / 全服榜 / 结算注记
├── analysis/                       # 展开后的 bundle、CSS、角色调色预览（生产 404）
├── docs/
│   ├── REVERSE_ENGINEERING.md      # 原版逆向分析
│   ├── V2_EXTENSION.md             # v2.1 内容、数值、共享榜 API、建模与素材需求
│   ├── VERIFICATION.md             # 验收记录（含安全加固、v2.2 SQLite/在线/PK 验收）
│   ├── WONTON_3D_MODEL.md          # 丸仔 Blender 建模实验归档
│   ├── AI_CANDIDATES_AND_VOICES.md # 语音重做（50 条标准普通话）与豆包/鲸鱼娘候选建模记录
│   ├── qa-report.json              # 原版 35 项回归结果
│   ├── v21-qa-report.json          # v2.1 51 项检查结果
│   ├── v22-qa-report.json          # v2.2 56 项（SQLite/在线统计/PK/云存档）结果
│   └── prod-qa-report.json         # 生产安全与功能 53 项结果
├── scripts/                        # runtime-build / build-secure / package-public / build-characters / add-accessories / build-new-character-blender / generate-voices / verify / make-manifest
├── screenshots/                    # 原版、v2、v2.1、生产验收截图 + accessories/ 3D 配件实拍 + wonton-3d/ 全新建模五视图与游戏实拍
└── tools/                          # Playwright 走查脚本（qa.py、prod-qa.py、v21-qa.py、v22-qa.py、v21-mobile.py 等）
```

## 验证结论（摘要）

- `npm run verify`：基线 59/59、黄金资产 29/29、v2 bridge 确定性 OK、扩展模块+资源 82/82（含 50 条语音与 PK/云存档模块）、9/9 角色共 74 个烘焙 3D 配件、安全构建（哈希/SRI/输入新鲜度）OK、本地引用 13 条全部通过。
- `npm run qa`：原版 **35/35** 回归通过（生产入口），0 控制台错误、0 页面异常、0 外联。
- `npm run qa:prod`：生产 **53/53** 通过（SQLite 版最新构建）：真实 CSP 无绕过启动、内联脚本被拦截、`window.__MM/__MOD` 不存在、封禁路径/穿越 404、安全头与 SRI、限流 20→429、生产 UI/角色/装备/主题/全服榜/开跑、5 事件语音（切换/冲线/滑板/互动）与语音字幕/弹跳均通过，0 错误。
- `npm run qa:v21`：v2.1 **51/51** 通过（`MM_QA=1` 隔离 + `/qa.html`，顺序单页双玩家避免 SwiftShader 多页崩溃）：10 角色加载绑定与 9 名角色 74 个烘焙 3D 配件检查、10 滑板/10 飞行器/12 道具、全部被动叠加、午夜黑膠护盾、彩蛋、双击滑板、双玩家全服榜/周榜/我的记录/角色杯/起名改名、API 校验、0 错误。
- `npm run qa:v22`：v2.2 **56/56** 通过（独立 4199 端口 + SQLite 临时目录）：在线人数/跑酷/今日统计/峰值、SQLite 云存档读写/409 冲突/版本递增/外部更新后新设备自动拉取并刷新、PK 好友房完整生命周期/满员/进度/双方分数/胜负/幂等/422/rematch/离开/重开、快速匹配、浏览器实时胶囊/排行榜统计卡、双浏览器 PK 面板/输入房间码/同种子开跑/PK HUD/进度/结算/结果弹窗/再来一局/邀请链接 `?pk=CODE`、0 错误。
- `npm run qa:mobile`：5 个悬浮按钮、10 张滑板卡、按需加载、排行榜正常，0 页面错误。
- 全部测试使用独立端口与临时 `MM_DATA_DIR`，不影响正式 `data/midnight-melody.sqlite`。

详细记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)、[docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md)、[docs/V2_EXTENSION.md](docs/V2_EXTENSION.md)。

## 版权与使用边界

- 来源：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（2026-12-16 抓取）。
- 本仓库不是官方版本，与原作者无关联；未获得再分发授权。
- 当前状态：已按你的要求部署到 ZCode Sites 公网（<https://midnight-melody-run-2sj6.zai.site>），页面保留 `noindex,nofollow`；公网可见性不代表取得原作者授权，如收到权利人异议应下线或替换素材。
- v2.1 的新角色模型、头像、配色、主题、滑板/飞行器派生视觉均由原站资产二次加工；沿用原素材的版权与限制。若需公开部署或商业使用，请先逐项确认角色模型（`melody-*`、`blue-rose-*`、`moonwing-*`、`jade-dumpling-*`、`char-*`）、美术贴图、字体（Outfit，SIL OFL）、Three.js（MIT）与音频素材许可，并取得原作者明确同意。公开决定由你做出。
