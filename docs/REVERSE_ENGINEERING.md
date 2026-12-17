# 霓虹夜跑 · Midnight Melody — 逆向分析

> 行号坐标系：`analysis/app.pretty.js`（下称 **app**，prettier 3.6.2 展开，共 20,824 行）、`analysis/engine.pretty.js`（**engine**，16,536 行）、`analysis/index.pretty.css`（**css**，4,001 行）。原始 bundle 在 `mirror/assets/`，运行时用原始字节，不使用展开文件。

## 1. 取证方法与结论

1. **路径/规则侦察**：`GET /` 返回 200；`/robots.txt` 404（无抓取限制声明）；无登录、无 Cookie 依赖、无付费墙。
2. **静态依赖提取**：入口 HTML 只引用 `./assets/` 下的 3 个 JS、1 个 CSS；`index-*.js` 中通过 `new URL("...", import.meta.url)` 声明 21 个资源，CSS `url()` 声明 9 个资源（有重叠），去重后共 **29 个资源**。源码 `new URL` 写法与 Vite 的资源指纹命名一致（推断构建器为 Vite，版本无法从产物确定）。
3. **运行时网络对账**：用真实 Chrome（CDP，1440×900）访问源站，确认实际请求只有上述 29 个资源 + HTML 本身 + Cloudflare 注入的 `/cdn-cgi/challenge-platform/...` 脚本；没有 XHR/fetch API、WebSocket、统计 SDK、远端字体或额外 CDN。
4. **无 Source Map**：4 个 `.map` 均 404，因此以 bundle 展开 + 静态阅读 + 黑盒行为验证为准。
5. **资产取证**：全部 29 个资源逐一下载，长度/类型/SHA-256 记入 `manifest.json`；`mirror/` 为只读证据，根目录 `assets/` 为运行时副本。
6. **判级**：A 类纯客户端静态站，行为源 100% 在客户端；本地镜像即完整规格。

```
index.html
 ├─ index-C9I0bkVi.css  ── @font-face Outfit Variable / 贴图 url()
 ├─ math-and-geometry-D1TdBxTO.js   Three.js r178 核心（MIT）
 ├─ engine-CvV9xNlS.js             WebGLRenderer + 后期链 + GLTFLoader + BufferGeometryUtils
 └─ index-Dee0T0XJ.js              游戏逻辑 / 场景 / 界面 / 音频（437,520 B → 20,824 pretty 行）
```

版本证据：`math-and-geometry-*.js` 文件头为 Three.js 版权声明，`REVISION = "178"`；GLB 的 `asset.generator` 含 `Midnight Melody` 与 `Melody Studio` 字样。无 React/Vue/状态库；界面用模板字符串拼 HTML + 事件委托，3D 用 Three.js + 大量自定义 GLSL。

## 2. 启动与主循环（app L20770–20823）

```
new Li()  →  Run（玩法状态机）
new Bn()  →  Profile（localStorage 存档）
new Xh()  →  Sound（音频门面）
new Rh()  →  Renderer/World（场景、相机、后期、角色、城市）
new Jh()  →  Display（FPS 统计与自动画质）
new W3()  →  UI 控制器（页面、HUD、输入、弹窗）
Promise.all([K0.prepare(Te), a3(), L0.ready, wo.marquee.ready]) → 移除 #boot → 启动 rAF
```

- 每帧：`dt = min(0.1, (t - last)/1000)`，累积进累加器，以 **固定 1/120 s** 步长调用 `Te.tick(1/120)`；随后依次 `wo.frame()`（UI）、`L0.frame(Te)`（音频）、`xs.sample(t, paused||printing)`（帧率/画质）、`K0.render(Te, dt)`。
- 暂停或正在“打印票面”（`page === "ticket"`）时跳过渲染，除非 `xs.dirty`。
- 音频首次唤醒：鼠标 `pointerdown`、触屏 `pointerup`、任意 `keydown` 触发 `Xh.awaken()`（受自动播放策略限制）。
- 启动预编译：`K0.prepare(Te)` 并行加载角色/装备/城市，`compileAsync` 两个相机视角并预热两套服装的 shader；`a3()` 用 `journeys` 贴图预渲染两张 604×164 的纪念票 stub。

## 3. 玩法状态机（`Li`，app L628–1198）

`mode ∈ {menu, intro, play, crash, result}`，另有无障碍的 `paused` 布尔量；`playing = mode === "play" || mode === "intro"`。

| 阶段 | 进入条件 | 行为 | 退出 |
| --- | --- | --- | --- |
| `menu` | `home()` / 结算点击“街头” | 仅 UI 互动与角色展示；`tick` 提前 return | 点击开始/试跑 → `intro` |
| `intro` | `W3.start()` → `run.reset("intro", letters, openingTier)` | 镜头从近景拉远；速度 `smoothstep(1, 2.25s, elapsed) × 14.8`；距离前进；音效 cue `"go"` 触发音乐 downbeat | `elapsed ≥ 2.25 s` → `play`，`elapsed` 归零，消费缓存的输入 |
| `play` | 自动 | 完整物理/输入/碰撞/道具/计分 | 撞车且无护盾/无敌 → `crash` |
| `crash` | `crash(obstacle)` | 角色坐倒、饺子车长追来、镜头拉起进入“幕布/卡片”构图；`cue("sit"/"perch"/"finish")` 控制音乐尾声 | `elapsed ≥ 1.828 s` → `result`（`elapsed -= 1.828`） |
| `result` | 自动 | UI 结算页；`W3.cue("bump")` 时已调用 `profile.finish(run)`；分数滚动 0.72 s | 点击“街头”/“再跑一次” |

关键时序：

