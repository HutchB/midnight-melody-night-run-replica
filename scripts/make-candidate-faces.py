#!/usr/bin/env python3
"""Paint anime-style face textures + 8-state facial-animation atlases.

The faces are drawn on a flat face-plane canvas (model units: x horizontal,
z vertical) and then projected onto the head ellipsoid's equirectangular
texture, matching the style of the original game's portraits (large glossy
eyes, soft blush, small nose/mouth, flush features instead of protruding
3D eyeballs).

Usage: python scripts/make-candidate-faces.py [--out tools/_tmp/candidates] [--only <id>]
Outputs: tools/_tmp/candidates/face-<id>.png (base paint embedded in GLB),
assets/face-<id>-<state>.png (8 runtime states for the custom riders) and
screenshots/candidates/<id>-expressions.png (state preview sheet).
"""
import argparse
import math
import os
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageFont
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


def draw_eye(fc, spec, sgn, eye_state="open", gaze=0.0):
    ex, ez = spec["eye_x"] * sgn, spec["eye_z"]
    rx, rz = spec["eye_w"] * 0.5, spec["eye_h"] * 0.5
    lash = hexc(spec["lash"])
    draw_soft_ellipse(fc, ex, ez + 0.006, rx * 1.24, rz * 1.16, hexc(spec["socket"], spec.get("socket_alpha", 26)), blur_units=0.010)
    if spec.get("shadow"):
        sh = hexc(spec["shadow"], spec.get("shadow_alpha", 70))
        layer = fc.layer((sh[0], sh[1], sh[2], 0))
        draw_ellipse(fc, layer, ex, ez + rz * 0.58, rx * 1.28, rz * 0.55, sh)
        fc.comp(layer, blur=fc.w(0.010))
    lw = spec.get("lash_w", 0.0085)
    wing = spec.get("lash_wing", 0.013)
    lift = spec.get("lash_lift", 0.015)

    if eye_state in ("closed", "happy"):
        draw_soft_ellipse(fc, ex, ez + 0.003, rx * 0.95, rz * 0.42, hexc(spec["socket"], 28), blur_units=0.008)
        pts, ws = [], []
        for k in range(29):
            u = -1.0 + 2.0 * k / 28
            x = ex + sgn * u * rx * 0.93
            if eye_state == "happy":
                z = ez + 0.003 + rz * 0.21 * (1 - u * u) ** 0.85
            else:
                z = ez - 0.001 - rz * 0.11 * (1 - u * u) ** 0.9
            pts.append((x, z))
            ws.append(lw * 1.03 * (0.38 + 0.80 * (1 - u * u) ** 0.55))
        layer = fc.layer()
        ribbon(fc, layer, pts, ws, lash)
        outer_x = ex + sgn * rx * 0.92
        outer_z = pts[-1][1]
        wing_pts = [
            (outer_x - sgn * 0.003, outer_z),
            (outer_x + sgn * wing * 0.50, outer_z + lift * 0.40),
            (outer_x + sgn * wing * 0.95, outer_z + lift * 0.95),
            (outer_x + sgn * wing * 0.30, outer_z + lift * 0.18),
        ]
        ribbon(fc, layer, wing_pts, [lw * 0.78, lw * 0.52, lw * 0.14, lw * 0.34], lash)
        # tiny lower lash flicks near the outer corner
        for k, (du, dz) in enumerate(((0.62, -0.32), (0.84, -0.18))):
            q = math.sqrt(max(0.0, 1 - du * du))
            p0 = (ex + sgn * du * rx * 0.95, ez - rz * q * 0.95 - 0.001)
            p1 = (p0[0] + sgn * 0.006, p0[1] - 0.0035)
            ribbon(fc, layer, [p0, p1], [0.0020, 0.0006], lash)
        fc.comp(layer)
        if eye_state == "happy":
            draw_soft_ellipse(fc, ex, ez - rz * 0.55, rx * 0.62, 0.004, hexc(spec["blush"], 55), blur_units=0.004)
        return

    eye_layer = fc.layer()
    draw_ellipse(fc, eye_layer, ex, ez, rx, rz, hexc(spec["sclera"], 255))
    dx = gaze * rx * 0.22
    ix, iz = ex + dx, ez - 0.001
    irx, irz = rx * 0.90, rz * 1.13
    gradient_ellipse_on(eye_layer, fc, ix, iz, irx, irz, spec["iris"][1], spec["iris"][2])
    soft_on(eye_layer, fc, ix, iz + irz * 0.54, irx * 0.97, irz * 0.38, hexc(spec["iris"][0], 160), 0.008)
    soft_on(eye_layer, fc, ix, iz - irz * 0.50, irx * 0.72, irz * 0.25, hexc(spec["iris"][2], 105), 0.006)
    prx, prz = rx * 0.33, rz * 0.39
    draw_ellipse(fc, eye_layer, ix, iz + 0.002, prx, prz, hexc(spec["pupil"]))
    soft_on(eye_layer, fc, ix, iz + 0.002, prx * 1.15, prz * 1.12, hexc(spec["pupil"], 115), 0.002)
    if spec.get("iris_accent"):
        soft_on(eye_layer, fc, ix, iz - irz * 0.64, irx * 0.55, irz * 0.15, hexc(spec["iris_accent"], 130), 0.003)
    if spec.get("iris_crescent"):
        pts = []
        for k in range(15):
            t = math.radians(205 + k * (200 / 14))
            pts.append((ix + math.cos(t) * irx * 0.50, iz + math.sin(t) * irz * 0.48 - 0.002))
        lay = fc.layer()
        draw_line_model(fc, lay, pts, 0.0036, hexc(spec["iris_crescent"], 235))
        eye_layer.alpha_composite(lay)
    # glossy highlights (on eye_layer so they shift with gaze and clip to the eye)
    hl = spec.get("highlight_scale", 1.0)
    hl_col = hexc("#ffffff")
    lay = fc.layer()
    draw_ellipse(fc, lay, ix - 0.0125 * hl, iz + 0.0145 * hl, 0.0105 * hl, 0.0132 * hl, hl_col)
    draw_ellipse(fc, lay, ix + 0.0118 * hl, iz - 0.0145 * hl, 0.0048 * hl, 0.0056 * hl, hl_col)
    draw_ellipse(fc, lay, ix + 0.0145 * hl, iz + 0.0115 * hl, 0.0030 * hl, 0.0034 * hl, hl_col)
    if spec.get("star_highlight"):
        sx, sz = ix + 0.014, iz + 0.012
        for ang, ln in ((0, 0.010), (math.pi / 2, 0.010), (math.pi / 4, 0.006), (-math.pi / 4, 0.006)):
            draw_line_model(fc, lay, [(sx - math.cos(ang) * ln, sz - math.sin(ang) * ln), (sx + math.cos(ang) * ln, sz + math.sin(ang) * ln)], 0.0024, hl_col)
    if spec.get("moon_highlight"):
        draw_ellipse(fc, lay, ix + 0.015, iz + 0.012, 0.007, 0.007, hl_col)
        draw_ellipse(fc, lay, ix + 0.015 + 0.004, iz + 0.012 + 0.0015, 0.006, 0.006, hexc(spec["iris"][1], 255))
    eye_layer.alpha_composite(lay)

    # clip to sclera (and to a lower eyelid boundary for half-blink)
    mask = Image.new("L", (fc.W, fc.H), 0)
    ImageDraw.Draw(mask).polygon(ellipse_pts(fc, ex, ez, rx, rz), fill=255)
    if eye_state == "half":
        lid_pts = []
        for k in range(21):
            u = -1.2 + 2.4 * k / 20
            z = ez + rz * 0.045 + 0.008 * (1 - min(1.0, abs(u)) ** 2)
            lid_pts.append(fc.px(ex + u * rx, z))
        top_y = fc.px(ex, ez + rz * 2.2)[1]
        ImageDraw.Draw(mask).polygon([(lid_pts[0][0], top_y), (lid_pts[-1][0], top_y)] + list(reversed(lid_pts)), fill=0)
    eye_layer.putalpha(ImageChops.multiply(eye_layer.getchannel("A"), mask))
    fc.img = Image.alpha_composite(fc.img, eye_layer)

    layer = fc.layer()
    if eye_state == "half":
        arc, widths = [], []
        for k in range(25):
            u = -1.0 + 2.0 * k / 24
            x = ex + sgn * u * rx * 1.0
            z = ez + rz * 0.045 + 0.008 * (1 - u * u) + 0.003
            arc.append((x, z))
            widths.append(lw * (0.42 + 0.78 * (1 - u * u) ** 0.5))
        ribbon(fc, layer, arc, widths, lash)
        outer_x = ex + sgn * rx * 0.96
        outer_z = ez + rz * 0.045 + 0.003
    else:
        ds = [-0.78 + 1.72 * i / 32 for i in range(33)]
        arc, widths = [], []
        for d in ds:
            q = math.sqrt(max(0.0, 1 - d * d))
            x = ex + sgn * d * rx * 0.97
            z = ez + rz * q * 0.985 + 0.003
            arc.append((x, z))
            widths.append(lw * (0.24 + 1.0 * (0.35 + 0.65 * q) * (0.72 + 0.33 * (d + 0.8) / 1.6)))
        ribbon(fc, layer, arc, widths, lash)
        outer_x = ex + sgn * rx * 0.96
        outer_z = ez + rz * 0.36
    wing_pts = [
        (outer_x - sgn * 0.004, outer_z + 0.002),
        (outer_x + sgn * wing * 0.52, outer_z + lift * 0.42),
        (outer_x + sgn * wing, outer_z + lift),
        (outer_x + sgn * wing * 0.30, outer_z + lift * 0.12),
    ]
    ribbon(fc, layer, wing_pts, [lw * 0.78, lw * 0.52, lw * 0.14, lw * 0.36], lash)
    # two little outer lashes
    for kk, (uu, dz) in enumerate(((0.78, 0.55), (0.55, 0.78))):
        q = math.sqrt(max(0.0, 1 - uu * uu))
        p0 = (ex + sgn * uu * rx * 0.95, ez + rz * q * 0.985 + 0.002)
        p1 = (p0[0] + sgn * 0.0055, p0[1] + 0.0045 + kk * 0.001)
        ribbon(fc, layer, [p0, p1], [0.0020, 0.0006], lash)
    fc.comp(layer)

    if spec.get("crease", True):
        lay = fc.layer()
        cpts, cws = [], []
        for k in range(17):
            u = -0.62 + 1.24 * k / 16
            q = math.sqrt(max(0.0, 1 - u * u))
            cpts.append((ex + sgn * u * rx * 0.88, ez + rz * 1.17 + rz * 0.035 * q))
            cws.append(0.0015 * (0.4 + 0.6 * (1 - u * u) ** 0.5))
        ribbon(fc, lay, cpts, cws, hexc(spec["lash"], 70))
        fc.comp(lay)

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
        ws.append(thick * (0.32 + 0.80 * (1 - u * u) ** 0.5))
    layer = fc.layer()
    ribbon(fc, layer, pts, ws, hexc(spec["brow"]))
    fc.comp(layer)


