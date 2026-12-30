# 本地运行与完整体验指南

> **结论：完整体验请在本地运行。** GitHub Pages 只是静态单机预览（没有后端 `/api`），在线排行榜、云端存档/恢复码、在线统计、PK 房间、随机匹配广播、WebRTC 实时观战/弹幕等完整功能，需要在本地启动项目自带的 Node 24 服务端（零第三方运行时依赖，一条 `npm start` 即可）。

仓库地址：<https://github.com/HutchB/midnight-melody-night-run-replica>

- GitHub Pages 静态预览：<https://hutchb.github.io/midnight-melody-night-run-replica/>（仅单机跑酷/角色/装备/主题/本地存档；接口请求 404 属正常）。
- 原 ZCode Sites 地址已关闭（404），不需要再访问或部署。

---

## 1. 环境要求

| 项目 | 要求 |
| --- | --- |
| Node.js | **Node 24+**（服务端使用内置 `node:sqlite`，Node 24 无需额外参数；Node 22.5–23 需 `--experimental-sqlite`，不推荐） |
| 浏览器 | 新版 Chrome / Edge / Safari / Firefox（支持 WebGL2、ES Module、WebRTC） |
| 系统 | Windows / macOS / Linux 均可 |
| 运行时依赖 | **不需要 `npm install`**（服务端零外部依赖；仓库已包含构建好的生产前端资源与资源文件） |
| 可选依赖 | 仅当修改 `mod/` 源码需要重新 `npm run build:secure` 时才需要 `npm install`（`esbuild` + `javascript-obfuscator`） |

检查 Node 版本：

```bash
node -v
# 应为 v24.x.x
```

---

## 2. 快速启动（完整体验）

```bash
git clone https://github.com/HutchB/midnight-melody-night-run-replica.git
cd midnight-melody-night-run-replica

# 不需要 npm install，直接启动：
npm start
```

终端出现 `霓虹夜跑 · Midnight Melody running at http://127.0.0.1:4173/` 后，用浏览器打开：

**<http://127.0.0.1:4173/>**

- `npm start` 的 `prestart` 会自动重建开发用桥接文件 `assets/index-Dee0T0XJ.v2.js`，然后启动 `server.mjs`。
- 首次启动会在 `data/` 下创建 SQLite 数据库 `midnight-melody.sqlite`（排行榜、玩家资料、云端存档、在线统计等），该目录已加入 `.gitignore`。
- 也可以直接 `node server.mjs`（跳过开发桥接重建；生产前端资源 `assets/app.<hash>.js` 已随仓库提供）。

自定义端口 / 监听地址：

```bash
PORT=8080 npm start
# 或让同一局域网内的手机/其他电脑访问：
HOST=0.0.0.0 PORT=4173 npm start
```

数据目录自定义：

```bash
MM_DATA_DIR=/path/to/mm-data npm start
# Windows PowerShell: $env:MM_DATA_DIR="D:\mm-data"; npm start
```

局域网访问时，用本机局域网 IP 打开 `http://<局域网IP>:4173/`（Windows 可能需要在防火墙放行 Node 端口；跨公网/复杂 NAT 环境如需稳定的 WebRTC，请放在 HTTPS 反向代理后并自行评估 TURN 中继）。

---

## 3. 本地可体验的完整功能

1. **单机跑酷**：原版 3 轨香港夜景跑酷、13 名可玩角色、10 块滑板、10 台飞行器、4 套主题、道具/彩蛋、难度轮回（1800m 档位与积分/星币倍率）、道具永久强化 Lv.1–Lv.10。
2. **本地与云端存档**：
   - 数据保存在 `data/midnight-melody.sqlite`，刷新/重启后保留。
   - 起名后生成「存档恢复码」，排行榜面板可下载/分享存档卡；清空浏览器或换设备时输入恢复码即可找回同一账号、存档与个人记录。
   - 断网/弱网下成绩进入待补交队列，恢复网络自动补交（v2.10）。
3. **全服排行榜与统计**：全服总榜/本周榜/我的记录/角色杯，实时在线人数/跑酷人数/今日数据。
4. **好友 PK（2–4 人）**：
   - 打开 PK → 选择 2 人或 4 人房 → 创建房间 → 复制邀请链接（`?pk=房间码`）或把房间码发给另一个浏览器/设备；
   - 同一路线种子竞速，2 人即可开跑；实时动作/进度同步；结束后结算排名，可继续观战。
