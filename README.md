# 霓虹夜跑 · Midnight Melody（复刻 + v2.1 夜跑俱乐部 + v2.2 在线/PK/云存档 + v2.3 多人 PK/道具强化 + v2.5 难度轮回 + v2.6 实时观战直播 + v2.7 流畅直播 + v2.8 WebRTC 低延时全屏直播 + v2.9 随机匹配广播与房间恢复 + v2.10 网络波动自动恢复 + v2.11 高清直播与观战弹幕）

对公开站点 <https://midnight-melody-night-run.jaoz9657.chatgpt.site/> 的取证式本地复刻，并在其上完成 **v2.1 夜跑俱乐部扩展**（10 名角色、10 块属性滑板、10 台属性飞行器、12 项道具/彩蛋图鉴、全服共享排行榜、4 套场景主题、滑板双击与 4 种港式彩蛋）、**v2.2 在线扩展**（实时在线人数/统计、好友/随机匹配 PK 对战、SQLite 服务器存档同步）与 **v2.3 玩法升级**（2–4 人好友房多人 PK、实时赛道观战、道具永久强化 Lv.1–10、移动端局内 HUD/字幕/提示防遮挡优化）；v2.6–v2.8 进一步把观战做成 **WebRTC 低延时实时直播（点画面全屏铺满）**，并把局内道具/特效播报上移到道路地平线以上；v2.9 为随机匹配增加向所有在线玩家广播的「接受 / 拒绝」通知，并在重新进入页面时自动恢复所在 PK 房间与退出入口；v2.10 面向弱网/断网做自动降频重连、PK 最新进度与成绩补交队列、连接状态提示，并把道路彩蛋提示缩小悬浮以减少遮挡；v2.11 将观战直播升级为原生分辨率/60fps WebRTC 音视频，并加入观众弹幕与被看者顶部轻提示。

原版 29 个资源与 `mirror/` 证据树保持逐字节不变；扩展通过确定性桥接 + 独立 `mod/` 模块 + `server.mjs` 排行榜 API 实现，随时可回到纯原版。

**当前角色与语音状态**：共 **13 名可玩角色** —— 原版 Melody + 9 名「同骨架换色 + 烘焙 3D 配件」角色（共 74 个配件，丸仔为配件版），以及 3 名「原版手雕基底 + 专属重绘」混合角色（豆包 / 豆奶 / 鲸鱼娘，`custom: true`，沿用原版骨骼蒙皮与表情着色器，`restMap` 校正脸部 shader 坐标，豆奶/鲸鱼娘另配专属表情图）；第 4 个候选「鲸鱼娘·大肥鱼摸鱼版」仍归档在 `build/candidates/` 与 `screenshots/candidates/` 供挑选。语音为 **13 角色 × 5 事件共 65 条**标准普通话神经语音（Edge TTS，无需 API Key），详见 [docs/AI_CANDIDATES_AND_VOICES.md](docs/AI_CANDIDATES_AND_VOICES.md) 与 [docs/WONTON_3D_MODEL.md](docs/WONTON_3D_MODEL.md)。

**开源与本地运行（完整体验请在本地）**：代码已开源在 GitHub <https://github.com/HutchB/midnight-melody-night-run-replica>（Public，完整历史保留）。原 ZCode Sites 地址 <https://midnight-melody-run-2sj6.zai.site> **已关闭（404）**。GitHub Pages 仅提供静态单机预览；**在线排行榜、云存档/恢复码、PK、随机匹配广播、WebRTC 观战/弹幕等完整体验请在本地运行 `npm start`（Node 24+，零依赖）**，详细步骤见 [docs/LOCAL_RUN.md](docs/LOCAL_RUN.md)。

> **非官方学习复刻**：原站及其角色、美术、音频、文案、模型的权利归原作者所有；公开或再分发前请自行完成版权确认。详见文末「版权与使用边界」。

## 界面预览

| 主菜单（角色 / 装备 / 主题 / 排行） | 13 名夜跑角色（按需载入 3D 造型） |
| --- | --- |
| ![v2.1 主菜单](screenshots/v21/01-menu.png) | ![角色](screenshots/v21/02-characters.png) |
| **装备库 · 10 滑板 / 10 飞行器 / 道具** | **全服共享排行榜（真实双玩家）** |
| ![装备](screenshots/v21/03-equipment-boards.png) | ![全服榜](screenshots/v21/09-leaderboard-two-players.png) |
| **道具 / 彩蛋图鉴（12 项）** | **跑酷 · 午夜黑膠开局护盾 + 角色拖尾** |
| ![道具](screenshots/v21/05-equipment-items.png) | ![跑酷](screenshots/v21/06-play-vinyl-shield.png) |

更多截图在 `screenshots/v21/`（角色、滑板、飞行器、道具、全服榜、我的记录、跑酷）、`screenshots/accessories/`（换色角色烘焙 3D 配件实拍）、`screenshots/v22/`（实时统计、PK 大厅/就绪/局内 HUD/结果）、`screenshots/v23/`（4 人 PK 大厅/局内紧凑 HUD/实时赛道观战/排名/道具强化/移动端防遮挡）、`screenshots/candidates/`（Blender 候选模型实验渲染）与 `screenshots/v21-mobile-*.png`（移动端）。

| **4 人 PK 实时赛道观战** | **多人 PK 结算排名** | **道具永久强化 Lv.1–10** |
| --- | --- | --- |
| ![观战](screenshots/v23/04-pk-spectate.png) | ![多人结算](screenshots/v23/05-pk-4p-result.png) | ![强化](screenshots/v23/01-upgrades.png) |
| **移动端局内 PK 紧凑 HUD + 提示/字幕移出道路** | **移动端 4 人 PK 面板** | **道具强化与云雾/角色同屏** |
| ![移动端 HUD](screenshots/v23/07-mobile-pk-hud.png) | ![移动端面板](screenshots/v23/06-mobile-pk-ready.png) | ![四人大厅](screenshots/v23/02-pk-4p-ready.png) |

## 快速开始

```bash
npm start
# prestart 自动重建开发用 v2 bridge，然后打开 http://127.0.0.1:4173/
```