def draw_common(fc, spec, state=None):
    state = state or {}
    boost = 1.28 if (state.get("eye") == "happy" or state.get("mouth") == "happy") else 1.0
    # cheeks blush + tiny anime highlight strokes
    for sgn in (-1, 1):
        bx, bz = spec["blush_x"] * sgn, spec["blush_z"]
        alpha = min(255, int(spec.get("blush_alpha", 155) * boost))
        draw_soft_ellipse(fc, bx, bz, 0.031, 0.017, hexc(spec["blush"], alpha), blur_units=0.010)
        layer = fc.layer((255, 255, 255, 0))
        for k in (-1, 0, 1):
            x0 = bx + k * 0.010 - 0.002
            pts = [(x0, bz - 0.005), (x0 + 0.0035, bz + 0.005)]
            draw_line_model(fc, layer, pts, 0.0018, hexc("#ffffff", 105))
        fc.comp(layer, blur=fc.w(0.001))
    # nose: tiny soft shadow + faint highlight
    draw_soft_ellipse(fc, 0.004, spec["nose_z"] - 0.006, 0.0070, 0.0032, hexc(spec["nose_col"], 90), blur_units=0.003)
    layer = fc.layer()
    draw_ellipse(fc, layer, 0.0, spec["nose_z"] + 0.003, 0.0032, 0.0024, hexc("#ffffff", 70))
    fc.comp(layer, blur=fc.w(0.001))


