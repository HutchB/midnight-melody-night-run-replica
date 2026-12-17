# 角色语音重做、豆包/鲸鱼娘候选建模与丸仔恢复记录（2026-12-17）

## 1. 恢复丸仔原来的角色模型

- `assets/char-wonton.glb` 已恢复为 1787025 之前的原版模型：原骨架换色 + 8 个烘焙碗帽配件
  （`acc-wonton-bowl / rim / soup / fishball-0..2 / chopstick-r / chopstick-l`，59 关节、`extras.mmAccBase`、4,063,784 字节）。
- `mod/content.js`：移除 `custom: true` 与 `modelNote`。
- `mod/gameplay.js`：`ensureRig()` 移除多 primitive 自定义分支，恢复 `hero.outfit.fit(mesh.material, def.expr)` 原版流程。
- `mod/ui.js`：移除「独立全身网格」徽标与相关文案。
- `scripts/add-accessories.py`：恢复丸仔参与烘焙配件生成（9 个角色、74 个配件）。
- `scripts/verify.mjs` / `tools/v21-qa.py`：3D 检查恢复为 9 名角色全部带烘焙配件（74 个），不再检查 custom Blender 丸仔。
- `docs/WONTON_3D_MODEL.md` 与 `scripts/build-wonton-3d.mjs` 标注为实验归档，脚本输出改到 `tools/_tmp/candidates/`，不会再覆盖游戏模型。

## 2. 角色语音重做（标准普通话 + 更多语音交互）

旧版 20 条 Kitta 语音中 6 名角色使用粤语台词/音色。现全部改为**标准普通话**神经网络语音，并扩展到 **10 角色 × 5 事件 = 50 条 MP3**：

| 事件 | 含义 | 触发 |
| --- | --- | --- |
| `start` | 起跑 | 开局 `go`、切换角色自动试听、面板按钮 |
| `finish` | 冲线 | 结算 `finish`、面板按钮 |
| `board` | 开启滑板/护盾 | 游戏中 `board` 事件（低频防打断节流）、面板按钮 |
| `egg` | 拾到彩蛋 | 拾取彩蛋（低频防打断节流）、面板按钮 |
| `poke` | 角色互动 | 点击「互动一下」：播放语音 + 角色头像弹跳/高亮 + 字幕声波 |

实现要点：

- 生成脚本 `scripts/generate-voices.py` 改用免费 `edge-tts`（微软 Edge 神经网络语音，无需 API Key、仓库无任何密钥）：
  - 女声：`zh-CN-XiaoxiaoNeural` / `zh-CN-XiaoyiNeural`，男声：`zh-CN-YunxiaNeural` / `zh-CN-YunxiNeural` / `zh-CN-YunjianNeural`；
  - 每个角色通过 base voice + rate/pitch 微调形成独立音色（如月白降速变柔、夜莺降调变御姐、蛋挞升调变甜、红Van 降调变稳）。
  - 复现：`python scripts/generate-voices.py --force`（依赖 `python -m pip install -U edge-tts`）。
- `mod/content.js`：`CHARACTER_VOICES` 存放每角色 `title + start/finish/board/egg/poke` 标准普通台词与文件路径。
- `mod/audio.js#voice()`：懒加载/复用 50 个 `Audio`，受静音与音效滑杆音量控制，返回 `{ char, event, line, el }`。
- `mod/app.js`：`go → start`、`finish → finish`、`board → board`（low priority）、`onEgg → egg`（low priority）。
- `mod/ui.js`：`speak()` 增加字幕声波动画、动态显示时长、低优先级语音防打断/节流；`pokeActive()` 实现互动语音与头像弹跳动画；角色面板显示 5 条台词的「角色语音 · 标准普通话」卡片和 5 个试听按钮。
- 新音频：`assets/voice-<id>-<start|finish|board|egg|poke>.mp3`（50 条，约 1.0 MB）。
- `scripts/verify.mjs` 校验 50 条语音资源；`tools/prod-qa.py` 增加 board/poke 交互与 5 按钮检查。