> **完整体验（单机 + 在线排行榜 + 云端存档/恢复码 + PK + 随机匹配广播 + WebRTC 观战/弹幕）请在本地运行**：需要 Node 24+，无需 `npm install`；双人/多人体验可用两个浏览器窗口（无痕）或同局域网设备。详细图文步骤、局域网访问、数据备份/重置、常见问题见 **[docs/LOCAL_RUN.md](docs/LOCAL_RUN.md)**。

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
npm run qa:v23             # v2.3 功能 31 项验收（2–4 人 PK/观战赛道/道具强化/移动端防遮挡几何断言）
npm run qa:v24             # v2.4 昵称唯一性 28 项验收（API 大小写/空格/全角归一化、云存档/成绩防重名、浏览器重名提示）
npm run qa:v25             # v2.5 难度优化 11 项验收（连续加权解锁/时间间距/速度档位/积分与星币倍率/结算加成）
npm run qa:v26             # v2.6/v2.7 PK 实时观战 31 项验收（真实画面投射/切换任意玩家/观战人数/二进制长轮询/流畅度）
npm run qa:v27             # v2.8 WebRTC 低延时直播/全屏观战/提示上移 26 项验收（信令长轮询/真实 P2P 视频/零图片上传/全屏/Esc/提示坐标）
npm run qa:v29             # v2.9 随机匹配广播邀请/接受拒绝/房间自动恢复与退出后重新匹配 37 项验收
npm run qa:v30             # v2.10 网络波动弱网重连/PK 进度与成绩补交/刷新恢复/已结束房间防改写 15 项验收
npm run qa:v31             # v2.11 高清 60fps 音视频直播/实测码率状态/观战弹幕双端提示 15 项验收
npm run demo:pk            # 录制 PK 实时直播验证录屏（双端并排 + 实测音轨 → screenshots/v32/pk-live-demo.mp4）
npm run qa:mobile          # 移动端 390×844 截图走查（MM_QA 隔离服务器）
npm run build              # 仅重建开发用 assets/index-Dee0T0XJ.v2.js
npm run build:characters   # 重建 9 个配色 GLB 与 10 张头像（Python + Pillow + numpy）
npm run build:accessories  # 向 9 个角色 GLB 烘焙 74 个 3D 造型配件（纯 Python，可重复执行）
npm run build:wonton3d     # 实验归档：用本地 Blender 生成丸仔新模型到 tools/_tmp/candidates（不覆盖游戏模型）
npm run voices:generate    # 用 edge-tts 重新生成 65 条标准普通话角色语音（需 pip install edge-tts，无需 API Key）
```

> 语音说明：当前 65 条语音（13 角色 × start/finish/board/egg/poke）由免费 `edge-tts` 标准普通话神经语音生成（无 API Key、仓库无密钥）；更早的 Kitta Audio 20 条粤语/普通话混合版本已由 5 事件标准普通话版替代（生成脚本保留在历史记录中，若需换回可接入外部 TTS 服务）。页面只加载已生成的 `assets/voice-*.mp3`，服务器仅白名单放行 `.mp3`。

## v2.1 新增内容

### 13 名角色（不同被动 / 提示音 / 拖尾 / HUD / 语音 / 3D 造型）
原版 10 名：大王 Melody（花意：洋紫荆 +5/朵）、月白（飞行 +1.8s、吸附 +25%）、丸仔（护盾 +4s、冷却 −2s）、茶茶（每 10 币 +1、宝箱 +15%、彩蛋 ×1.5）、红Van（双倍 +4s）、星仔（磁铁 +3s、吸附 +15%）、蛋挞（宝箱 +20%）、叮叮（踉跄 −35%、冷却 −1s）、糖水（多 1 杯彩蛋、彩蛋 ×1.25）、夜莺（正拍/擦身额外 +10 分）。
新增 3 名原版雕塑级混合角色：豆包（**开场磁铁 14s**、每 15 币 +1）、豆奶（护盾 +3s、**每杯彩蛋 +2s 白饭护膜**）、鲸鱼娘（飞行 +1s、空中吸附 +20%、踉跄 −20%）。13 名角色技能组合互不重复（茶茶让出「多一杯彩蛋」给糖水独占）。

- 每名角色独立 3D 模型（`assets/char-*.glb`）、头像、专属 WebAudio 音色包、拖尾粒子与 HUD 主色；3D 造型按需加载，启动时仍只加载原版 2 个 rig。
- **数据存储（v2.8）**：排行榜（全服/本周/角色杯）、个人成绩档案（`/api/me`）与全部游戏进度（星币/装备/强化/彩蛋图鉴/熟练度）**全部以服务器 SQLite 为准**（`midnight-melody.sqlite`：`players` / `runs` / `saves` / 统计表）；浏览器 localStorage 仅是加速缓存与断网兜底（断网成绩先进待补队列并随云存档同步，恢复网络自动补交；服务器在线时一律以服务器数据为准，冲突 409 自动拉取服务器版本）。**跨浏览器 / 换设备不丢档**：起名即发放 6 位「存档恢复码」（排行榜可随时查看，也可自定义 4–8 位数字）；在新浏览器输入原昵称会提示重名并引导「用存档码找回进度」，找回后自动切回原账号并同步云端存档 + 全部个人记录（`POST /api/recover` / `/api/recover/set`）。起名成功后自动弹出 **900×1200「存档卡」图片**（昵称 + 6 位恢复码 + 找回步骤 + 日期），可一键下载 PNG、调用系统分享或长按保存到相册；排行榜昵称区「保存存档卡」可随时重新生成。
- **9 名换色角色共 74 个烘焙 3D 造型配件**：`scripts/add-accessories.py` 给 9 名角色分别烘焙了挂在 `head` / `chest` 骨骼上的独立 3D 网格，随原版程序化动作一起运动 —— 月白（金色光环 + 冰蓝双翼）、丸仔（鱼蛋碗帽 + 筷子 + 鱼蛋）、茶茶（珍珠奶茶背包 + 茶叶发夹）、红Van（红Van司机帽 + 红色小巴背包）、星仔（星环 + 侧星 + 彗星拖尾）、蛋挞（鸡蛋仔帽 + 奶油 + 黄油）、叮叮（金色电车铃帽 + 电车路线牌）、糖水（糖水杯帽 + 芒果 + 勺子）、夜莺（紫羽冠 + 渐变羽翼）。这些是真正写入 GLB 的 3D 网格与 PBR 材质，不只是贴图换色。
- **角色语音（65 条标准普通话神经语音）**：13 名角色 × 5 事件（`start` 起跑 / `finish` 冲线 / `board` 滑板 / `egg` 彩蛋 / `poke` 互动），共 65 条 MP3（`assets/voice-<角色>-<事件>.mp3`），由 `scripts/generate-voices.py` 通过免费 `edge-tts` 生成（无需 API Key、仓库无密钥）。起跑/切换角色/冲线/开滑板/拾蛋自动播放并显示字幕声波；角色面板提供 5 个试听按钮与「互动一下」头像弹跳动画；低优先级语音带节流避免打断。局内语音字幕与提示气泡已移到左下安全区（见 v2.3），不再遮挡道路中心与角色。
- **原版雕塑级混合角色（3 名已接入）**：豆包 = 原版 BlueRose 网格去帽去玫瑰 + 黑衣红围巾重绘；豆奶 = 原版雕刻脸 1.9× + 光泽巧克力波波头 + 黄色豆龙圆身 + 铜碗白饭；鲸鱼娘 = 原版雕刻头+长卷发 1.55× 蓝渐变 + Q 版女仆裙/鲸鳍耳/头箍/鲸尾。三者保留原版 151/59 骨骼、`_FABRIC` 与表情着色器（`restMap` 还原 rest 坐标），豆奶/鲸鱼娘使用专属重绘表情图（张嘴笑/蓝瞳/黄肤）。独立 GLB `assets/char-*.glb`、5 事件语音、专属被动与拖尾齐全；构建脚本见 [scripts/hybrid/](scripts/hybrid/)，记录见 [docs/AI_CANDIDATES_AND_VOICES.md](docs/AI_CANDIDATES_AND_VOICES.md)。
- **说明**：10 名原版/换色角色为原骨架 + 烘焙 3D 配件 + 新人设/被动/音色/语音/拖尾；3 名新角色为 Blender 从零全身模型（151 骨骼、程序化动作兼容）并已接入阵容。

### 10 块滑板 + 10 台飞行器 + 12 项道具/彩蛋
- 每件装备都有属性加成并与角色被动叠加；在「装备」面板用星币购买/装备（原版 4 板 / 2 飞行器沿用核心存档，新增 6 板 / 8 飞行器独立拥有）。
- 滑板：护盾、冷却、喷气、每 N 币 +1、开局自动护盾、金币结算 %；飞行器：飞行时长、高空吸附范围、落地无敌、金币结算 %。
- 新增彩蛋：菠萝油 +18、鸡蛋仔 +20（与柠檬茶 +12、零卡拿铁 +24 合计 4 种，每局按角色投放 4–5 杯）；「装备 → 道具 / 彩蛋」实时列出当前配装的有效数值。
- **道具永久强化（v2.3 / v2.4 扩展至 Lv.10）**：磁铁 / 喷气飞行 / 超级跑鞋 / 双倍积分 / 滑板护盾可在「装备 → 道具 / 彩蛋」用星币升到 **Lv.10**；每级效果线性叠加，但升级费用按 1.5–1.7 倍逐级陡增（单道具满级约 1.9 万–3.5 万星币，比旧 Lv.5 总价 1460 难得多），并与角色 / 滑板 / 飞行器加成直接叠加；进度随 localStorage + 云端存档同步。
- 叠加示例：月白 + 火箭布丁 + 星月鳳凰 = 9.6 + 1.8 + 1.6 + 3.0 = **16.0 秒**飞行；叮叮 + 雨夜渡輪 = 冷却 8 − 1 − 2 = **5 秒**。

### 全服共享排行榜（真实多人，不是本地假对手）
- `server.mjs` 提供零依赖排行榜 API，数据存服务器端 SQLite（`MM_DATA_DIR/midnight-melody.sqlite`，WAL 模式；`players` / `runs` / `saves` / `daily_stats` / `daily_counters` / `counters` 表）；所有访问同一服务器的玩家共享同一张榜。
- 四个标签：**全服总榜 / 本周榜 / 我的记录 / 角色杯**；无 NPC 基准，全是真实玩家成绩；每人每个榜单取最佳一局，自己那行高亮。
- **自己起名**：首次打开排行榜弹出“先给自己起个名字”；改名会同步更新你在全服榜的全部历史成绩；未起名前用 `车手XXXX` 占位。
- **昵称限制与唯一性（v2.4）**：昵称长度 **1–12 个字符**（NFKC 归一化、合并连续空白、去首尾空白，过滤控制字符 / 零宽字符 / `< >`）；**全服唯一，不能与其他玩家重复**，比较时忽略大小写与空白（`ABC` = `abc` = `A B` = 全角 `ＡＢＣ`）。重名返回 409 `name_taken`，界面在昵称输入区下方提示「该昵称已被占用，请换一个」且不落本地；改名后旧昵称立即释放；`/api/profile`、`/api/scores`、`/api/save` 云存档都做唯一性校验（成绩/云存档遇到已被占用昵称会自动保留自己的唯一名，不阻断进度同步）；服务启动时为历史重复昵称自动分配唯一昵称。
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

## v2.3 新功能：2–4 人 PK / 实时观战 / 道具强化 / 移动端防遮挡

### 多人 PK（2–4 人好友房）
- PK 大厅新增 **2 人房 / 4 人房** 选择：2 人房为经典 1v1；4 人房最多 4 名玩家（`host / guest / third / fourth`）使用同一路线种子同图竞速。2 人即可点「开始 PK」，其余好友在开跑前可继续加入；第 5 人返回 409 `room full`。随机匹配保持 1v1。
- 4 人房房主离开时自动把下一位玩家提升为房主并保留房间；只剩 1 人时回到等待。2 人好友房房主离开仍关闭房间（兼容旧逻辑）。
- 全部成员都提交成绩后才结算并生成 `ranking`（按分数 → 距离 → 提交时间）；2 人房继续返回 `winner: 'host'|'guest'|'draw'` 兼容旧客户端/测试，多人房 `winner` 为首位 slot。
- 服务端 `POST /api/pk/room` 新增可选 `maxPlayers: 2 | 4`；`GET /api/pk/room` 返回 `members[]`（含各成员进度）以及兼容字段 `host / guest / you / winner / ranking`。

### 实时赛道与观战
- `POST /api/pk/progress` 新增上报 `state`（`run/jump/roll/jet/stumble`）、`lane`（-1..1）、`y`（0..60），服务端清洗后存入每个成员 `progress`。
- 客户端 PK 面板竞速时显示 **LIVE TRACK 实时赛道**：每位玩家一条跑道，头像位置随米数平滑移动，并实时反应翻滚 / 跳跃 / 喷气 / 踉跄状态；自己完成后自动弹出 **观战视图**（`SPECTATE · 观战画面同步`），同步其他玩家的跑酷进度与动作。
- 结算后显示 2 人对比卡或 4 人完整排名（名次徽章、头像、昵称、分数、距离、你的高亮行），支持再来一局（重置所有成员并换新 seed）/ 离开；全部完成后结果面板自动弹出。

### 道具属性升级（Lv.1–Lv.10，高成本曲线）
- 5 种局内道具可永久升级（`meta.upgrades`，**Lv.1–Lv.10**，共 9 次升级；星币费用逐级陡增，后期必须长期积累）：

| 道具 | 基础 | 每级提升 | Lv.10 总加成 | 升级费用（Lv.1→2 … Lv.9→10，共 9 级） | 满级累计 |
| --- | --- | --- | --- | --- | --- |
| 磁铁 | 12s | +0.75s | +6.75s（18.75s） | 180 / 320 / 560 / 920 / 1450 / 2250 / 3400 / 5100 / 7600 | 21,780 |
| 喷气飞行 | 9.6s | +0.5s | +4.5s（14.1s） | 260 / 460 / 800 / 1300 / 2050 / 3200 / 4900 / 7400 / 11200 | 31,570 |
| 超级跑鞋 | 10s | +0.6s | +5.4s（15.4s） | 160 / 280 / 490 / 800 / 1280 / 1950 / 2950 / 4450 / 6800 | 19,160 |
| 双倍积分 | 14s | +0.9s | +8.1s（22.1s） | 220 / 390 / 680 / 1120 / 1750 / 2700 / 4150 / 6300 / 9600 | 26,910 |
| 滑板护盾 | 18s | +1.0s | +9.0s（27.0s） | 280 / 500 / 860 / 1420 / 2250 / 3500 / 5350 / 8100 / 12500 | 34,760 |

- 旧版 Lv.5 满级总价仅 1,460 星币左右，过于容易；现在前 4 级（Lv.5）费用已比旧版更高，Lv.6–10 继续按约 1.5–1.7 倍递增，把「满级」变成长期目标。
- 升级效果在 `GameplayExtension.combined()` 中并入 `magnetBonus / jetBonus / shoesBonus / doubleBonus / shieldBonus`，与角色、滑板、飞行器被动叠加；局内 `beforeCue` 与飞行时长/护盾公式直接生效。
- 装备库「道具 / 彩蛋」页顶部新增 5 张强化卡片：10 格等级点阵、当前/下一级秒数、费用按钮；星币不足提示差额并保留等级，满级禁用并标注「已满级」。
- `meta.upgrades` 已纳入本地存档与云端快照同步；服务端 `sanitizeMetaSave` 只接受 5 个道具名与 1–10 整数等级。

### 移动端与局内防遮挡
- 局内 PK HUD 从原先的大胶囊改为 **超薄顶部信息条**（桌面 `top: 12px`，移动端 `top: safe-area + 56px`，高度约 20–23px，宽度受限），只显示 `PK 你 Xm VS 对手 Xm`，多人时桌面列出全部对手、手机只保留最近的一位，避免挡住天空/高架/道路中心与角色。
- 对局内 `#mod-toasts` 与角色语音字幕从屏幕中上/底部居中移出：「对局/开场/暂停」状态下固定在**左下角技能键上方**（toast 更靠上、字幕在其下，二者不重叠），最大宽度 52–62vw；暂停页隐藏 PK HUD。
- 修复了与黄金原版通用 `.me` 类名冲突导致的观战/排名行样式错位（改用 `.is-me`）。
- 移动端 390×844 几何断言：PK HUD 高度 ≤34px、底部低于屏幕 25%，toast 与字幕均位于左下 `x≤24`、`y>70%`、右边界 <72% 宽度且互不重叠。