def draw_closed_smile(fc, spec):
    mz = spec["mouth_z"]
    mw = spec["mouth_w"]
    color = hexc(spec["mouth"])
    kind = spec.get("mouth_kind", "smile")
    if spec.get("lip_fill"):
        lf = hexc(spec["lip_fill"])
        layer = fc.layer((lf[0], lf[1], lf[2], 0))
        draw_ellipse(fc, layer, 0.0, mz - 0.0045, mw * 0.40, 0.0105, hexc(spec["lip_fill"], 185))
        draw_ellipse(fc, layer, 0.0, mz + 0.0015, mw * 0.33, 0.0058, hexc(spec["lip_fill"], 130))
        layer = layer.filter(ImageFilter.GaussianBlur(fc.w(0.0014)))
        fc.img = Image.alpha_composite(fc.img, layer)
    pts, ws = [], []
    for k in range(25):
        u = -1 + 2 * k / 24
        x = u * mw * 0.5
        if kind == "smirk":
            z = mz - 0.009 * (1 - u * u) + 0.0080 * u
        elif kind == "gentle":
            z = mz - 0.0085 * (1 - u * u)
        elif kind == "nightingale":
            z = mz - 0.010 * (1 - u * u) + 0.002 * u
        else:
            z = mz - 0.011 * (1 - u * u)
        pts.append((x, z))
        ws.append(spec.get("mouth_w_px", 0.0050) * (0.42 + 0.85 * (1 - u * u) ** 0.6))
    layer = fc.layer()
    ribbon(fc, layer, pts, ws, color)
    for u in (-1.0, 1.0):
        x = u * mw * 0.5
        z = pts[0][1] if u < 0 else pts[-1][1]
        draw_ellipse(fc, layer, x, z + 0.002, 0.0046, 0.0040, color)
    if kind == "nightingale":
        draw_ellipse(fc, layer, 0.0, mz - 0.019, mw * 0.33, 0.0068, hexc(spec["mouth"], 120))
        draw_soft_ellipse(fc, 0.0, mz - 0.020, mw * 0.20, 0.0028, hexc("#ffd9dc", 80), blur_units=0.002)
    fc.comp(layer)
    draw_soft_ellipse(fc, 0.0, mz - 0.022, mw * 0.20, 0.003, hexc(spec["nose_col"], 80), blur_units=0.004)


