# 夜跑俱乐部扩展层（v2.1）：10 角色 / 10 滑板 / 10 飞行器 / 全服排行榜

v2.1 在“逐字节复刻的黄金运行时”之上做加法：**原始 29 个资源与 `mirror/` 证据树保持不变**，核心包只追加一段可重复构建的 `window.__MM` 桥接，全部扩展在 `mod/` 与 `server.mjs` 的 `/api/*` 中实现。

## 1. 内容总览

| 类别 | 数量 | 位置 |
|---|---:|---|
| 角色 | 10（大王 Melody 2 套造型 + 9 名同骨架换色角色带 74 个烘焙 3D 配件；50 条标准普通话语音） | 主菜单「角色」 |
| 滑板 | 10（4 原版 + 6 新增），全部带属性加成 | 主菜单「装备 → 滑板」 |
| 飞行器 | 10（2 原版 + 8 新增），全部带属性加成 | 主菜单「装备 → 飞行器」 |
| 道具/彩蛋图鉴 | 12（8 原版道具 + 4 彩蛋小食） | 主菜单「装备 → 道具 / 彩蛋」 |
| 场景主题 | 4（经典霓虹 / 暴雨夜 / 跨年烟花 / 中秋灯夜） | 主菜单「主题」 |
| 角色语音 | 50 条（10 角色 × start/finish/board/egg/poke，edge-tts 标准普通话，带字幕声波与 5 个试听按钮） | `assets/voice-*.mp3` / 角色面板 |
| 共享排行榜 | 全服总榜 / 本周榜 / 我的记录 / 角色杯 | 主菜单「排行」 |

## 2. 角色（10）

| 角色 | 定位 | 被动 | 专属提示音 | 拖尾 / HUD |
|---|---|---|---|---|
| 大王 Melody | 均衡·花意 | 洋紫荆 +20 星币/朵（+5） | 钢琴+玻璃风铃+玫瑰和弦 | 玫瑰花瓣；粉金 |
| 月白 | 飞行·驭风 | 飞行基础 +1.8s；高空吸附 +25% | 木琴+云铃 | 月光星屑；冰蓝 |
| 丸仔 | 生存·铁壁 | 滑板护盾 +4s；冷却 −2s | 鼓点+木鱼+铁轨 | 蒸汽；暖橙 |
| 茶茶 | 经济·茶记 | 每 10 币 +1；宝箱 +15%；彩蛋 ×1.5 | 拨弦+杯碟+收银铃 | 柠檬/茶叶；奶油绿 |
| 红Van | 冲刺·双倍 | 双倍积分 +4s | 电子拨弦+引擎 | 速度线；红黄 |
| 星仔 | 收集·磁铁 | 磁铁 +3s；高空吸附 +15% | 玻璃铃+星河 | 星河光点；紫青 |
| 蛋挞 | 烘焙·宝箱 | 宝箱金币 +20% | 木琴+烤箱叮 | 金酥碎屑；焦糖金 |
| 叮叮 | 生存·稳健 | 踉跄时间 −35%；滑板冷却 −1s | 铜铃+铁轨 | 水波涟漪；电车青 |
| 糖水 | 彩蛋·甜品 | 每局多 1 杯彩蛋；彩蛋 ×1.25 | 钢片琴+糖水勺 | 糖霜花瓣；莓紫 |
| 夜莺 | 节拍·精准 | 每次正拍/擦身额外 +10 分（受双倍倍率影响） | 夜莺啼鸣+拨弦 | 音符光点；青柠粉 |

- **按需加载**：启动时只加载原版 2 个 rig；选择其他角色时才加载对应 `assets/char-*.glb`（约 3.7–5.7 MB），复用到 `hero.rigs` 后由原版 `nl / Cr / u1` 动作引擎驱动，跑、跳、翻滚、滑板、飞行、踉跄、撞车、结算坐姿与 Melody 完全同源。
- **3D 模型来源**：9 名新角色由 `scripts/build-characters.py` 读取原始 `melody` / `blue-rose` GLB 重着色贴图并重打包；再由 `scripts/add-accessories.py` 为全部 9 名角色追加 74 个烘焙 3D 网格配件（挂 `head` / `chest` 骨骼下）。Blender 从零建模实验（丸仔实验模型 + 豆包娘/豆奶龙/鲸鱼娘 4 候选）归档在 `build/candidates/` 与 `docs/WONTON_3D_MODEL.md`、`docs/AI_CANDIDATES_AND_VOICES.md`，当前运行时未启用。
- **角色语音（50 条标准普通话）**：10 名角色 × 5 事件（`start`/`finish`/`board`/`egg`/`poke`），由 `scripts/generate-voices.py` 通过免费 `edge-tts` 神经语音生成（无需 API Key、无密钥入库）；`mod/content.js` 的 `CHARACTER_VOICES` 保存台词/音色/路径；`mod/audio.js#voice()` 播放并受静音与音效滑杆控制；`mod/app.js` 在 `go`/`finish`/`board`/拾蛋时触发，`mod/ui.js` 提供字幕声波动画、5 个试听按钮与「互动一下」头像弹跳；低优先级语音带节流。旧 Kitta Audio 20 条版本已被 5 事件标准普通话版替代。
- 熟练度：每完成一局累计局数与里程，Lv = 1 + floor(局数 / 3)；存档在 `meta.mastery`。

### 2.1 模型差异（2026-12-17 更新）

- **丸仔（Wonton）**：当前运行时已恢复为配件版角色（原骨架换色 + 8 个烘焙配件：碗帽/汤/3 鱼蛋/筷子），与其余 8 名角色统一为 9 角色 74 配件方案；Blender 实验全身模型归档在 `screenshots/wonton-3d/` 与 `docs/WONTON_3D_MODEL.md`。
- **Blender 候选（未来可选）**：豆包娘 / 豆奶龙 / 鲸鱼娘女仆 / 鲸鱼娘大肥鱼 4 个从零建模候选存放在 `build/candidates/` 与 `screenshots/candidates/`，详见 [AI_CANDIDATES_AND_VOICES.md](AI_CANDIDATES_AND_VOICES.md)。

## 3. 装备系统（10 滑板 + 10 飞行器 + 道具）

### 3.1 滑板

| 滑板 | 价格 | 属性加成 | 拖尾 |
|---|---:|---|---|
| 銀燕逐風 | 0（默认） | 无额外加成（18s 护盾） | 银蓝花瓣 |
| 紫荊流金 | 260 | 每 12 枚星币 +1 | 金花瓣 |
| 月下游鱗 | 520 | 喷气 +1.2s | 青色气泡 |
| 玉露飛餃（典藏） | 1314 | 护盾 +2s，冷却 −1s | 金色蒸汽 |
| 霓虹脈衝 | 680 | 护盾 +1s，冷却 −1s | 霓虹光点 |
| 金箔招財 | 460 | 每 10 枚星币 +1 | 金花瓣 |
| 雨夜渡輪 | 390 | 冷却 −2s | 水蓝气泡 |
| 火箭布丁 | 520 | 喷气 +1.6s | 火焰 |
| 午夜黑膠 | 720 | 开局自动展开护盾（startBoard） | 紫色音符 |
| 招財貓貓 | 888 | 本局星币结算 +8% | 金色星星 |

### 3.2 飞行器

| 飞行器 | 价格 | 属性加成 |
|---|---:|---|
| 月白小翼 | 0（默认） | 飞行 +0.5s，高空吸附 1.2m |
| 星際引擎 | 0（默认） | 飞行 +1.0s，高空吸附 1.6m |
| 紙鶴滑翔翼 | 360 | 飞行 +1.8s，吸附 1.4m |
| 霓虹飛魚 | 480 | 飞行 +0.8s，吸附 3.0m |
| 金魚燈籠機 | 520 | 飞行 +1.2s，吸附 2.2m |
| 渡輪晴空號 | 640 | 飞行 +2.2s，吸附 1.0m |
| 天星火箭 | 780 | 飞行 +2.6s，吸附 0.8m，落地无敌 +0.3s |
| 黑膠唱片機 | 600 | 飞行 +1.4s，吸附 1.8m |
| 招財貓飛艇 | 888 | 飞行 +1.0s，吸附 2.4m，金币结算 +6% |
| 星月鳳凰（典藏） | 1314 | 飞行 +3.0s，吸附 2.0m，落地无敌 +0.4s |

