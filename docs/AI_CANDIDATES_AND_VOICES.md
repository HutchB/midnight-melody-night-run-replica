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
