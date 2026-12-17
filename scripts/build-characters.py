"""Builds palette-variant character GLBs and portraits for the v2 roster.

Inputs are the untouched golden GLBs in mirror/assets/. Outputs are written to
assets/char-*.glb and mod/assets/avatar-*.webp. No external services needed.
"""
from __future__ import annotations

import json
import os
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "mirror" / "assets"
OUT_ASSETS = ROOT / "assets"
OUT_MOD_ASSETS = ROOT / "mod" / "assets"
PREVIEW = ROOT / "analysis" / "char-previews"


def read_glb(path: Path):
    data = path.read_bytes()
    magic, version, total = struct.unpack("<4sII", data[:12])
    assert magic == b"glTF" and version == 2 and total == len(data)
    pos = 12
    js = None
    bin_chunk = b""
    while pos < len(data):
        length, ctype = struct.unpack("<I4s", data[pos : pos + 8])
        pos += 8
        chunk = data[pos : pos + length]
        pos += length
        if ctype == b"JSON":
            js = json.loads(chunk)
        elif ctype == b"BIN\x00":
            bin_chunk = chunk
    assert js is not None
    return js, bin_chunk


def write_glb(path: Path, js: dict, bin_chunk: bytes):
    js_bytes = json.dumps(js, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    js_bytes += b" " * ((4 - len(js_bytes) % 4) % 4)
    bin_pad = bin_chunk + b"\x00" * ((4 - len(bin_chunk) % 4) % 4)
    total = 12 + 8 + len(js_bytes) + 8 + len(bin_pad)
    out = bytearray()
    out += struct.pack("<4sII", b"glTF", 2, total)
    out += struct.pack("<I4s", len(js_bytes), b"JSON") + js_bytes
    out += struct.pack("<I4s", len(bin_pad), b"BIN\x00") + bin_pad
    path.write_bytes(bytes(out))


def replace_image(js: dict, bin_chunk: bytes, image_index: int, new_image: bytes) -> bytes:
    target_bv = js["images"][image_index]["bufferView"]
    views = js["bufferViews"]
    chunks = []
    offset = 0
    for i, bv in enumerate(views):
        if i == target_bv:
            raw = new_image
        else:
            start = bv.get("byteOffset", 0)
            raw = bin_chunk[start : start + bv["byteLength"]]
        pad = (4 - offset % 4) % 4
        if pad:
            chunks.append(b"\x00" * pad)
            offset += pad
        bv["byteOffset"] = offset
        bv["byteLength"] = len(raw)
        chunks.append(raw)
        offset += len(raw)
    js["buffers"][0]["byteLength"] = offset
    return b"".join(chunks)


def rgb_to_hsv_arr(rgb: np.ndarray) -> np.ndarray:
    return np.asarray(Image.fromarray(rgb, "RGB").convert("HSV"), dtype=np.float32)


def hsv_to_rgb_arr(hsv: np.ndarray) -> np.ndarray:
    hsv = np.clip(hsv, 0, 255).astype(np.uint8)
    im = Image.fromarray(hsv, "HSV").convert("RGB")
    return np.asarray(im, dtype=np.uint8)


def recolor(rgb: np.ndarray, kind: str) -> np.ndarray:
    hsv = rgb_to_hsv_arr(rgb)
    h = hsv[..., 0] / 255.0 * 360.0
    s = hsv[..., 1] / 255.0
    v = hsv[..., 2] / 255.0

    # Skin/face protection: warm, medium-saturated, bright pixels stay natural.
    skin = (
        (h >= 5) & (h <= 40) & (s >= 0.08) & (s <= 0.54) & (v >= 0.55)
    ).astype(np.float32)

    warm = ((h < 68) | (h > 328)).astype(np.float32)
    blue = ((h >= 160) & (h <= 270)).astype(np.float32)
    nh, ns, nv = h.copy(), s.copy(), v.copy()

    if kind == "moonwing":
        # Silver-moon palette: warm tones -> icy indigo/cyan, denim -> moon blue.
        nh = np.where(warm > 0, 202.0 + (h / 68.0) * 16.0, nh)
        nh = np.where(blue > 0, 192.0 + (h - 160.0) * 0.12, nh)
        ns = np.where(warm > 0, s * 0.82, ns)
        ns = np.where(blue > 0, s * 0.70, ns)
        nv = np.where(warm > 0, np.clip(v * 1.035 + 0.012, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.05, 0, 1), nv)
    elif kind == "wonton":
        # Crimson & gold palette: warm tones -> lacquer red, denim -> dark gold.
        nh = np.where(warm > 0, (346.0 + (h / 68.0) * 18.0) % 360.0, nh)
        nh = np.where(blue > 0, 38.0, nh)
        ns = np.where(warm > 0, np.clip(s * 1.08, 0, 1), ns)
        ns = np.where(blue > 0, s * 0.46, ns)
        nv = np.where(warm > 0, np.clip(v * 0.97, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 0.86, 0, 1), nv)
    elif kind == "chacha":
        # Matcha cream palette: warm tones -> matcha/cream green, denim -> teal.
        nh = np.where(warm > 0, 84.0 + (h / 68.0) * 22.0, nh)
        nh = np.where(blue > 0, 166.0 + (h - 160.0) * 0.10, nh)
        ns = np.where(warm > 0, s * 0.74, ns)
        ns = np.where(blue > 0, s * 0.78, ns)
        nv = np.where(warm > 0, np.clip(v * 1.04 + 0.008, 0, 1), nv)
    elif kind == "van":
        # Red minibus: bright warm tones -> golden-yellow (hat), dark warm tones -> crimson (coat/hair).
        w_hi = (warm > 0) & (v >= 0.56)
        w_lo = (warm > 0) & (v < 0.56)
        nh = np.where(w_hi, 43.0 + (h / 68.0) * 10.0, nh)
        nh = np.where(w_lo, 357.0, nh)
        nh = np.where(blue > 0, 352.0, nh)
        ns = np.where(w_hi, np.clip(s * 1.08, 0, 1), ns)
        ns = np.where(w_lo, np.clip(s * 1.06, 0, 1), ns)
        ns = np.where(blue > 0, np.clip(s * 1.02, 0, 1), ns)
        nv = np.where(w_hi, np.clip(v * 1.04 + 0.01, 0, 1), nv)
        nv = np.where(w_lo, np.clip(v * 0.95, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 0.93, 0, 1), nv)
    elif kind == "star":
        # Violet starry night + cyan highlights.
        nh = np.where(warm > 0, 266.0 + (h / 68.0) * 14.0, nh)
        nh = np.where(blue > 0, 188.0 + (h - 160.0) * 0.1, nh)
        ns = np.where(warm > 0, s * 0.96, ns)
        ns = np.where(blue > 0, s * 0.84, ns)
        nv = np.where(warm > 0, np.clip(v * 1.03 + 0.012, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.06, 0, 1), nv)
    elif kind == "eggtart":
        # Caramel pastry gold + teal denim.
        nh = np.where(warm > 0, 35.0 + (h / 68.0) * 9.0, nh)
        nh = np.where(blue > 0, 164.0 + (h - 160.0) * 0.08, nh)
        ns = np.where(warm > 0, np.clip(s * 0.94, 0, 1), ns)
        ns = np.where(blue > 0, s * 0.74, ns)
        nv = np.where(warm > 0, np.clip(v * 1.05 + 0.012, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.0, 0, 1), nv)
    elif kind == "dingding":
        # Tram teal / jade palette.
        nh = np.where(warm > 0, 170.0 + (h / 68.0) * 12.0, nh)
        nh = np.where(blue > 0, 192.0 + (h - 160.0) * 0.1, nh)
        ns = np.where(warm > 0, s * 0.88, ns)
        ns = np.where(blue > 0, s * 0.80, ns)
        nv = np.where(warm > 0, np.clip(v * 1.035 + 0.01, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.05, 0, 1), nv)
    elif kind == "tongsu":
        # Sweet tong sui: strawberry pink + purple.
        nh = np.where(warm > 0, 322.0 + (h / 68.0) * 14.0, nh)
        nh = np.where(blue > 0, 274.0 + (h - 160.0) * 0.12, nh)
        ns = np.where(warm > 0, np.clip(s * 0.92, 0, 1), ns)
        ns = np.where(blue > 0, s * 0.86, ns)
        nv = np.where(warm > 0, np.clip(v * 1.035 + 0.012, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.04, 0, 1), nv)
    elif kind == "nightingale":
        # Lime songbird + rose accents.
        nh = np.where(warm > 0, 94.0 + (h / 68.0) * 14.0, nh)
        nh = np.where(blue > 0, 318.0 + (h - 160.0) * 0.12, nh)
        ns = np.where(warm > 0, s * 0.84, ns)
        ns = np.where(blue > 0, s * 0.86, ns)
        nv = np.where(warm > 0, np.clip(v * 1.03 + 0.012, 0, 1), nv)
        nv = np.where(blue > 0, np.clip(v * 1.02, 0, 1), nv)
    else:
        raise ValueError(kind)

    # Face/skin: keep warm nature, only very slight unification.
    nh = np.where(skin > 0.5, h, nh)
    ns = np.where(skin > 0.5, s * 0.94, ns)
    nv = np.where(skin > 0.5, np.clip(v * 1.012, 0, 1), nv)

    out = np.stack(
        [
            (nh % 360.0) / 360.0 * 255.0,
            np.clip(ns, 0, 1) * 255.0,
            np.clip(nv, 0, 1) * 255.0,
        ],
        axis=-1,
    )
    return hsv_to_rgb_arr(out)


def recolor_rgba(im: Image.Image, kind: str) -> Image.Image:
    arr = np.asarray(im.convert("RGBA"))
    rgb = arr[..., :3]
    alpha = arr[..., 3:4]
    out = recolor(rgb, kind)
    return Image.fromarray(np.concatenate([out, alpha], axis=-1), "RGBA")


def build_character(name: str, src_glb: str, kind: str, expr_source: str, tex_size: int = 2048):
    js, bin_chunk = read_glb(SRC / src_glb)
    image_index = 0
    img_bv = js["bufferViews"][js["images"][image_index]["bufferView"]]
    start = img_bv.get("byteOffset", 0)
    raw = bin_chunk[start : start + img_bv["byteLength"]]
    from io import BytesIO

    tex = Image.open(BytesIO(raw)).convert("RGB")
    tex_small = tex.resize((tex_size, tex_size), Image.Resampling.LANCZOS)
    new_tex = recolor(np.asarray(tex_small), kind)
    buf = BytesIO()
    Image.fromarray(new_tex, "RGB").save(buf, format="JPEG", quality=88, optimize=True)
    jpg = buf.getvalue()
    new_bin = replace_image(js, bin_chunk, image_index, jpg)
    out_glb = OUT_ASSETS / f"char-{name}.glb"
    write_glb(out_glb, js, new_bin)

    # Preview sheet (texture crop + portrait recolored)
    PREVIEW.mkdir(parents=True, exist_ok=True)
    Image.fromarray(new_tex, "RGB").resize((720, 720), Image.Resampling.LANCZOS).save(
        PREVIEW / f"{name}-texture.jpg", quality=85
    )

    # Avatar from the 2-portrait sheet.
    sheet = Image.open(SRC / "melody-portraits-Co7YSEYd.webp").convert("RGBA")
    half = sheet.width // 2
    portrait = sheet.crop((half if expr_source == "rose" else 0, 0, (half if expr_source == "rose" else 0) + half, sheet.height))
    avatar = recolor_rgba(portrait, kind)
    OUT_MOD_ASSETS.mkdir(parents=True, exist_ok=True)
    avatar.resize((432, 432), Image.Resampling.LANCZOS).save(OUT_MOD_ASSETS / f"avatar-{name}.webp", "WEBP", quality=88)
    avatar.save(PREVIEW / f"{name}-avatar.png")
    print(f"built {out_glb.relative_to(ROOT)} ({out_glb.stat().st_size} bytes), avatar-{name}.webp")


def main():
    build_character("moonwing", "melody-B2SFoUNW.glb", "moonwing", "melody")
    build_character("wonton", "blue-rose-CBKbfkJM.glb", "wonton", "rose")
    build_character("chacha", "melody-B2SFoUNW.glb", "chacha", "melody")
    build_character("redvan", "blue-rose-CBKbfkJM.glb", "van", "rose", 1536)
    build_character("star", "melody-B2SFoUNW.glb", "star", "melody", 1536)
    build_character("eggtart", "blue-rose-CBKbfkJM.glb", "eggtart", "rose", 1536)
    build_character("dingding", "blue-rose-CBKbfkJM.glb", "dingding", "rose", 1536)
    build_character("tongsu", "melody-B2SFoUNW.glb", "tongsu", "melody", 1536)
    build_character("nightingale", "melody-B2SFoUNW.glb", "nightingale", "melody", 1536)
    sheet = Image.open(SRC / "melody-portraits-Co7YSEYd.webp").convert("RGBA")
    half = sheet.width // 2
    OUT_MOD_ASSETS.mkdir(parents=True, exist_ok=True)
    sheet.crop((half, 0, sheet.width, sheet.height)).resize((432, 432), Image.Resampling.LANCZOS).save(
        OUT_MOD_ASSETS / "avatar-melody.webp", "WEBP", quality=88
    )
    print("built mod/assets/avatar-melody.webp")
    print("done")


if __name__ == "__main__":
    main()