- 购买/装备：在「装备」面板直接点击卡片；星币来自核心存档 `profile.data.balance`。原版 4 板 / 2 飞行器沿用核心 `owned.board` / `owned.flight`；新增 6 板 / 8 飞行器所有权存 `meta.ownedBoards` / `ownedFlights`。
- 视觉映射：原版 4 板对应 4 个原版 3D 板模；新增滑板映射到原版板模之一（`base` 0/1/2）以复用原版 3D 板身与渲染，再叠加专属拖尾色/名称/属性；飞行器映射到守宫（base 0）或喷气背包（base 1）。核心「滑板工房 / 飞行」页面仍可使用，切换后会自动把 `meta.boardId / flightId` 同步回对应 `coreN`。
- 属性叠加规则（`gameplay.combined()`）：

```
护盾时长 = 18 + 角色.shieldBonus + 滑板.shield
冷却     = base(8 或破板 10) + 角色.cooldownDelta + 滑板.cooldown    （最低 0.5s）
飞行时长 = 9.6 + 角色.jetBonus + 滑板.jetBonus + 飞行器.jetBonus
空中吸附 = 飞行器.skyRadius × 角色.skyMult（月白取下限 2.4m 再 ×1.25）
结算加成 = 滑板.settlePct + 飞行器.settlePct（按本局星币）
金币连收 = 角色每 N 币 +1 与滑板每 N 币 +1 各自独立计数
```

示例：月白 + 火箭布丁 + 星月鳳凰 → 9.6 + 1.8 + 1.6 + 3.0 = **16.0 秒**飞行；叮叮 + 雨夜渡輪 → 滑板冷却 8 − 1 − 2 = **5 秒**。

### 3.3 道具与彩蛋

- 8 个原版道具全部保留；「装备 → 道具 / 彩蛋」页会实时显示当前配装下的有效数值（飞行/护盾/冷却/空中吸附、磁铁/跑鞋/双倍时长、宝箱与彩蛋倍率）。
- 新增 2 种港式彩蛋（合计 4 种，每局按角色投放 4–5 杯）：
  - 柠檬茶 +12、零卡拿铁 +24（原 v2）；
  - **菠萝油 +18**、**鸡蛋仔 +20**（v2.1 新增，`mod/fx.js` 绘制专属图标，`mod/audio.js` 专属拾取和弦）。
- 彩蛋位置：开局按种子与角色生成，接近 82m 时选“有金币链且无阻挡”的轨道；彩蛋倍率由角色 `eggMult` 决定（茶茶 1.5、糖水 1.25）。
- 角色/装备对道具的强化：红Van 双倍 +4s、星仔磁铁 +3s、飞行器/滑板延长喷气时长与吸附范围、午夜黑膠开局护盾、招財貓貓/招財貓飛艇星币结算 +14%。

## 4. 全服共享排行榜

不是本地假对手榜，而是**所有访问同一服务器的玩家共享一份真实榜单**：

- 服务端：`server.mjs` 内置零依赖 HTTP API，v2.2 起数据持久化到服务器端 SQLite（`MM_DATA_DIR/midnight-melody.sqlite`，Node 24 内置 `node:sqlite`，WAL 模式；`data/` 不入库），旧版 `leaderboard.json` 首次启动自动迁移。
- 玩家身份：首次启动生成匿名 `playerId`（存 `meta.playerId`），每局完成自动 `POST /api/scores`；弱网/离线时进入 `meta.pendingScores` 队列，下次打开排行榜/启动时自动补交。
- 起名：首次打开排行榜显示“先给自己起个名字”onboarding；必须先取 1–12 字昵称才会提交昵称到服务器（未起名前的临时成绩用 `车手XXXX` 占位）；改名通过 `POST /api/profile`，服务器更新该玩家全部历史成绩显示的名字。昵称服务端清洗控制字符/尖括号并限制 12 字。
- 四个标签：
  - **全服总榜**：所有玩家历史最佳成绩，按 `score 降序 → meters 降序 → 先达成者靠前`；
  - **本周榜**：按服务器 ISO 周计算，只统计本周成绩，自动滚动重置；
  - **我的记录**：只显示当前 `playerId` 的最近 40 局与累计局数/里程/最高分，不混入其他玩家；
  - **角色杯**：本周榜按角色筛选（全部 + 10 角色）。
- 全服榜每名玩家只占一行（取该玩家在对应范围内的最佳一局），展示昵称、角色头像/名称、分数、里程、日期、本周标记；自己的行高亮。无任何 NPC/虚构基准成绩。
- API：

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 服务状态、玩家数、当前周 |
| GET | `/api/leaderboard?scope=all\|week&character=&limit=60&playerId=` | 共享榜 + 我的名次 `me` |
| GET | `/api/me?playerId=` | 我的记录、最佳、累计统计、全服/周名次 |
| POST | `/api/scores` | 提交单局成绩（校验类型/范围/分数-里程合理性，按 `runId` 幂等） |
| GET | `/api/stats` | v2.2 实时统计：在线/跑酷人数、今日玩家/局数/PK、峰值、最近成绩 |
| POST | `/api/presence` | v2.2 在线心跳（`menu/play/result/leave`，内存 TTL 75s + 每日活跃落库） |
| GET/POST | `/api/save?playerId=` / `/api/save` | v2.2 SQLite 云端存档：读取 / 乐观版本 `rev` 提交（冲突 409） |
| POST | `/api/pk/room`、`/api/pk/join`、`/api/pk/quick` | v2.2 创建好友房、按房间码加入、随机匹配 |
| GET | `/api/pk/room?code=&playerId=` | PK 房间状态与双方进度轮询 |
| POST | `/api/pk/progress`、`/api/pk/score`、`/api/pk/rematch`、`/api/pk/leave` | PK 进度上报、成绩提交、再来一局、离开 |
| POST | `/api/profile` | 创建/修改昵称 |

- 反作弊基本校验：坐标/里程/星币/加成范围、`score ≤ 140 × meters + 5000`、`runId` 去重、每玩家保留最多 200 局；公开大范围上线时建议再增加服务端回放校验（种子 + 输入流）与账号体系。
- 部署范围：当前 `npm start` 监听 `127.0.0.1`，同一台机器所有浏览器窗口共享榜单；设置 `HOST=0.0.0.0` 后局域网其他设备也可加入；要让互联网上所有人共用一张榜，需要把 `server.mjs` 部署到公网（需提供服务器/云平台或部署权限）。

## 5. 架构

```
mirror/assets/index-Dee0T0XJ.js        # 原始黄金包，永不修改
        ├─ scripts/runtime-build.mjs（追加 250 字节桥接，可 --check 验证 sha256）
        │        ▼
        │  assets/index-Dee0T0XJ.v2.js # 开发/QA 入口：window.__MM 桥接（生产不加载且 404）
        │
        └─ scripts/build-secure.mjs（esbuild 合并 + 扩展混淆 + 私有桥接变量 + 哈希 + SRI）
                 ▼
           assets/app.<hash>.js + app.<hash>.css   # 生产入口（index.html 只引用这两个哈希资源）
                 │
                 ├─ mod/app.js         # bootMod(mm, {debug}) 启动、依赖装配、hooks（无顶层自执行）
                 ├─ mod/main.js        # 仅 qa.html 使用的开发入口（debug:true → window.__MOD）
                 │   ├─ mod/content.js # 10 角色 / 10 滑板 / 10 飞行器 / 4 彩蛋 / 4 主题
                 │   ├─ mod/store.js   # meta v3、装备所有权、本地回退、离线补交队列
                 │   ├─ mod/online.js  # /api 客户端（全服榜/周榜/我的记录/起名/提交）
                 │   ├─ mod/audio.js   # 10 套角色音色 + 原 SFX duck + 彩蛋和弦
                 │   ├─ mod/themes.js  # 4 套环境参数（雾/曝光/Bloom/灯光）
                 │   ├─ mod/gameplay.js# 懒加载 rig、被动叠加、双击滑板、彩蛋、结算钩子
                 │   ├─ mod/fx.js      # 2D 覆盖层：10 种拖尾、4 种彩蛋、暴雨/烟花/孔明灯
                 │   └─ mod/ui.js      # 角色 / 装备 / 主题 / 全服榜面板、Toast、结算注记
                 └─ mod/main.css       # 经 esbuild 压缩为 app.<hash>.css
server.mjs                             # 白名单静态服务器 + CSP/安全头 + 共享排行榜 API + 限流
qa.html                                # 开发/QA 页面（仅 MM_QA=1 提供）
```