- `intro` 期间 `elapsed > 1.05 s` 才接受 `left/right/up/down`（缓存到 `play` 首帧执行）；`board` 任意时刻可缓存。`trial` 借用滑板会在 0.065 s 内自动 `action("board")`。
- 暂停：`togglePause()` 只对 `playing` 生效；恢复后 `mode === "play"` 时 `returning = 0.46`，时间流速在 0.46 s 内从 30% 渐回 100%（`w(0,0.46,returning)`）。
- 结算页再开一局时，`reset()` 会记录上一局是否为 `result`，作为 `encore`，新一局 `intro` 在 `elapsed>1.456s` 后加速 1→1.96 倍（更快的二周目开场）。
- 结算页（`result`）点击饺子/角色可 `salute()`（1.17 s 冷却后向观众致意，`ui("postmark")` 音效）。

### 3.1 输入映射（app L18705–18875）

| 语义 | 键盘 | 触屏/指针 |
| --- | --- | --- |
| `left` / `right` | `ArrowLeft`/`A`、`ArrowRight`/`D` | 横向滑动 |
| `up` | `ArrowUp`/`W` | 向上滑动 |
| `down` | `ArrowDown`/`S` | 向下滑动 |
| `board` | `Space` | 左下角滑板按钮（`[data-do=ride]`，独立 pointer 捕获） |
| 暂停 | `Escape`/`P` | 暂停按钮 |
| 确认 | `Enter` | 点击 |
| 特写（衣橱/拍照） | `Z` | “特写”按钮 / 滚轮 |
| 页面切换/选款 | `←/→`（预览页） | 轮播按钮 |

- 滑动方向由主轴决定：`x = p > m ? sign(d) : sign(u)*2` → `-1/1/2/-2` 映射为 left/right/down/up；阈值 `clamp(0.043 × min(w,h), 17, 31) px`，连续同向滑动需超过 `1.24×` 阈值（换向 1.49× 投影约束）；触屏 8 px、鼠标 4 px 即算有效滑动。预览/拍照模式下 `turn(dx,dy)` 优先接管（旋转模型）。
- 防误触：`window blur` / `visibilitychange` / 页面点击外部自动暂停；`pointerdown` 后 330 ms 内的无滑动抬指视为 `tap`；触屏按钮使用 pointerdown/up 命中同一按钮且位移 ≤14 px 才触发。
- 键盘事件忽略 Ctrl/Meta/Alt/输入法组合；焦点在按钮（`:focus-visible`）或滑块时不劫持 Space/Enter。

## 4. 世界、物理与数值

所有常量在 app L606–627、L134–156；尺寸 `rt` 在 L134–142；`ro` 是喷气飞行轨迹函数（L619）。

### 4.1 坐标与速度

| 项 | 值 |
| --- | --- |
| 轨道 | `lane ∈ {-1, 0, 1}`，横向间距 `Gt = 3.05 m`，角色 `x = lane × 3.05` |
| 固定步长 | `1/120 s` |
| 前进速度 | `Ee(d) = 14.8 + 12.5 × (1 − e^(−d/1250))` m/s（14.8 → 27.3 渐近） |
| 速度修正 | `×(1 + 0.36·flightMix + 0.132·dash − 0.30·smoothstep(3.8,4.72,stumble))` |
| 分区 | 每 600 m 换区（旺角→庙街→维港），一圈 1800 m；`zone = floor(distance / 600) % 3` |
| 纪念票 | `520 m`、`1314 m`（最远距离解锁） |
| 相机 | `PerspectiveCamera(46, aspect, 0.067, 340)`，FOV 随速度/滑翔/结算拉远而变 |

### 4.2 动作

| 参数 | 值 | 说明 |
| --- | --- | --- |
| 跳跃初速 `_n` | 11.26 m/s | 重力 `Ro = 29 m/s²` → 顶点 ≈ 2.18 m、滞空 ≈ 0.777 s |
| 跑鞋跳跃 | 15.85 m/s | 顶点 ≈ 4.33 m，可上车顶/列车顶 |
| 土狼时间 `coyote` | 0.105 s | 离地后仍可起跳 |
| 跳跃缓冲 `jumpBuffer` | 0.135 s | 落地前按跳自动起跳 |
| 翻滚时长 `Cs` | 0.64 s | `rolling = 1 − roll/0.64`；中段 `rolling≈0.5` 过“slide”判定“正拍” |
| 翻滚缓冲 `rollBuffer` | 0.18 s | 仅当 `roll ≤ 0.17` 时按下才缓存；落地自动接翻滚 |
| 空中急坠 | `diving=true; vy=min(vy,-19); roll=0.64` | 下落速度拉满并进入翻滚姿态 |
| 变道基础 `Qi` | 0.168 s | 实际时长 `0.168 × (1 − 0.116·s(15,27,v)) × lerp(s,0.62,1.62)(|Δx|/3.05)`；换向缓动 `smoothstep` + `pushOff` 保持速度连续 |
| 变道保护 | `|lane±1| > 1` 且 `laneTime ≥ 0.9` 且 `justHit ≤ 0` 且非天空 | 触发 `trip(e)`：第一次只是踉跄，第二次结束 |
| 踉跄 `stumble` | 4.7 s | 速度最多 ×0.7、车长追来（`chase` 渐入）；期间再撞直接 `crash` |
| 碰撞后短无敌 `justHit` | 0.48 s | 避免连续帧二次触发 |
| 滑板护盾 `shield` | 18 s | 抵挡一次致命碰撞：破板 → `cooldown = coolingTime = 10 s`、无敌 1.58 s；自然结束 → 冷却 8 s |
| 板就绪 | `power.jet ≤ 0.15 && cooldown ≤ 0.15 && !shield` | 空中/冷却中按空格会缓存到可用时 |
| 喷气/滑翔 | `Ze.jet = 9.6 s`，高度 `Gi = 37 m` | 轨迹 `ro(l)=37·(l·8.917 + 0.21·sin(2.91l))`（实际 `fly()` 用双 smoothstep 包络 `Co=1.81, Vi=2.09`）；飞行中自动高速、生成天空星币链、无视地面障碍；结束后 `invincible=0.86` |
| 道具时长 | 磁铁 12 s；跑鞋 10 s；双倍 14 s；喷气 9.6 s | `Ze`（app L615） |

