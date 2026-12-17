#!/usr/bin/env python3
"""Paint anime-style face textures for the 4 candidate characters.

The faces are drawn on a flat face-plane canvas (model units: x horizontal,
z vertical) and then projected onto the head ellipsoid's equirectangular
texture, matching the style of the original game's portraits (large glossy
eyes, soft blush, small nose/mouth, flush features instead of protruding
3D eyeballs).

Usage: python scripts/make-candidate-faces.py [--out tools/_tmp/candidates]
"""
import argparse
import math
import os
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BG = os.path.abspath(os.path.join(ROOT, "tools", "_tmp", "candidates"))

# head ellipsoid (must match scripts/build-candidate-characters.py)
CX, CY, CZ = 0.0, 0.0, 0.845
RX, RY, RZ = 0.185, 0.168, 0.170
# face plane canvas range (model units)
X0, X1 = -0.20, 0.20
Z0, Z1 = 0.65, 1.04
CW_FINAL, CH_FINAL = 1500, 1500
SS = 2  # supersampling


def hexc(h, a=255):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def lerp(a, b, t):
    return a + (b - a) * t


def lerp_col(c1, c2, t):
    return tuple(int(round(lerp(c1[i], c2[i], t))) for i in range(4))


class FaceCanvas:
    def __init__(self, skin_hex):
        self.W = CW_FINAL * SS
        self.H = CH_FINAL * SS
        self.img = Image.new("RGBA", (self.W, self.H), hexc(skin_hex))
        self.ppx_x = self.W / (X1 - X0)  # px per model unit (super-res)
        self.ppx_z = self.H / (Z1 - Z0)

    def px(self, x, z):
        return ((x - X0) / (X1 - X0) * self.W, (Z1 - z) / (Z1 - Z0) * self.H)

    def w(self, units):
        return units * (self.ppx_x + self.ppx_z) * 0.5

    def layer(self, rgb_alpha=(0, 0, 0, 0)):
        return Image.new("RGBA", (self.W, self.H), rgb_alpha)

    def comp(self, layer, blur=0.0):
        if blur > 0:
            layer = layer.filter(ImageFilter.GaussianBlur(blur))
        self.img = Image.alpha_composite(self.img, layer)


def ellipse_pts(fc, cx, cz, rx, rz, n=120, rot=0.0):
    pts = []
    cr, sr = math.cos(rot), math.sin(rot)
    for i in range(n):
        t = 2 * math.pi * i / n
        ex, ez = rx * math.cos(t), rz * math.sin(t)
        x = cx + ex * cr - ez * sr
        z = cz + ex * sr + ez * cr
        pts.append(fc.px(x, z))
    return pts


def draw_ellipse(fc, layer, cx, cz, rx, rz, fill, rot=0.0):
    ImageDraw.Draw(layer).polygon(ellipse_pts(fc, cx, cz, rx, rz, rot=rot), fill=fill)


def draw_soft_ellipse(fc, cx, cz, rx, rz, color, blur_units=0.012, rot=0.0):
    layer = fc.layer((color[0], color[1], color[2], 0))
    draw_ellipse(fc, layer, cx, cz, rx, rz, color, rot=rot)
    fc.comp(layer, blur=fc.w(blur_units))


def gradient_ellipse_on(target, fc, cx, cz, rx, rz, top_hex, bottom_hex):
    """Paint a vertical-gradient ellipse (alpha 255) onto an RGBA image."""
    cx_p, cy_p = fc.px(cx, cz)
    rxp = fc.w(rx + 0.004)
    ryp = fc.w(rz + 0.004)
    x0, y0 = int(max(0, cx_p - rxp)), int(max(0, cy_p - ryp))
    x1, y1 = int(min(fc.W, cx_p + rxp + 1)), int(min(fc.H, cy_p + ryp + 1))
    w, h = max(1, x1 - x0), max(1, y1 - y0)
    if w <= 1 or h <= 1:
        return
    top = np.array(hexc(top_hex)[:3], dtype=np.float32)
    bot = np.array(hexc(bottom_hex)[:3], dtype=np.float32)
    yy = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    arr = (top[None, None, :] * (1 - yy) + bot[None, None, :] * yy)
    arr = np.broadcast_to(arr, (h, w, 3)).astype(np.uint8)
    tile = Image.fromarray(arr, "RGB").convert("RGBA")
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    md.ellipse([cx_p - x0 - rxp_bg(rx), cy_p - y0 - rxp_bg(rz), cx_p - x0 + rxp_bg(rx), cy_p - y0 + rxp_bg(rz)], fill=255)
    tmp = Image.new("RGBA", target.size, (0, 0, 0, 0))
    tmp.paste(tile, (x0, y0), mask)
    target.alpha_composite(tmp)