## 3. 豆包 / 豆奶龙 / DeepSeek 鲸鱼娘 全新 3D 候选形象

> **2026-12-17 后续接入状态**：`doubao`（豆包）、`dounailong`（豆奶）、`whalegirl`（鲸鱼娘）已作为正式角色接入 `mod/content.js`（共 13 名角色，`custom: true`，含 151 骨骼、内嵌 2D 表情贴图与各 5 条标准普通话语音，资源位于 `assets/char-*.glb`、`assets/face-*.png`、`assets/avatar-*.webp`、`assets/voice-*.mp3`），并已通过 `npm run verify`（3/3 Blender 自定义模型）与 `npm run qa:prod`（13 角色）。`whalechibi`（大肥鱼摸鱼版）仍为候选，未接入游戏阵容；本文件下方早期记录中的“10 角色 / 50 条语音 / 0.mmAccBase”等数字为接入前状态，以 README 与最新验收为准。


参考市面公开形象后，沿用「151 骨骼 + 程序化 Blender 建模 + 2D 脸部贴图」管线制作了 4 个新候选（尚未接入游戏阵容，供挑选）：

| 文件 ID | 名称 | 设计要点 |
| --- | --- | --- |
| `doubao` | 豆包娘（本体版） | 豆包官方图标特征：深棕侧分波波头、棕色大眼、红针织围巾（双圈 + 长尾流苏）、炭黑圆领毛衣、炭灰直筒裤、黑色系带鞋 |
| `dounailong` | 豆奶龙·魔性版 | 豆包 × 奶龙融合梗：黄色圆滚滚豆龙身体 + 奶油色大肚皮、豆包棕色波波头、星芒大眼 + 张嘴吐舌魔性大笑、脸颊粘饭粒、棕色小爪子、短胖四肢、小恐龙尾巴、铜碗白米饭 |
| `whalegirl` | 鲸鱼娘·女仆版 | DeepSeek 鲸鱼娘社区设定：蓝色渐变长卷发 + 呆毛、鲸鳍耳、白色蕾丝女仆发箍 + 蓝色蝴蝶结、深蓝女仆裙 + 白围裙（蓝色鲸鱼徽章）+ 白衬裙花边、鲸尾、白丝袜 + 深蓝玛丽珍鞋、手托铜碗白米饭 |
| `whalechibi` | 鲸鱼娘·大肥鱼摸鱼版 | 蓝白鲸鱼连体卫衣/睡衣：鲸鱼兜帽 + 喷水小水柱、白肚皮 + 拉链纽扣、鲸鳍袖、双马尾蓝发、鲸鱼拖鞋（鞋头小眼睛）、鲸尾、张嘴开心表情、手托铜碗白米饭 |

参考来源：

- 豆包官方头像与拟人设定整理：<https://genderswapai.com/zh-CN/ai-gijinka/doubao>
- 社区「豆奶 / 豆包奶龙」三视图二创：<https://aigengtu.com/zh/meme/3974>
- DeepSeek 鲸鱼娘社区资料：<https://github.com/wytyKen/awesome-whale-girl>、<https://github.com/Neko3000/deepseek-whalechan>

产物与复现：

- 脸部贴图：`scripts/make-candidate-faces.py`（`SPECS` 新增 `doubao / dounailong / whalegirl / whalechibi`）
  输出到 `tools/_tmp/candidates/face-<id>.png`（2048×1024 equirectangular 头部贴图）。
- 建模与渲染：`scripts/build-candidate-characters.py` 新增 `build_doubao / build_dounailong / build_whalegirl / build_whalechibi`。

```bash
python scripts/make-candidate-faces.py
tools/_tmp/blender/blender-4.5.4-windows-x64/blender.exe -b \
  --python scripts/build-candidate-characters.py -- \
  --ids doubao,dounailong,whalegirl,whalechibi \
  --out tools/_tmp/candidates --render screenshots/candidates
python scripts/make-candidate-sheets.py
```