5. **随机匹配广播（v2.9）**：
   - 两个在线玩家（两个浏览器窗口、无痕窗口或两台设备）都打开游戏；
   - A 点击「开始随机匹配」→ B 顶部收到带「接受 / 拒绝」按钮的广播通知；
   - 接受后直接进入 1v1 ready 房间；拒绝只对本人隐藏并在 A 的等待界面显示「已有 N 人拒绝」；
   - 重新打开页面会自动恢复所在 PK 房间；房间内可随时「离开房间 / 取消房间」，离开后恢复随机匹配。
6. **实时观战直播（v2.6–v2.11）**：
   - 观战端看到被观战者的真实游戏画面：优先 WebRTC 低延时视频（自动降级 JPEG 长轮询兜底），支持点击画面/按钮全屏、切换任意玩家、观战人数提示（被观战者 HUD 显示 `👁 观战 N` 并收到提示）；
   - v2.11 支持高清音视频直播与观战弹幕；局域网/同一网络下本地即可体验双端 PK、直播与弹幕。
7. **移动端体验**：`HOST=0.0.0.0 npm start` 后用手机浏览器访问局域网地址，支持触屏操作与移动端 HUD 防遮挡布局。

> 提示：两个玩家进行 PK / 随机匹配时，请用**两个不同的浏览器上下文/设备**（普通窗口 + 无痕窗口，或两台电脑/手机），因为它们各自需要独立的本地存档与 `playerId` 才能作为两个玩家同时在线。

---

## 4. 常用命令与自检

```bash
node scripts/verify.mjs      # 基线资产/黄金包/扩展模块/安全构建哈希与 SRI 校验（不需要 npm install）
npm start                    # 启动本地完整服务 http://127.0.0.1:4173/
npm run package:public       # 生成 dist/ 纯部署目录（index.html + 公开 assets + server.mjs）
```

如需运行完整自动化回归（需要额外安装 Python + Playwright + Chrome，仅开发者自测使用）：

```bash
npm run qa:prod
npm run qa:v29
npm run qa:v30
npm run qa:v31
npm run demo:pk
```

修改了 `mod/` 或 `mod/main.css` 后，需要先构建安全包：

```bash
npm install                  # 安装 esbuild / javascript-obfuscator 开发依赖
npm run build:secure         # 重新生成 assets/app.<hash>.js/.css 与 index.html SRI
node scripts/verify.mjs
```

---

## 5. 数据保存、备份与重置

- 数据库默认路径：`data/midnight-melody.sqlite`（SQLite，WAL 模式；同目录可能生成 `-wal`/`-shm` 文件）。
- 备份：停止服务后复制 `data/midnight-melody.sqlite` 即可；恢复时放回原位。
- 重置全部线上数据（排行榜/云存档/恢复码）：停止服务后删除 `data/` 目录（或其中的 `.sqlite*` 文件），重新 `npm start` 会自动重建。
- 浏览器本地 localStorage 只是缓存：服务器在线时以服务器数据为准；离线时用本地缓存/待补交队列。
- 仓库不包含任何 API Key；`.env`、`data/`、SQLite 文件、日志、临时目录均已写入 `.gitignore`。

---

## 6. 常见问题

- **`node:sqlite` 报错 / 无法打开数据库**：请升级到 Node **24+**，确认 `node -v`；不要用 Node 18/20。
- **页面空白或 `file://` 无法加载**：必须通过 HTTP 访问（`npm start` 后打开 `http://127.0.0.1:4173/`），不要直接双击 `index.html`。
- **端口被占用**：`PORT=8080 npm start`。
- **手机连不上局域网**：使用 `HOST=0.0.0.0 npm start`，确认手机与电脑同一 Wi-Fi，并在系统防火墙允许 Node 入站；访问 `http://<电脑局域网IP>:4173/`。
- **GitHub Pages 上在线功能不可用**：这是静态托管的预期行为（没有 `/api` 后端）；请按本文在本地运行，或将同一仓库部署到支持 Node 24 的服务器/容器（仓库附 `Dockerfile` 与 `render.yaml` 供可选部署）。
- **`npm run build:secure` 报缺少模块**：该命令需要开发依赖，先执行 `npm install`；只运行游戏不需要安装。
- **WebRTC 观战未直连**：会自动回退到 JPEG 长轮询画面流；跨公网复杂 NAT 如需稳定 P2P，需要部署 TURN 中继（当前仅使用公共 STUN）。

---

## 7. 版权与许可

本项目为**非官方学习复刻**。MIT 许可（`LICENSE`）仅覆盖本项目原创扩展代码与工具；`mirror/` 及原版游戏代码、角色、美术、音频、模型等素材版权归原作者所有，不包含在 MIT 许可内（详见 `NOTICE.md`）。请勿将原版素材用于商业用途或未授权公开部署；如权利人提出异议，请及时下线。
