# 夜跑俱乐部扩展层（v2.1）：10 角色 / 10 滑板 / 10 飞行器 / 全服排行榜

v2.1 在“逐字节复刻的黄金运行时”之上做加法：**原始 29 个资源与 `mirror/` 证据树保持不变**，核心包只追加一段可重复构建的 `window.__MM` 桥接，全部扩展在 `mod/` 与 `server.mjs` 的 `/api/*` 中实现。

## 1. 内容总览

| 类别 | 数量 | 位置 |
|---|---:|---|
| 角色 | 10（大王 Melody 2 套造型 + 丸仔全新 Blender 全身建模 + 8 名同骨架换色角色带烘焙 3D 配件；全员 Kitta 语音） | 主菜单「角色」 |
| 滑板 | 10（4 原版 + 6 新增），全部带属性加成 | 主菜单「装备 → 滑板」 |
| 飞行器 | 10（2 原版 + 8 新增），全部带属性加成 | 主菜单「装备 → 飞行器」 |
| 道具/彩蛋图鉴 | 12（8 原版道具 + 4 彩蛋小食） | 主菜单「装备 → 道具 / 彩蛋」 |
| 场景主题 | 4（经典霓虹 / 暴雨夜 / 跨年烟花 / 中秋灯夜） | 主菜单「主题」 |
| 角色语音 | 20 条（10 角色 × 起跑/终点，Kitta Audio MP3，带字幕条与试听） | `assets/voice-*.mp3` / 角色面板 |
| 共享排行榜 | 全服总榜 / 本周榜 / 我的记录 / 角色杯 | 主菜单「排行」 |

## 2. 角色（10）

| 角色 | 定位 | 被动 | 专属提示音 | 拖尾 / HUD |
|---|---|---|---|---|
| 大王 Melody | 均衡·花意 | 洋紫荆 +20 星币/朵（+5） | 钢琴+玻璃风铃+玫瑰和弦 | 玫瑰花瓣；粉金 |
| 月白 | 飞行·驭风 | 飞行基础 +1.8s；高空吸附 +25% | 木琴+云铃 | 月光星屑；冰蓝 |
| 丸仔 | 生存·铁壁 | 滑板护盾 +4s；冷却 −2s | 鼓点+木鱼+铁轨 | 蒸汽；暖橙 |
| 茶茶 | 经济·茶记 | 每 10 币 +1；宝箱 +15%；多 1 杯彩蛋；彩蛋 ×1.5 | 拨弦+杯碟+收银铃 | 柠檬/茶叶；奶油绿 |
| 红Van | 冲刺·双倍 | 双倍积分 +4s | 电子拨弦+引擎 | 速度线；红黄 |
| 星仔 | 收集·磁铁 | 磁铁 +3s；高空吸附 +15% | 玻璃铃+星河 | 星河光点；紫青 |
| 蛋挞 | 烘焙·宝箱 | 宝箱金币 +20% | 木琴+烤箱叮 | 金酥碎屑；焦糖金 |
| 叮叮 | 生存·稳健 | 踉跄时间 −35%；滑板冷却 −1s | 铜铃+铁轨 | 水波涟漪；电车青 |
| 糖水 | 彩蛋·甜品 | 每局多 1 杯彩蛋；彩蛋 ×1.25 | 钢片琴+糖水勺 | 糖霜花瓣；莓紫 |
| 夜莺 | 节拍·精准 | 每次正拍/擦身额外 +10 分（受双倍倍率影响） | 夜莺啼鸣+拨弦 | 音符光点；青柠粉 |