桥接在开发模式暴露只读引用与少量类/常量：`window.__MM = { run, profile, view, sound, ui, display, Rig, GLTFLoader, HeroScale, clamp, lerp, damp, smooth }`。生产构建中不再使用 `window.__MM`，而是把同一组引用放进构建时随机命名的私有常量（`const __mmBridge_<hex> = Object.freeze({...})`），与扩展 IIFE 一起并入合并包；`window.__MOD` 仅 `debug:true` 时挂载，生产不存在。核心行为仅通过覆盖实例方法挂钩（`ui.equip`、`hero.change`、`run.cue`、`run.reset`、`run.fly`、`profile.finish`），不改 bundle 内逻辑；任何扩展错误只影响 mod 层。详细安全边界见 README「防逆向与安全加固」。

## 6. 技术实现、建模方式与“真正的新角色”需要什么

### 6.1 当前是怎么实现的

- 渲染：目标站使用 Three.js r178 + 自研后期/材质/骨骼动画（程序化，无动画 clip）；角色由蒙皮 GLB + 表情贴图 shader + 命名骨骼驱动。
- 当前运行时 9 名新角色统一为「同骨架换色 + 烘焙 3D 配件（74 个）+ 新人设/被动/音色/50 条标准普通话语音/拖尾」；Blender 从零建模管线已跑通并归档实验模型与 4 个候选（未接入），需要时可挑选接入（详见 [WONTON_3D_MODEL.md](WONTON_3D_MODEL.md) 与 [AI_CANDIDATES_AND_VOICES.md](AI_CANDIDATES_AND_VOICES.md)）。

### 6.2 要做真正全新的 3D 角色，需要你提供以下任意一种

1. **方案 A：Blender 脚本建模（免费，我可用 agent/命令行全程操作）**：你提供每角色 3–5 张设计参考（正/侧/背全身、脸部特写、配色板）+ 发型/服装/气质说明；我下载便携版 Blender 4.x（约 330 MB，无需你安装），用 `blender --background --python` 建模、绑定、导出 `.glb`。建议先做 1–2 个角色验证，约 1–2 天/角色。
2. **方案 B：图生 3D 服务（最快出全新贴图模型）**：你提供 Tripo / Meshy / Rodin 等任一服务的 API Key/额度（或授权我操作已登录账号）+ 参考图；生成网格后我用 Blender 清理、重定向到原骨架并接入，约数小时/角色。
3. **方案 C：现成可用 3D 模型（最直接）**：`.glb` / `.fbx`（Blender/Maya 导出）带贴图；推荐沿用原站骨骼命名，方便复用程序化动作：
   - 必需：`pelvis, waist, spine, chest, neck, head, hip_r/l, knee_r/l, ankle_r/l, toe_r/l, upper_r/l, elbow_r/l, palm_r/l, fingers_r/l`
   - 可选：`wave0_r..wave3_r, wave0_l..wave3_l`（挥手）、`rose` + `corolla`（手持玫瑰）
   - 若骨骼不同，需要提供骨骼清单或允许我做 retarget 适配（成本更高）；接入约 1–2 小时/角色。
4. **角色语音**：当前已生成 50 条标准普通话神经语音（无需素材）；若要真人录音，每角色按 start/finish/board/egg/poke 各 1 条替换即可。

### 6.3 交付节奏（取决于素材）

- 只是继续加“同骨架换色 + 3D 配件/真人语音”：不需要你提供素材，我按数据表继续加即可。
- 拿到可用同骨架 GLB：约 1–2 小时接入（绑定校验、表情、被动、音色、拖尾、商店与测试）。
- 方案 A/B：需要参考图 +（Blender 下载 / 图生 3D 额度）；按角色复杂度预计数小时到 1–2 天。

## 7. 构建与验证

```bash
npm start                   # 自动重建开发用 v2 bridge，启动生产入口 http://127.0.0.1:4173/
npm run verify              # 基线 59 文件 + 黄金资产 29/29 + bridge 确定性 + 82 个扩展文件 + 9/9 角色 74 个配件 + 安全构建校验
npm run build:secure        # 修改 mod/* 后重建合并混淆的安全包（需 npm install）
npm run package:public      # 生成 dist/ 纯部署目录
npm run qa                  # 原版 35 项回归（生产入口）
npm run qa:prod             # 生产安全与功能 53 项（CSP/封禁路径/限流/无调试全局/UI/5 事件语音/共享榜）
npm run qa:v21              # v2.1 功能 51 项检查（MM_QA=1 + /qa.html 隔离服务器、双玩家共享榜、3D 配件）
npm run qa:v22              # v2.2 功能 56 项验收（SQLite 云存档/在线统计/PK 房间/快速匹配/双人 PK UI）
npm run qa:mobile           # 移动端 390×844 截图走查（MM_QA=1 隔离服务器）
npm run build:characters    # 重建 9 个配色 GLB 与 10 张头像（Python + Pillow + numpy）
npm run build:accessories   # 向 9 个角色 GLB 烘焙 74 个 3D 配件（可重复执行）
npm run build:wonton3d      # 实验归档：Blender 重建丸仔实验模型到 tools/_tmp/candidates
npm run voices:generate     # 用 edge-tts 重新生成 50 条标准普通话角色语音（需 pip install edge-tts）
```

> 开发/QA 服务器：`MM_QA=1 npm start`，然后访问 `http://127.0.0.1:4173/qa.html`；默认不设 `MM_QA` 时 `/qa.html`、`/mod/*` 与两个开发 bundle 全部返回 404。

## 8. 边界与下一步

- 当前 9 名新角色均为同骨架换色 + 烘焙 3D 配件组合；Blender 全新全身建模实验与 4 个候选已归档（`build/candidates/`），如需正式接入可按 §6.2 方案 A 继续。
- 新增滑板/飞行器复用原版 3D 板模/坐骑模（base 映射）+ 叠加属性与拖尾；全新 3D 模型需另做。
- 全服榜/云存档/在线统计已切换到 SQLite 并随站点部署到 ZCode Sites（<https://midnight-melody-run-2sj6.zai.site>）；云端 `$DATA_DIR` 仍为临时存储，实例回收后 SQLite 文件会丢失；永久化需持久化卷/外部数据库（见 §9）。
- 场景主题是环境与粒子级换肤，不新增第 4 个街区几何。
- 所有新素材均由原站资产二次加工，版权边界同主 README。

---

## 9. v2.2：在线统计 / PK 对战 / SQLite 云存档

### 9.1 在线人数与实时统计
- `POST /api/presence` 心跳：客户端 `PresenceClient` 每 20 秒上报 `{playerId,name,character,state}`；进入/退出跑酷 1.5 秒内触发；`pagehide` 发 `leave`；服务端内存 Map 按 75 秒 TTL 清理。
- `GET /api/stats` 返回 `online`、`playing`、`today.{players,runs,pkMatches}`、`totalPlayers`、`runsTotal`、`peakOnline`、`pk.{rooms,waiting,racing}`、`recent`；每日活跃/局数/PK/峰值落 SQLite（`daily_stats`、`daily_counters`、`counters`），明细保留 30 天。
- UI：主菜单顶部实时胶囊 + 排行榜顶部 4 张统计卡 + 云端存档状态徽标；每 8 秒刷新，点击胶囊打开排行榜。

### 9.2 PK 对战
- 入口：主菜单第 5 个悬浮按钮「PK」。好友房：`POST /api/pk/room` → 5 位房间码 + 邀请链接 `?pk=CODE`（打开自动弹面板并预填）；`POST /api/pk/join` 加入；随机匹配：`POST /api/pk/quick` 等待队列配对。
- 公平性：房间创建时生成 32 位 `seed`，开局 `run.reset('intro')` 后将 `run.route.reset(seed, opening)` 重置为同一路线；彩蛋位置种子也使用 PK seed（角色额外彩蛋数差异保留）。
- 实时进度：局中每 2.4 秒 `POST /api/pk/progress`，面板/HUD 每 1.8 秒轮询 `GET /api/pk/room`；局内顶部 HUD 显示双方米数/分数与对手完成状态。
- 结算：`profile.finish` 钩子调用 `PkController.onRunFinished` → `POST /api/pk/score`（与 `/api/scores` 同样的字段/合理性校验；重复提交幂等）；双方都提交后比较 `score`（同分比 `meters`，再平局）产生 `winner`；`POST /api/pk/rematch` 重置分数与进度并换新 `seed`；一方完成 120 秒另一方未完成判超时。
- 房间存内存，30 分钟过期（结束保留 15 分钟）；好友房主离开/随机房任一方离开关闭房间；好友房客人离开回到等待。PK 成绩同时提交全服排行榜。