### 4.3 障碍与碰撞（`rt`，app L134–142）

| kind | 宽 w | 高 h | 深 d | 通过方式 |
| --- | --- | --- | --- | --- |
| `train` 列车 | 2.67 | 3.36 | 19.2 | 变道/喷气；或上坡道到车顶跑 |
| `tram` 电车 | 2.43 | 4.80 | 10.4 | 变道；接近时响铃（同轨且距离 19–21 m，间隔 48 m 以上） |
| `bus` 巴士 | 2.54 | 4.48 | 11.3 | 变道；带 `approach` 时缓慢迎面驶来 |
| `taxi` 的士 | 2.15 | 1.52 | 4.62 | 变道或跑鞋大跳越过 |
| `jump` 路障 | 2.57 | 1.06 | 0.68 | 跳跃；在 `c≈d/2` 且 `|vy|<2.58` 时算“正拍”+20 |
| `slide` 横杆 | 2.65 | 3.12 | 0.72 | 翻滚（`rolling` 中段 ±0.146 算“正拍”+20） |
| `ramp` 坡道 | 2.65 | 3.36 | 10.6 | 自动沿坡抬升到 `y=3.36`；常与 `train` 组合成“上高架” |

碰撞判定（`physics`，app L991–1096）：

- 地面高度取所有重叠块的最大顶面；空中重力积分；块用 `io(block, distance)` 的接近偏移：`s + e·(s−t)/sqrt(e²+(s−t)²)`，`e` 为 train 0.59 / taxi 0.472 / bus 0.32 / 其它 0.242。
- 判定顺序：先看是否高于障碍顶面（允许 `0.15 m` 容差；`jump` 下落时 0.246）→ 是否刚擦过尾部（`r−c<0.44` 且 `|f|>w/2−0.08`）→ `slide` 是否正在翻滚 → 无敌则 `broken=true` → 变道中仅差 0.34 m 内则向空轨“吸回”并 `trip` → 否则 `crash`。
- **擦身**（`skim`）：障碍被首次判定时，若上一帧刚从该轨切走（`switchedAt` 0.221 s 内、`y<0.24`、非踉跄/无敌、横向差 > `w/2+0.115`），+20×倍率。
- **正拍**（`beat`）：`jump` 顶点附近或 `slide` 中段通过，+20×倍率，独立于擦身。
- 空中越过障碍后可落在车/列车顶面（`y ≥ h−0.2`）；`ramp` 顶面按行进比例线性升高；车顶继续前进可捡高处的星币/宝箱。
- 掉落/落地：`vy < −4` 记一次 `landing` 并触发落地音效/烟尘。

### 4.4 道具与拾取（`checkItems`，app L907–989）

- 拾取窗口：`|s−distance| < 0.88`，横向容差 `1.02`（喷气中 `1.378`），纵向容差 1.22（币）/1.48（其它）；磁铁把 9 m 内的币按 `smoothstep(9,0,e)` 拉向角色（0.6 m 内直接收取）。
- 金币 +5×倍率；连续拾取间隔 <0.56 s 时连收 +1，每 10 连收额外 +10×倍率；`bestStreak` 记录单局最长连收用于结算页。
- 宝箱只计数，结算时逐箱随机：`h<0.07 → 128`、`h<0.33 → 68`、否则 `38` 星币。
- 洋紫荆 +1，结算每朵 +15 星币；每日集字按 `MELODY` 顺序推进，集齐当次结算 +180 星币；`daily` 已集字数存 `profile.letters`，每天本地 00:00 重置（用 `YYYYMMDD` 整数日期比较）。
- 喷气背包/守宫坐骑：`launch()` 在 9.6 s 内生成一条由 3 段贝塞尔式横向摆动构成的高空星币链（`skyCoin`），飞行中只接受左右移动输入，方向键被缓存到落地；飞行结束无敌 0.86 s。
- 道具栏 `Ga=["magnet","double","jet","shoes"]` 与滑板按钮在 HUD 左侧/左下角显示剩余秒数与环形进度。

### 4.5 路线生成（`Nn`，app L157–467）

- 确定性 LCG：`seed = (t*1664525+1013904223) mod 2^32`，`random = state/2^32`；开局种子来自 `Date.now()/10`（10 ms 粒度），`opening` 由历史决定：`Wn(longest, races) = longest < 265 ? 0 : 1 + (max(0,races-1) % 3)`。
- 初始 `next=46`、`letter=216`、`gift=520`、`pack=0`；前方常驻 178 m 预生成，清理 16 m 后已过的障碍、24 m 一次的 9 m 外物品。
- 新手/开局段用 4 张固定脚本表 `c1`（8/8/6/9 行，行内为 `[pattern, lane, optionalDrop]`），之后从 12 种模式 `Ts` 中按权重抽取，避免连续重复；前 500 m/770 m 逐渐增加池大小（8→10→12）。可出现的模式：`flank, roof, hop, duck, cross, express, hurdle, fork, junction, transfer, doublet, blossom`。
- 每行间距：`next += clamp(lerp(2.12,1.14,l/1700) × Ee(l), 28, 36)`，部分模式再加 14–35 m 安全间距；`junction/roof` 最小间距 14 m，其余 10.6 m 并叠加 `Ee(l)*0.574`；路侧尾距用 `tail[lane+1]` 追踪。
- 图案语义（app L320–410）：
  - `flank` 两辆随机车堵两侧、留一条空轨并排 8 枚币；
  - `roof` 坡道+列车，诱导上顶跑酷（顶部 7 枚币）；
  - `hop` 跳栏 + 邻轨车 + 7 枚抛物线金币（`y=2.94−0.205k²`）；
  - `duck` 横杆 + 邻轨车/跳栏 + 低空币；
  - `cross`/`express` 的士/列车 + 横杆 + 引导币；
  - `hurdle` 三轨全跳栏（金币弧线）；`fork` 一轨跳一轨滚；`junction` 两轨长车 + 长币链；`transfer` 先上坡再换到另一轨列车顶；`doublet` 同轨“横杆→跳栏”二连拍；`blossom` 的士+邻车+洋紫荆在高处。