def soft_on(target, fc, cx, cz, rx, rz, color, blur_units):
    layer = fc.layer((color[0], color[1], color[2], 0))
    draw_ellipse(fc, layer, cx, cz, rx, rz, color)
    layer = layer.filter(ImageFilter.GaussianBlur(fc.w(blur_units)))
    target.alpha_composite(layer)


def rxp_bg(r, fc_unused=None):
    return r * CW_FINAL * SS / (X1 - X0)


def ribbon(fc, layer, pts, widths, fill):
    """Draw a tapered smooth stroke through model-space points."""
    p = [np.array(fc.px(x, z), dtype=float) for x, z in pts]
    n = len(p)
    if isinstance(widths, (int, float)):
        widths = [widths] * n
    left, right = [], []
    for i in range(n):
        if i == 0:
            t = p[1] - p[0]
        elif i == n - 1:
            t = p[-1] - p[-2]
        else:
            t = p[i + 1] - p[i - 1]
        ln = np.linalg.norm(t) or 1.0
        t = t / ln
        nrm = np.array([-t[1], t[0]])
        wpx = fc.w(widths[i]) * 0.5
        left.append(tuple(p[i] + nrm * wpx))
        right.append(tuple(p[i] - nrm * wpx))
    ImageDraw.Draw(layer).polygon(left + list(reversed(right)), fill=fill)


def draw_line_model(fc, layer, pts, width_units, fill, blur_units=0.0):
    lay = fc.layer() if blur_units else layer
    pp = [fc.px(x, z) for x, z in pts]
    wpx = max(1, int(round(fc.w(width_units))))
    ImageDraw.Draw(lay).line(pp, fill=fill, width=wpx, joint="curve")
    for q in (pp[0], pp[-1]):
        r = wpx / 2
        ImageDraw.Draw(lay).ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=fill)
    if blur_units:
        fc.comp(lay, blur=fc.w(blur_units))