## v2.5 难度优化：连续加权解锁 + 1800m 轮回档位 + 难度奖励

原版难度只看距离：速度 `14.8 → 27.3 m/s`，500m/770m 两处硬切换组合池，间距在 1700m 后固定卡在 28m，且场景/奖励没有随难度变化。v2.5 在 `mod/gameplay.js` 中**只替换路线生成器 `route.pattern()` + 拦截 `run.speed`**，保留原版 4 套开场脚本、全部 12 种障板/障碍词汇、种子确定性与 PK 同图公平。

### 1) 连续加权解锁（平滑过渡）
- 基础 8 种组合始终可用；高难组合按权重从距离平滑淡入并随轮回加权：
  - `junction` 240m → 1080m 渐入（权重 0.95）
  - `transfer` 340m → 1180m 渐入（0.85）
  - `doublet` 480m → 1450m 渐入（0.82）
  - `blossom` 600m → 1580m 渐入（0.78）
- 每进入一个轮回，高难组合权重额外 ×(1 + 0.18 × 轮回档位)，后期组合更密但不是突然切换。
- 开局仍保留 4 种脚本化开场（6–9 个固定组合）保证新手引导与熟悉的开局节奏。

### 2) 时间间距替代固定米数
- 组合起始间距按时间计算：`timeGap = max(lerp(2.12s, 1.14s, 距离/1700), 1.12s) × gapMult`，米数 = `timeGap × 当前速度`，限制在 20–36m。
- 同车道/坡道/交汇的净空也按当前速度计算，保证高速下仍有安全余量。
- 不再在 1700m 后固定 28m；每个轮回间距继续收紧，但保证约 ≥0.9s 的反应时间。

### 3) 1800m 轮回档位与奖励倍率
每跑完 1800m（旺角 → 廟街 → 維港 一个完整循环）进入下一轮回，最高第 4 档：

| 档位 | 触发距离 | 名称 | 速度倍率 | 间距倍率 | 积分倍率 | 结算星币加成 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0m | 旺角热身 | ×1.00 | ×1.000 | ×1.00 | +0% |
| 1 | 1800m | 第一轮回 | ×1.04 | ×0.955 | ×1.05 | +8% |
| 2 | 3600m | 第二轮回 | ×1.08 | ×0.910 | ×1.12 | +16% |
| 3 | 5400m | 第三轮回 | ×1.12 | ×0.865 | ×1.22 | +26% |
| 4 | 7200m | 第四轮回 · 夜魔 | ×1.16 | ×0.820 | ×1.35 | +40% |

