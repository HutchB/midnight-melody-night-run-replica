#!/usr/bin/env python3
"""Paint the hybrid chibi textures: whale-girl head/hair atlas + portrait
expression maps (pale skin / yellow skin, vivid iris, open smiling mouth).

Inputs  : mirror/assets/melody-B2SFoUNW.glb, mirror/assets/melody-expression-*.webp
Outputs : tools/_tmp/melody-whale-hairbake.jpg   (whale head+hair atlas recolor)
          tools/_tmp/melody-dounai-recolor.jpg   (dounai yellow head atlas)
          assets/expression-whalegirl.webp       (pale skin, blue iris, open smile)
          assets/expression-dounailong.webp      (yellow skin, warm iris, open smile)

Run from the repo root:  python scripts/hybrid/make_chibi_textures.py
"""
import os
import sys
import json
import struct
import io

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from glb_io import load
from recolor_whalegirl import build_labels

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S = 2048


# ── generic colour helpers ───────────────────────────────────────────────────
def gradient_color(L, stops):
    out = np.zeros(L.shape + (3,), dtype=np.float32)
    xs = np.linspace(0, 1, 1)
    for i in range(len(stops) - 1):
        p0, c0 = stops[i]
        p1, c1 = stops[i + 1]
        w = np.clip((L - p0) / max(1e-5, p1 - p0), 0, 1)
        c0 = np.array(c0, dtype=np.float32)
        c1 = np.array(c1, dtype=np.float32)
        seg = ((L >= p0) & (L <= p1))[..., None]
        out = np.where(seg, c0 + (c1 - c0) * w[..., None], out)
    out = np.where((L < stops[0][0])[..., None], np.array(stops[0][1], dtype=np.float32), out)
    out = np.where((L > stops[-1][0])[..., None], np.array(stops[-1][1], dtype=np.float32), out)
    return out


def rgb_to_hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = a.max(-1)
    mn = a.min(-1)
    d = np.maximum(mx - mn, 1e-6)
    v = mx
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    h = np.zeros_like(mx)
    m = mx == r
    h[m] = (((g - b) / d)[m] % 6)
    m2 = (mx == g) & (~m)
    h[m2] = (((b - r) / d)[m2] + 2)
    m3 = (mx == b) & (~m) & (~m2)
    h[m3] = (((r - g) / d)[m3] + 4)
    return h / 6.0, s, v


def hsv_to_rgb(h, s, v):
    i = np.floor(h * 6).astype(int) % 6
    f = h * 6 - np.floor(h * 6)
    p = v * (1 - s)
    q = v * (1 - f * s)
    t = v * (1 - (1 - f) * s)
    out = np.zeros(h.shape + (3,), dtype=np.float32)
    for k, (r, g, b) in enumerate(((v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q))):
        m = i == k
        out[..., 0][m] = r[m]
        out[..., 1][m] = g[m]
        out[..., 2][m] = b[m]
    return out


# ── whale head+hair atlas (vertical blue gradient + pale skin) ───────────────
def bake_hair_zmap(S=2048):
    cache = os.path.join(ROOT, 'tools/_tmp/melody-hair-z.npy')
    if os.path.exists(cache):
        return np.load(cache)
    pos, fab, uv, dom, idx, tex = load(os.path.join(ROOT, 'mirror/assets/melody-B2SFoUNW.glb'))
    z = pos[:, 1]
    hairv = fab[:, 0] > 0.5
    hair_tris = idx[hairv[idx[:, 0]] & hairv[idx[:, 1]] & hairv[idx[:, 2]]]
    zbuf = np.full((S, S), np.nan, dtype=np.float32)
    uvpx = uv * S
    for t in hair_tris:
        a, b, c = uvpx[t]
        za, zb, zc = z[t]
        minx = max(0, int(np.floor(min(a[0], b[0], c[0]))))
        maxx = min(S - 1, int(np.ceil(max(a[0], b[0], c[0]))))
        miny = max(0, int(np.floor(min(a[1], b[1], c[1]))))
        maxy = min(S - 1, int(np.ceil(max(a[1], b[1], c[1]))))
        if maxx < minx or maxy < miny:
            continue
        den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(den) < 1e-9:
            continue
        X, Y = np.meshgrid(np.arange(minx, maxx + 1) + 0.5, np.arange(miny, maxy + 1) + 0.5)
        l1 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / den
        l2 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / den
        l3 = 1 - l1 - l2
        m = (l1 >= -0.02) & (l2 >= -0.02) & (l3 >= -0.02)
        if m.any():
            zz = l1 * za + l2 * zb + l3 * zc
            sub = zbuf[miny:maxy + 1, minx:maxx + 1]
            sub[m] = zz[m]
    np.save(cache, zbuf)
    return zbuf


