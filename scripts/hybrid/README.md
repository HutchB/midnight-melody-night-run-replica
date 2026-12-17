# 混合雕塑级角色构建脚本（豆包 / 豆奶 / 鲸鱼娘）

这三个角色沿用原版「大王 Melody / 藍調玫瑰」的手雕资产管线（151/59 骨骼、`_FABRIC` 顶点属性、4096 手绘图集、`outfit.fit()` 表情着色器），再按市面参考图重建为 Q 版造型。

## 当前生效管线（第四轮）

```bash
# 1) 贴图：鲸鱼娘头+发蓝渐变图集 / 豆奶黄色图集 / 两张表情图（淡肤+蓝瞳+张嘴笑、黄肤+张嘴笑）
python scripts/hybrid/make_chibi_textures.py

# 2) 鲸鱼娘：原版雕刻头+长卷发 1.55×(restMap) + Q 版女仆裙身 + 鲸鳍耳/头箍/呆毛/鲸尾
blender -b --python scripts/hybrid/build_whalegirl_v2.py

# 3) 豆奶：原版雕刻脸 1.9×(restMap) + 光泽巧克力波波头 + 黄色豆龙圆身 + 铜碗白饭
blender -b --python scripts/hybrid/build_dounailong_v2.py
```

生成/更新：`assets/char-{doubao,dounailong,whalegirl}.glb`、`assets/expression-{dounailong,whalegirl}.webp`、`screenshots/candidates/<id>-v2-{front,three,back,face}.png`。

## 旧管线（第三轮，豆包仍在用）

```bash
python scripts/hybrid/recolor_whalegirl.py     # Melody 全身蓝化重绘（历史）
python scripts/hybrid/recolor_doubao.py       # BlueRose 黑衣红围巾重绘（豆包当前贴图）
blender -b --python scripts/hybrid/retexture_doubao.py
```

## 说明

- `prims_common.py`：从 `scripts/build-candidate-characters.py` 抽取的共享原语/材质/绑定/导出库。
- restMap：`content.js` 中 `def.restMap={scale,offset}` 必须与 Builder 内 `S/PIVOT/TARGET` 一致（Builder 控制台会打印），`mod/gameplay.js` 用它还原脸部 shader 的 rest 坐标。
- 中间产物在 `tools/_tmp/`（渐变 z 缓存 `melody-hair-z.npy`、图集 jpg、表情预览 png）。