### 9.3 SQLite 存储与云存档同步
- `server.mjs` 使用 Node 24 内置 `node:sqlite`（`DatabaseSync`），零 npm 依赖；数据库 `MM_DATA_DIR/midnight-melody.sqlite`；WAL、`busy_timeout=5000`、索引与事务。表：
  - `players(id,name,created_at,updated_at)`
  - `runs(run_id,player_id,character,board,flight,score,meters,coins,bonus,week,ts,date)`（按玩家+runId 主键幂等；索引 week/character/score、ts）
  - `saves(player_id,rev,updated_at,core_json,meta_json)`（乐观版本）
  - `daily_stats(day,player_id)`、`daily_counters(day,runs,pk_matches)`、`counters(key,value)`
- `GET /api/save?playerId=` / `POST /api/save {playerId,rev,core,meta}`：字段白名单 + 递归清洗 + 拒绝原型污染键 + 24 KB 快照上限；旧 `rev` 返回 409 和当前快照。
- 客户端 `SaveSync`：启动时 `hydrate()` 比较服务器 `rev`/快照哈希，服务器更新则写入 `localStorage` 缓存并刷新一次；本地有数据而服务器缺失（如云端重置）则补传；运行中包装 `profile.save`/监听 `store.onSave`/4 秒比对/`pagehide` keepalive；状态显示在排行榜底部与统计区。
- 身份仍是匿名 `playerId`（localStorage 保存身份 + 离线缓存 + 待补交队列；无账号/登录，换设备恢复需保留同一 `playerId`）。
- **建议与限制**：SQLite 适合当前单实例 Node 服务（ACID、WAL、索引、单文件备份、零原生依赖），已替代 `leaderboard.json`；但 ZCode Sites 的 `$DATA_DIR` 是临时盘，实例回收 SQLite 文件仍会丢失。永久化需要持久化卷、外部托管数据库（Turso/libSQL、Postgres 等）或定时备份到对象存储。


## 10. v2.3：多人 PK 观战与道具强化（2026-12-17）

### 10.1 2–4 人 PK 房间
- `POST /api/pk/room` 支持 `maxPlayers: 2 | 4`（默认 2）；好友房成员槽位 `host / guest / third / fourth`，2 人即可开跑，满员后加入返回 409 `room full`。
- `POST /api/pk/room` 的房主与 `POST /api/pk/join` / `POST /api/pk/quick` 加入的成员都会经 `resetPkSide()` 初始化 `done / score / meters / progress / scoreAt / runId`，保证 `members[]` 结构一致。
- 4 人房房主离开时把剩余首位成员提升为 `host` 并保留房间；2 人房房主离开和随机房任一方离开仍关闭房间。
- `POST /api/pk/score` 在**所有成员** `done` 后才 `finalizePkRoom()`，生成 `ranking`（分数 → 距离 → 提交时间）；2 人房继续输出 `winner: 'host'|'guest'|'draw'`，多人房输出首位 slot 或 `draw`。

### 10.2 实时赛道 / 观战同步
- `POST /api/pk/progress` 新增 `state`（`run/jump/roll/jet/stumble` 白名单，非法值归一为 `run`）、`lane`（-1..1）、`y`（0..60 清洗）；`GET /api/pk/room` 的 `members[].progress` 返回 `{score, meters, state, lane, y, at}`。
- 客户端 `PkController`（`mod/pk.js`）按 `members` / `playerId` 查找自己与对手，不再依赖单一 `host/guest`；进度上报附带 `runState(run)`；自己完成但仍有对手进行中时自动打开 PK 面板的观战视图；房间结束后自动弹出结果并停止 HUD。
- PK 面板竞速态显示 `LIVE TRACK`：每位成员一条跑道，头像按米数比例平滑移动，并通过 `data-state` 表现跳跃/翻滚/喷气/踉跄/完成；观战模式高亮 `SPECTATE · 观战画面同步` 与已完成玩家。
- 结算面板：2 人显示 VS 对比卡；3–4 人显示完整排名行（名次徽章、头像、昵称、分数/距离、我的高亮行）。

### 10.3 道具永久强化
- `mod/content.js` 导出 `UPGRADES / UPGRADE_BY_ID / UPGRADE_MAX_LEVEL = 10`：磁铁（+0.75s/级）、喷气飞行（+0.5s/级）、超级跑鞋（+0.6s/级）、双倍积分（+0.9s/级）、滑板护盾（+1.0s/级），费用数组 `costs[9]` 依次为 Lv.1→2 … Lv.9→10 的价格：磁铁 [180,320,560,920,1450,2250,3400,5100,7600]（累计 21,780）、喷气 [260,460,800,1300,2050,3200,4900,7400,11200]（31,570）、跑鞋 [160,280,490,800,1280,1950,2950,4450,6800]（19,160）、双倍 [220,390,680,1120,1750,2700,4150,6300,9600]（26,910）、护盾 [280,500,860,1420,2250,3500,5350,8100,12500]（34,760）。相比旧版 Lv.5 满级 ~1,460 星币，费用曲线按约 1.5–1.7 倍陡增，满级成为长期目标。
- `mod/store.js`：`getUpgradeLevel / upgradeCost / upgradeEffect / upgradeItem`；升级扣除 `profile.data.balance`、写入 `meta.upgrades`、保存本地存档并触发 `onSave` 云同步。
- `mod/gameplay.js#combined()` 将升级加成并入 `magnetBonus / jetBonus / shoesBonus / doubleBonus / shieldBonus`，`beforeCue`（磁铁/双倍/跑鞋/喷气/护盾时长）与 `run.fly()` 总时长公式直接生效。
- `mod/ui.js#equipmentHtml()` 道具页顶部新增 5 张 `.mod-upgrade-card`（等级点阵、当前/下一级效果、强化按钮、满级/余额不足处理）；`mod/main.css` 追加响应式升级卡片样式（桌面 5 列 / 平板 3 列 / 手机 2 列）。
- 持久化：`meta.upgrades` 加入 `mod/sync.js#META_SYNC_KEYS`；`server.mjs#sanitizeMetaSave` 只保留 5 个合法道具 id 与 1–10 整数等级；`store.loadMeta()` 同样过滤非法值。

### 10.4 局内 HUD / 提示 / 字幕防遮挡
- `.mod-pk-hud` 改为超薄顶部条：桌面 `top: max(safe-area, 12px)`、移动端 `top: calc(safe-area + 56px)`，高度约 20–23px，仅展示 `PK 你 Xm VS 对手 Xm`；多人时桌面显示全部对手，移动端隐藏 `.extra` 与状态说明。
- 局内（`intro/play/pause`）`#mod-toasts` 固定在左下技能键上方（桌面 bottom 210px / 移动端 158px），`.mod-voice-caption` 位于其下（桌面 150px / 移动端 86px），均 `left: 10–12px`、最大宽度 52–62vw，不再覆盖道路中心、地平线与角色；暂停页隐藏 PK HUD。
- 观战/排名/玩家卡片的“自己”类名从 `me` 改为 `is-me`，避免命中黄金原版通用 `.me` 样式（该样式带玻璃背景、flex、min-height 等）。
- `tools/v23-qa.py` 对 390×844 视口做真实 bounding box 断言：HUD 高度 ≤34px 且位于屏幕上 25% 内、toast/字幕位于左下 72% 宽度内且互不重叠。

### 10.5 验收
- `npm run verify`：通过（黄金资产 29/29、bridge 哈希不变、资源 128/128、安全构建 SRI/新鲜度 OK）。
- `npm run qa:v22`：56/56 回归通过（修复离开房间与进度轮询并发导致的 404 控制台错误）。
- `npm run qa:v23`：31/31 通过（多人房间 API、观战状态同步、强化 UI/效果/云存档、移动端几何断言、0 错误）。
- `npm run qa:prod`：53/53 通过（生产安全构建 + CSP/无调试全局/UI/语音/共享榜）。


## 11. v2.4：昵称唯一性与命名规则（2026-12-17）