- **积分倍率**：结算前按轮回倍率放大本局分数，同时更新最高分与全服榜提交，难度越高榜单收益越高。
- **结算星币加成**：按 `(本局拾取星币 + 原版结算加成) × coinMult` 额外发放，写入 `modBonus.difficulty` 与余额，结果页与 `lastResult` 展示「第二轮回 · 积分 ×1.12 · 轮回结算 +N」。
- **局内提示**：进入新轮回时左下角 toast 提示「难度提升 · 积分 ×N · 结算星币 +N%」；结算页角色卡片显示轮回与加成明细。
- 道具强化 Lv.1–Lv.10 的高昂费用（单件满级 1.9–3.5 万星币）由轮回结算加成与高距离奖励对冲，后期成长更有目标。

## v2.6 实时观战直播：完整画面投射 + 任意玩家切换 + 观战人数

之前的「观战」只有 2D 实时赛道（头像位置 + 动作标签）；v2.6 引入真正的**实时画面投射**（v2.7 进一步改为二进制长轮询/按需采集，见文末 v2.7 优化章节，当前实现以 v2.7 为准）：其他玩家看到的不是示意条，而是被观战者当前跑酷的真实屏幕画面（3D 人物、滑板/飞行器、动作、障碍、金币、HUD、分数、粒子、主题全部包含），并支持随时切换任意参赛玩家、被告知有多少人在看自己。

### 1) 画面采集与传输
- 参赛者在 PK 跑酷中由 `PkController` 启动独立 `requestAnimationFrame` 采集循环（放在渲染器回调之后，保证 WebGL 帧缓冲有效），约每 **620ms** 截取一次 `#world` 画布：
  - 按比例缩放到最大 640×360，`image/jpeg` 质量 0.55（约 25–50KB/帧，约 1.6 fps）。
  - `POST /api/pk/frame` 上传 base64 JPEG + 当前分数/米数/动作/车道/高度（JSON ≤180KB）。
  - 服务端校验：仅房间成员、仅 `ready/racing`、`data:image/(jpeg|png|webp);base64` 格式、长度 ≤160KB；帧保存在该房间内存 `room.frames[playerId]`（重开/离开/过期自动清理）。
- 观战者通过 `GET /api/pk/live?code=&playerId=&target=` 轮询（约 560ms）获取目标玩家最新帧、目标进度与观战人数；服务端 `room.watchers` 记录「谁在看谁」，TTL 8 秒自动过期；`POST /api/pk/frame` 响应把最新观战人数实时回传给被看的人；`GET /api/pk/room` 的 `members[].viewers` / 顶层 `viewers` 也会返回人数。
- 新增独立限流桶：`/api/pk/frame` 360 次/10s、`/api/pk/live` 360 次/10s（同一 IP 多人测试/局域网也不易误伤；其他 PK 接口仍 120 次/10s）。

### 2) 观战面板 UI
- PK 面板竞速中显示 `LIVE · 实时观战直播` 大画面（16:9 舞台，黑色留边自适应横竖屏）：
  - 顶部玩家切换标签：每位对手一个标签（头像 / 昵称 / 当前动作与米数 / 👁 观战人数），点击即可切换直播目标；也支持在任意玩家之间来回切换。
  - 画面内实时叠加 LIVE 徽标、目标昵称、当前动作/米数/分数；未收到首帧时显示「正在接收 XXX 的实时画面…」，断线时提示重连；帧超过 4.5 秒未更新会降低透明度提示。
  - 底部说明画面为对方真实屏幕投影；下方保留实时赛道/玩家卡片/排名。
- 自己完成后自动弹出的观战面板直接显示直播画面；默认自动选择当前进度最高的未完成对手，若手动切换过则保持所选玩家；目标玩家完成后可继续看最后一帧或切到其他人。

### 3) 被观战者知道自己被看
- 局内顶部 PK HUD 增加 `👁 观战 N` 徽标（`#mod-pk-hud .mod-pk-hud-watch`），实时显示当前正在看自己的人數。
- 观战人数增加时弹出左下 toast：**「有 N 人正在观战你」**；人数下降/归零时 HUD 徽标同步消失。
- 玩家卡片状态追加「· 👁 N 人观战」；观战标签上也显示每个玩家当前被多少人观看（例如「车手A · 1」）。

### 4) 验收
- 新增 `npm run qa:v26`：**23/23** 通过（独立 4213 端口）。
  - API：帧上传/非法帧 400/超大 413/非成员 403、自动选择活跃对手、单人/双人观战计数、切换目标减计数、房间轮询 viewers、rematch 清帧。
  - 浏览器（真实双页 + 2 API 玩家 4 人房）：真实 WebGL 画布采集的 JPEG >4KB；观战页帧解码后平均亮度 >8、非黑像素 >25%；3 个切换标签；切换 C 显示占位并可切回 A 恢复画面；被观战者 HUD 出现 `👁 观战 1` 且收到「有 1 人正在观战你」toast；0 控制台错误。
- 回归：`qa:v22` 56/56、`qa:v23` 31/31、`qa:prod` 53/53、`verify` 通过。

## v2.7 观战流畅度优化（替代 v2.6 的 1.6fps 截图轮询）

v2.6 的 620ms 截图 + JSON/base64 + 560ms 轮询只有约 1.6fps，观战画面像幻灯片，且主播端无论有没有人看都在采集。v2.7 改为「二进制帧 + 长轮询直播流 + 按需采集」：

1. **二进制帧上传**：`POST /api/pk/frame-bin?code=&playerId=&w=&h=&score=&meters=&state=&lane=&y=`，请求体直接是 `image/jpeg`（≤80KB，校验 JPEG/PNG/WebP 魔数），无 base64/JSON 膨胀；保留旧 `/api/pk/frame` 兼容接口（旧数据自动转为二进制存储，旧 `/api/pk/live` 仍返回 data URL）。
2. **长轮询直播流**：`GET /api/pk/live/frame?code=&playerId=&target=&since=` —— 有新帧立即返回二进制图片；没有新帧时服务端挂起最多 **1.2 秒**，新帧一上传立刻唤醒（`room.liveWaiters` 内存队列 + `x-frame-at / x-viewers / x-score / x-meters / x-state / x-done / x-lane / x-y / x-frame-w / x-frame-h` 响应头随帧同步进度与观战人数）。观战端不再需要单独的进度/帧轮询 HTTP 请求。
3. **按需采集 + 低开销编码**：
   - **只有当前有观众（`viewers > 0`）时才采集、编码、上传**；无人观看时零采集/零上传开销，不再拖累主播游戏帧率。
   - 采集循环独立 rAF（排在渲染器之后，保证 WebGL 帧有效）；`toBlob('image/jpeg', 0.42)` 异步编码，最大 448×252，间隔 48ms（60Hz 下约 20fps 目标），单帧在途背压（`frameBusy` 时自动跳帧，不堆积、不卡主线程）。
   - 实际帧率随设备/网络自适应：编码或上传慢时自动降帧；结束后立刻停止。
4. **观战端流畅渲染**：
   - `createImageBitmap` 解码 + 2D `<canvas>` 增量绘制（`object-fit: contain` 自适应横竖屏），只保留最新待绘制帧（`_pendingLiveBlob` 队列去重），解码慢时自动丢弃旧帧不积压；切目标/离开时中途帧直接丢弃。
   - 仅使用网络 Promise 任务，不依赖观战页面 rAF，所以在后台/手机切出时也能持续接收；低带宽时可稳定在 10–20fps（视设备），观感接近实时直播。
5. **服务端清理与限流**：`rematch`/`leave`/`finalize` 会唤醒并关闭等待中的长轮询；房间过期清理；新增 `/api/pk/live/frame` 与 `/api/pk/frame-bin` 使用 1200 次/10s 独立桶（长轮询高频也不误伤）。
6. **兼容性**：旧 `POST /api/pk/frame` 与 `GET /api/pk/live` 保留，`docs/v26-qa` 的 legacy 用例仍通过；v22/v23 双人/4 人 PK、观战人数、切人逻辑不变。