- 奖励投放：`letter` 间隔 132 m 优先、`jet` 包间隔 548 m、每 1800 m 一朵 `flower`（从 520 m 开始），其余循环 `magnet, box, shoes, double, flower, box`（约 37.8% 概率触发）。
- `runway(d)` 用于喷气着陆：将落点 28–1.47×速度范围内经过的区块标 `broken`，清理空中障碍并把目标轨金币改成地面可拾取。

### 4.6 计分与结算（`Bn.finish`，app L563–604）

- 进行中：`score += speed·dt·multiplier`（按里程得分，双倍道具 ×2），金币/正拍/擦身/10 连收另加；`score` 显示 6 位补零；结算页从 0 滚动 0.72 s 到真实值。
- 结束时一次性：
  - `best = max(best, floor(score))`；`longest = max(longest, floor(distance))`；`bestLaps = max(bestLaps, floor(longest/1800))`；`races++`；
  - 记录 `lastRide = {meters, score, look, day, races, lapLength: 1800}`（供暂停路线图/环线票）；
  - 宝箱奖励 `boxes[]`（每箱 128/68/38，概率 7%/26%/67%）+ 本局金币 + 洋紫荆×15 + 集齐 MELODY 的 180；
  - `balance += coins + bonus`、`flowers += flowers`、`letters = min(6, letters + run.letters)`；
  - 解锁的纪念票 = `Kt` 中满足 `old longest < threshold ≤ new longest` 的项（520 / 1314）。
- 结算页元素：新纪录徽章、分数滚动、最长连收/正拍/擦身标签、米数、星币收入、环线票入口、奖励明细、宝箱奖池入口、纪念票入口、“再跑一次”。`trip` 的文案按 `go(meters, lapLength)` 生成（每 1800 m 一圈）。

### 4.7 存档（`Bn`，app L468–605）

- `localStorage["hk.midnight-melody.save.v1"]`，失败时退化为仅本次会话（`persistent=false` 并在设置里提示）。
- 默认结构：

```json
{
  "best": 0, "longest": 0, "bestLaps": 0, "balance": 0, "races": 0,
  "flowers": 0, "day": 20261217, "letters": 0, "lastRide": null,
  "closet": 2,
  "owned": { "look": [0, 1], "board": [0], "flight": [0, 1] },
  "look": 1, "board": 0, "flight": 0,
  "sound": true, "music": 71, "effects": 83,
  "showFps": false, "quality": "auto"
}
```

- 迁移：旧档若 `owned.look` 含 1/2 且无 `closet` 字段，会返还 380/760 并重置衣橱所有权；旧档缺 `bestLaps` 时按 `longest` 推算；`flight` 强制归零/一；每次读取与跨日都会 `refreshDate()`。
- 价格 `ks`：`look:[0,0]`，`board:[0,260,520,1314]`，`flight:[0,0]`。`select(kind,id)` 不足余额返回 false（按钮显示“还差 N 枚”）；`board[3]` 为典藏“玉露飛餃”，可免费借玩 18 秒（`borrow`，结束后自动换回原滑板）。

## 5. 界面与交互（`W3`，app L20186–20768；`v3` HUD，L19430–19673）

### 5.1 页面栈

页面由 `run.mode`、`run.paused` 与 `UI.stack` 共同决定，`#ui[data-page]` 是当前页标识。可能值：

| page | 打开方式 | 关键内容 |
| --- | --- | --- |
| `menu` | 启动 / `home()` / 结算点“街头” | 顶部玩家条（头像 `melody-portraits` 裁切、最高分、星币、静音、设置、FPS 入口），中部 Logo（canvas 拆层动画），底部 `衣橱 / 滑板 / 飞行 / 每日集字` 与“玩法说明” |
| `intro` / `crash` | 无 UI（清空 #ui） | 只见 3D 演出；`play` 时生成 HUD |
| `play` | 自动 | `v3` HUD：暂停、区域、米数、6 位分数、星币、连收、倍率 ×2、技能条、滑板环形充能、新手提示、站点/道具播报、正拍/擦身浮字、纪念票打孔浮层 |
| `pause` | `Esc/P` 或左上暂停 | 路线图（当前米数、圈数、下一站/距离、三区刻度）、继续、玩法说明、设置、结束本局 |
| `look` | 主菜单“衣橱” | 双造型轮播（`可可晚風` / `藍調玫瑰`）、3D 预览、拍照、特写、旋转、试跑、价格/已穿按钮；`look=1` 时点击玫瑰/主角触发 `rose` 互动 |
| `board` | 主菜单“滑板” | 4 块滑板（250/520/1314 价位，典藏可免费试滑 18 秒）；轮播、价格不足提示、`borrow` 按钮 |
| `flight` | 主菜单“飞行” | 守宫坐骑「月白小翼」与喷气背包「星際引擎」，试飞镜头与音效 |
| `photo` | 衣橱内“拍照” | 取景框、柔光/旺角切换、旋转、特写、献花姿势、拍照保存（1600×2000 PNG，文件名 `大王 · 造型名 · 场景.png`） |
| `daily` | 主菜单“每日集字” | `MELODY` 字母格（已得/下一个）、说明、+180 奖励、每日刷新提示、“去集字/回到街头” |
| `settings` | 顶栏齿轮或暂停页 | 总声音开关、音乐/音效滑杆（实时写入 `--amount`）、画质 自动/高/中、显示帧率、玩法说明、持久化状态说明；声音加载失败时显示重试 |
| `help` | 设置/暂停/主菜单问号 | 键位表、车长追逐规则、+20 时机、8 项道具图鉴（守宫坐骑/喷气背包随当前 `flight` 切换） |
| `stats` | 点击左上玩家条 | 头像、最高分、最远距离、单局绕港纪录、累计夜跑、洋紫荆、最近一趟票入口、纪念票收集格、“开始夜跑” |
| `result` | `crash` 自动转场 | 得分、新纪录、明细、宝箱/集字/洋紫荆奖励、纪念票、再跑一次、街头 |
| `prizes` | 结算页宝箱按钮 | 开箱动画、每箱金额、总金币、收下 |
| `ticket` | 结算页/统计页的“上趟…票”或纪念票格 | Canvas 票面（环线票或 520/1314 m 纪念票），明信片/环线票切换（竖屏触屏默认明信片），盖章动画后 `postmark` 音效，保存 PNG |
| `exit` | 暂停页“结束本局” | 确认弹窗：保留分数与奖励，继续 / 结算并离开（`settle` 直接调用 `profile.finish`） |

