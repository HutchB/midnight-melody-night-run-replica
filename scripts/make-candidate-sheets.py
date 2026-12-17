#!/usr/bin/env python3
"""Compose contact sheets and lineups from screenshots/candidates/*.png."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "screenshots", "candidates")
FONT_PATH = "C:/Windows/Fonts/msyh.ttc" if os.path.exists("C:/Windows/Fonts/msyh.ttc") else None


def font(sz):
    return ImageFont.truetype(FONT_PATH, sz) if FONT_PATH else ImageFont.load_default()


def load_cell(path, cell):
    im = Image.open(path).convert("RGB")
    arr = np.asarray(im).astype(np.int16)
    bg = arr[4, 4]
    mask = np.abs(arr - bg).sum(axis=2) > 38
    ys, xs = np.where(mask)
    if len(xs):
        x0, x1, y0, y1 = int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        side = min(720, max(260, max(x1 - x0, y1 - y0) * 1.30 + 28))
        l = max(0, min(720 - side, int(cx - side / 2)))
        t = max(0, min(720 - side, int(cy - side / 2)))
        im = im.crop((l, t, l + int(side), t + int(side)))
    return im.resize((cell, cell), Image.LANCZOS)


def label_box(d, x, y, text, size=20):
    w = max(112, 26 + int(d.textlength(text, font=font(size))))
    d.rounded_rectangle([x, y, x + w, y + 36], 10, fill=(20, 16, 34))


def per_char_sheet(cid, label):
    views = [("front", "正面"), ("three", "3/4 视角"), ("face", "脸部特写"), ("back", "背面")]
    cell, pad, hdr = 480, 12, 54
    W, H = cell * 2 + pad * 3, hdr + cell * 2 + pad * 3
    sheet = Image.new("RGB", (W, H), (20, 16, 34))
    d = ImageDraw.Draw(sheet)
    d.text((pad + 8, 12), f"{label}  ·  三视图 + 脸部特写", font=font(30), fill=(255, 235, 200))
    for i, (view, tag) in enumerate(views):
        im = load_cell(os.path.join(SRC, f"{cid}-{view}.png"), cell)
        x = pad + (i % 2) * (cell + pad)
        y = hdr + pad + (i // 2) * (cell + pad)
        sheet.paste(im, (x, y))
        label_box(d, x + 10, y + 10, tag, 20)
        d.text((x + 22, y + 15), tag, font=font(20), fill=(255, 240, 210))
    sheet.save(os.path.join(SRC, f"{cid}-sheet.png"))


def lineup(chars, title, subtitle, out_name, cols=2):
    cell, pad, hdr = (560 if cols == 3 else 600), 16, 92
    rows = (len(chars) + cols - 1) // cols
    W, H = cell * cols + pad * (cols + 1), hdr + (cell + pad) * rows + pad
    img = Image.new("RGB", (W, H), (20, 16, 34))
    d = ImageDraw.Draw(img)
    d.text((pad + 10, 16), title, font=font(36 if cols == 3 else 38), fill=(255, 235, 200))
    d.text((pad + 12, 64), subtitle, font=font(20), fill=(190, 180, 215))
    for i, (cid, label) in enumerate(chars):
        im = load_cell(os.path.join(SRC, f"{cid}-three.png"), cell)
        x = pad + (i % cols) * (cell + pad)
        y = hdr + pad + (i // cols) * (cell + pad)
        img.paste(im, (x, y))
        w = max(120, 30 + int(d.textlength(label, font=font(22))))
        d.rounded_rectangle([x + 14, y + 14, x + 14 + w, y + 54], 10, fill=(20, 16, 34))
        d.text((x + 26, y + 20), label, font=font(22), fill=(255, 240, 210))
    img.save(os.path.join(SRC, out_name))


def main():
    old_chars = [("redvan", "红Van"), ("moonwing", "月白"), ("star", "星仔"), ("nightingale", "夜莺")]
    ai_chars = [("doubao", "豆包"), ("dounailong", "豆奶"), ("whalegirl", "鲸鱼娘")]
    for cid, label in old_chars + ai_chars:
        per_char_sheet(cid, label)
    lineup(old_chars, "夜跑俱乐部 · 全新角色候选（4 选 N）", "红Van / 月白 / 星仔 / 夜莺 · 2D 手绘表情贴图优化版", "lineup.png")
    lineup(
        ai_chars,
        "豆包 × 豆奶 × DeepSeek 鲸鱼娘 · 按原始参考图重做的 3D 角色",
        "全新全身 3D 建模 · 151 骨骼身体动作 + 眨眼 / 眼神 / 说话 / 表情动画 · 已接入游戏",
        "lineup-ai.png",
        cols=3,
    )
    print("sheets + lineups written to", SRC)


if __name__ == "__main__":
    main()