### 流畅度验收（`qa:v26` 31/31）
- API：二进制帧上传/非法字节 400/非法 content-type 400；长轮询 `x-viewers/x-score/x-meters/x-target/x-frame-at` 头正确；先发起 `since` 长轮询后 0.35s 上传新帧，100% 立即唤醒收到 200 新图；legacy `/api/pk/live` 仍返回 data-url；rematch 清帧。
- 浏览器：真实画布 388×252 JPEG 解码亮度 52、非黑像素 93.7%；合成 20fps 帧流在 SwiftShader 软件渲染 + 双页环境下 2 秒仍持续收到 9–12 帧（4.5–6fps，已排除旧版 1.6fps 上限）；切换玩家/切回恢复、被观战者 `👁 观战 1` + toast 全部通过。
- 回归：`qa:v23` 31/31、`qa:prod` 53/53、`verify` 通过（`app.54ba5c09b0.js`）。

## v2.8 WebRTC 低延时实时直播 + 点击全屏 + 局内提示上移

v2.7 的 JPEG 长轮询虽然比 v2.6 流畅，但本质仍是「传图片」：每帧编码、上传、下载、解码，延迟与帧率受图片链路限制。v2.8 增加真正的流式视频主链路，同时保留 v2.7 作为自动兜底：

1. **WebRTC 端到端视频流（不是传图片）**：
   - 被观战者从游戏 WebGL 画布 `canvas.captureStream(30)` 取 `MediaStreamTrack`，与每位观战者建立 `RTCPeerConnection`；视频经浏览器协商的 VP8/VP9/H264 编码后走 **SRTP/UDP 端到端直连**，观战端用 `<video autoplay playsinline muted>` 播放 `MediaStream`，**媒体流不经过服务器**，典型延迟约 100–300ms（取决于网络与设备），帧率/分辨率随网络自适应。
   - 信令（`request / offer / answer / ice / bye`）走新增的 `POST /api/pk/rtc` + `GET /api/pk/rtc` HTTP 长轮询内存队列（约 1.5s 挂起、消息一到立即唤醒，单条 ≤48KB 校验、非成员拒绝、消息 15s 过期与上限裁剪），服务器只转发 SDP/ICE 小 JSON，不接触视频数据。
   - **自动兜底**：`?rtc=0`、不支持 `captureStream`/`RTCPeerConnection`、或 NAT 打洞失败（无 TURN 中继的严格对称 NAT）时，自动继续使用 v2.7 二进制 JPEG 长轮询；一旦 WebRTC 连通，观战端立刻停止 JPEG 轮询并通知服务端 `dropFrames`，主播端 `frameViewers=0` 时完全停止画布抓取/JPEG 编码/上传，纯 RTC 观众零图片流量。
   - 观战切换玩家同时重建 RTC 与兜底流；被观战者仍通过 `/api/pk/watch` 与 RTC 长轮询心跳计数（区分 `viewers` 总数与 `frameViewers` 图片观众），HUD `👁 观战 N` 与 toast 不变。
2. **点击直播画面全屏**：
   - 点击 LIVE 舞台任意处或右上角「⛶ 全屏直播」进入全屏：应用 `position: fixed; inset: 0; 100dvh` 样式并调用原生 Fullscreen API；视频/兜底画布 `object-fit: contain` 铺满整屏（保持比例不裁剪）。
   - 全屏保留顶部标题、目标切换标签、观众数、底部进度 HUD 与实时状态；「✕ 退出全屏」按钮或 `Esc` 先退出全屏（不关闭 PK 面板），再按 `Esc` 才关闭面板；全屏时自动隐藏 toast/语音字幕避免遮挡；房间状态刷新触发重渲染时保持全屏状态与 `<video>` 流。
3. **特效与道具获取提示上移**：
   - 覆盖黄金 HUD 的 `#ui .news`（区域/拾取道具播报）与 `#ui .extra`（擦身/飞跃等加分特效）位置：桌面 `news 80px`、手机竖屏 `76px`（原 24.5% 屏幕高度，约 207px）、矮横屏 `44px`；`extra` 桌面 `120px`、手机 `80px`、矮横屏 `82px`，统一贴近顶部分数与状态栏下沿、避开道路地平线和前方障碍物，并兼容 `env(safe-area-inset-top)` 刘海屏。
4. **验收（`npm run qa:v27` 26/26）**：
   - API：RTC 非法 kind/非成员拒绝、request 长轮询唤醒与 answer 即时送达、纯 RTC 观众 `viewers=1 / frameViewers=0`、`watch` 心跳 `frames` 与 `dropFrames` 切换。
   - 浏览器（真实双页 RTC）：`?rtc=1` 下 `RTCPeerConnection` 状态 `connected`、`<video>` 336×210 真实画面解码播放且 `currentTime` 持续前进、JPEG canvas 隐藏且兜底轮询停止、主播端 `peers>=1` 且 `frameViewers=0`（跳过 JPEG 编码）、HUD 显示 `👁 观战 1`；点击舞台全屏后容器 844×390 铺满视口、视频 844×285、原生全屏生效；退出按钮/Esc 分层退出正常；移动端/桌面端注入提示元素坐标分别 `76/80px` 与 `80/120px`，均在道路地平线以上；0 控制台错误。
   - 回归：`qa:v22` 56/56、`qa:v23` 31/31、`qa:v24` 28/28、`qa:v25` 11/11、`qa:v26` 31/31、`qa:prod` 53/53、`verify` OK。

## v2.9 随机匹配广播邀请（接受 / 拒绝）+ 重新进入自动恢复房间

1. **随机匹配广播邀请**：
   - 点击「开始随机匹配」后服务端创建等待中的 1v1 快速房与邀请（`room.quickInvite`，45 秒有效；邀请者停留等待时客户端每 16 秒自动续期并保持同一邀请 id，已拒绝名单保留）；同时通过 `/api/pk/invites` 把邀请推送给所有在线玩家（基于 `/api/presence` 心跳名单，排除邀请者）。
   - 在线玩家客户端启动后全局轮询 `/api/pk/invites`（约 1.8 秒空闲间隔，发现待处理邀请时 1.2 秒刷新；服务端保留 `?long=1` 长轮询模式供快速唤醒/测试）。收到通知后在页面顶部弹出横幅：邀请者头像/昵称 +「邀请你参与随机匹配 PK」+ **接受** / **拒绝** 两个按钮，并附带 toast 提示。
   - **接受**（`POST /api/pk/invite/accept`）：校验邀请有效/未过期/未被其他玩家接受/接受者不在其他房间 → 直接成为快速房 guest、房间进入 ready，邀请者通过房间轮询立即看到「对手已就位」并可开始 PK；接受者自动打开 PK 房间面板。邀请随后失效并从其他在线玩家的横幅消失。
   - **拒绝**（`POST /api/pk/invite/decline`）：仅对该玩家隐藏该邀请（服务端按 `declined[playerId]` 记忆），不影响其他在线玩家；邀请者等待界面实时显示「已有 N 人拒绝」。
   - 抢单/失效保护：重复接受返回 409 `invite_closed`；过期返回 409 `invite_expired`；接受者已在其他房间时返回 409 `already_in_room` 并附带其当前房间，客户端自动恢复并提示先退出原房间；无效/过期邀请自动从横幅移除。邀请者取消/离开等待房间会立即清除所有在线玩家横幅；匹配成功后不再显示。
2. **重新进入自动恢复所在房间 + 退出入口**：
   - 服务端新增 `GET /api/pk/current?playerId=`：按 `pkRoomByPlayer` 返回该玩家当前所在房间（等待/就绪/竞速/结束均可恢复）；`/api/pk/room`、`/api/pk/quick`、`/api/pk/join`、`/api/pk/invite/accept` 的「已在其他房间」409 均带 `code: 'already_in_room'` 与 `room` 数据。
   - 客户端在 `localStorage['mm_pk_room_v1']` 记录当前房间码，并在启动时（`afterBoot`）先请求 `/api/pk/current`、失败再按本地房间码恢复；若存在房间则自动打开 PK 面板显示房间详情，面板始终提供「离开房间 / 取消房间」按钮，竞速中与结算面板同样有退出入口；`leave()` 成功后清理本地记录并关闭服务端房间/移除成员，之后即可重新随机匹配。
   - 用户在房间中直接关闭/刷新页面后再次打开：自动回到原房间（显示房间码、成员、模式、状态与离开按钮）；点击离开后回到大厅，随机匹配与加入其他房间不再被 `already in a pk room` 卡住；若再次点击随机匹配/创建/加入时发现仍在旧房间，客户端也会自动恢复旧房间并提示先退出。
   - 房间仍在时关闭 PK 面板再点 PK 悬浮按钮仍显示原房间；同一房间重复点击当前观战目标不会重建 WebRTC 连接。