def draw_eye(fc, spec, sgn):
    ex, ez = spec["eye_x"] * sgn, spec["eye_z"]
    rx, rz = spec["eye_w"] * 0.5, spec["eye_h"] * 0.5
    lash = hexc(spec["lash"])
    # subtle eye socket shadow
    draw_soft_ellipse(fc, ex, ez + 0.006, rx * 1.22, rz * 1.15, hexc(spec["socket"], spec.get("socket_alpha", 26)), blur_units=0.010)
    # eyeshadow (optional)
    if spec.get("shadow"):
        sh = hexc(spec["shadow"], spec.get("shadow_alpha", 70))
        layer = fc.layer((sh[0], sh[1], sh[2], 0))
        draw_ellipse(fc, layer, ex, ez + rz * 0.55, rx * 1.25, rz * 0.55, sh)
        fc.comp(layer, blur=fc.w(0.010))
    # eye: sclera + tall iris clipped to the eye shape (no white "bullseye" ring)
    eye_layer = fc.layer()
    draw_ellipse(fc, eye_layer, ex, ez, rx, rz, hexc(spec["sclera"], 255))
    irx, irz = rx * 0.88, rz * 1.12
    iz = ez - 0.001
    gradient_ellipse_on(eye_layer, fc, ex, iz, irx, irz, spec["iris"][1], spec["iris"][2])
    # dark upper-lid depth and soft bright lower crescent inside iris
    soft_on(eye_layer, fc, ex, iz + irz * 0.54, irx * 0.94, irz * 0.36, hexc(spec["iris"][0], 140), 0.009)
    soft_on(eye_layer, fc, ex, iz - irz * 0.52, irx * 0.74, irz * 0.24, hexc(spec["iris"][2], 95), 0.006)
    # pupil
    prx, prz = rx * 0.34, rz * 0.40
    draw_ellipse(fc, eye_layer, ex, iz + 0.001, prx, prz, hexc(spec["pupil"]))
    soft_on(eye_layer, fc, ex, iz + 0.001, prx * 1.12, prz * 1.10, hexc(spec["pupil"], 110), 0.002)
    # lower iris accent ring (subtle)
    if spec.get("iris_accent"):
        soft_on(eye_layer, fc, ex, iz - irz * 0.62, irx * 0.52, irz * 0.14, hexc(spec["iris_accent"], 115), 0.003)
    # nightingale gold crescent inside iris
    if spec.get("iris_crescent"):
        pts = []
        for k in range(15):
            t = math.radians(205 + k * (200 / 14))
            pts.append((ex + math.cos(t) * irx * 0.50, iz + math.sin(t) * irz * 0.48 - 0.002))
        lay = fc.layer()
        draw_line_model(fc, lay, pts, 0.0036, hexc(spec["iris_crescent"], 235))
        eye_layer.alpha_composite(lay)
    # clip eye layer to the sclera ellipse, then composite
    mask = Image.new("L", (fc.W, fc.H), 0)
    ImageDraw.Draw(mask).polygon(ellipse_pts(fc, ex, ez, rx, rz), fill=255)
    eye_layer.putalpha(ImageChops.multiply(eye_layer.getchannel("A"), mask))
    fc.img = Image.alpha_composite(fc.img, eye_layer)

    # glossy highlights (on top, inside eye)
    hl = spec.get("highlight_scale", 1.0)
    hl_col = hexc("#ffffff")
    layer = fc.layer()
    draw_ellipse(fc, layer, ex - 0.0120 * hl, iz + 0.0135 * hl, 0.0098 * hl, 0.0122 * hl, hl_col)
    draw_ellipse(fc, layer, ex + 0.0115 * hl, iz - 0.0140 * hl, 0.0046 * hl, 0.0054 * hl, hl_col)
    if spec.get("star_highlight"):
        sx, sz = ex + 0.014, iz + 0.012
        for ang, ln in ((0, 0.010), (math.pi / 2, 0.010), (math.pi / 4, 0.006), (-math.pi / 4, 0.006)):
            draw_line_model(fc, layer, [(sx - math.cos(ang) * ln, sz - math.sin(ang) * ln), (sx + math.cos(ang) * ln, sz + math.sin(ang) * ln)], 0.0024, hl_col)
    if spec.get("moon_highlight"):
        draw_ellipse(fc, layer, ex + 0.015, iz + 0.012, 0.007, 0.007, hl_col)
        draw_ellipse(fc, layer, ex + 0.015 + 0.004, iz + 0.012 + 0.0015, 0.006, 0.006, hexc(spec["iris"][1], 255))
    fc.comp(layer)

    # upper lash: tapered thick arc + outer wing
    lw = spec.get("lash_w", 0.0075) * 1.05
    wing = spec.get("lash_wing", 0.012) * 0.85
    lift = spec.get("lash_lift", 0.018) * 0.85
    # upper eyelid arc: sits on the top of the eye, not wrapping down the sides
    ds = [-0.74 + 1.66 * i / 32 for i in range(33)]
    arc, widths = [], []
    for d in ds:
        q = math.sqrt(max(0.0, 1 - d * d))
        x = ex + sgn * d * rx * 0.96
        z = ez + rz * q * 0.975 + 0.002
        arc.append((x, z))
        widths.append(lw * (0.25 + 0.95 * (0.35 + 0.65 * q) * (0.70 + 0.35 * (d + 0.8) / 1.6)))
    layer = fc.layer()
    ribbon(fc, layer, arc, widths, lash)
    # outer wing flick
    outer_x = ex + sgn * rx * 0.94
    outer_z = ez + rz * 0.34
    wing_pts = [
        (outer_x - sgn * 0.004, outer_z + 0.003),
        (outer_x + sgn * wing * 0.55, outer_z + lift * 0.45),
        (outer_x + sgn * wing, outer_z + lift),
        (outer_x + sgn * wing * 0.30, outer_z + lift * 0.12),
    ]
    ribbon(fc, layer, wing_pts, [lw * 0.75, lw * 0.55, lw * 0.15, lw * 0.40], lash)
    fc.comp(layer)
    # lower lash line: soft thin outer part only
    if spec.get("lower_lash", True):
        pts = []
        for k in range(13):
            d = 0.28 + 0.64 * k / 12
            q = math.sqrt(max(0.0, 1 - d * d))
            pts.append((ex + sgn * d * rx * 0.95, ez - rz * q * 0.96))
        layer = fc.layer()
        ribbon(fc, layer, pts, [0.0014 + 0.0012 * math.sin(math.pi * k / 12) for k in range(13)], hexc(spec["lash"], 150))
        fc.comp(layer)

    # eyebrow
    bx, bz = spec["brow_x"] * sgn, spec["brow_z"]
    bw = spec.get("brow_w", 0.060)
    arch = spec.get("brow_arch", 0.010)
    slant = spec.get("brow_slant", 0.0)
    thick = spec.get("brow_thick", 0.0080)
    pts, ws = [], []
    for k in range(21):
        u = -1 + 2 * k / 20  # inner(-1) -> outer(+1)
        x = bx + sgn * u * bw * 0.5
        z = bz + arch * (1 - u * u) + slant * u
        pts.append((x, z))
        ws.append(thick * (0.35 + 0.75 * (1 - u * u) ** 0.5))
    layer = fc.layer()
    ribbon(fc, layer, pts, ws, hexc(spec["brow"]))
    fc.comp(layer)