- 预览：`screenshots/candidates/lineup-ai.png` 与 `screenshots/candidates/<id>-{front,three,back,face,sheet}.png`
- GLB 副本：`build/candidates/char-{doubao,dounailong,whalegirl,whalechibi}.glb`
- 结构校验：4 个模型均为 151 根原版骨骼、0 动画、内嵌 1 张脸部贴图；primitive/材质数分别为
  `doubao 18/18`、`dounailong 12/12`、`whalegirl 20/20`、`whalechibi 17/17`。

## 4. 自测记录

- `node scripts/verify.mjs`：3D signature accessories `9/9 (74 baked parts)`、v2 modules + assets `82/82`、安全构建 fresh。
- 开发页 Playwright 交互测试（`tools/_tmp/test_voice_ui.py`）：
  - 10 角色 × 5 事件语音数据齐全，无粤语/方言用词；
  - 50 条 MP3 全部 HTTP 200；
  - 切换红Van 自动播放 `voice-redvan-start.mp3` 并显示字幕「红Van到站，坐稳扶好，今晚一路狂飙！」；
  - 角色面板 5 个语音按钮可用，`board`/`poke` 按钮分别请求 `voice-redvan-board.mp3`/`voice-redvan-poke.mp3`，互动按钮触发头像 `.poked` 弹跳动画；
  - 切换丸仔后原版模型加载成功：`MelodyOriginal` 蒙皮网格存在、8 个 `acc-wonton-*` 配件节点齐全、`custom` 标志为 false；
  - 页面控制台错误 0。
- 生成渲染检查：修正了白围裙/深蓝裙层级、鲸尾分节与遮挡、豆奶龙圆肚/短腿、围巾流苏对齐等问题后定稿。


---

## 5. 按原始参考图重做 3 个角色并接入游戏（2026-12-17 第二轮）

> 说明：本节记录第一版程序化几何体建模；因与「大王」原版手雕质感仍有差距，2026-12-17 第三轮已改为下文 §6 的「原版高精度雕刻基底 + 专属重绘/配件」混合方案，当前生效的是 §6。

根据重新搜集的市面原始参考图（见 `screenshots/references/` 与 `reference-board.png`）重做了 3 个角色，并将它们作为可玩的 3D 角色正式接入游戏阵容（10 → 13 名角色）：

| ID | 名称 | 参考图 | 造型要点 |
| --- | --- | --- | --- |
| `doubao` | 豆包 | 官方 App 图标 + genderswapai 三视图 | 顺滑侧分棕色波波头、暖棕大眼 + 珊瑚色嘴唇、红色针织围巾（双圈 + 长尾流苏）、黑色圆领毛衣、炭灰直筒裤、黑色系带鞋 |
| `dounailong` | 豆奶 | 梗鲸 #3974 / @BKSLXM 三视图 | 黄色圆润豆龙身体（单一平滑 body + 奶油色椭圆肚皮）、棕色波波头、棕色小爪、短胖四肢、张嘴大笑 + 吐舌、手托铜碗白饭 |
| `whalegirl` | 鲸鱼娘 | genderswapai DeepSeek Q 版设定图 / 梗鲸 #3969 | 深蓝→浅青渐变长卷发 + 呆毛、鲸鳍耳、白色荷叶边女仆发箍 + 蓝蝴蝶结、蓝眼张嘴笑、白衬衫 + 藏青女仆裙（金线星纹、背后大白蝴蝶结）、白围裙 + 蓝色鲸鱼刺绣、大鲸尾、白袜褶边 + 藏青玛丽珍鞋、白饭铜碗 |

### 5.1 脸部重画 + 脸部动画（8 个状态）

- `scripts/make-candidate-faces.py` 升级为 2D 脸部动画贴图生成器：
  - 重画大眼睫毛（粗上睫毛 + 外眼角眼线/下睫毛 + 双眼皮褶）、渐变虹膜 + 三点高光、小鼻、珊瑚唇色 / 张嘴吐舌笑。
  - 每个角色生成 8 个状态：`neutral / half / closed / left / right / talk1 / talk2 / happy`
    → 输出到 `assets/face-<id>-<state>.png`（1024×512 运行时贴图，共 24 张）+ `tools/_tmp/candidates/face-<id>.png`（2048×1024 底图，内嵌 GLB）+ `screenshots/candidates/<id>-expressions.png`（状态预览）。