3. **验收（`npm run qa:v29` 37/37）**：
   - API：在线广播与长轮询立即唤醒、多在线玩家同时收到、拒绝仅影响本人且邀请者看到拒绝人数、接受建房 ready/两人可恢复、重复接受/非法 id/已在房间错误、邀请刷新保留 id 与拒绝记录、离开清理邀请与恢复状态。
   - 浏览器（真实双页）：点击随机匹配等待界面显示广播状态与取消入口、在线玩家收到带邀请者昵称与接受/拒绝按钮的横幅并截图、拒绝隐藏且邀请者看到 `1 人拒绝`、重新广播后接受自动进入 ready 房间且邀请者就绪、退出后重新随机匹配不卡 409、邀请链接加入好友房后无参数刷新页面自动恢复房间 + 离开房间按钮、离开后可再次随机匹配、房主刷新也恢复房间并关闭房间。
   - 回归：`qa:v27` 26/26、`qa:v26` 31/31、`qa:v25` 11/11、`qa:v24` 28/28、`qa:v23` 31/31、`qa:v22` 56/56、`qa:prod` 53/53、`verify` OK（`app.9ddbbb9e58.js` / `app.7979d52bbd.css`）。

## v2.10 网络波动自动恢复 + PK 进度/成绩补交 + 道具提示视觉减负

1. **PK 连接状态与自适应重连**：
   - `PkController` 维护 `ok / weak / offline` 连接状态：超时、断网、5xx 计入链路失败（业务 4xx 不误报）；第 1 次失败显示「网络波动 · 自动重试」，连续 4 次进入「连接中断 · 自动重连」。
   - 房间轮询从固定 `setInterval` 改为递归调度：正常 1.8 秒、弱网 1.2 秒更快试恢复、断连 4.5 秒降频防请求积压；恢复后自动回到 `ok` 并 toast「网络已恢复」。
   - PK 房间顶部与局内 HUD 均有连接状态胶囊（弱网琥珀色、断连红色脉冲）；恢复后隐藏/回到绿色。对手超过 7 秒没有新进度时，玩家卡片与状态文本显示「信号不稳」，便于区分对手掉线与单纯落后。
2. **PK 进度/成绩断网补交**：
   - 局内进度每 2.4 秒上报改为「保留最新一帧」的重试队列：失败后不清空，按 0.6s→1.2s→2.4s→5s 退避自动补交；恢复网络后服务器收到最新进度，房间状态自动刷新。
   - 冲线成绩先本地暂存（内存 + `localStorage['mm_pk_pending_score_v1']`），失败时显示「成绩补交中…」并阻止再开一局；按 0.8s→8s 退避重试，刷新/重开页面后恢复房间时自动装载并补交，成功后清理暂存并刷新房间结果。
   - 主动离开房间前会尽力补交一次（最长等 2.6 秒）；房间删除后不再无意义重试，本地个人成绩仍保留。
3. **已结束房间防改写（服务端）**：
   - `POST /api/pk/progress` 对 `finished` 房间返回 409 `room_closed`，避免晚到进度改写终局展示。
   - `POST /api/pk/score` 对已结束房间仍允许「已完成玩家」的重复提交幂等返回（响应丢失时安全），但对未完成玩家的晚到成绩返回 409 `room_closed`，保证超时判定不被网络恢复后的旧成绩改写。
4. **道路道具提示视觉减负**：
   - 彩蛋饮料提示圆标缩小并悬浮到路面上方（约 2.1m），光晕与底牌透明度降低；接近玩家时提前淡出、远端淡入，超过近距离不再画文字条，避免大圆标糊在角色和正前方车道上。
5. **验收（`npm run qa:v30` 15/15）**：
   - 真实浏览器 + 请求拦截模拟弱网：房间轮询失败出现弱网/断连胶囊并自动恢复；进度上传失败保留最新帧，恢复后补交到服务器并清队列。
   - 成绩上传失败进入本地暂存、按钮变为「成绩补交中…」；刷新页面后房间与暂存成绩都恢复，网络恢复后自动提交成功并清理 localStorage。
   - 服务端终局保护：已结束房间晚到进度 409 `room_closed`，重复冲线成绩幂等返回 `duplicate:true`；全程 0 控制台错误。
   - 回归：`qa:v29` 37/37、`qa:v26` 31/31、`qa:v24` 28/28、`qa:v22` 56/56、`qa:v21` 58/58、`qa:prod` 54/54、`verify` OK（`app.631d1dec4d.js` / `app.50e041e56a.css`）。

## v2.11 高清音视频直播 + 观战弹幕（不遮挡操作）

1. **为什么之前模糊 / 不流畅**：
   - WebRTC 视频轨来自 `canvas.captureStream(30)`，最高只有 30fps；发送端没有 bitrate/framerate/降采样约束，弱网时浏览器默认快速降码率与分辨率，画面先糊后卡。
   - 观众 `<video>` 固定 `muted`，游戏音乐/音效/角色语音完全没有进直播；兼容 JPEG 兜底只有 448×252、质量 0.42，低帧+低分辨率放大后更模糊。
   - 页面只有“连接中/端到端直连”文案，没有实测分辨率、帧率、码率，无法判断到底是协商、编码还是网络问题。
2. **高清高帧直播改造**：
   - 主播端按 `#world` 原生 canvas 分辨率采集，帧率上限 60fps；video track 标记 `motion`。
   - 新增 AudioContext 直播总线：原版音乐/音效 mixer、v2 扩展音效与角色语音都汇入 `MediaStreamDestination`，与画面同一 WebRTC 媒体流同步传输；角色 MP3 语音改走 WebAudio 总线（本地仍正常外放）。
   - 直播高清模式：有人观战时临时切高画质并提升渲染像素比到约 1.85MP（1080p 级，按视口面积计算）；发送端设置视频 60fps / 最高 8Mbps / 不主动降分辨率 / `maintain-resolution`，音频 128kbps high priority；offer SDP 给 Opus 开 stereo/music、FEC 与 128k 上限。真实带宽不足仍由 WebRTC 自适应，但优先保清晰度、帧率与可听音效；直播结束恢复玩家原画质。
   - JPEG 兜底升级到 1280×720、质量 0.74，服务端帧体上限同步提高到 320KB；RTC 可用时仍自动跳过 JPEG 编码。
   - 直播头部/底部显示实测 `分辨率 · fps · 视频码率 · 音效同步`，每 2 秒从 `RTCPeerConnection.getStats()` 刷新，方便区分协商/编码/网络问题。
3. **观战弹幕**：
   - 新增房间内弹幕接口（5 秒内存 TTL，目标玩家定向）：观众发送 60 字内弹幕；长轮询按目标分发，非成员/给自己/空文本/非竞速状态拒绝。
   - 观众直播画面显示横向滑过弹幕（最多 8 条，pointer-events:none）；被观看玩家页面顶部显示轻量提示（最多 3 条、5 秒淡出），固定在 HUD 下方天空区，`pointer-events:none`，不吃点击/按键/手势，不遮挡道路与操作区。
   - 发送框 1.4 秒冷却并内联提示；切换观战目标/新一局自动清空旧弹幕；发送失败显示错误，不阻塞直播和玩家操作。
4. **验收（`npm run qa:v31` 15/15）**：
   - 真实双页 RTC：主播端 `rtcStream` 同时有 video+audio track，观众 remote stream 同步收到 video+audio；画面为原生 canvas 分辨率（测试中 900×560），连接后默认静音、可一键开启直播声音。
   - 直播状态显示实测分辨率/帧率/码率/音效同步；观众发送弹幕后，观战画面与被看者顶部都显示同一条内容，顶部层 `pointer-events:none` 且 z-index 低于游戏弹窗。
   - 双端实时录屏 `npm run demo:pk`：主播/观战端并行采集合成 1920×780 视频并附实测音轨，实测 1692×1093 · 58–59fps · 约 7.5Mbps · 音效同步（16/16 检查通过）。
   - API 拒绝给自己/空文本/非成员；冷却错误内联展示；切换/清理不残留；0 控制台错误。
   - 回归：`qa:v27` 26/26、`qa:v30` 15/15、`qa:v29` 37/37、`qa:v21` 58/58、`qa:prod` 54/54、`verify` OK（`app.0434734bd7.js` / `app.d06a28fc40.css`）。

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

## GitHub 开源与本地运行（GitHub Pages 仅静态预览）

> **完整体验请在本地运行：`npm start`。** GitHub Pages 只能托管静态文件，无法运行 Node/SQLite/WebRTC 信令服务，因此 Pages 只作为单机离线预览；完整功能都在本地 Node 24 服务中。详见 **[docs/LOCAL_RUN.md](docs/LOCAL_RUN.md)**。

