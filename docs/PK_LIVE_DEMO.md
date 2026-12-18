# PK 实时直播验证性测试与录屏说明

## 1. 验证目标
验证 2 人 PK 房间中「主播端真实跑酷 → WebRTC 实时音视频 → 观战端直播 → 弹幕互动」的完整链路，并产出可直接观看的双端并排录屏。

## 2. 测试方法
1. 启动隔离 SQLite 数据目录的本地服务器，两个独立浏览器上下文分别代表主播 A 与观战者 B。
2. 通过真实 UI 创建 2 人 PK 房、B 加入、A 开始 PK；A 进入实际跑酷并保持无敌，确保路线、角色动作、金币/障碍持续运行。
3. B 打开 PK 面板进入观战，等待 WebRTC P2P 建立，确认：
   - 主播端 `rtcStream` 同时含 video + audio track；
   - 观战端 `rtcRemoteStream` 同时收到 video + audio；
   - 观战 `<video>` 分辨率、`currentTime` 持续推进；
   - 打开直播声音后 `muted=false`。
4. B 通过真实输入框发送弹幕，检查：
   - B 的直播画面出现横向弹幕；
   - A 的跑酷顶部出现轻提示，且 `pointer-events:none`；
   - 弹幕显示期间 A 用键盘左右移动/跳跃不受影响。
5. B 进入全屏直播再退出，确认直播与弹幕继续；随后发送最后一条弹幕并记录双端最终状态。
6. 使用 Chrome DevTools `Page.startScreencast` 同时采集两端画面（不依赖 Playwright 缺失的录像 ffmpeg），在 Python 中按时间戳同步合成 1920×780、15fps 并排视频；从观战端 WebRTC 远端音频轨采集 PCM 转 WAV，与画面合成 AAC 音轨。

## 3. 复现
```bash
npm run demo:pk
```
产物：
- 录屏：`screenshots/v32/pk-live-demo.mp4`（1920×780 / 14.2 秒 / 约 19 MB，含双端画面 + 实测声音）
- 封面：`screenshots/v32/pk-live-demo-poster.jpg`
- 报告：`docs/v32-demo-report.json`（16 项检查）
- 过程截图：`screenshots/v32/01-host-danmaku.png`、`02-viewer-live.png`、`03-viewer-fullscreen.png`

## 4. 本次实测结果（GPU 模式）
- 直播高清模式：960×620 视口临时提升像素比到约 1.85MP，实际采集 1692×1093（1080p 级）。
- 主播端：1692×1093，约 58–60 fps，约 7.5–7.6 Mbps，音频约 120 kbps。
- 观战端：1692×1093、约 58–59 fps、约 7.5 Mbps，状态显示「音效同步」。
- 远端音频轨录制 PCM 非静音（mean -25.1 dB / max -2.5 dB），合成 MP4 含 H.264 + AAC。
- 弹幕双端显示正常，主播顶部层 `pointer-events:none`，角色持续跑动。
- 注意：无 GPU 的软件渲染环境（如 CI 的 SwiftShader）帧率会明显下降；本轮录屏使用 `--use-angle=d3d11` 硬件加速。