def draw_open_smile(fc, spec, wmul=1.0, dmul=1.0):
    mz = spec["mouth_z"]
    mw = spec["mouth_w"] * wmul
    depth = spec.get("mouth_depth", 0.025) * dmul
    corner_k = spec.get("mouth_corner", 0.0075)
    color = hexc(spec["mouth"])
    top, bot = [], []
    for k in range(41):
        u = -1 + 2 * k / 40
        x = u * mw * 0.5
        corner = corner_k * (u * u)
        zt = mz + corner - 0.0016 * (1 - u * u)
        zb = mz - depth * max(0.0, 1 - u * u) ** 0.72 + corner
        top.append((x, zt))
        bot.append((x, zb))
    layer = fc.layer()
    d = ImageDraw.Draw(layer)
    poly = [fc.px(x, z) for x, z in top] + [fc.px(x, z) for x, z in reversed(bot)]
    d.polygon(poly, fill=color)
    m = Image.new("L", (fc.W, fc.H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    tlayer = fc.layer()
    # soft inner mouth shadow on top, tongue at the bottom
    draw_soft_ellipse(fc, 0.0, mz - depth * 0.10, mw * 0.38, depth * 0.42, hexc("#4c1718", 110), blur_units=0.004) if False else None
    draw_ellipse(fc, tlayer, 0.0, mz - depth * 0.66, mw * 0.255, depth * 0.40, hexc(spec.get("tongue", "#ee8d8a")))
    if spec.get("teeth"):
        draw_ellipse(fc, tlayer, 0.0, mz + 0.0006, mw * 0.30, depth * 0.19, hexc("#fffaf2", 238))
    tlayer.putalpha(Image.composite(tlayer.getchannel("A"), Image.new("L", (fc.W, fc.H), 0), m))
    layer = Image.alpha_composite(layer, tlayer)
    # upper lip curve + soft lower lip shading
    draw_soft_ellipse(fc, 0.0, mz + 0.0015, mw * 0.42, 0.0020, hexc(spec["mouth"], 90), blur_units=0.002)
    ribbon(fc, layer, top, [0.0016 + 0.0010 * math.sin(math.pi * k / 40) for k in range(41)], hexc(spec["mouth"], 220))
    fc.comp(layer)
    if depth > 0.02:
        draw_soft_ellipse(fc, 0.0, mz - depth - 0.009, mw * 0.24, 0.0038, hexc(spec["nose_col"], 80), blur_units=0.004)


def draw_talk_mouth(fc, spec, scale):
    if scale < 0.75:
        draw_open_smile(fc, spec, wmul=0.62, dmul=0.66)
    else:
        draw_open_smile(fc, spec, wmul=0.88, dmul=1.02)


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


HEAD_CACHE = {}


def _head_grid(W=2048, H=1024):
    if (W, H) in HEAD_CACHE:
        return HEAD_CACHE[(W, H)]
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
    fx = np.clip(((x - X0) / (X1 - X0) * (CW_FINAL - 1)).astype(np.int32), 0, CW_FINAL - 1)
    fy = np.clip(((Z1 - z) / (Z1 - Z0) * (CH_FINAL - 1)).astype(np.int32), 0, CH_FINAL - 1)
    blend = np.clip((-uy - 0.02) / 0.12, 0.0, 1.0)[..., None].astype(np.float32)
    HEAD_CACHE[(W, H)] = (front, fx, fy, blend)
    return HEAD_CACHE[(W, H)]


def render_face(spec, state=None):
    """Render one facial state; returns (equirect 2048x1024 RGB, flat face canvas RGB)."""
    state = state or {}
    fc = FaceCanvas(spec["skin"])
    eye_state = state.get("eye", "open")
    gaze = state.get("gaze", 0.0)
    mouth_mode = state.get("mouth", "base")
    draw_common(fc, spec, state)
    for sgn in (-1, 1):
        draw_eye(fc, spec, sgn, eye_state=eye_state, gaze=gaze)
    if mouth_mode == "base":
        if spec.get("open_mouth"):
            draw_open_smile(fc, spec)
        else:
            draw_closed_smile(fc, spec)
    elif mouth_mode == "talk1":
        draw_talk_mouth(fc, spec, 0.6)
    elif mouth_mode == "talk2":
        draw_talk_mouth(fc, spec, 0.9)
    elif mouth_mode == "happy":
        draw_open_smile(fc, spec, wmul=1.06, dmul=1.14)
    if spec.get("bandage") and not state.get("hide_extras"):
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

    canvas = fc.img.convert("RGB").resize((CW_FINAL, CH_FINAL), Image.Resampling.LANCZOS)
    canvas_np = np.asarray(canvas)
    W, H = 2048, 1024
    skin = np.array(hexc(spec["skin"])[:3], dtype=np.uint8)
    tex = np.empty((H, W, 3), dtype=np.uint8)
    tex[:, :] = skin
    front, fx, fy, blend = _head_grid(W, H)
    sampled = canvas_np[fy, fx]
    out = (sampled.astype(np.float32) * blend + skin.astype(np.float32) * (1 - blend)).astype(np.uint8)
    tex[front] = out[front]
    return Image.fromarray(tex, "RGB"), canvas


def compose_face(spec, out_png, state=None):
    tex, _ = render_face(spec, state)
    tex.save(out_png)
    print("wrote", out_png, flush=True)


def make_expression_sheet(cid, states_flat, out_png):
    try:
        font_path = "C:/Windows/Fonts/msyh.ttc"
        f_small = ImageFont.truetype(font_path, 22)
        f_title = ImageFont.truetype(font_path, 30)
    except Exception:
        f_small = f_title = ImageFont.load_default()
    names = [("neutral", "睁眼 · 自然"), ("half", "眨眼 · 半闭"), ("closed", "眨眼 · 闭眼"), ("left", "眼神 · 看左"),
             ("right", "眼神 · 看右"), ("talk1", "说话 · 小张嘴"), ("talk2", "说话 · 大张嘴"), ("happy", "开心 · 笑眼")]
    cell = 360
    pad = 12
    hdr = 58
    W = cell * 4 + pad * 5
    H = hdr + (cell + 42) * 2 + pad * 3
    sheet = Image.new("RGB", (W, H), (20, 16, 34))
    d = ImageDraw.Draw(sheet)
    d.text((pad + 6, 12), f"{cid} · 脸部动画状态（眨眼 / 眼神 / 说话 / 开心）", font=f_title, fill=(255, 236, 200))
    for i, (name, label) in enumerate(names):
        im = states_flat[name]
        # crop central face area of the flat face canvas (x -0.19..0.19, z 0.65..1.04 already square-ish)
        im = im.resize((cell, cell), Image.Resampling.LANCZOS)
        x = pad + (i % 4) * (cell + pad)
        y = hdr + pad + (i // 4) * (cell + 42 + pad)
        sheet.paste(im, (x, y))
        d.text((x + 8, y + cell + 8), label, font=f_small, fill=(230, 224, 245))
    sheet.save(out_png)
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
    # ── 豆包娘 (Doubao) — official app-icon look: sleek side-parted brown bob,
    # warm brown eyes, coral lips, red knit scarf + charcoal sweater.
    "doubao": {
        "skin": "#f8d8c4",
        "eye_x": 0.068, "eye_z": 0.850, "eye_w": 0.091, "eye_h": 0.101,
        "iris_w": 0.088, "iris_h": 0.098,
        "pupil_w": 0.033, "pupil_h": 0.045,
        "iris": ("#2e160c", "#5a2e17", "#c1884f"),
        "iris_accent": "#ffe1b5",
        "pupil": "#1b0f0a",
        "sclera": "#fdf8f2",
        "lash": "#24150f", "lash_w": 0.0092, "lash_wing": 0.013, "lash_lift": 0.012, "lower_lash": True,
        "brow": "#3a2117", "brow_x": 0.071, "brow_z": 0.925, "brow_w": 0.050, "brow_arch": 0.004, "brow_slant": 0.002, "brow_thick": 0.0066,
        "socket": "#d9a48f",
        "blush": "#ff9fa0", "blush_alpha": 120, "blush_x": 0.116, "blush_z": 0.792,
        "nose_z": 0.814, "nose_col": "#d39a86",
        "mouth_z": 0.774, "mouth_w": 0.044, "mouth": "#b7564f", "mouth_kind": "gentle", "mouth_w_px": 0.0046,
        "lip_fill": "#e58a82",
    },
    # ── 豆奶 (DouNai = Doubao × Nailong) — yellow bean-dragon body, smooth bob,
    # big brown eyes, huge open laugh + bronze rice bowl.
    "dounailong": {
        "skin": "#f7cf49",
        "eye_x": 0.068, "eye_z": 0.850, "eye_w": 0.093, "eye_h": 0.106,
        "iris_w": 0.089, "iris_h": 0.101,
        "pupil_w": 0.034, "pupil_h": 0.046,
        "iris": ("#421b08", "#7a3b11", "#e3a541"),
        "iris_accent": "#fff1b8", "star_highlight": True,
        "pupil": "#1c0e06",
        "sclera": "#fff8e8",
        "lash": "#38200f", "lash_w": 0.0090, "lash_wing": 0.013, "lash_lift": 0.013, "lower_lash": True,
        "brow": "#4a2a15", "brow_x": 0.071, "brow_z": 0.926, "brow_w": 0.054, "brow_arch": 0.005, "brow_slant": 0.002, "brow_thick": 0.0072,
        "socket": "#e0aa32",
        "blush": "#ff7658", "blush_alpha": 165, "blush_x": 0.118, "blush_z": 0.788,
        "nose_z": 0.812, "nose_col": "#c58c1a",
        "open_mouth": True, "mouth_z": 0.767, "mouth_w": 0.060, "mouth": "#96352b", "tongue": "#f27c7c",
        "mouth_depth": 0.030, "mouth_corner": 0.011, "teeth": True,
    },
    # ── DeepSeek 鲸鱼娘 · 女仆版 — based on the community Q-version sheet:
    # deep blue → cyan gradient wavy hair, ahoge, whale-fin ears, white frilled
    # maid headdress + blue bows, big blue eyes, open smile.
    "whalegirl": {
        "skin": "#fbe3d6",
        "eye_x": 0.069, "eye_z": 0.850, "eye_w": 0.095, "eye_h": 0.109,
        "iris_w": 0.090, "iris_h": 0.101,
        "pupil_w": 0.033, "pupil_h": 0.045,
        "iris": ("#06225f", "#1a4fb6", "#66cbff"),
        "iris_accent": "#dff8ff",
        "pupil": "#0a1b45",
        "sclera": "#fbf8f4",
        "lash": "#121a3c", "lash_w": 0.0098, "lash_wing": 0.016, "lash_lift": 0.017, "lower_lash": True,
        "brow": "#2e4791", "brow_x": 0.070, "brow_z": 0.928, "brow_w": 0.048, "brow_arch": 0.004, "brow_slant": 0.001, "brow_thick": 0.0062,
        "socket": "#e3bcc0",
        "blush": "#ff9db2", "blush_alpha": 125, "blush_x": 0.118, "blush_z": 0.790,
        "nose_z": 0.814, "nose_col": "#d6a195",
        "open_mouth": True, "mouth_z": 0.772, "mouth_w": 0.054, "mouth": "#a8435c", "tongue": "#f0909f",
        "mouth_depth": 0.024, "mouth_corner": 0.009, "teeth": True,
    },
    # ── 鲸鱼娘·大肥鱼摸鱼版 (whale-hoodie slacker) — open happy mouth ───────
    "whalechibi": {
        "skin": "#f9dccf",
        "eye_x": 0.070, "eye_z": 0.850, "eye_w": 0.096, "eye_h": 0.108,
        "iris_w": 0.086, "iris_h": 0.098,
        "pupil_w": 0.033, "pupil_h": 0.045,
        "iris": ("#082666", "#1a4fae", "#63c9ff"),
        "iris_accent": "#e6f9ff", "star_highlight": True,
        "pupil": "#0c1e4a",
        "sclera": "#f8f6f2",
        "lash": "#1b2448", "lash_w": 0.0086, "lash_wing": 0.014, "lash_lift": 0.015, "lower_lash": True,
        "brow": "#3f5596", "brow_x": 0.070, "brow_z": 0.922, "brow_w": 0.048, "brow_arch": 0.006, "brow_slant": 0.0, "brow_thick": 0.0054,
        "socket": "#d8adb0",
        "shadow": "#86a0e8", "shadow_alpha": 45,
        "blush": "#ff9db0", "blush_alpha": 125, "blush_x": 0.116, "blush_z": 0.790,
        "nose_z": 0.812, "nose_col": "#d5a095",
        "open_mouth": True, "mouth_z": 0.770, "mouth_w": 0.050, "mouth": "#9e3c50", "tongue": "#f38d9e",
        "mouth_depth": 0.023, "mouth_corner": 0.008,
    },
}


STATES = [
    ("neutral", {}),
    ("half", {"eye": "half"}),
    ("closed", {"eye": "closed"}),
    ("left", {"gaze": -1.0}),
    ("right", {"gaze": 1.0}),
    ("talk1", {"mouth": "talk1"}),
    ("talk2", {"mouth": "talk2"}),
    ("happy", {"eye": "happy", "mouth": "happy"}),
]
RUNTIME_FACE_CHARS = ("doubao", "dounailong", "whalegirl")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=BG)
    ap.add_argument("--runtime-out", default=os.path.join(ROOT, "assets"))
    ap.add_argument("--sheets-out", default=os.path.join(ROOT, "screenshots", "candidates"))
    ap.add_argument("--only", default="")
    ap.add_argument("--skip-states", action="store_true")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    targets = [args.only] if args.only else list(SPECS.keys())
    for cid in targets:
        spec = SPECS[cid]
        if cid in RUNTIME_FACE_CHARS and not args.skip_states:
            tex, _ = render_face(spec, {})
            base_png = os.path.join(args.out, f"face-{cid}.png")
            tex.save(base_png)
            print("wrote", base_png, flush=True)
            flat_states = {}
            os.makedirs(args.runtime_out, exist_ok=True)
            for st_name, st in STATES:
                st_tex, st_canvas = render_face(spec, st)
                flat_states[st_name] = st_canvas
                rt = st_tex.resize((1024, 512), Image.Resampling.LANCZOS)
                rt.save(os.path.join(args.runtime_out, f"face-{cid}-{st_name}.png"), "PNG", optimize=True)
            os.makedirs(args.sheets_out, exist_ok=True)
            make_expression_sheet(cid, flat_states, os.path.join(args.sheets_out, f"{cid}-expressions.png"))
            print(f"wrote 8 face states + expressions sheet for {cid}", flush=True)
        else:
            compose_face(spec, os.path.join(args.out, f"face-{cid}.png"))


if __name__ == "__main__":
    main()