- **按需加载**：启动时只加载原版 2 个 rig；选择其他角色时才加载对应 `assets/char-*.glb`（约 3.7–5.7 MB），复用到 `hero.rigs` 后由原版 `nl / Cr / u1` 动作引擎驱动，跑、跳、翻滚、滑板、飞行、踉跄、撞车、结算坐姿与 Melody 完全同源。
- **3D 模型来源**：丸仔（Wonton）已由 `scripts/build-new-character-blender.py` 在 Blender 4.5.4 LTS 中**从零建模**（全新全身网格、30 个 PBR 材质 primitive、27,991 顶点、151 根原骨骼），不再使用换色+配件流程（详见 §2.1 与 [WONTON_3D_MODEL.md](WONTON_3D_MODEL.md)）。其余 8 名角色由 `scripts/build-characters.py` 读取原始 `melody` / `blue-rose` GLB 重着色贴图并重打包；再由 `scripts/add-accessories.py` 追加 66 个烘焙 3D 网格配件（挂 `head` / `chest` 骨骼下）。
- **角色语音（Kitta Audio）**：10 名角色各 2 条 MP3（起跑 `start` / 终点 `finish`），由 `scripts/generate-voices.py` 调用 `POST https://fishaudio.org/api/open/v1/speech/tts` 生成；Key 只从环境变量 `FISHAUDIO_API_KEY` 读取，不入库、不出现在前端。`mod/content.js` 的 `CHARACTER_VOICES` 保存文本/音色/文件路径；`mod/audio.js#voice()` 播放并受静音与音效滑杆控制；`mod/app.js` 在 `go` / `finish` 事件触发，角色切换时自动试听起跑语音，角色面板提供两个试听按钮与底部字幕条。粤语角色：大王 Melody、丸仔、红Van、星仔、蛋挞、叮叮；普通话角色：月白、茶茶、糖水、夜莺。
- 熟练度：每完成一局累计局数与里程，Lv = 1 + floor(局数 / 3)；存档在 `meta.mastery`。

### 2.1 模型差异（2026-12-17 更新）

- **丸仔（Wonton）**：已替换为**全新 Blender 从零建模的全身 3D 角色**：`scripts/build-new-character-blender.py` 用 Blender 4.5.4 LTS 程序化生成头、分层五官、栗色短发、红夹克、奶油衬衫、鱼蛋胸章、松石绿短裤、白袜红白球鞋与蓝白瓷鱼蛋碗帽；30 个 PBR 材质 primitive、27,991 顶点、151 根原骨骼、无动画（直接复用原版动作）。`mod/content.js` 标记 `custom: true`；`mod/gameplay.js#ensureRig` 对多 primitive 蒙皮网格走标准 PBR 材质分支（跳过原版 Melody face-shader，挑选含鞋底的 primitive 命名为 `MelodyOriginal` 供脚底接触探针使用）。
- **其余 8 名新角色**：仍是原骨架换色 + `scripts/add-accessories.py` 烘焙 66 个挂骨骼 3D 配件（不再包含丸仔）。详见 [WONTON_3D_MODEL.md](WONTON_3D_MODEL.md)。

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

- 服务端：`server.mjs` 内置零依赖 HTTP API，数据持久化到 `data/leaderboard.json`（可通过环境变量 `MM_DATA_DIR` 指定目录；`data/` 不入库）。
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
- 丸仔已升级为**从零重建的全身 3D 模型**：Blender 程序化建模（圆脸大眼五官、栗色短发、红夹克、奶油衬衫、金扣、鱼蛋胸章、松石绿短裤、白袜红白球鞋、鱼蛋碗帽）+ 原 151 根骨骼绑定，由 `mod/gameplay.js` 的 `custom` 分支跳过原版 Melody face-shader、按标准 PBR 材质渲染并复用原版全部动作（详见 [WONTON_3D_MODEL.md](WONTON_3D_MODEL.md)）。其余 8 名角色仍是「同骨架换色 + 烘焙 3D 配件（66 个）+ 新人设/被动/音色/Kitta 语音/拖尾」。

### 6.2 要做真正全新的 3D 角色，需要你提供以下任意一种