- `mod/facefx.js`（`FaceAnimator`）：
  - 在角色载入时加载 8 张脸部贴图（通过克隆 GLB 自带材质贴图的 Three.js `Texture` 构造，不需要额外引入 Three）；
  - 待机时每 2.4~5.8 秒自动眨眼（half → closed → half），随机左右看（left/right）；
  - 播放语音/互动时自动切换 `talk1 / talk2 / neutral` 嘴型（约 115ms 一帧），语音结束后对 `poke / finish / egg / board` 显示 `happy` 笑眼表情；
  - 每帧由 `GameplayExtension.frame()` 驱动更新。
- `mod/gameplay.js` 恢复 `def.custom` 多 primitive 自定义 rig 分支（跳过原版 Melody face-shader `outfit.fit`，把最低脚底蒙皮 primitive 命名为 `MelodyOriginal` 作为接触探针），并为 3 个自定义角色挂载 `FaceAnimator`；`faceEvent()` 由 `ui.speak()` 调用，同时保留 `rigFaceFx / activeFaceFx`。
- 3 个角色都是 151 根原版骨骼，直接复用原版跑、跳、滑板、飞行、翻滚、踉跄等全部程序化动作；头发/裙摆/鲸尾/铜碗等按骨骼绑定随动作运动。
- **头部轮廓升级（v3）**：不再使用正球体头，新增 `prim_anime_head()`：整体收窄 5.5%、下半脸/下颌按高度逐渐收窄（chin=0.31）、下巴略前伸并微微下拉、前脸轻微压平、颧颊保留柔和弧度，形成 Q 版心形/椭圆脸而不是圆球；同时缩小眼型（豆包 0.091×0.101、豆奶 0.093×0.106、鲸鱼娘 0.095×0.109），并把两侧头发/新增的脸颊侧发束移到脸侧前方，让头发包住脸而不是像头盔套在球上。
- 附加资产：`assets/char-{doubao,dounailong,whalegirl}.glb`、`assets/avatar-*.webp`、15 条新语音（`voice-*.mp3`，共 65 条）、拖尾/HUD 主题/提示音/被动技能。
- 角色面板新增 3 张角色卡与「全新全身 3D 建模 · 身体骨骼动画 + 眨眼 / 眼神 / 说话 / 表情可动」徽标。

### 5.2 接入与验证

- `scripts/verify.mjs`：`3D signature accessories : 9/9 (74)`、`3D custom models (Blender): 3/3 OK doubao/dounailong/whalegirl`、`v2 modules + assets : 128/128`、安全构建 fresh。
- 浏览器自动化（`tools/_tmp/test_new_chars.py`、`tools/_tmp/test_run_faces.py`、`tools/_tmp/test_voice_ui.py`）：
  - 角色面板 13 张卡、3 个新角色按需载入成功（rig 索引、可见蒙皮 mesh 数：豆包 18 / 豆奶 11 / 鲸鱼娘 25）；
  - 待机时骨骼持续动作（手掌/脚踝世界坐标变化），开跑后 3 个角色均进入真实 `play` 模式、脚踝随跑步循环摆动、可见模型正常渲染；
  - 3 个角色各 8 张脸贴图全部请求并挂在 face 材质上；待机观察到 `half / closed / left / right`，语音观察到 `talk1 / talk2`，互动 `poke` 观察到 `happy`；
  - 控制台 0 错误；`screenshots/candidates/<id>-anim.gif` 为菜单待机 + 说话 + 互动表情录制。
- 测试脚本同步更新：`tools/v21-qa.py`（13 角色 / 14 rigs / 14 个角色杯筛选 / 3 个自定义角色 8 状态脸部贴图检查）、`tools/prod-qa.py`（13 角色）、`scripts/build-secure.mjs` / `package-public.mjs` 输入列表加入 `mod/facefx.js`。