- **仓库**：<https://github.com/HutchB/midnight-melody-night-run-replica>（Public，MIT 许可仅覆盖本项目原创扩展代码，原版素材不在此许可内，见 `LICENSE` / `NOTICE.md`）。
- **推荐：本地运行完整体验**（Node 24+，无需 `npm install`）：
  ```bash
  git clone https://github.com/HutchB/midnight-melody-night-run-replica.git
  cd midnight-melody-night-run-replica
  npm start
  # 打开 http://127.0.0.1:4173/
  ```
  两台设备/两个无痕窗口即可在本机体验完整 PK、随机匹配广播、WebRTC 实时观战/弹幕、全服榜与云存档；局域网多设备使用 `HOST=0.0.0.0 PORT=4173 npm start`。详见 [docs/LOCAL_RUN.md](docs/LOCAL_RUN.md)。
- **GitHub Pages 静态预览（自动部署）**：`.github/workflows/pages.yml` 在每次 push `main` 后自动运行 `verify` + `package:public`，把 `index.html` 与公开 `assets/` 发布到 GitHub Pages：<https://hutchb.github.io/midnight-melody-night-run-replica/>。
  - 可体验单机跑酷、13 角色、主题、装备与本地存档（数据存浏览器 localStorage）。
  - 在线排行榜、云端存档/恢复码、在线统计、PK 房间、随机匹配广播、WebRTC 观战/弹幕等 `/api/*` 功能在 Pages 上不可用（会按离线模式运行，控制台 404 属正常）；这是 GitHub Pages 静态托管的限制，不是本地代码问题。
- **可选：容器 / Render 部署完整服务（Node 24 + SQLite）**：
  ```bash
  npm start                          # Node 24+，默认 http://127.0.0.1:4173/（也可用 ?qa 页面）
  # 或 Docker（内置 Node 24 + 持久化卷 /data）：
  docker build -t midnight-melody-night-run .
  docker run -p 3000:3000 -v midnight-melody-data:/data midnight-melody-night-run
  ```
- **Render 一键部署**：仓库包含 `Dockerfile` 与 `render.yaml`，在 Render 选择 New → Blueprint 指向本仓库即可运行完整服务；`healthCheckPath: /api/health`，数据目录 `MM_DATA_DIR=/data`。注意 Render 免费实例磁盘是临时的，重启会清空 SQLite；要持久保存请挂载持久磁盘到 `/data` 或改用托管数据库。
- **CI**：`.github/workflows/ci.yml` 在 push/PR 时运行 `node scripts/verify.mjs`、`node --check server.mjs`、`node scripts/package-public.mjs`。
- **为什么 GitHub 不能直接跑完整后端**：GitHub Pages 只提供静态托管；GitHub Actions 是短时 CI 任务，不能作为常驻 Node/SQLite/WebRTC 信令服务器。需要在线 PK/排行榜/云存档时，把本仓库部署到任意支持 Node 24 的平台（Docker/Render/Railway/Fly/VPS）即可；前端与 API 同源托管时无需修改代码。

## 公网部署（ZCode Sites · 已下线）