### 11.1 规则
- 长度：**1–12 个字符**（`sanitizeName` 统一 `NFKC` 归一化；合并连续空白、去首尾空白，再截取 12 个字符；过滤控制字符、零宽/格式字符与 `< >`）。
- 唯一性：使用 `nameKey = sanitizeName(name).toLowerCase().replace(/\s+/g,'')` 比较，忽略大小写与所有空白；例如 `ABC`、`abc`、`A B`、全角 `ＡＢＣ` 视为同一个昵称。
- 本人改名（仅大小写/空白变化）允许，因为比较时排除自己的 `playerId`；改名后旧昵称立即释放给其他玩家。

### 11.2 服务端校验
- `POST /api/profile`：重名返回 `409 {"ok":false,"error":"昵称已被占用，请换一个","code":"name_taken"}`；空名 400；成功后更新 `players.name`。
- `POST /api/scores`：新玩家/改名的 `name` 若已被其他玩家占用，不会报错丢成绩，而是保留当前唯一昵称或分配唯一默认名 `车手XXXX`（冲突时追加 `-2` 等后缀），榜上名称来自 `players.name`，不会出现重名。
- `POST /api/save`：`meta.nickname` 若被其他玩家占用，会自动替换为该玩家当前唯一昵称并返回 `nameAdjusted:true` + `name`；客户端 `SaveSync` 收到后更新本地 `meta.nickname`，不阻断云存档同步。空闲/自己的昵称正常保存。
- 启动迁移 `dedupePlayerNames()`：对旧 SQLite 中已存在的重复昵称，保留最早创建者，其余改为唯一默认昵称，并同步修正其 `saves.meta_json.nickname`。
- `ensurePlayer()` / `uniqueDefaultName()`：所有自动创建的默认昵称也做唯一性检查。

### 11.3 客户端
- `ModStore.normalizeNickname()` 与 `setNickname()` 使用同一套清洗规则。
- `saveNickname()` 改为**先请求服务器校验，成功后才写入本地**；409 时在榜单昵称区显示 `.mod-nick-error` 内联错误并 toast，输入内容保留重试；网络错误不会误改本地昵称。
- 榜单新手引导文案明确说明「1–12 字、全服唯一、忽略大小写与空格」。

### 11.4 验收
- `npm run qa:v24`：**28/28**（独立端口 4207），覆盖 API 重复 409、空格/大小写/全角冲突、改名释放、12 字上限、清洗、分数/云存档防重名、浏览器重名内联报错与成功保存并云同步，0 错误。


## 12. v2.5：难度曲线优化（2026-12-17）

### 12.1 原版难度基线
- 速度 `Ee(d)=14.8+12.5*(1-e^(-d/1250))`，上限 27.3 m/s；组合池在 500m / 770m 两处硬切换；组合间距 `clamp(lerp(2.12,1.14,d/1700)*Ee(d),28,36)`，约 1700m 后固定 28m；每 600m 仅视觉切换旺角/廟街/維港，无难度或奖励差异。

### 12.2 实现（`mod/content.js` + `mod/gameplay.js` + `mod/app.js` + `mod/ui.js`）
- `DIFFICULTY_CYCLE_METERS=1800`、`DIFFICULTY_TIERS[0..4]`：`{index,min,name,en,scoreMult,coinMult,speedMult,gapMult}`；`difficultyTierIndex(d)` / `difficultyTier(d)`。
- `GameplayExtension.installDifficulty(run)`（`init` 时调用一次）：
  - 包装 `run.route.reset` 清空 `mmPatternLog`，将 `route.pattern` 替换为 `generatePattern(route)`；
  - 使用 `Object.defineProperty(run,'speed',{get,set})` 在 `mode==='play'` 时把原版算出的 raw speed 乘以 `speedScaleAt(distance)`（1.00/1.04/1.08/1.12/1.16），不改动 intro/menu/result。
- `generatePattern(route)`：复刻原版 4 套开场脚本与 12 种组合的障碍/金币/道具布局；随机池改为加权：基础 8 组合权重 1，`junction/transfer/doublet/blossom` 按 `(at-from)/(full-from)` 从 240/340/480/600m 渐入到 1080/1180/1450/1580m（权重 ×(1+0.18×tier)）；间距 `timeGap=max(lerp(2.12,1.14,l/1700),1.12)*gapMult`，`gap=clamp(timeGap*routeSpeedAt(l),20,36)`；同车道净空与 roof 追加间距使用当前档位速度；`r.next` 额外 +16（junction）/+35（transfer）/+p-l（doublet）保持原版组合长度逻辑；`mmPatternLog` 记录 `{at,name,gap,tier}` 供 QA。
- 结算（`installFinishHook`）：
  - `tier = difficultyTier(res.meters)`；`res.score = round(res.score * scoreMult)`（>1 时），若超过 `profile.data.best` 则更新 best + `newBest=true` 并 `profile.save()`；
  - `extra.difficulty = round((res.coins + res.bonus) * coinMult)`，计入 `extra.total` / `res.bonus` / 余额，写入 `summary.modBonus` 与 `summary.difficulty`；
  - `UI.syncResultNote` 增加 `${tier.name} · 积分 ×${scoreMult}` 与 `轮回结算 +N`。
- 局内（`frame`）：`difficultyTierIndex(run.distance)` 变化时触发 `hooks.onDifficultyTier(tier)`，`mod/app.js` 用左下 toast 提示「第 N 轮回 · 难度提升 · 积分 ×N · 结算星币 +N%」。
- PK：`route.pattern` 与 reset 种子逻辑保持纯确定性（相同 seed 同路线），`run.speed` 倍率按各自距离独立计算。

### 12.3 验收
- `npm run qa:v25`：11/11（路线确定性/不同种子、高级组合 200m 前 0/中期与后期存在、后期基础间距 29.57m < 早期 33.95m、5 档倍率、speed 拦截 20→21.6→23.2、4000m 结算 10000→11200 & +16 星币、1000m 原版不变、7300m ×1.35 & +40）。
- `npm run qa:v23` 31/31（真实 PK 起跑/结算回归）、`npm run qa:prod` 53/53、`npm run verify` 通过。


## 13. v2.6：PK 实时观战直播（2026-12-17）

### 13.1 服务端（`server.mjs`）
- 房间新增内存字段 `frames: { [playerId]: { image, at, w, h } }`、`watchers: { [viewerId]: { target, at } }`；`PK_WATCH_TTL = 8000`。
- `POST /api/pk/frame`：成员校验、状态 `ready|racing`、data URL 正则、长度 ≤160000、请求体上限 180KB；写入 `room.frames[playerId]`，并用 `body.meters/score` 顺手更新进度（供观战文字同步）；返回 `{ok, viewers, at}`。
- `GET /api/pk/live?code=&playerId=&target=`：校验房间/成员；未指定 target 时自动选择进度最高的未完成对手；记录 watcher（target===viewer 时移除）；返回 `{ok,target,at,status,viewers,frame:{image,at,w,h}|null,targetProgress:{slot,playerId,name,character,done,score,meters,state,lane,y,updatedAt}}`。
- `pkView`：`prunePkWatchers` 后为每个 `members[]` 附加 `viewers`，顶层 `viewers` 为当前查询成员被观战数；`resetLive`/`rematch`/`leave`/`finalize` 清理 frames/watchers；限流 `apiBucket` 为 `/api/pk/frame` 与 `/api/pk/live` 各开 360/10s 桶。

### 13.2 客户端
- `mod/online.js`：`pkFrame(payload)`、`pkLive({code,playerId,target})`。
- `mod/pk.js`：
  - 广播：`startMatch` 启动独立 rAF 采集循环 `startCaptureLoop()`，`maybeCaptureFrame()` 每 `FRAME_MS=620` 用 `captureCanvasFrame()`（离屏 canvas `drawImage(#world)` → `toDataURL('image/jpeg',0.55)`，最大 640×360）上传；循环在点击事件/定时器外注册，保证排在渲染器 rAF 之后，不会采到清空后的黑帧；`onRunFinished`/`leave`/`rematch` 停止。
  - 观战：`LIVE_MS=560` 定时 `pollLive()`（条件：房间 racing 且有对手，且 `view==='pk'` 或自己已完成/正在观战）；`ensureWatchTarget()` 自动选择活跃对手，`watchPlayer(id)` 手动切换；`liveInfo` 更新 UI；`leaving` 防离开时 404。
  - 观战人数：`applyViewerCount()` 同时处理 frame POST 响应和 room 轮询的 `members[].viewers`，人数增加时 toast「有 N 人正在观战你」，并更新 HUD 徽标。