def draw_common(fc, spec):
    # cheeks blush + tiny anime highlight strokes
    for sgn in (-1, 1):
        bx, bz = spec["blush_x"] * sgn, spec["blush_z"]
        draw_soft_ellipse(fc, bx, bz, 0.030, 0.016, hexc(spec["blush"], spec.get("blush_alpha", 155)), blur_units=0.010)
        layer = fc.layer((255, 255, 255, 0))
        for k in (-1, 0, 1):
            x0 = bx + k * 0.010 - 0.002
            pts = [(x0, bz - 0.005), (x0 + 0.0035, bz + 0.005)]
            draw_line_model(fc, layer, pts, 0.0018, hexc("#ffffff", 90))
        fc.comp(layer, blur=fc.w(0.001))
    # nose: tiny soft shadow + faint highlight
    draw_soft_ellipse(fc, 0.004, spec["nose_z"] - 0.006, 0.0075, 0.0034, hexc(spec["nose_col"], 95), blur_units=0.003)
    layer = fc.layer()
    draw_ellipse(fc, layer, 0.0, spec["nose_z"] + 0.003, 0.0032, 0.0024, hexc("#ffffff", 60))
    fc.comp(layer, blur=fc.w(0.001))


def draw_closed_smile(fc, spec):
    mz = spec["mouth_z"]
    mw = spec["mouth_w"]
    color = hexc(spec["mouth"])
    kind = spec.get("mouth_kind", "smile")
    pts, ws = [], []
    for k in range(25):
        u = -1 + 2 * k / 24
        x = u * mw * 0.5
        if kind == "smirk":
            z = mz - 0.010 * (1 - u * u) + 0.0085 * u
        elif kind == "gentle":
            z = mz - 0.009 * (1 - u * u)
        elif kind == "nightingale":
            z = mz - 0.010 * (1 - u * u) + 0.002 * u
        else:
            z = mz - 0.011 * (1 - u * u)
        pts.append((x, z))
        ws.append(spec.get("mouth_w_px", 0.0055) * (0.45 + 0.85 * (1 - u * u) ** 0.6))
    layer = fc.layer()
    ribbon(fc, layer, pts, ws, color)
    # small corner dots / upturn
    for u in (-1.0, 1.0):
        x = u * mw * 0.5
        z = pts[0][1] if u < 0 else pts[-1][1]
        draw_ellipse(fc, layer, x, z + 0.002, 0.0048, 0.0042, color)
    if kind == "nightingale":
        # subtle lower lip
        draw_ellipse(fc, layer, 0.0, mz - 0.019, mw * 0.33, 0.0068, hexc(spec["mouth"], 120))
        draw_soft_ellipse(fc, 0.0, mz - 0.020, mw * 0.20, 0.0028, hexc("#ffd9dc", 80), blur_units=0.002)
    fc.comp(layer)
    # tiny lower-lip shadow/highlight under smile
    draw_soft_ellipse(fc, 0.0, mz - 0.022, mw * 0.20, 0.003, hexc(spec["nose_col"], 80), blur_units=0.004)