- 原线上地址：<https://midnight-melody-run-2sj6.zai.site>（站点 ID `2133416273953677312`）**已关闭，当前访问返回 404**；`.zcode-site.json` 已从仓库移除，以下保留历史部署记录。
- 构建方式：用 `scripts/package-public` 同样的公开面打包到 `.zcode-site/stage/`（`index.html` + 公开 `assets/*` + `server.mjs` + 极简 `package.json` + `start.sh`），**不含** `mod/` 源码、`qa.html`、开发 bundle、文档、分析、镜像、工具、数据与任何密钥；当前版本打包 148 文件（解包约 101 MB），满足 ZCode Sites ≤200 MB 限制。
- 云端启动：`start.sh` 以 `HOST=0.0.0.0 PORT=3000` 前台启动 `node server.mjs`，`MM_DATA_DIR` 指向云端可写的 `$DATA_DIR`（SQLite 文件 `$DATA_DIR/midnight-melody.sqlite`）；`/qa.html`、`/mod/*`、开发 bundle 全部 404，CSP / SRI / 安全头 / API 限流保持生效。
- 已验证（最新部署 `2133975341185359872`，version 17，v2.11 高清 1080p 音视频直播 + 观战弹幕 + PK 双端验证录屏）：线上 `/` 200 引用 `app.0434734bd7.js`（894,783 字节）与 `app.d06a28fc40.css`（74,720 字节），bundle 含「弹幕」「音效同步」逻辑；`/api/health` 200（sqlite）；`GET /api/pk/danmaku` 非法房间码 400 路由生效；`/qa.html` `/mod/pk.js` `/mod/app.js` 均 404；部署包 150 文件 / 75,430,381 字节（解包 107,697,124 字节，满足 ≤200MB）。
- 上一版部署（`2133803830764879872`，version 16，v2.10 网络波动自动重连 + PK 进度/成绩补交 + 道具提示视觉减负）：线上 `/` 200 引用 `app.631d1dec4d.js`（864,052 字节）与 `app.50e041e56a.css`（70,486 字节），bundle 含「网络波动」连接状态与「存档卡」逻辑；`/api/health` 200（sqlite）；`GET /api/pk/room` 非法房间码 400 路由生效；`/qa.html` `/mod/app.js` `/server.mjs` 均 404；部署包 150 文件 / 75,417,699 字节（解包 107,656,663 字节，满足 ≤200MB）。
- 上一版部署（`2133731516814712832`，version 15，v2.8 起名自动生成存档卡图片 + 下载/分享保存恢复码）：线上 `/` 200 引用 `app.701ceaeec1.js`（854,417 字节）与 `app.30a3f6c570.css`（69,222 字节），bundle 含「存档卡」绘制与下载/分享入口；`/api/health` 200（sqlite）；`POST /api/recover` 未知恢复码 404 业务错误；`/qa.html` `/mod/app.js` `/server.mjs` 均 404；部署包 150 文件 / 75,416,869 字节（解包 107,645,347 字节，满足 ≤200MB）。
- 上一版部署（`2133727050866614272`，version 14，v2.8 存档恢复码 + v2.9 随机匹配广播/房间恢复合并发布）：线上 `/` 200 引用 `app.1cbb1e0fc6.js`（844,254 字节）与 `app.7979d52bbd.css`（68,016 字节）；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/quick` 广播邀请 200、`POST /api/pk/invite/accept` 接受建房 ready 200、`GET /api/pk/current` 返回 `inRoom:true`、`POST /api/pk/leave` 200，`POST /api/recover` 未知恢复码正常返回 404 业务错误（路由已上线）；`/qa.html` `/mod/app.js` `/server.mjs` 均 404；部署包 150 文件 / 75,413,282 字节（解包 107,633,978 字节，满足 ≤200MB）。
- 上一版部署（`2133603766259924992`，version 13，v2.9 随机匹配广播邀请与房间自动恢复）：线上 `/` 200 引用 `app.9ddbbb9e58.js`（839,736 字节）与 `app.7979d52bbd.css`（68,016 字节）；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/quick` 广播邀请 200、`POST /api/pk/invite/accept` 接受并建房 ready 200、`GET /api/pk/current` 返回 `inRoom:true`、`POST /api/pk/leave` 200；`/api/pk/invites`、`/api/pk/current` 非法参数 400；`/qa.html` `/mod/app.js` `/server.mjs` 均 404；部署包 150 文件 / 75,411,694 字节（解包 107,627,487 字节，满足 ≤200MB）。
- 上一版部署（`2133590722099273728`，version 12，v2.8 WebRTC 低延时全屏直播）：线上 `/` 200 引用 `app.6a46a2c09c.js`（821,131 字节）与 `app.88186c4cbd.css`（65,918 字节）；`/api/health` 200（sqlite）；线上实测建房/离开 200，`POST /api/pk/rtc`、`POST /api/pk/watch`、`GET /api/pk/rtc` 端点校验 400（路由生效且仅接受合法成员/参数）；`/qa.html` `/mod/main.js` `/server.mjs` `/assets/index-Dee0T0XJ.v2.js` 均 404；部署包 150 文件 / 75,402,499 字节（解包 107,597,844 字节，满足 ≤200MB）。
- 上一版部署（`2133569998504583168`，version 11，v2.7 流畅观战直播）：线上 `/` 200 引用 `app.54ba5c09b0.js`（783,967 字节）与 `app.d234854e4e.css`（62,303 字节）；`/api/health` 200（sqlite）；线上实测 `POST /api/pk/frame-bin` 200，`GET /api/pk/live/frame` 返回 200 PNG 二进制（68 字节）；`/qa.html` `/mod/main.js` `/server.mjs` 均 404；部署包 150 文件 / 70,438,510 字节（解包 101,181,483 字节）。
- 上一版部署（`2133521441751818240`，version 10，v2.6 实时观战直播）：线上 `/` 200 引用 `app.8de7dd9dfd.js`（773,915 字节）与 `app.1fbe33c0a1.css`（62,251 字节）；`/api/health` 200（sqlite）；`POST /api/pk/room` + `join` + `progress` + `frame` 200，`GET /api/pk/live` 返回目标帧与 `viewers:1`；`/qa.html` `/mod/main.js` `/server.mjs` 均 404；部署包 150 文件 / 70,431,220 字节（解包 101,162,665 字节）。
- 上一版部署（`2133507720485781504`，version 9，v2.5 难度优化）：线上 `/` 200 引用 `app.b196d58677.js`（753,466 字节）与 `app.8890e853b5.css`，JS 200；`/api/health` 200（`storage:"sqlite"`）；`/qa.html` `/mod/main.js` `/server.mjs` 均 404；部署包 150 文件 / 70,423,231 字节（解包 101,132,206 字节）。
- 上一版部署（`2133500459919065088`，version 8，道具强化 Lv.1–Lv.10）：线上 `/` 200 引用 `app.352ead2c25.js` / `app.8890e853b5.css`，JS 200，`/api/health` 200（`storage:"sqlite"`），`/qa.html` `/mod/main.js` `/server.mjs` 均 404；部署包 150 文件 / 70,420,953 字节（解包 101,117,517 字节）。
- 上一版部署（`2133498320287154176`，version 7，v2.4 昵称唯一性）：`zcode-site check` 本地健康检查 `{"status":"live","httpStatus":200}`；部署包 150 文件 / 70,421,639 字节（解包 101,117,394 字节），site is live；线上 `/` 200 引用 `app.dc954e2b22.js`，`/api/profile` 首次占用昵称 200、同名/加空格重复 409 `name_taken`（忽略大小写与空白），`/api/health` 200（`storage:"sqlite"`），`/qa.html` `/mod/main.js` `/server.mjs` 均 404。
- 上一版部署（`2133490691295928320`，version 6，v2.3 多人 PK/强化/13 角色/65 语音）：`zcode-site check` 本地健康检查 `{"status":"live","httpStatus":200}`；部署包 150 文件 / 70,422,592 字节（解包 101,109,568 字节），site is live；线上探测 `/` 200（引用 `app.7dc13fbbb1.js`）、`/api/health` 200（`storage:"sqlite"`）、`/api/stats` 200、`/api/pk/room` 创建 4 人房成功（`maxPlayers:4`）、安全 JS/CSS/GLB/头像/语音/表情贴图均 200；`/qa.html`、`/mod/main.js`、`/server.mjs` 均 404。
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
| `assets/avatar-*.webp`、`assets/voice-*.mp3` | 13 张角色头像；65 条标准普通话角色语音（13 角色 × start/finish/board/egg/poke），由 `scripts/generate-voices.py`（edge-tts）产出 |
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
│   ├── content.js                  # 13 角色 / 10 滑板 / 10 飞行器 / 5 道具强化 / 4 彩蛋 / 4 主题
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
│   ├── v23-qa-report.json          # v2.3 31 项（多人 PK/观战/道具强化/移动端防遮挡）结果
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
- `npm run qa:v26`：v2.6/v2.7 **31/31** 通过（4213 端口）：真实画布 JPEG 帧上传与解码亮度校验、二进制帧 `/api/pk/frame-bin` 校验、长轮询 `/api/pk/live/frame` 立即唤醒与元数据头、合成 20fps 帧流持续接收（SwiftShader 环境 2 秒 9–12 帧）、4 人房 3 个切换标签、切换任意玩家/切回恢复直播、被观战者 HUD `👁 观战 1` + toast、观战计数增减/rematch 清帧，0 错误。
- `npm run qa:v27`：v2.8 **26/26** 通过（4214 端口）：RTC 信令长轮询与观看模式计数、真实双页 WebRTC P2P 视频连通/播放/停 JPEG 轮询/主播零图片编码、点击全屏 844×390 铺满与视频 844×285、退出按钮与 Esc 分层退出、移动端与桌面端提示元素上移到 76/80px 与 80/120px，0 错误。
- `npm run qa:v31`：v2.11 **15/15** 通过（4231 端口）：RTC 主播端/观众端 video+audio 同步、原生分辨率 900×560、状态实测 900×560/fps/2.8Mbps/音效同步；弹幕双端显示、顶部层 pointer-events none、给自己/空文本/非成员拒绝、冷却与清理。
- `npm run qa:v30`：v2.10 **15/15** 通过（4225 端口）：拦截 `/api/pk/room|progress|score` 模拟断网；弱网/断连状态胶囊与 HUD 提示、自动恢复；进度最新帧补交；PK 成绩本地暂存、刷新后随房间恢复并自动提交、暂存清理；已结束房间晚到进度 409、重复成绩幂等，0 错误。
- `npm run qa:v29`：v2.9 **37/37** 通过（4215 端口）：随机匹配在线广播/长轮询唤醒/接受拒绝/刷新保留拒绝记录/已在房间 409 带房间；真实双页通知横幅（接受/拒绝按钮）、接受自动进入 ready 房间、拒绝人数回显、重复匹配不卡 409、邀请链接加入后刷新自动恢复原房间与离开房间入口、离开后重新随机匹配、房主刷新恢复并关闭房间，0 错误。
- `npm run qa:v25`：v2.5 **11/11** 通过（4209 端口）：路线生成确定性/不同种子差异、高级组合 200m 前 0 出现且 700–1600m/2000m+ 渐入、时间间距后期收紧且 20–36m、轮回 1800m 档位与速度 ×1.00–1.16 / 积分 ×1.00–1.35 / 星币 +0–40%、run.speed 访问器、4000m 结算 ×1.12 分数与 +16 星币、1000m 档保持原版、7300m ×1.35 与 +40%。
- `npm run qa:v24`：v2.4 **28/28** 通过（独立 4207 端口）：昵称重复 409 / 空格与大小写 / 全角 NFKC / 改名释放旧名 / 长度 12 上限 / 零宽与尖括号清洗 / 成绩提交与云存档不能占用他人昵称 / 浏览器重名内联报错且不改本地 / 唯一昵称保存并云同步，0 错误。
- `npm run qa:v23`：v2.3 **31/31** 通过（独立 4203 端口）：4 人房创建/加入/满员/进度动作状态清洗/4 人结算排名/rematch 全重置/房主离开晋级、云存档 upgrades 白名单、道具强化 UI 购买/满级/余额不足/效果叠加/云同步、4 人 PK 面板与紧凑 HUD/实时赛道观战状态同步/4 人排名结果、移动端 390×844 面板适配与 HUD/toast/字幕防遮挡几何断言、0 错误。
- `npm run qa:mobile`：5 个悬浮按钮、10 张滑板卡、按需加载、排行榜正常，0 页面错误。
- 全部测试使用独立端口与临时 `MM_DATA_DIR`，不影响正式 `data/midnight-melody.sqlite`。

详细记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)、[docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md)、[docs/V2_EXTENSION.md](docs/V2_EXTENSION.md)。

## 版权与使用边界

- 来源：`https://midnight-melody-night-run.jaoz9657.chatgpt.site/`（2026-12-16 抓取）。
- 本仓库不是官方版本，与原作者无关联；未获得再分发授权。
- 当前状态：已按你的要求部署到 ZCode Sites 公网（<https://midnight-melody-run-2sj6.zai.site>），页面保留 `noindex,nofollow`；公网可见性不代表取得原作者授权，如收到权利人异议应下线或替换素材。
- v2.1 的新角色模型、头像、配色、主题、滑板/飞行器派生视觉均由原站资产二次加工；沿用原素材的版权与限制。若需公开部署或商业使用，请先逐项确认角色模型（`melody-*`、`blue-rose-*`、`moonwing-*`、`jade-dumpling-*`、`char-*`）、美术贴图、字体（Outfit，SIL OFL）、Three.js（MIT）与音频素材许可，并取得原作者明确同意。公开决定由你做出。