- `mod/ui.js`：`pkLiveHtml()` 渲染 LIVE 大画面 + 切换标签 + 观战人数；`updatePkLive()` 增量更新帧/昵称/进度/人数/占位与离线状态（不整页重渲染）；`updatePkHud(room, own, viewers)` 增加 `👁 观战 N` 徽标；玩家卡片/进度状态追加观战人数；`pk-watch` 点击动作。
- `mod/main.css`：新增 `.mod-pk-live*` 直播舞台/标签/占位/叠加 HUD/响应式样式与 `.mod-pk-hud-watch` 徽标。

### 13.3 验收
- `npm run qa:v26` 23/23；`qa:v22` 56/56、`qa:v23` 31/31、`qa:prod` 53/53、verify OK（`app.8de7dd9dfd.js`）。


## 14. v2.7：观战直播流畅度优化（二进制长轮询 + 按需采集）

### 14.1 服务端
- `POST /api/pk/frame-bin`：原始图片字节上传；查询参数带 `w/h/score/meters/state/lane/y`；校验成员/状态、mime、图片魔数与 ≤80KB；写入 `room.frames[playerId] = {buf,mime,at,w,h}` 并更新进度；调用 `flushPkLiveWaiters` 唤醒等待者；返回 `{ok,viewers,at}`。
- `GET /api/pk/live/frame?code=&playerId=&target=&since=`：设置 watcher；有 `frame.at > since` 立即以二进制图片 + 元数据响应头返回；否则加入 `room.liveWaiters` 挂起，新帧到达由 `flushPkLiveWaiters` 立刻返回 200，超时 1.2s 返回 204 + 元数据头。`req.on('close')`/`res.on('close')` 清理 waiter；`finalizePkRoom`/`rematch`/`leave` 关闭等待者；`cleanRooms` 删除房间。
- 元数据头：`x-target, x-frame-at, x-viewers, x-room-status, x-score, x-meters, x-state, x-done, x-lane, x-y, x-frame-w, x-frame-h` + `access-control-expose-headers`。
- 旧 `POST /api/pk/frame` 现在同时保存原始 `buf` 与 data URL；旧 `GET /api/pk/live` 通过 `pkFrameDataUrl` 返回 data URL（兼容 v2.6 测试与旧客户端）。
- 限流：`/api/pk/live`、`/api/pk/live/frame` → `pklive 1200/10s`；`/api/pk/frame`、`/api/pk/frame-bin` → `pkframe 1200/10s`。

### 14.2 客户端
- `mod/online.js`：新增 `pkFrameBinary(payload, blob)` 与 `pkLiveStream({code,playerId,target,since}, signal)`（返回原生 fetch Response）。
- `mod/pk.js`：
  - 采集：`FRAME_MS=48`、输出上限 448×252、JPEG 质量 0.42、`toBlob` 异步编码；`maybeCaptureFrame()` 在 `!this.viewers` 时直接返回（零开销）；`frameBusy` 背压跳帧；`sendBlob` 用二进制上传，响应更新 `applyViewerCount`；`stopCaptureLoop` 在结束/离开/重开调用。
  - 观看：`startLiveStream()` 用 `AbortController` 维护每目标一条长轮询循环；每轮根据元数据头构建 `liveInfo`，200 时 `await resp.blob()` 增量更新 `liveFrameAt/liveFramesReceived` 并调用 `ui.paintPkLiveBlob` + `ui.updatePkLive`；204 只更新元数据/人数；切目标 abort 旧流、新流 `since=0` 立即取最新帧；`stopLiveStream()` 清理；`watchPlayer` 重启流；`kickLive` 幂等。
  - 观战人数：`applyViewerCount` 同时由二进制帧响应与房间轮询驱动，人数增加弹 toast「有 N 人正在观战你」。
- `mod/ui.js`：
  - `<canvas data-pk-live-frame>` 替代 `<img>`；新增 `paintPkLiveBlob(blob, info, room)`：使用 `createImageBitmap` 解码（降级为 Image/ObjectURL），单消费循环只保留最新待绘帧（`_pendingLiveBlob`），尺寸随源图自适应；`updatePkLive` 处理占位/离线/旧 data-URL 兼容分支。
- `mod/main.css`：`.mod-pk-live-frame` 改为 `width/height:auto; max-width/max-height:100%` 以保持源画幅比例并居中显示在 16:9 舞台内。

### 14.3 验收
- `npm run qa:v26` 31/31；`qa:v23` 31/31；`qa:prod` 53/53；verify OK（`app.54ba5c09b0.js`）。

## 15. v2.8：WebRTC 低延时实时直播、点击全屏与提示安全区

### 15.1 服务端（`server.mjs`）
- watcher 记录升级为按模式分时间戳：`setPkWatcher(room, viewerId, target, mode, now)` 维护 `{target, at, frames, framesAt, rtc, rtcAt}`；`pkWatchCounts()` 同时返回 `{viewers, frameViewers}`（frames 新鲜窗口 3.5s、whole watcher TTL 8s）；`pkFrameViewerCount()` 用于 `x-frame-viewers` 响应头与帧上传返回；`pkView()` 的每个成员和顶层同时暴露 `viewers` 与 `frameViewers`。
- `POST /api/pk/watch`：`{code, playerId, target, mode:'rtc'|'frames', dropFrames}` 心跳；RTC 连接成功后观战端发 `mode:'rtc', dropFrames:true` 清除图片观众标记，使主播端 `frameViewers=0` 停止 JPEG 采集。
- `POST /api/pk/rtc`：信令中继（`request/offer/answer/ice/bye`）；校验成员与目标、单条 data JSON ≤48KB、消息 15s 过期并裁剪至 160 条；`request` 自动把发送者标为目标的 RTC watcher；消息入 `room.rtcMessages`（递增 id）后立即 `flushPkRtcWaiters` 唤醒目标长轮询。
- `GET /api/pk/rtc?code=&playerId=&since=&target=`：返回 `id>since` 且 `to=playerId` 的消息；无消息挂起 1.5s，新信令到达立刻返回；带 `target` 时持续刷新 RTC watcher 并附带 `{target,viewers,frameViewers}`；`req/res close` 清理等待者；`finalizePkRoom`/`rematch`/`leave` 清理消息与等待者。
- 限流：`/api/pk/rtc`、`/api/pk/watch` 使用 `pkrtc 2400/10s` 独立桶；响应头 `access-control-expose-headers` 增加 `x-frame-viewers`。

### 15.2 客户端（`mod/online.js`、`mod/pk.js`）
- `LeaderboardClient` 新增 `pkWatch()`、`pkRtcSend()`、`pkRtcPoll({code,playerId,since,target}, signal)`（6s 超时/AbortSignal 合并）。
- `PkController.rtcAvailable()`：检测 `RTCPeerConnection` + `#world.captureStream` + `MediaStream`；`?rtc=0` 强制关闭；`navigator.webdriver` 自动化环境默认关闭，仅 `?rtc=1` 显式开启，保证既有 v22/v23/v26 无头回归稳定走兜底流。
- 主播端：`startRtcBroadcast()` 在开局启动 `/api/pk/rtc` 长轮询；收到 `request` 时创建/复用 `canvas.captureStream(30)` 与每观众 `RTCPeerConnection`（STUN: Cloudflare + Google），`addTrack` 视频轨、生成 offer、缓冲本地 ICE 候选在 offer 发送后按序 trickle、处理 answer/ice/bye；连接失败/结束时关闭 peer；结束/离开/重开统一 `stopRtcBroadcast()` 发 bye 并停止所有轨道。
- 观战端：`startRtcWatchFor(target)` 与 JPEG 兜底流并行；`/api/pk/rtc` 长轮询收到 offer 后建立 `RTCPeerConnection`（预处理先到的 ICE 候选）、生成 answer；`attachPkLiveVideo` 先挂载隐藏 `<video>`（opacity 0）解码首帧，待连接 `connected` 且 `videoWidth>0/readyState>=2` 才 `setRtcActive(true)`；激活后停止 JPEG 长轮询、发送 dropFrames、显示 RTC 视频并隐藏画布；`onRtcLost`/`bye` 关闭 peer、隐藏视频并立刻恢复 JPEG 兜底流，RTC 循环继续重试 request；切人时旧目标发 bye、重建会话。
- 按需采集：`maybeCaptureFrame()` 除 `!viewers` 外，新增 `frameViewers<=0 && rtcPeers.size>0` 时直接返回，纯 RTC 观众下主播端零画布抓取/JPEG 编码；`watchPlayer(targetId)` 对当前已观看目标点击不再重建流（避免无谓重连）。
- 全屏：`ui.open/close/render` 维护 `pkFullscreen` 状态，点击舞台或按钮调用 `enterPkFullscreen()`（CSS fixed + Fullscreen API），退出按钮/Esc 调用 `exitPkFullscreen()`；`fullscreenchange` 同步原生退出；重渲染期间抑制全屏状态误清并通过 `syncPkLiveVideo()` 重新挂载视频流。