def draw_open_smile(fc, spec):
    mz = spec["mouth_z"]
    mw = spec["mouth_w"]
    color = hexc(spec["mouth"])
    top, bot = [], []
    for k in range(41):
        u = -1 + 2 * k / 40
        x = u * mw * 0.5
        corner = 0.0075 * (u * u)
        zt = mz + corner - 0.0015 * (1 - u * u)
        zb = mz - 0.025 * max(0.0, 1 - u * u) ** 0.72 + corner
        top.append((x, zt))
        bot.append((x, zb))
    layer = fc.layer()
    d = ImageDraw.Draw(layer)
    poly = [fc.px(x, z) for x, z in top] + [fc.px(x, z) for x, z in reversed(bot)]
    d.polygon(poly, fill=color)
    # tongue clipped inside the lower mouth via mask
    m = Image.new("L", (fc.W, fc.H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    tlayer = fc.layer()
    draw_ellipse(fc, tlayer, 0.0, mz - 0.016, mw * 0.235, 0.0095, hexc(spec["tongue"]))
    tlayer.putalpha(Image.composite(tlayer.getchannel("A"), Image.new("L", (fc.W, fc.H), 0), m))
    layer = Image.alpha_composite(layer, tlayer)
    # soft upper smile edge
    ribbon(fc, layer, top, [0.0022 + 0.0010 * math.sin(math.pi * k / 40) for k in range(41)], hexc(spec["mouth"], 220))
    fc.comp(layer)


def draw_bandage(fc):
    cx, cz, rot = 0.132, 0.795, -0.20
    layer = fc.layer()
    draw_ellipse(fc, layer, cx, cz, 0.037, 0.0165, hexc("#c9906a"), rot=rot)
    draw_ellipse(fc, layer, cx, cz, 0.034, 0.0135, hexc("#f3cda8"), rot=rot)
    draw_ellipse(fc, layer, cx, cz, 0.016, 0.0135, hexc("#fae8d4"), rot=rot)
    for k in (-1, 1):
        dx = math.cos(rot) * (k * 0.022)
        dz = math.sin(rot) * (k * 0.022)
        draw_ellipse(fc, layer, cx + dx, cz + dz, 0.0028, 0.0028, hexc("#c08a63"), rot=rot)
        dx2 = math.cos(rot) * (k * 0.022) - math.sin(rot) * 0.006
        dz2 = math.sin(rot) * (k * 0.022) + math.cos(rot) * 0.006
        draw_ellipse(fc, layer, cx + dx2, cz + dz2, 0.0028, 0.0028, hexc("#c08a63"), rot=rot)
    fc.comp(layer)


def draw_star_mark(fc, cx, cz, r, col):
    layer = fc.layer()
    pts = []
    for i in range(10):
        ang = math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.45
        pts.append((cx + rr * math.cos(ang), cz + rr * math.sin(ang)))
    ImageDraw.Draw(layer).polygon([fc.px(x, z) for x, z in pts], fill=hexc(col, 230))
    fc.comp(layer)


def draw_crescent(fc, cx, cz, r, col, rot=0.0):
    layer = fc.layer()
    # crescent = outer circle minus offset inner circle
    m = Image.new("L", (fc.W, fc.H), 0)
    md = ImageDraw.Draw(m)
    cx_p, cy_p = fc.px(cx, cz)
    rp = fc.w(r)
    ox, oy = r * 0.38, r * 0.08
    md.ellipse([cx_p - rp, cy_p - rp, cx_p + rp, cy_p + rp], fill=255)
    # subtract offset circle
    ox_p, oy_p = fc.px(cx + ox * math.cos(rot), cz + ox * math.sin(rot))
    md.ellipse([ox_p - rp * 0.84, oy_p - rp * 0.84, ox_p + rp * 0.84, oy_p + rp * 0.84], fill=0)
    col_layer = Image.new("RGBA", (fc.W, fc.H), hexc(col, 235))
    fc.img = Image.composite(col_layer, fc.img, m)


def compose_face(spec, out_png):
    fc = FaceCanvas(spec["skin"])
    draw_common(fc, spec)
    for sgn in (-1, 1):
        draw_eye(fc, spec, sgn)
    if spec.get("open_mouth"):
        draw_open_smile(fc, spec)
    else:
        draw_closed_smile(fc, spec)
    # extras
    if spec.get("bandage"):
        draw_bandage(fc)
    if spec.get("crescent"):
        cx, cz, r, col = spec["crescent"]
        draw_crescent(fc, cx, cz, r, col)
    if spec.get("star_mark"):
        for cx, cz, r in spec["star_mark"]:
            draw_star_mark(fc, cx, cz, r, spec.get("star_mark_col", "#ffd86b"))
    if spec.get("freckles"):
        layer = fc.layer()
        for sgn in (-1, 1):
            for dx, dz, rr in ((0.094, 0.800, 0.0036), (0.104, 0.793, 0.0032), (0.115, 0.795, 0.0030), (0.101, 0.806, 0.0028)):
                draw_ellipse(fc, layer, sgn * dx, dz, rr, rr, hexc(spec["freckles"], 190))
        fc.comp(layer)
    if spec.get("beauty_mark"):
        bx, bz, rr = spec["beauty_mark"]
        layer = fc.layer()
        draw_ellipse(fc, layer, bx, bz, rr, rr, hexc(spec["beauty_mark_col"], 235))
        fc.comp(layer)

    # downsample face-plane canvas
    canvas = fc.img.convert("RGB").resize((CW_FINAL, CH_FINAL), Image.Resampling.LANCZOS)
    canvas_np = np.asarray(canvas)

    # project onto head equirectangular texture (2048x1024)
    W, H = 2048, 1024
    skin = np.array(hexc(spec["skin"])[:3], dtype=np.uint8)
    tex = np.empty((H, W, 3), dtype=np.uint8)
    tex[:, :] = skin
    u = (np.arange(W, dtype=np.float32) + 0.5) / W
    v = 1.0 - (np.arange(H, dtype=np.float32) + 0.5) / H  # Blender v (bottom-up)
    lon = (u - 0.5) * 2 * math.pi
    lat = (v - 0.5) * math.pi
    lat_g, lon_g = np.meshgrid(lat, lon, indexing="ij")  # (H, W)
    uz = np.sin(lat_g)
    coslat = np.cos(lat_g)
    ux = coslat * np.sin(lon_g)
    uy = -coslat * np.cos(lon_g)  # front is -Y
    x = ux * RX
    z = CZ + uz * RZ
    front = (uy < -0.02) & (x >= X0 + 0.001) & (x <= X1 - 0.001) & (z >= Z0 + 0.001) & (z <= Z1 - 0.001)
    fx = ((x - X0) / (X1 - X0) * (CW_FINAL - 1)).astype(np.int32)
    fy = ((Z1 - z) / (Z1 - Z0) * (CH_FINAL - 1)).astype(np.int32)
    fx = np.clip(fx, 0, CW_FINAL - 1)
    fy = np.clip(fy, 0, CH_FINAL - 1)
    sampled = canvas_np[fy, fx]
    # feather blend near front hemisphere edge to avoid a hard seam
    blend = np.clip((-uy - 0.02) / 0.12, 0.0, 1.0)[..., None]
    out = (sampled.astype(np.float32) * blend + skin.astype(np.float32) * (1 - blend)).astype(np.uint8)
    tex[front] = out[front]
    Image.fromarray(tex, "RGB").save(out_png)
    print("wrote", out_png, flush=True)


SPECS = {
    "redvan": {
        "skin": "#e6af82",
        "eye_x": 0.070, "eye_z": 0.850, "eye_w": 0.094, "eye_h": 0.102,
        "iris_w": 0.085, "iris_h": 0.094,
        "pupil_w": 0.032, "pupil_h": 0.044,
        "iris": ("#4a2206", "#6f350b", "#e09a38"),
        "iris_accent": "#ffe08a",
        "pupil": "#1b0e08",
        "sclera": "#f7efe7",
        "lash": "#2a1a15", "lash_w": 0.0076, "lash_wing": 0.010, "lash_lift": 0.012, "lower_lash": True,
        "brow": "#2b1b16", "brow_x": 0.070, "brow_z": 0.920, "brow_w": 0.054, "brow_arch": 0.004, "brow_slant": 0.004, "brow_thick": 0.0066,
        "socket": "#c58a68",
        "blush": "#f08f7a", "blush_alpha": 115, "blush_x": 0.118, "blush_z": 0.790,
        "nose_z": 0.812, "nose_col": "#c68b69",
        "mouth_z": 0.773, "mouth_w": 0.056, "mouth": "#8e4136", "mouth_kind": "smirk", "mouth_w_px": 0.0054,
        "bandage": True,
    },
    "moonwing": {
        "skin": "#f4cdb8",
        "eye_x": 0.070, "eye_z": 0.850, "eye_w": 0.096, "eye_h": 0.108,
        "iris_w": 0.086, "iris_h": 0.098,
        "pupil_w": 0.034, "pupil_h": 0.048,
        "iris": ("#1f3688", "#3a5ec2", "#7fb8ff"),
        "iris_accent": "#eaf7ff", "moon_highlight": True,
        "pupil": "#1b2456",
        "sclera": "#f8f1ea",
        "lash": "#3f3a5a", "lash_w": 0.0086, "lash_wing": 0.015, "lash_lift": 0.018, "lower_lash": True,
        "brow": "#6f84b6", "brow_x": 0.070, "brow_z": 0.923, "brow_w": 0.050, "brow_arch": 0.006, "brow_slant": 0.002, "brow_thick": 0.0052,
        "socket": "#d6a7a0",
        "shadow": "#a98bcd", "shadow_alpha": 50,
        "blush": "#ff9aa8", "blush_alpha": 115, "blush_x": 0.118, "blush_z": 0.790,
        "nose_z": 0.812, "nose_col": "#d9a898",
        "mouth_z": 0.772, "mouth_w": 0.054, "mouth": "#b45a66", "mouth_kind": "gentle", "mouth_w_px": 0.0052,
        "crescent": (0.0, 0.925, 0.014, "#ffd86b"),
    },
    "star": {
        "skin": "#f0c29c",
        "eye_x": 0.070, "eye_z": 0.850, "eye_w": 0.094, "eye_h": 0.106,
        "iris_w": 0.086, "iris_h": 0.098,
        "pupil_w": 0.032, "pupil_h": 0.044,
        "iris": ("#08485c", "#127594", "#42c6de"),
        "iris_accent": "#d9fbff", "star_highlight": True,
        "pupil": "#0d2436",
        "sclera": "#f7efe7",
        "lash": "#2b2648", "lash_w": 0.0072, "lash_wing": 0.009, "lash_lift": 0.010, "lower_lash": True,
        "brow": "#30356e", "brow_x": 0.070, "brow_z": 0.922, "brow_w": 0.050, "brow_arch": 0.006, "brow_slant": 0.0, "brow_thick": 0.0058,
        "socket": "#ca9c7e",
        "blush": "#ff9a8a", "blush_alpha": 125, "blush_x": 0.118, "blush_z": 0.790,
        "nose_z": 0.812, "nose_col": "#cf9a78",
        "open_mouth": True, "mouth_z": 0.770, "mouth_w": 0.052, "mouth": "#8f3a35", "tongue": "#f0918d",
        "freckles": "#c78960",
    },
    "nightingale": {
        "skin": "#eabba0",
        "eye_x": 0.070, "eye_z": 0.850, "eye_w": 0.093, "eye_h": 0.100,
        "iris_w": 0.084, "iris_h": 0.090,
        "pupil_w": 0.031, "pupil_h": 0.041,
        "iris": ("#281158", "#4f2aa0", "#9463e6"),
        "iris_accent": "#ffd15a", "iris_crescent": "#ffd15a",
        "pupil": "#180d28",
        "sclera": "#f8f0e8",
        "lash": "#1c1228", "lash_w": 0.0092, "lash_wing": 0.018, "lash_lift": 0.018, "lower_lash": True,
        "brow": "#2c1a42", "brow_x": 0.072, "brow_z": 0.922, "brow_w": 0.054, "brow_arch": 0.007, "brow_slant": 0.005, "brow_thick": 0.0060,
        "socket": "#b48476",
        "shadow": "#8e4a9a", "shadow_alpha": 78,
        "blush": "#e78fae", "blush_alpha": 95, "blush_x": 0.118, "blush_z": 0.790,
        "nose_z": 0.812, "nose_col": "#c59483",
        "mouth_z": 0.770, "mouth_w": 0.056, "mouth": "#c24478", "mouth_kind": "nightingale", "mouth_w_px": 0.0062,
        "beauty_mark": (0.104, 0.793, 0.0042), "beauty_mark_col": "#241631",
    },
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=BG)
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    for cid, spec in SPECS.items():
        compose_face(spec, os.path.join(args.out, f"face-{cid}.png"))


if __name__ == "__main__":
    main()
