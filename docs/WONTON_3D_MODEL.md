# 丸仔（Wonton）全新 3D 角色建模记录（已归档）

> **2026-12-17 状态更新：已应用户要求恢复丸仔原来的角色模型。** 游戏运行时 `assets/char-wonton.glb` 已还原为「原骨架换色 + 8 个烘焙 3D 碗帽配件」（59 骨骼、`mmAccBase`、由 `scripts/add-accessories.py` 生成）的版本；`mod/content.js` 移除了 `custom/modelNote`，`mod/gameplay.js` 恢复 `hero.outfit.fit` 原版脸部/材质流程。本文、`scripts/build-new-character-blender.py` 与 `scripts/build-wonton-3d.mjs` 仅作为 Blender 全新建模实验归档保留，不再参与游戏运行（脚本输出已改到忽略目录，避免覆盖原版模型）。

> 目标：验证“设计、建模、绑定、接入、测试全部交给 agent 完成”的可行性。
> 结果：丸仔已从「原骨架换色 + 烘焙配件」升级为**从零建模的全新全身 3D 角色**：`assets/char-wonton.glb`
>（1.62 MB，27,991 顶点 / 29,984 面、30 个 PBR 材质 primitive、151 根原版骨骼）。

## 1. 设计（完全由 agent 设计）

人设延续游戏 Q 版搪胶公仔风格与港式夜跑主题：

- **身份**：鱼蛋铺少东「丸仔」，圆脸大眼、栗色蓬松短发、腮红、微笑。
- **服装**：红色开襟夹克（深红翻领、金色纽扣）+ 奶油色衬衫 + 胸口鱼蛋徽章 + 松石绿短裤（深色卷边）+ 白色长袜（红边）+ 红白厚底球鞋（白鞋头、金色条纹、鞋带）。
- **标志造型**：头顶蓝白瓷碗「鱼蛋碗帽」——碗里有汤、三颗鱼蛋、葱花和一双斜插的筷子（游戏背面俯视视角非常醒目）。
- **配色**：暖红 `#d63832` / 奶油白 `#fff0d4` / 松石绿 `#2d7f86` / 栗棕发色 / 瓷碗蓝白；与鱼蛋/暖橙角色主题一致。

预览图：

| 正面 | 3/4 视角 | 背面 | 侧面 | 脸部特写 |
| --- | --- | --- | --- | --- |
| ![front](../screenshots/wonton-3d/wonton-new-front.png) | ![three](../screenshots/wonton-3d/wonton-new-three.png) | ![back](../screenshots/wonton-3d/wonton-new-back.png) | ![side](../screenshots/wonton-3d/wonton-new-side.png) | ![face](../screenshots/wonton-3d/wonton-new-face.png) |

游戏内实拍（真实引擎、真实动画）：

| 主菜单 | 跑酷背面（鱼蛋碗帽俯视） | 悬浮滑板 / 护盾 |
| --- | --- | --- |
| ![menu](../screenshots/wonton-3d/wonton-game-menu.png) | ![run](../screenshots/wonton-3d/wonton-game-run.png) | ![board](../screenshots/wonton-3d/wonton-game-board.png) |

## 2. 技术方案（方案 A：Blender 程序化建模，零额度、零外部 3D 服务）

- **工具**：Blender 4.5.4 LTS（Windows x64 便携版，381.4 MB zip，解压到 `tools/_tmp/blender/`，不提交仓库），Cycles CPU 渲染预览图。
- **脚本**：`scripts/build-new-character-blender.py`
  1. 导入 `mirror/assets/melody-B2SFoUNW.glb`，只保留原版 `Melody` 骨架（151 根骨骼，命名/层级/静置姿态完全不变），删除原人体网格。
  2. 纯 Python 生成网格（UV 球、胶囊、圆柱、旋转体 lathe、圆环、曲线管、五角星等）：头、耳朵、分层眼睛（眼白/虹膜/瞳孔/高光/睫毛/眉毛/腮红/鼻子/微笑）、头发（发帽 + 刘海 + 侧发 + 后发 + 呆毛）、脖子、衬衫、夹克、翻领、纽扣、胸章、短裤、腿、袜、球鞋、手/手指、鱼蛋碗帽（旋转体碗 + 碗沿 + 汤 + 鱼蛋 + 葱花 + 筷子）。
  3. 每个部件按解剖位置绑定到对应原骨骼（`head` / `neck` / `chest` / `spine` / `pelvis` / `upper_r/l` / `elbow_r/l` / `palm_r/l` / `hip_r/l` / `knee_r/l` / `ankle_r/l`），顶点组权重 1.0，关节处用重叠球体衔接；合并成单一蒙皮网格并挂 Armature 修改器。
  4. 导出 GLB（`export_skins=True`、`export_def_bones=False` 保留全部 151 根骨骼、无动画、glTF Y-up、PBR 材质），可选渲染 5 个角度预览。
- **复现命令**（仓库根目录）：