1. **方案 A：Blender 脚本建模（免费，我可用 agent/命令行全程操作）**：你提供每角色 3–5 张设计参考（正/侧/背全身、脸部特写、配色板）+ 发型/服装/气质说明；我下载便携版 Blender 4.x（约 330 MB，无需你安装），用 `blender --background --python` 建模、绑定、导出 `.glb`。建议先做 1–2 个角色验证，约 1–2 天/角色。
2. **方案 B：图生 3D 服务（最快出全新贴图模型）**：你提供 Tripo / Meshy / Rodin 等任一服务的 API Key/额度（或授权我操作已登录账号）+ 参考图；生成网格后我用 Blender 清理、重定向到原骨架并接入，约数小时/角色。
3. **方案 C：现成可用 3D 模型（最直接）**：`.glb` / `.fbx`（Blender/Maya 导出）带贴图；推荐沿用原站骨骼命名，方便复用程序化动作：
   - 必需：`pelvis, waist, spine, chest, neck, head, hip_r/l, knee_r/l, ankle_r/l, toe_r/l, upper_r/l, elbow_r/l, palm_r/l, fingers_r/l`
   - 可选：`wave0_r..wave3_r, wave0_l..wave3_l`（挥手）、`rose` + `corolla`（手持玫瑰）
   - 若骨骼不同，需要提供骨骼清单或允许我做 retarget 适配（成本更高）；接入约 1–2 小时/角色。
4. **角色语音**：已用 Kitta Audio 生成 20 条，不再需要素材；若要真人录音，每角色 3–6 条 1–2 秒 wav/ogg/mp3 可替换。

### 6.3 交付节奏（取决于素材）

- 只是继续加“同骨架换色 + 3D 配件/真人语音”：不需要你提供素材，我按数据表继续加即可。
- 拿到可用同骨架 GLB：约 1–2 小时接入（绑定校验、表情、被动、音色、拖尾、商店与测试）。
- 方案 A/B：需要参考图 +（Blender 下载 / 图生 3D 额度）；按角色复杂度预计数小时到 1–2 天。

## 7. 构建与验证

```bash
npm start                   # 自动重建开发用 v2 bridge，启动生产入口 http://127.0.0.1:4173/
npm run verify              # 基线 59 文件 + 黄金资产 29/29 + bridge 确定性 + 52 个扩展文件 + 8/8 换色角色 66 个配件 + 丸仔全新 3D 模型 + 安全构建校验
npm run build:secure        # 修改 mod/* 后重建合并混淆的安全包（需 npm install）
npm run package:public      # 生成 dist/ 纯部署目录
npm run qa                  # 原版 35 项回归（生产入口）
npm run qa:prod             # 生产安全与功能 51 项（CSP/封禁路径/限流/无调试全局/UI/语音/共享榜）
npm run qa:v21              # v2.1 功能 51 项检查（MM_QA=1 + /qa.html 隔离服务器、双玩家共享榜、3D 配件）
npm run qa:mobile           # 移动端 390×844 截图走查（MM_QA=1 隔离服务器）
npm run build:characters    # 重建 9 个配色 GLB 与 10 张头像（Python + Pillow + numpy）
npm run build:accessories   # 向 9 个角色 GLB 烘焙 3D 配件（可重复执行）
FISHAUDIO_API_KEY=... npm run voices:generate   # 可选：重新生成 20 条 Kitta Audio 角色语音（密钥不入库）
```

> 开发/QA 服务器：`MM_QA=1 npm start`，然后访问 `http://127.0.0.1:4173/qa.html`；默认不设 `MM_QA` 时 `/qa.html`、`/mod/*` 与两个开发 bundle 全部返回 404。

## 8. 边界与下一步

- 丸仔已是全新 Blender 全身 3D 模型；其余 8 名仍是同骨架换色 + 烘焙 3D 配件组合，如需同样升级可按 §6.2 方案 A 继续（免费 Blender 管线，可全部交给 agent 设计/建模/测试）。
- 新增滑板/飞行器复用原版 3D 板模/坐骑模（base 映射）+ 叠加属性与拖尾；全新 3D 模型需另做。
- 全服榜已随站点部署到 ZCode Sites（<https://midnight-melody-run-2sj6.zai.site>）；云端 `$DATA_DIR` 为临时存储，实例回收后榜单会清零；永久化需接外部数据库。
- 场景主题是环境与粒子级换肤，不新增第 4 个街区几何。
- 所有新素材均由原站资产二次加工，版权边界同主 README。