def make_whale_atlas():
    names, lab, tex, _ = build_labels(os.path.join(ROOT, 'mirror/assets/melody-B2SFoUNW.glb'))
    zbuf = bake_hair_zmap()
    hi = names.index('hair') + 1
    si = names.index('skin') + 1
    hair = lab == hi
    skin = lab == si
    base = np.asarray(tex.resize((S, S), Image.Resampling.LANCZOS)).astype(np.float32) / 255.0
    L = 0.299 * base[..., 0] + 0.587 * base[..., 1] + 0.114 * base[..., 2]
    out = base.copy()
    zz = np.where(np.isnan(zbuf), 0.8, zbuf)
    u = np.clip((1.0 - zz) / (1.0 - 0.54), 0, 1)  # 0 crown → 1 tips
    stops = [
        (0.00, [0.085, 0.135, 0.38]),
        (0.28, [0.135, 0.26, 0.62]),
        (0.52, [0.22, 0.45, 0.83]),
        (0.75, [0.38, 0.68, 0.96]),
        (1.00, [0.58, 0.87, 1.00]),
    ]
    grad = gradient_color(u, stops)
    detail = np.clip(0.86 + 1.55 * (L - 0.249), 0.42, 1.42)[..., None]
    haircol = np.clip(grad * detail, 0, 1)
    hi_mask = np.clip((L - 0.42) / 0.25, 0, 1)[..., None]
    haircol = np.clip(haircol + hi_mask * np.array([0.14, 0.18, 0.22], dtype=np.float32), 0, 1)
    out = np.where(hair[..., None], haircol, out)
    # pale porcelain skin
    pale = np.array([1.0, 0.935, 0.895], dtype=np.float32)
    lum = np.clip(L[..., None] * 1.5, 0, 1.1)
    newskin = np.clip(pale * lum, 0, 1) * 0.82 + out * 0.18
    redness = np.clip((base[..., 0] - base[..., 1]) * 3.2, 0, 1)[..., None]
    newskin = newskin * (1 - 0.24 * redness) + np.array([1.0, 0.74, 0.70], dtype=np.float32) * lum * 0.24 * redness
    out = np.where(skin[..., None], newskin, out)
    res = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
    res.save(os.path.join(ROOT, 'tools/_tmp/melody-whale-hairbake.jpg'), quality=92)
    print('whale atlas written')


def make_dounai_atlas():
    names, lab, tex, _ = build_labels(os.path.join(ROOT, 'mirror/assets/melody-B2SFoUNW.glb'))
    skin = lab == (names.index('skin') + 1)
    glb = open(os.path.join(ROOT, 'mirror/assets/melody-B2SFoUNW.glb'), 'rb').read()
    jl = struct.unpack('<I', glb[12:16])[0]
    j = json.loads(glb[20:20 + jl])
    bin0 = 20 + jl + 8
    bv = j['bufferViews'][j['images'][0]['bufferView']]
    raw = glb[bin0 + bv.get('byteOffset', 0):bin0 + bv.get('byteOffset', 0) + bv['byteLength']]
    tex_img = Image.open(io.BytesIO(raw)).convert('RGB').resize((S, S), Image.Resampling.LANCZOS)
    t = np.asarray(tex_img).astype(np.float32) / 255.0
    h, s, v = rgb_to_hsv(t)
    cond = ((h > 0.004) & (h < 0.09) & (s > 0.08) & (s < 0.62) & (v > 0.34) & skin).astype(np.float32)
    cond = np.asarray(Image.fromarray((cond * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))).astype(np.float32) / 255.0
    nh = 0.118 + (v - 0.6) * 0.03
    ns = np.clip(s * 1.42 + 0.14, 0.30, 0.70)
    nv = np.clip(v * 1.02 + 0.01, 0, 1)
    yellow = hsv_to_rgb(nh, ns, nv)
    res = t * (1 - cond[..., None]) + yellow * cond[..., None]
    img = Image.fromarray((np.clip(res, 0, 1) * 255).astype(np.uint8))
    img.save(os.path.join(ROOT, 'tools/_tmp/melody-dounai-recolor.jpg'), quality=92)
    print('dounai atlas written')