```bash
# 1) 下载 Blender 便携版（只需一次，~381 MB）
curl -L -o tools/_tmp/blender.zip https://download.blender.org/release/Blender4.5/blender-4.5.4-windows-x64.zip
python -I -m zipfile -e tools/_tmp/blender.zip tools/_tmp/blender
# 2) 建模 + 导出 + 渲染预览（路径按本机调整）
tools/_tmp/blender/blender-4.5.4-windows-x64/blender.exe -b \
  --python scripts/build-new-character-blender.py -- \
  --out assets/char-wonton.glb --render screenshots/wonton-3d
```

## 3. 游戏接入

- `mod/content.js`：丸仔条目新增 `custom: true` 与 `modelNote`；`glb` 指向新的 `assets/char-wonton.glb`。
- `mod/gameplay.js` 的 `ensureRig(id)`：
  - 多材质 glTF 会被 Three.js 解析为 1 个 Group + 30 个 `SkinnedMesh` primitive。新模型不经过原版 `hero.outfit.fit()`（原版 face-shader 依赖 Melody 的 `_fabric` 属性与 UV 表情图），而是使用标准 PBR 材质直接渲染。
  - 原版 `Rig` 的脚底接触探针（`zr`）要求场景里存在名为 `MelodyOriginal` 的蒙皮网格；自定义分支按几何体包围盒最低点（鞋底所在的 primitive）排序，把该 `SkinnedMesh` 命名为 `MelodyOriginal`，其余保持不变。
  - 其余挂接（`scene.scale = HeroScale`、加入 `hero.root`、`new Rig(scene, hero.motion)`）与原版一致，因此跑、跳、翻滚、滑板、飞行、踉跄、撞车、坐姿等全部原有程序化动作直接复用。
- `mod/ui.js` / `mod/main.css`：角色面板顶部说明更新为「8 名换色角色 + 全新 Blender 建模的丸仔」，角色详情显示「全新 Blender 3D 建模（非换色）· 独立全身网格与 30 组 PBR 材质」徽标。
- `scripts/add-accessories.py`：跳过丸仔（碗帽与服装已是新网格的一部分）；其余 8 个角色继续使用换色 + 烘焙配件流程。
- `scripts/verify.mjs`：
  - `3D accessories (8 chars) : 8/8 characters (66 baked parts)`
  - `3D custom model (Blender): wonton OK (30 primitives, 151 bones, 30 materials, 27991 verts)`
- `tools/v21-qa.py`：
  - 「8 recolor characters carry baked 3D accessories」检查 8 名换色角色配件数量；
  - 「wonton is a from-scratch Blender 3D model (30 skinned primitives, rig intact)」检查丸仔为 30 个蒙皮 primitive 且 `MelodyOriginal` 为蒙皮网格。

## 4. 自测与验证

1. **Blender 渲染自检**：Cycles CPU 输出正面/3/4/背面/侧面/脸部特写 5 张（见上），修正了早期预览中球体平移/旋转顺序错误导致的刘海/眉毛飞散，以及碗帽过高、翻领过大、嘴巴形状等问题后定稿。
2. **GLB 结构校验**：`verify.mjs` 解析 GLB 头部确认 151 根骨骼、30 个 primitive、30 个材质、27,991 顶点、无动画；含 `pelvis/chest/head/upper_r/elbow_r/palm_r/hip_r/knee_r/ankle_r/toe_r` 等关键骨骼。
3. **游戏内真实渲染与动作**：
   - 切换角色后菜单实拍（`wonton-game-menu.png`）：模型按程序化待机/展示姿态站立，无穿模、无报错；
   - 开跑后背面实拍（`wonton-game-run.png`）：奔跑动画下头发、碗帽、鱼蛋、夹克、短裤、鞋子随骨骼正常联动；
   - 悬浮滑板实拍（`wonton-game-board.png`）：护盾与滑板姿态正常；
   - 浏览器控制台/页面错误 0。
4. **自动化**：
   - `npm run verify` 通过（含上述 3D 检查）；
   - `tools/v21-qa.py` 中角色加载与 3D 检查通过（「all 10 roster characters (11 rigs incl. 2 looks) load & bind」「8 recolor characters carry baked 3D accessories」「wonton is a from-scratch Blender 3D model」均 PASS）。
   - 说明：工作区同时存在另一条并行任务（PK 对战 / 云存档），其双浏览器上下文 QA 在本机软件 WebGL（SwiftShader）下偶发第二上下文启动超时，与 3D 模型无关；3D 功能的单页/游戏内验证与 `verify` 均不受影响。

## 5. 结论与后续

- **回答“可以吗？”**：可以。丸仔已证明「agent 自主设计 → 下载便携 Blender → 脚本从零建模 → 绑定原骨骼 → 接入游戏 → 渲染/游戏内/自动化自测」全流程可跑通，且**完全免费、无需任何外部额度或账号**。
- **当前边界**：丸仔是全新全身网格，但动作仍复用原版 151 根骨骼与程序化动画；脸部表情由静态网格表现（不接原版 Melody 的 `_fabric` 表情 shader）。若要眨眼/口型等表情，可后续把表情做成 morph target 或贴图。
- **继续扩展**：同一管线可继续制作红Van、星仔等其余角色；每个角色约需新增 1 组建模函数与材质配色，并跑一遍渲染 + QA。