参考来源：见 `screenshots/references/README.md`；原始图像由 X @BKSLXM、genderswapai、上善无形 / ZipZipPipe 等社区作者创作，仅用于造型对照。

---

## 6. 学习原版「大王」资产管线后的混合雕塑级重构（2026-12-17 第三/四轮，当前生效）

### 6.1 原版角色是怎么设计开发的

拆解 `mirror/assets/melody-B2SFoUNW.glb`（大王 Melody）与 `blue-rose-CBKbfkJM.glb`（藍調玫瑰）后确认了原版「精致感」的来源：

- **手雕高模 + 完整骨骼蒙皮**：Melody 61,935 顶点 / 239,853 索引 / 151 根骨骼；BlueRose 43,874 顶点 / 194,886 索引 / 59 根骨骼；均为 0 动画绑定模型，动作全部由游戏程序化驱动。
- **4096×4096 手绘 PBR 图集 + `_FABRIC` 顶点属性**：发丝、针织、牛仔、五金、印花全部画在图集里；`_FABRIC` 标记头发/针织/裙装分区，`outfit.fit()` 把它编译进 shader 做布料粗糙度与发丝高光。
- **原版脸部着色器 `hero.outfit.fit(material, expr)`**：`fit()` 通过 `onBeforeCompile` 注入自定义 shader，读取 960×960 手绘表情贴图 `expressionMap`，并按 rest 坐标 `rest=position` 计算 `pt=(rest.xy-(0,.8))*4000` 采样 —— 原生实现自动眨眼、眼神左右看、说话/开心/受惊表情与脸部受光。**关键约束：所有 rest 坐标相关效果都假设原版模型坐标系**。

### 6.2a 13 角色技能去重与两个新独有技能（2026-12-17 第五轮）

盘点全部 13 名角色的被动加成后，消除唯一一处完全重复（茶茶与糖水都带「每局多一杯彩蛋」），并为新角色补上两个全游戏独有技能：

- **茶茶**：让出「多一杯彩蛋」，保留 金币 +10% / 宝箱 +15% / 彩蛋 ×1.5（经济大满贯）；
- **糖水**：独占「每局多一杯彩蛋饮料」+ 彩蛋 ×1.25；
- **豆包**：新技能 `startMagnet`「贴心外送」——开局直接获得磁铁（引擎基础 12s + 角色 magnetBonus 2s = 开场 14s；引擎 intro 阶段只接受 board 动作，故直接写入 run.power），保留每 15 币 +1；「磁铁时长加成」签名技能由星仔独占；
- **豆奶**：新技能 `eggShield`「白饭护膜」——每吃一杯彩蛋饮料额外展开 2 秒护盾（上限 26s），替换原来的彩蛋 ×1.2；护盾+吃货主题更贴合；
- **鲸鱼娘**：保持 飞行 +1s / 空中吸附 +20% / 踉跄 −20%（「飞行+抗踉跄」组合全游戏唯一）。

实现：`combined()` 新增 `startMagnet / eggShield`；开局磁铁复用 `startBoard` 的 intro 触发模式（`run.action('magnet')`）；护膜在 `collectEgg()` 结算。`tools/v21-qa.py` 新增静态断言（`doubaoStartMagnet=1 / doubaoMagnet=2 / dounaiEggShield=2`）并更新蛋数期望（茶茶 5→4）。

### 6.2 第四轮：按参考图 1:1 重构鲸鱼娘与豆奶（当前版本）

在第三轮「重绘配色」基础上，第四轮把鲸鱼娘、豆奶升级为**Q 版高精度混合建模**：