### 5.2 新手提示（`v3.paint`，app L19642–19671）

仅在 `longest < 265` 时显示 `m3` 六条提示，按距离与状态触发：

| 提示 | 距离窗口 | 条件 | 高亮阈值 |
| --- | --- | --- | --- |
| 上滑跳跃 | 34.41–44.78 m | 中轨、地面 | ≥37.4 m |
| 下滑翻滚 | 66.36–77.93 m | 中轨、非翻滚 | ≥70.18 m |
| 左滑上车顶 | 85–108.16 m | 中轨 | — |
| 右滑收双倍 | 126–146 m | 左轨 | — |
| 上滑大跳 | 239.94–254 m | 中轨、地面 | ≥244.7 m |
| 左右飞向星币 | 喷气中且 <500 m | `power.jet ∈ (5.31,7.52)` | — |

### 5.3 交互细节

- 主菜单 Logo 不是图片：`M3` 用 `title-*.png` 按 1774×887 坐标系切出月亮、招牌字、三组霓虹窗闪、英文副标、五瓣洋紫荆、星星/挂饰与金箔层，分别做 CSS 动画；鼠标/指针悬停时 `follow()` 产生倾斜视差，点击命中星星触发 `starlight` 音效；`prefers-reduced-motion` 下静止。
- 主角互动：非试穿态悬停 `hero.gaze(x,y)` 眼神跟随；点击蓝玫瑰命中 `touchedRose()` 触发献花（`hello(true)`，音效 `rose`）；点击角色身体触发挥手（`wave`）。
- 衣橱/滑板/飞行页：轮播左右切换；拍照/试跑会切换到对应镜头并禁用部分按钮；试跑状态再点回到站姿；未拥有物品点击“解锁并…”扣款失败时按钮变红并显示差额；典藏滑板未拥有时额外出现“免费上路试滑 · 18 秒”。
- 拍照：`takePhoto()` 锁定按钮，闪光动画 286 ms，`studio.expose()` 把 WebGL 画布与后期合成为 PNG 触发 `<a download>`；文件名按造型与场景命名；生成失败给 Toast“未能生成照片，请再拍一次”。
- 票面：`l3()` 支持 `环线票` 与 `纪念票`；纪念票由预渲染 stub + `canvas` 邮戳/打字机文案组成；`d3()` 负责把 `journeys` 贴图、打卡点、随机票号渲染到票面 canvas；`ticket` 页面暂停主渲染循环（`printing`），直到关闭。
- 音效/配乐滑杆：`input` 时即时更新 `--amount` 与数值，`change` 才 `profile.save()` 并在音效滑杆松手时播 `tap` 试听。静音在声音未就绪时会尝试重新加载（`retrySound`）。
- 画质切换：`Jh.select()` 清空统计并立刻调用 `view.resize()`；自动模式达标的升档需要连续 19 个 ≥83 FPS 采样窗且只升一次（`retried`），降档条件为单窗 <39 FPS 或累计压力（<52 加 1，≥52 减 1；<45 时 2 窗、否则 4 窗）。

## 6. 音频（app L17270–18646）

### 6.1 图谱

```
AudioContext
 ├─ master(gain 0.788→运行时目标 0.81) ─ DynamicsCompressor(threshold −10.3, knee 9, ratio 4, attack .004, release .155) ─ destination
 ├─ effect(gain = effects×0.01) ─ master
 │   ├─ foley.street(场景循环/脚步/金币/滑板/喷气/磁铁)
 │   └─ 一次性 synth 音效（tone/air/chord/ding/note effect）
 └─ music(gain = music×0.01 × 状态系数) ─ presence(peaking, 1450 Hz, Q .82) ─ master
     └─ note("music")
回声：echo ─ delay(3×Qt = 0.421875 s) ─ lowpass(2790 Hz) ─ feedback(0.251) ↺；旁路到 music
```

- 状态系数：暂停 0.134 / 游戏进行中 0.96 / 其它（菜单、结算）0.496；静音或页面隐藏时 master→0；设置变化通过 `setTargetAtTime` 平滑（`q0`，默认时间常数 0.037 s；音乐 0.099 s）。
- 音乐速度与开场/撞车演出共用 `Qt = 2.25/16 = 0.140625 s`（16 分音符，约 **106.67 BPM**）。`he = {sit:5, perch:9, hop:11, card:13, wake:29, end:32}` 以帧计，乘 `Qt` 得秒。