### 15.3 UI / CSS（`mod/ui.js`、`mod/main.css`）
- 直播舞台新增 `<video data-pk-live-video>`、全屏按钮/舞台点击动作、模式说明 `data-pk-live-mode`；`updatePkLive` 在 RTC 激活时保留视频并隐藏 canvas/占位，RTC 模式下进度改由房间轮询数据驱动；`paintPkLiveBlob` 在 RTC 激活时跳过绘制。
- `.mod-pk-live.is-fullscreen`：fixed inset 0 / 100dvh / z-index 200、flex 布局头部+标签+舞台（flex:1）+底部 HUD，视频/画布 `width/height:100%; object-fit:contain`；视频默认绝对定位 opacity 0，`.is-rtc` 时 opacity 1；全屏时隐藏 toast/语音字幕。
- 黄金提示上移（README v2.8 章节详述）：`#ui .news` 桌面 80px / 竖屏 76px / 矮横屏 44px；`#ui .extra` 桌面 120px / 竖屏 80px / 矮横屏 82px，均带 `env(safe-area-inset-top)`。
- 昵称输入监听 `input` 事件同步 `nickDraft`，避免排行榜异步刷新重渲染时丢失正在输入的内容。

### 15.4 验收
- `npm run qa:v27` 26/26；回归 `qa:v22` 56/56、`qa:v23` 31/31、`qa:v24` 28/28、`qa:v25` 11/11、`qa:v26` 31/31、`qa:prod` 53/53；`verify` OK（`app.6a46a2c09c.js` / `app.88186c4cbd.css`）；报告 `docs/v27-qa-report.json`，截图 `screenshots/v27/`。

## 15. v2.8 数据存储审计与「存档恢复码」跨浏览器找回

### 15.1 存储权威性盘点
- 排行榜四类视图（全服/本周/我的记录/角色杯）全部来自服务器 SQLite（`players`/`runs` 聚合），浏览器只做展示；换浏览器、新窗口、清缓存都不影响榜单与记录本身。
- 游戏进度（星币、核心关卡所有权、装备、强化等级、彩蛋图鉴、角色熟练度、昵称、主题）由 `SaveSync` 以 `rev` 乐观锁同步进 `saves` 表：`profile.save()` 即时触发 + 4s 兜底定时 + `pagehide` keepalive；冲突 409 时自动以服务器快照为准并刷新页面。
- 成绩提交失败时进入 `meta.pendingScores`（断网队列），该队列自 v2.8 起**并入云存档同步**（本地/服务器按 `runId` 并集去重），换设备后仍会自动补交。
- localStorage 只承担加速缓存与离线兜底；服务器在线时一切以服务器为准。

### 15.2 身份与找回
- 唯一曾依赖本地的量是随机 `playerId`。v2.8 引入「存档恢复码」：`players.recover_code`（建号自动生成 6 位数字，全服唯一）。
- `POST /api/recover {code}`（4–8 位数字，限流 20/10s）→ 返回原 `playerId/name`；`POST /api/recover/set {playerId, code}` 允许玩家改成自己记得住的 4–8 位数字（与他码冲突返回 409）。
- 客户端：起名成功后自动生成并弹出「存档卡」图片（不再只弹文字提示）；排行榜昵称区常驻「存档恢复码」展示 +「保存存档卡」+「↩ 用存档码找回进度」+「自定义」；输入**已被占用的昵称**时自动引导（错误文案指向找回并自动展开输入框）；找回 = `store.applyIdentity()` 丢弃本地缓存切回服务器身份 → 重载 → `hydrate()` 拉回云端存档与全部个人记录。
- 验收：`tools/_tmp/test_recover.py`（API 发码/查码/错码 404/自定义码/冲突 409/跨浏览器 UI 找回/我的记录随身份恢复/断网队列跨设备存活）全 PASS；`qa:v21` 58/58。

### 15.3 「存档卡」图片（起名自动生成，可保存到相册）
- 纯前端 canvas 绘制 900×1200 PNG（不依赖外部图片/字体网络请求）：深夜霓虹渐变底 + 金色边框，包含昵称、加宽字距的 6 位恢复码、三步找回说明、「请勿公开分享」提醒、生成日期与「进度以服务器存档为准」。
- 触发：`saveNickname()` 拿到服务器返回的 `recoverCode` 后自动调用 `exportRecoverCard({auto:true})` 弹出预览层 `.mod-card-layer`；之后可随时由排行榜昵称区「保存存档卡」重新生成。
- 保存方式：预览层内「下载图片」（`<a download="夜跑存档卡-昵称-恢复码.png">`，PNG 约 0.9MB）；「分享 / 存相册」优先 `navigator.share({files})`，不支持时回退下载；移动端可直接长按预览图保存。
- 验收：`tools/_tmp/test_card.py`（起名自动弹卡 900×1200 PNG、卡面恢复码与底部信息一致、下载文件名/大小正确、关闭清理弹层、0 页面错误）全 PASS。

## 16. v2.9：随机匹配广播邀请与房间自动恢复

### 16.1 服务端（`server.mjs`）
- 邀请模型：快速房 `room.quickInvite = {id, createdAt, expiresAt, declined:{}, matchedBy}`；邀请 TTL 45 秒；`ensurePkQuickInvite(room)` 创建/续期；`pkInvitePayloadFor(playerId)` 返回 `{invites, outgoing, online, now}`（排除邀请者本人和已拒绝者；outgoing 含 declined 人数与在线人数）。
- `GET /api/pk/invites?playerId=&long=1`：默认立即返回当前邀请列表（客户端按约 1.8 秒间隔短轮询，保持页面可进入 network idle）；`long=1` 时无邀请进入 `pkInviteWaiters` 挂起 1.2 秒，新邀请/接受/离开时由 `flushPkInviteWaiters()` 立即唤醒（目标玩家校验、连接关闭清理）。
- `POST /api/pk/invite/accept`：校验邀请 id/房间 waiting/邀请未过期/未匹配/非本人/不在其他房间；成功加入 guest 并把房间置为 ready、从 `pkQuickQueue` 移除、写入 `matchedBy`、`flushPkInviteWaiters()` 让所有在线玩家横幅收敛；已在其他房间返回 409 `already_in_room` + 当前 `room` 视图。
- `POST /api/pk/invite/decline`：把 playerId 记入 `declined` 并刷新该玩家等待者，仅对本人隐藏；无效 id 400。
- `GET /api/pk/current?playerId=`：返回 `{inRoom, code, room}`（按 `pkRoomByPlayer` 查找，覆盖等待/就绪/竞速/结束房间）；`/api/pk/quick` 等待中的单人快速房再次请求时刷新邀请并返回 `online/invite`；`/api/pk/quick`、`/api/pk/room`、`/api/pk/join` 的已在房间错误统一带 `code:'already_in_room'` 与 `room`。
- 限流：`/api/pk/invites` 复用 `pkrtc 2400/10s`；接受/拒绝走 `/api/pk/` 桶。