| 角色 | 雕刻基底 | 自建部分 | 脸与表情 |
| --- | --- | --- | --- |
| 鲸鱼娘 `whalegirl` | 原版 Melody **头 + 长卷发整体提取**，1.55× 缩放到 Q 版大头（`restMap` 保持脸部 shader 坐标正确） | 2048 发色图集按**逐顶点 z 高度烘焙蓝渐变**（冠部深蓝→发梢冰蓝，保留原发丝笔触）； procedural Q 版女仆裙（裙撑/百褶裙/金线/金星/金色蝴蝶结）、白围裙（圆角+荷叶边+蓝色小鲸鱼刺绣）、白领结+宝石、白背结、鲸鳍耳（含白色扇贝边）、白色褶边女仆头箍+蓝蝴蝶结、呆毛、大鲸尾、白袜+藏青玛丽珍 | 表情图重绘：淡瓷肌、深海蓝虹膜、张嘴微笑+舌头（`assets/expression-whalegirl.webp`） |
| 豆奶 `dounailong` | 原版 Melody **头部皮肤提取**，1.9× 缩放为超大 Q 版头 | 图集皮肤重绘为暖黄色；procedural 光泽巧克力波波头（参数化壳体+刘海+侧发束）、黄色豆龙圆身（梨形 lathe）、奶油肚皮、短手短腿圆脚、胸前铜碗白饭 | 表情图重绘：暖黄皮肤、张嘴大笑+舌头+牙齿（`assets/expression-dounailong.webp`） |
| 豆包 `doubao` | 原版 BlueRose 全身网格，删除帽子/玫瑰，黑毛衣+红围巾+炭黑裤重绘（第三轮方案，用户认可保留） | — | 原版 `rose` 表情着色器（`expr=1`） |

- **restMap 机制（重要）**：雕刻头/发在 Blender 里缩放/平移后，`rest=position` 不再等于原版坐标。`mod/gameplay.js` 新增 `applyFaceShaderPatch()`：包装 `onBeforeCompile`，把顶点着色器里的 `rest=position;` 替换为 `rest=position*(1/scale)+offset`（`content.js` 中 `def.restMap` 提供 `{scale, offset}`，Builders 打印值与之一致），并把 `expressionMap` uniform 换成专属表情贴图；同时覆盖 `customProgramCacheKey` 为 `melody-hybrid-<id>-<expr>` 避免与原版大王/玫瑰共享编译缓存。缩放后的脸因此保留**原版全部表情/眨眼/眼神/高光管线**。
- **贴图烘焙**：`scripts/hybrid/make_chibi_textures.py` 一次性生成鲸鱼娘头+发图集（渐变按顶点 z 光栅化进 UV）、豆奶黄色图集与两张表情图。
- **建模脚本**：`scripts/hybrid/build_whalegirl_v2.py` / `build_dounailong_v2.py`（基于 `scripts/hybrid/prims_common.py` 共享原语库，151 骨骼绑定 + `export_attributes=True` 保留 `_FABRIC` + 自动渲染 front/three/back/face 预览）。
- **运行时接入**：hybrid 分支同时支持单/多蒙皮网格；`MelodyOriginal` 接触探针选最低包围盒 primitive；这两个角色不再创建 8 状态 `FaceAnimator`（表情由原版 shader 驱动）。
- **预览资产**：`assets/avatar-*.webp`、`screenshots/candidates/{lineup-ai,<id>-sheet,<id>-face}.png` 全部更新为引擎内新形象。
- **校验**：`scripts/verify.mjs` 校验 `_FABRIC`、原版材质/专属表情图、骨骼与 0 动画；`tools/v21-qa.py` 校验 3 个角色均命中 `_FABRIC` + `melody-*` 脸部 shader 管线。引擎内验证：菜单待机、开跑 play 模式骨骼动画（脚踝/膝盖/手臂位移）、语音字幕、生产包（globals 隐藏）均通过，控制台 0 错误。
- 旧版 8 状态脸部贴图 `assets/face-<id>-<state>.png` 与 `mod/facefx.js` 作为历史兜底保留，但当前 3 个角色不再加载它们。

### 6.3 第三轮记录（已被第四轮覆盖，留档）

第三轮曾直接重绘原版全身（鲸鱼娘=Melody 全身蓝化、豆包=BlueRose 去帽玫瑰重绘、豆奶=雕刻头 1.5×+程序化身体）。豆包方案保留至今；鲸鱼娘/豆奶因与 Q 版参考比例不符，第四轮升级为上述全身 Q 版混合建模（豆包 `restMap` 缺省，`expr=1`）。