### 6.2 程序化采样合成（`$h`，app L17286–17442）

采样率 32 kHz，单声道，用 `Et(duration, fn, seed)` 离线渲染成 `AudioBuffer`，共 17 个基础音色：

- 打击：`kick, felt, rail, mallet, snare, clap, hat, open, rim`（噪声经 LCG 种子，确定性）；
- 旋律：`bass, pad, keys, lead, pluck, glass, bell`（以 A4=440 的 `p0 = 261.625565×2π` 化简为按半音移调）；
- 噪声：`noise`（2.47 s，用于带宽扫频 `air()`）。

此外 `night-foley-BKa8I_26.wav`（单声道 32 kHz 16-bit，23.87 s）被切成 33 段（`Q1`，app L17783–17817）：`coin0/1/2, cloud, crown, draw, foot0–3, land, cut, jump, roll, drop, spring, kickOn, deckPop, carve, freewheel, shell, skate, lift, fan, swoop, touch, magnet, field, key, aperture, pavement, pass, box`。`Qh` 用 `AudioBufferSourceNode` 偏移/变速/声像播放，`Gs` 为连续环境声（`pavement/skate/fan/field`）做持续增益插值与循环。

### 6.3 配乐音序（`Fh`，app L17453–17694）

- 8 组和弦（根音 + 4 个内声部）`qh` 循环；16 分步进，`n=i%16`，`l=bar%32`，`c=bar%8`。
- 每小节（n=0）：pad 长音 4 声部（16.17 步）；n=0/6/（奇数小节 11）叠加 4 声部 keys。
- 非游戏进行时只保留 pad/keys/bass/glass；游戏进行中（`e=true`）加入鼓组：kick、snare+clap、开镲/闭镲、某些小节加入 rim、反拍 bass 变调、小节末加花（snare/clap 连击）、高音 pluck/keys 琶音。
- 旋律 A/B 各 8 小节（`Oh` 前 8/16–24 小节，`Dh` 其它），每小节 3–5 个音，`lead` 或 `pluck` 演奏，24 小节后或 `flight`（sky）时叠加高八度 `glass`。
- 进入游戏 `cue("go")`：`downbeat()` 截断当前音符、重置 `tick=0`，然后 `ding(-0.26)` + 扫频 `air`。撞车 `cue("bump")`：`downbeat(true)` 在 0.148 s 内把音乐减速到 0.628× 并淡出，同时触发 `felt/rail/key/air/bell` 撞击音。结算尾声用 `Nh` 按 `he` 帧位排布低音、木琴、玻璃音与最后的 wake 音。
- 金币声：3 种 `coin0–2` 循环并随 `t.steps` 升调；空中金币链用五声音阶 `Yh` + 云朵/皇冠切片，落地前可能触发 `spring` 连音；HUD 的 `stamp/district/break/stumble/...` 文案由 `v3.cue` 同步。
- 提示音（`ui`）：`tap/back/wave/starlight/rose/shutter/postmark/equip/pay/locked/pause/resume/prize/best` 分别用 `key` 切片、和弦、玻璃音与快门/邮戳声组合；滑板/飞行器试听用 `audition()` 走 `ignite()/takeWing()` 变体（典藏滑板有独立 172 Hz→59 Hz 低频起音与双玻璃音，守宫与喷气背包各有独立起飞/降落旋律）。

## 7. 渲染管线（`Rh`，app L16802–17268；`Vn`，L1416–1528）

- `WebGLRenderer({canvas, alpha:false, antialias:false, powerPreference:"high-performance"})`，清屏色 `0x272754`，`ACESFilmicToneMapping`（`Dn = 4`，暴露 0.93），`FogExp2(0x2a3946, 0.0151)`、`fov 46`、近 0.067 / 远 340。
- 渲染链：`EffectComposer` → `RenderPass` → `UnrealBloomPass(res 512×320, strength 0.223, radius 0.434, threshold 1.147)` → 自定义镜头 Pass `Vn`（`extends Pass`）；bloom 的 1 个亮部 + 5 级水平/垂直 RT 均关闭 depthBuffer。
- 自定义镜头 shader `Gn`（app L1240–1414）按顺序做：
  1. 基于深度重建米制距离的景深（14 点螺旋采样，`focusAt` + `portrait` 控制，自拍模式 `studio` 接管）；
  2. 仅在深度不连续处做的方向自适应抗锯齿（亮度/色度阈值 + 边缘连通性追踪）；
  3. 速度线/径向模糊 + 速度脉冲（`impulse`：碰撞、过坡、踉跄、飞跃）；
  4. 变道残影（青色/红色双层 echo）；
  5. 远景雾化、街灯拖影、领奖台/终点柔化、暗角（`vignette .84`）与 `printNight` 打印曲线（app L1199–1207）。
- 场景对象（`Rh` 字段）：`sky`（天穹）、`skyline`（远景天际线）、`rain`（半分辨率反射 RT 640×360 + 雨滴/水洼）、`sparks`（粒子池，脚步/落地/破板/庆祝/献花）、`weather`（雨/蒸汽/车灯体积光）、`port`（维港渡轮/码头）、`festival`（烟花）、`city`（街道/楼宇/霓虹招牌/轨道）、`life`（用 `neighbours`/`street-cast` 贴图的立绘人群与地面阴影）、`vehicles`（车/电车/的士/列车实例池）、`tokens`（金币/道具/宝箱/字母池）、`hero`（大王 + 两套皮肤 + 蓝玫瑰）、`chaser`（饺子车长与结算演出）、`gear`（滑板/玉露飛餃/月白小翼/喷气背包）、`neon`（补光灯）。
- 相机：
  - 主玩法：第三人称追尾，`follow = damp(x)`、`rise = damp(y)`；FOV 43.1→57+ 随速度/滑翔拉大；变道时相机轻微横移/滚转；撞击 `shake` 抖动；越过障碍时让相机横移避免穿模；`frameCamera` 处理菜单、intro、play、crash/result 四套构图与 `setViewOffset`（超宽屏/竖屏构图适配）。
  - 结算/撞车 `curtain()`：镜头绕到角色侧前方并拉高，按 `finale` 时间轴推进，最后让角色落在画面右侧、分数排版在左侧（`resultLift/resultSpan` 由 `ResizeObserver` 根据结果页实际排版动态计算）。