# ── portrait expression maps ─────────────────────────────────────────────────
def _smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def skin_weight(a, hue_lo=0.004, hue_hi=0.085, sat_hi=0.40):
    h, s, v = rgb_to_hsv(a)
    w = _smooth(h, hue_lo, hue_lo + 0.02) * (1 - _smooth(h, hue_hi, hue_hi + 0.025))
    w *= 1 - _smooth(s, sat_hi, sat_hi + 0.16)
    w *= _smooth(v, 0.22, 0.42)
    redness = np.clip((a[..., 0] - a[..., 1]) * 3.0, 0, 1)
    w *= 1 - 0.9 * redness
    wimg = Image.fromarray((w * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))
    return np.asarray(wimg).astype(np.float32) / 255.0


def pale_skin(a):
    L = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    pale = np.array([1.0, 0.925, 0.885], dtype=np.float32)
    lum = np.clip(L * 1.3 + 0.16, 0.52, 1.06)[..., None]
    target = np.clip(pale * lum, 0, 1)
    blush = np.clip((a[..., 0] - a[..., 1]) * 2.4, 0, 1) * 0.10
    target += np.stack([blush * 1.0, blush * 0.80, blush * 0.78], axis=-1)
    w = skin_weight(a)[..., None]
    return a * (1 - w * 0.9) + target * (w * 0.9)


def yellow_skin(a):
    h, s, v = rgb_to_hsv(a)
    nh = 0.118 + (v - 0.6) * 0.03
    ns = np.clip(s * 1.42 + 0.14, 0.30, 0.70)
    nv = np.clip(v * 1.02 + 0.01, 0, 1)
    y = hsv_to_rgb(nh, ns, nv)
    w = skin_weight(a, hue_lo=0.006, hue_hi=0.09, sat_hi=0.52)[..., None]
    return a * (1 - w) + y * w