### 16.2 客户端（`mod/online.js`、`mod/pk.js`、`mod/app.js`、`mod/ui.js`）
- `LeaderboardClient` 新增 `pkCurrent()`、`pkInvites(signal)`、`pkInviteAccept(payload)`、`pkInviteDecline(payload)`。
- `PkController`：
  - `afterBoot()`（`bootMod` 在 `modReady` 后调用）启动 `runInviteLoop()` 全局邀请轮询与 16 秒 `refreshQuickInvite()` 续期循环，并调用 `restoreCurrentRoom({silent:true, autoOpen:true})`。
  - `applyInvites(data)` 维护 `invites/outgoingInvite/inviteOnline`，调用 UI 横幅与等待文案更新，同一邀请只 toast 一次；`acceptInvite(id)` / `declineInvite(id)` 处理接受（写入房间、保存房间码、打开 PK 面板、409 已在本房间时恢复原房间提示先退出）与拒绝（本地立即隐藏 + 服务端记录）；被拒绝/接受/失效的 id 本地过滤避免轮询竞态闪回。
  - 房间恢复：`savedRoomCode()/saveRoomCode()` 使用 `localStorage['mm_pk_room_v1']`；`_applyRoom` 与 `leave`/404 维护；`restoreCurrentRoom()` 先查 `/api/pk/current`，再退回本地房间码 `/api/pk/room`；找到后设置 `room`、启动房间轮询；启动时自动打开 PK 房间面板；`ui.open('pk')` 在无房间时也会尝试恢复；`quickMatch/createRoom/joinRoom` 捕获 `already_in_room` 时调用 `_recoverAlreadyInRoom()` 恢复房间并提示先退出。
  - 随机匹配等待文案 `quickWaitText()`：显示已广播人数/其他在线人数/被拒绝人数/暂无在线玩家提示；`quickMatch` 成功响应记录 `online/invite` 并 toast 广播状态。
- `mod/ui.js`：根节点新增 `#mod-pk-invite` 通知横幅；`renderPkInviteBanner(invite, pk)` 显示邀请者头像/昵称与「接受 / 拒绝」按钮（忙碌态禁用），`setPkInviteBusy`、`updatePkWaitingInfo` 增量更新；点击动作 `pk-invite-accept` / `pk-invite-decline` 接入控制器；PK 等待房间状态条增加 `[data-pk-wait-info]` 实时广播说明。
- `mod/main.css`：`.mod-pk-invite*` 顶部广播通知卡（桌面/移动端响应式、入场动画、接受金色/拒绝幽灵按钮、全屏观战时隐藏）；等待文案行高样式。

### 16.3 验收
- `npm run qa:v29` 37/37；回归 `qa:v27` 26/26、`qa:v26` 31/31、`qa:v25` 11/11、`qa:v24` 28/28、`qa:v23` 31/31、`qa:v22` 56/56、`qa:prod` 53/53；`verify` OK（`app.9ddbbb9e58.js` / `app.7979d52bbd.css`）；报告 `docs/v29-qa-report.json`，截图 `screenshots/v29/`。

## 17. v2.10：网络波动自动恢复与 PK 数据补交

### 17.1 客户端连接质量（`mod/pk.js`、`mod/ui.js`）
- `PkController.net = 'ok' | 'weak' | 'offline'`：只有请求超时/断网/5xx 计入链路失败，业务 4xx 不误报；1 次失败为 `weak`，连续 4 次为 `offline`。状态变化同步到 PK 房间顶部 `[data-pk-net]` 与局内 HUD `[data-pk-hud-net]`，并在首次异常/恢复时 toast 一次。
- 房间轮询改为递归 `setTimeout`：正常 1.8s、`weak` 1.2s（更快试恢复）、`offline` 4.5s（降频防积压）；恢复成功自动回 `POLL_MS`。
- 对手卡片按 `progress.at` 判断：未完成且超过 7 秒无新进度时显示「信号不稳」，玩家状态文本同步提示；这是展示层标记，不改服务器房间数据。

### 17.2 进度与成绩补交队列
- 进度队列保留最新帧：`queueProgress()` 失败不清空 payload，按 0.6s→1.2s→2.4s→5s 退避调用 `flushProgress()`；成功或房间 404 清理。局内 HUD 仍使用本地实时值，网络恢复后服务器自动追平。
- 成绩队列：`onRunFinished()` 先把冲线 payload 写入 `pendingPkScore` 与 `localStorage['mm_pk_pending_score_v1']`，再调用 `flushPkScore()`；失败按 0.8s→8s 退避。刷新/重开页面后，`restoreCurrentRoom()` + `_loadPendingPkScore()` 恢复原房间与暂存成绩并自动补交。
- 防误操作：`pendingPkScore` 未清空时 `startMatch()` 与 PK 面板主按钮都进入「成绩补交中…」，不允许再开一局覆盖成绩。主动离开房间前先尽力补交一次（最多等 2.6 秒），离开成功后清除该房队列。

### 17.3 服务端终局一致性（`server.mjs`）
- `/api/pk/progress`：房间已 `finished` 时返回 409 `room_closed`，拒绝晚到进度。
- `/api/pk/score`：房间已 `finished` 且该玩家未完成时返回 409 `room_closed`；已完成玩家的重复提交继续返回 200 `duplicate:true`，用于响应丢失后的安全重试。

### 17.4 道具提示视觉减负（`mod/fx.js`）
- 彩蛋提示圆标半径从 25px 基准降到 19.5px，悬浮高度约 2.15m；光晕半径/透明度、底牌透明度降低；`rel < 2.4m` 淡出、远端淡入，近距离（≤5.2m）不再绘制文字条，避免遮挡角色与正前方路面。

### 17.5 验收
- `npm run qa:v30` 15/15：浏览器请求拦截模拟断网，覆盖连接状态 UI、房间轮询恢复、进度补交、成绩暂存 + 刷新恢复 + 自动提交 + localStorage 清理、终局房间晚到数据保护与幂等重复成绩；报告 `docs/v30-qa-report.json`，截图 `screenshots/v30/`。
- 回归：`qa:v29` 37/37、`qa:v26` 31/31、`qa:v24` 28/28、`qa:v22` 56/56、`qa:v21` 58/58、`qa:prod` 54/54、`verify` OK。

## 18. v2.11：高清 60fps 音视频直播与观战弹幕

### 18.1 直播质量问题与修复
- 原实现仅 `canvas.captureStream(30)` 且无发送端编码参数；弱网时浏览器默认降码率/分辨率，导致模糊。现按原生 canvas 分辨率 `captureStream(60)`，video track `contentHint='motion'`。
- 发送端 `setParameters()`：视频 `maxBitrate=8Mbps`、`maxFramerate=60`、`scaleResolutionDownBy=1`、`degradationPreference='maintain-resolution'`；音频 128kbps/high。Opus SDP 补丁启用 stereo、`sprop-stereo`、FEC 与 128k。
- 直播高清模式 `boostBroadcastQuality(true)`：首帧观众建立时临时将 `view.quality=1` 并覆写 `devicePixelRatio` 为目标约 1.85MP（`sqrt(1.85M/(w×h))`，上限 2）后 `view.resize()`，使 960×620 视口也采集约 1692×1093；停止直播/失败回退时恢复原 DPR 与画质并 resize。
- 原直播没有声音。`ModAudio` 新增直播总线：`master→compressor→MediaStreamDestination`，并 tap 原版 `sound.mixer.master`；角色语音 MP3 通过 `createMediaElementSource()` 进入同一总线后仍连本地扬声器，画面与声音使用同一 MediaStream。
- JPEG 兜底从 448×252/q0.42 提升到 1280×720/q0.74；服务端二进制帧上限 320KB（raw 380KB）。RTC 可用时继续跳过 JPEG。
- `RTCPeerConnection.getStats()` 每 2 秒输出实测分辨率、fps、视频/音频码率；UI 显示 `WebRTC 直连 · W×H · fps · kbps · 音效同步`。

### 18.2 观战弹幕
- 服务端房间新增 `danmaku/danmakuSeq/danmakuWaiters`；消息 5 秒 TTL、最多 30 条、最多 60 字，定向发给被观看玩家；`POST/GET /api/pk/danmaku` 支持长轮询，发送者/接收者必须同房间成员且不能给自己。
- 已结束房间与进度保护类似：`room_closed`/非 racing 拒绝；rematch/leave 清理队列与等待者。
- 客户端观众画面在 stage 内渲染滑过弹幕（`pointer-events:none`）；被观看者在 `#mod-pk-danmaku-top` 显示最多 3 条轻提示（5 秒淡出，`pointer-events:none`），位置在 HUD 下方、道路地平线上方，不影响跑酷输入。
- 发送入口在 PK 面板直播 foot，仅观战者可见；冷却 1.4s、错误内联显示、Enter 可发送；切换目标/新一局清空。

### 18.3 验收
- `npm run qa:v31` 15/15；报告 `docs/v31-qa-report.json`，截图 `screenshots/v31/`。
- 回归：`qa:v27` 26/26、`qa:v30` 15/15、`qa:v29` 37/37、`qa:v21` 58/58、`qa:prod` 54/54、`verify` OK（`app.0434734bd7.js` / `app.d06a28fc40.css`）。