- 角色不是烘焙动画：`melody-*.glb` 无 animation clip；`nl`/`Cr`/`u1` 等类驱动骨骼（头、肩、肘、腕、手指、胯、膝、踝、裙摆/围巾/帽檐等）做程序化跑步周期、起跳、翻滚、滑板、飞行、踉跄、坐倒、挥手、献花与镜头互动；`blue-rose` 作为手持物独立骨骼挂点；`moonwing`、`jade-dumpling` 也是程序化摆动（`Na`/`xh`）。
- 画质（`Jh` + `Rh.resize`）：
  - 渲染分辨率：`pixelRatio = min(devicePixelRatio, sqrt(预算/(w·h)), 高?2:1.45)`，高画质预算 212 万像素、中 106 万；
  - 高：bloom 尺度 `min(.708, 952/max(w,h))`，雨滴密度 0.43；中：`min(.54, 638/max(w,h))`，雨 0.31，并关闭部分天气实例与高光反射（`quality=false` 分支）；
  - 动态：`Jh` 每个 1.067 s 采样窗统计 FPS；自动模式下降档/升档规则见 §5.3。

## 8. 资源清单与用途

| 文件 | 大小 | 类型 | 用途（证据） |
| --- | ---: | --- | --- |
| `index-Dee0T0XJ.js` | 437,520 | JS | 应用主逻辑（20,824 pretty 行） |
| `engine-CvV9xNlS.js` | 390,622 | JS | WebGLRenderer / EffectComposer / RenderPass / ShaderPass / UnrealBloomPass / OutputPass / GLTFLoader / BufferGeometryUtils |
| `math-and-geometry-D1TdBxTO.js` | 242,751 | JS | Three.js r178 核心（MIT） |
| `index-C9I0bkVi.css` | 60,820 | CSS | 全部界面样式、关键帧、响应式（4,001 pretty 行） |
| `melody-B2SFoUNW.glb` | 11,736,180 | GLB | 大王主角蒙皮模型，152 节点、1 skin、无动画 clip |
| `blue-rose-CBKbfkJM.glb` | 7,609,356 | GLB | 手持蓝玫瑰，60 节点、1 skin |
| `moonwing-Dg9LlZ-8.glb` | 2,650,860 | GLB | 月白小翼（守宫坐骑），21 节点、1 skin |
| `jade-dumpling-DoiR7NrL.glb` | 1,419,088 | GLB | 典藏滑板「玉露飛餃」 |
| `night-foley-BKa8I_26.wav` | 1,527,724 | WAV | 32 kHz/mono/23.87 s 拟音切片源（33 段） |
| `outfit-latin-wght-normal-Bc-8i84L.woff2` | 32,292 | WOFF2 | Outfit Variable 拉丁基本区 |
| `outfit-latin-ext-wght-normal-DdQaqQDo.woff2` | 14,808 | WOFF2 | Outfit Variable 拉丁扩展区 |
| `title-CVcMYkEd.png` | 1,686,990 | PNG | 首页 Logo 标题图（拆层动画底图） |
| `melody-portraits-Co7YSEYd.webp` | 116,614 | WebP | 玩家头像图集（顶栏/统计页裁切） |
| `decks-Dmr7tYh2.png` | 2,906,657 | PNG | 滑板贴图图集（4 块板面） |
| `deck-icons-CXhHO2YB.webp` | 109,498 | WebP | 滑板商店图标图集 |
| `jade-icon-hHxqk_mC.webp` | 10,898 | WebP | 典藏滑板商店图标 |
| `wing-icon-TDUlIP3o.webp` | 14,052 | WebP | 守宫/飞行图标 |
| `treasures-Dtt02Rd7.webp` | 574,982 | WebP | 图鉴/奖励图标图集（币、磁铁、鞋、喷气、双倍、花、箱、奖杯等） |
| `hk-windows-2d95j4Kb.webp` | 1,885,574 | WebP | 街景楼宇窗格/招牌亮窗贴图 |
| `hk-transit-D58iSbyo.png` | 2,795,714 | PNG | 香港交通工具（电车/巴士/的士/列车）贴图图集 |
| `neighbours-DoDnNklN.png` | 2,220,439 | PNG | 街坊/路人立绘图集 |
| `street-cast-CjJ8Ov_R.png` | 2,094,891 | PNG | 街景人物/摊贩贴图图集 |
| `betta-DsOaQlMK.png` | 2,295,914 | PNG | 典藏滑板斗鱼伴游贴图（水写 shader） |
| `jiaozi-DSlwE_bg.png` | 954,678 | PNG | 饺子车长/结算角色贴图 |
| `journeys-B24yHBOw.png` | 3,381,160 | PNG | 环线票/明信片票面插画底图（庙街/维港两段） |
| `last-ferry-Ci455etS.webp` | 103,562 | WebP | 维港尾班渡轮镜头贴图 |
| `encore-expression-BdBNYOGn.webp` | 142,484 | WebP | 结算/安可表情贴图 |
| `melody-expression-BXhhCSv7.webp` | 514,002 | WebP | 大王（可可晚風）表情贴图 |
| `rose-expression-BgY3wbAt.webp` | 318,050 | WebP | 大王（藍調玫瑰）表情贴图 |