def blue_iris(a):
    H, W, _ = a.shape
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    mask = np.zeros((H, W), dtype=bool)
    for cx, cy, rx, ry in ((277, 445, 86, 84), (684, 445, 86, 84)):
        mask |= (((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) <= 1.0
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = a.max(-1)
    mn = a.min(-1)
    d = np.maximum(mx - mn, 1e-6)
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    v = mx
    h = np.zeros_like(mx)
    m = mx == r
    h[m] = (((g - b) / d)[m] % 6)
    m2 = (mx == g) & (~m)
    h[m2] = (((b - r) / d)[m2] + 2)
    m3 = (mx == b) & (~m) & (~m2)
    h[m3] = (((r - g) / d)[m3] + 4)
    h /= 6.0
    iris = mask & (h > 0.035) & (h < 0.15) & (s > 0.38) & (v > 0.14)
    L = 0.299 * r + 0.587 * g + 0.114 * b
    t = np.clip((L - 0.12) / 0.55, 0, 1)
    c0 = np.array([0.035, 0.085, 0.26])
    c1 = np.array([0.10, 0.30, 0.72])
    c2 = np.array([0.28, 0.66, 0.98])
    c3 = np.array([0.62, 0.92, 1.0])
    col = np.where((t < 0.4)[..., None], c0 + (c1 - c0) * (t / 0.4)[..., None],
          np.where((t < 0.75)[..., None], c1 + (c2 - c1) * ((t - 0.4) / 0.35)[..., None], c2 + (c3 - c2) * ((t - 0.75) / 0.25)[..., None]))
    out = a.copy()
    out[iris] = col[iris]
    return out


def paint_open_mouth(img, half_w=95, cx=480, top=640, depth=64, tongue=True, teeth=0):
    """Replace the painted closed smile with a cute open smiling mouth."""
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    yc = top + 10
    erase_top, erase_bot = top - 26, top + depth + 44
    x0, x1 = cx - half_w - 44, cx + half_w + 44
    H, W, _ = a.shape
    fill = a.copy()
    for x in range(max(0, x0), min(W, x1)):
        ca = a[max(0, erase_top - 8), x].copy()
        cb = a[min(H - 1, erase_bot + 8), x].copy()
        n = erase_bot + 10 - erase_top
        for y in range(max(0, erase_top), min(H, erase_bot + 10)):
            t = (y - erase_top) / n
            fill[y, x] = ca * (1 - t) + cb * t
    fill = Image.fromarray(fill.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.0))
    base = Image.fromarray(a.astype(np.uint8))
    mask = Image.new('L', base.size, 0)
    dm = ImageDraw.Draw(mask)
    dm.rounded_rectangle((x0, erase_top, x1, erase_bot + 10), radius=30, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(10))
    base = Image.composite(fill, base, mask)
    # draw mouth at 4x
    K = 4
    big = base.resize((base.width * K, base.height * K), Image.Resampling.LANCZOS)
    d = ImageDraw.Draw(big)
    cxk, yck, hwk, depk = cx * K, yc * K, half_w * K, depth * K

    def ytop(dxk):
        return yck - 8 * K + 20 * K * (1 - (abs(dxk) / hwk) ** 2)

    def ybot(dxk):
        t = max(0.0, 1.0 - (abs(dxk) / hwk) ** 2) ** 0.72
        return ytop(dxk) + depk * t + 4 * K

    poly = []
    for i in range(41):
        dxk = -hwk + 2 * hwk * i / 40
        poly.append((cxk + dxk, ytop(dxk)))
    for i in range(40, -1, -1):
        dxk = -hwk + 2 * hwk * i / 40
        poly.append((cxk + dxk, ybot(dxk)))
    d.polygon(poly, fill=(96, 30, 42))
    # inner top shadow
    poly_inner = [(x, y + 6 * K) for (x, y) in poly[:41]] + [(x, ybot(x - cxk) - 8 * K) for (x, y) in poly[41:][::-1]]
    d.polygon(poly_inner, fill=(78, 22, 32))
    if teeth:
        tp = []
        for i in range(41):
            dxk = -hwk + 2 * hwk * i / 40
            tp.append((cxk + dxk, ytop(dxk) + 3 * K))
        for i in range(40, -1, -1):
            dxk = -hwk + 2 * hwk * i / 40
            tp.append((cxk + dxk, ytop(dxk) + (4 + 5 * (1 - abs(dxk) / hwk) ** 0.5) * K))
        d.polygon(tp, fill=(252, 248, 246))
    if tongue:
        tcy = yck + depk * 0.98
        d.ellipse((cxk - hwk * 0.58, tcy - 16 * K, cxk + hwk * 0.58, tcy + 20 * K), fill=(224, 104, 116))
        d.ellipse((cxk - hwk * 0.34, tcy - 10 * K, cxk + hwk * 0.22, tcy + 8 * K), fill=(238, 138, 144))
    # crisp outline
    d.line(poly[:41], fill=(92, 28, 38), width=int(2.2 * K))
    for i in range(40):
        d.line((poly[41 + i], poly[42 + i]), fill=(92, 28, 38), width=int(2.2 * K))
    small = big.resize(base.size, Image.Resampling.LANCZOS)
    sm = np.asarray(small).astype(np.float32)
    # soft light under the lower lip
    for i in range(0, 41, 2):
        dx = -half_w + 2 * half_w * i / 40
        x = int(cx + dx)
        yb = int(ybot(dx * K) / K)
        for k in range(2, 6):
            if 0 <= yb + k < sm.shape[0]:
                sm[yb + k, x] = sm[yb + k, x] * 0.88 + np.array([255, 200, 196]) * 0.12
    return Image.fromarray(sm.astype(np.uint8))


def make_expression(mode):
    src = Image.open(os.path.join(ROOT, 'mirror/assets/melody-expression-BXhhCSv7.webp')).convert('RGB')
    a = np.asarray(src).astype(np.float32) / 255.0
    if mode == 'whale':
        a = pale_skin(a)
        a = blue_iris(a)
        img = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
        img = paint_open_mouth(img, half_w=80, top=646, depth=48, tongue=True, teeth=0)
        out = os.path.join(ROOT, 'assets/expression-whalegirl.webp')
    else:
        a = yellow_skin(a)
        img = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
        img = paint_open_mouth(img, half_w=98, top=636, depth=62, tongue=True, teeth=1)
        out = os.path.join(ROOT, 'assets/expression-dounailong.webp')
    img.save(out, quality=92, method=6)
    img.save(os.path.join(ROOT, f'tools/_tmp/expression-{mode}-preview.png'))
    print('expression written:', out)


if __name__ == '__main__':
    make_whale_atlas()
    make_dounai_atlas()
    make_expression('whale')
    make_expression('dounai')