> 资产解码数据：`melody` / `blue-rose` / `moonwing` 的 GLB `generator` 分别包含 `Midnight Melody · 可可晚風 · tailored from cute_girl_3d_model.fbx`、`Midnight Melody · ... hand-held Blue Rose`、`Melody Studio`；`jade-dumpling` 为 `Melody Studio / sculpt, colour and articulation`。这些字符串是原始文件元数据，不代表本仓库拥有其版权。

## 9. 类地图（app 行号）

| 行号 | 类/函数 | 职责 |
| --- | --- | --- |
| 107–156 | 数学工具 + 常量 + `rt` | `clamp/lerp/damp/smoothstep`、LCG、区域/轨道/速度/障碍尺寸 |
| 157–467 | `Nn` | 路线生成器（图案、车辆、高架、坡道、奖励投放、runway） |
| 468–628 | 默认存档/`Bn`/`Qs`/`Un` | 存档 schema、价格、加载迁移、结算 `finish` |
| 628–1198 | `Li` | 玩法状态机、输入缓存、跳跃/翻滚/变道/喷气、物理碰撞、拾取、计分 |
| 1416–1528 | `Vn` | 自定义镜头/后期 Pass（深度、景深、抗锯齿、速度线、残影） |
| 1529–2164 | `Kn` | 拍照棚（柔光白底/实景、构图、`expose` 导出） |
| 2488–2731 | `u1` | 角色动作状态（挥手/献花/眨眼/重心/道具姿态参数） |
| 3454–3888 | `ea` | 手部/手指/道具挂点骨骼控制 |
| 3888–4087 | `Cr` | 角色骨骼绑定与姿态合成 |
| 4953–5591 | `J0` | 2D Canvas 招牌/贴图绘制辅助基类 |
| 5592–5769 | `nl` | 主角门面（两套 skin、蓝玫瑰、坐姿、滑板接触、视线/互动） |
| 5770–8838 | `rl` | 车长追逐与结算演出（大幅程序化姿态/表情/道具动作） |
| 8898–10268 | `m2` | 街景招牌/窗格实例化构建 |
| 10269–12098 | `B2` | 城市（道路/建筑/霓虹招牌/天桥/高架/轨道设施/跨街设施） |
| 12099–12584 | `Uo` | 街景实例网格缓冲构建器 |
| 12727–13357 | `vc` | 粒子池（脚步/落地/滑板/献花/庆祝/破板等） |
| 13358–13501 | `Pc` | 天气（雨滴、蒸汽、车灯与水洼反光） |
| 13502–14051 | `qc` | 街道人物/摊档立绘（`neighbours` / `street-cast`） |
| 14052–14248 | `Wc` | 维港/渡轮/尾班船镜头 |
| 14249–14504 | `Yc` | 烟花 shader 装饰（`給大王的煙花` 高空段 + `維港煙花` 冲线前 26 m 段） |
| 14505–14594 | `Kc` | 雨夜水面反射 RT（640×360） |
| 14595–14651 | `Xc` | 天穹 shader |
| 14781–15183 | `ih` | 飞行/滑行拖尾 Ribbon |
| 15184–15552 | `hh` | 洋紫荆/花灵粒子 |
| 15553–15853 | `uh` | 金币/道具/宝箱/字母对象池与动画 |
| 15854–15872 | `xh` | 玉露飛餃滑板 |
| 15873–16295 | `Na` | 月白小翼（守宫坐骑） |
| 16378–16667 | `Ch` | 装备管理（滑板/飞行器/鞍座/预览/试滑） |
| 16668–16801 | `Ih` | 车辆实例池（电车/巴士/的士/列车） |
| 16802–17268 | `Rh` | 渲染总控（场景、后期、相机、构图、动态分辨率） |
| 17270–17443 | `Et`/`$h` | 程序化采样合成 |
| 17444–17781 | `Fh`/`Nh` | 配乐音序器与撞车/结算尾声 |
| 17831–18063 | `Qh` | 拟音/环境声播放器 |
| 18064–18099 | `Gs` | 连续环境声（路面/滑板/风扇/磁场） |
| 18100–18578 | `Kh` | 音频图、UI 音效、事件 cue、混音与逐帧排程 |
| 18579–18646 | `Xh` | 音频门面（加载/解锁/状态） |
| 18647–18703 | `Jh` | FPS 统计与自动画质 |
| 18876–19429 | 界面模板/图标/票面函数 | `L3/Qa/Jo/C3/I3/R3/E3/q3/O3/D3/H3` 等 HTML 生成器、票面 canvas |
| 19430–19673 | `v3` | 游戏 HUD 与提示/播报/浮字 |
| 19674–19808 | Logo 拆层 | `title-*.png` 切层、霓虹窗、花瓣、金箔 |
| 19809–20185 | `M3` | 首页 Logo 视差/悬停/点击交互 |
| 20186–20768 | `W3` | UI 总控（页面栈、动作分发、拍照、弹窗、声音重试、FPS 显示） |
| 20770–20823 | 启动 | 单例装配、资源预热、固定步长主循环 |

## 10. 与源站的差异登记

| 项 | 源站 | 本工程 | 原因 |
| --- | --- | --- | --- |
| 首页 HTML | 含 `cdn-cgi/challenge-platform` 注入脚本（Cloudflare 运行时注入） | 删除该 `<script>` | 离线/本地无需 Cloudflare 挑战；不触及游戏逻辑 |
| 归属与索引 | 无 `replica-of`、无 `noindex` | 新增 `noindex,nofollow`、`replica-of`、`description` 三个 `<meta>` | 复刻默认私有与来源标注 |
| 静态服务 | Cloudflare | 本地 `server.mjs` | 仅做 MIME、缓存与目录穿越防护，不修改任何响应体 |
| 运行时逻辑/资源 | — | 与源站逐字节一致 | 保证 UI、音效、动作、数值与逻辑等价 |
