#!/usr/bin/env python3
"""Bake procedural 3D signature accessories into the 9 roster GLBs.

Each derived character GLB (assets/char-*.glb) is based on the original Melody
skinning; this script appends real 3D mesh parts (hats, halos, wings, backpacks)
as children of the existing skeleton bones (head / chest), so every animation
moves them naturally. No external 3D tools or downloads are required.

The script is idempotent: it records its baseline in glTF `extras.mmAccBase` and
removes any previously appended accessory nodes/accessors on re-run.

Usage: python scripts/add-accessories.py [--only <id>]
"""
import argparse
import copy
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
EXTRA_CHARS = ["moonwing", "wonton", "chacha", "redvan", "star", "eggtart", "dingding", "tongsu", "nightingale"]

# ── math helpers ────────────────────────────────────────────────────────────
def quat_xyz(rx, ry, rz):
    cx, sx = math.cos(rx / 2), math.sin(rx / 2)
    cy, sy = math.cos(ry / 2), math.sin(ry / 2)
    cz, sz = math.cos(rz / 2), math.sin(rz / 2)
    return [
        sx * cy * cz + cx * sy * sz,
        cx * sy * cz - sx * cy * sz,
        cx * cy * sz + sx * sy * cz,
        cx * cy * cz - sx * sy * sz,
    ]


def srgb_to_linear(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_lin(h):
    h = h.lstrip("#")
    return [srgb_to_linear(int(h[i : i + 2], 16)) for i in (0, 2, 4)]


# ── geometry primitives (indexed triangles, local Y-up, Z-forward) ──────────
def _pack(positions, normals, indices):
    return positions, normals, indices


def geom_box(dx, dy, dz):
    hx, hy, hz = dx / 2, dy / 2, dz / 2
    faces = [
        ((1, 0, 0), [(hx, -hy, hz), (hx, -hy, -hz), (hx, hy, -hz), (hx, hy, hz)]),
        ((-1, 0, 0), [(-hx, -hy, -hz), (-hx, -hy, hz), (-hx, hy, hz), (-hx, hy, -hz)]),
        ((0, 1, 0), [(-hx, hy, hz), (hx, hy, hz), (hx, hy, -hz), (-hx, hy, -hz)]),
        ((0, -1, 0), [(-hx, -hy, -hz), (hx, -hy, -hz), (hx, -hy, hz), (-hx, -hy, hz)]),
        ((0, 0, 1), [(-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz)]),
        ((0, 0, -1), [(hx, -hy, -hz), (-hx, -hy, -hz), (-hx, hy, -hz), (hx, hy, -hz)]),
    ]
    pos, nor, idx = [], [], []
    for n, quad in faces:
        base = len(pos)
        for p in quad:
            pos.append(p)
            nor.append(n)
        idx += [base, base + 1, base + 2, base, base + 2, base + 3]
    return _pack(pos, nor, idx)


def geom_cylinder(rt, rb, h, seg=24):
    rt = max(rt, 0.001)
    rb = max(rb, 0.001)
    pos, nor, idx = [], [], []
    hy = h / 2
    # side
    slope = (rb - rt) / h
    for i in range(seg + 1):
        a = 2 * math.pi * i / seg
        c, s = math.cos(a), math.sin(a)
        nl = 1.0 / math.sqrt(1 + slope * slope)
        pos.append((rt * c, hy, rt * s))
        nor.append((c * nl, slope * nl, s * nl))
        pos.append((rb * c, -hy, rb * s))
        nor.append((c * nl, slope * nl, s * nl))
    for i in range(seg):
        a = i * 2
        idx += [a, a + 1, a + 3, a, a + 3, a + 2]
    # top cap
    base = len(pos)
    pos.append((0, hy, 0))
    nor.append((0, 1, 0))
    for i in range(seg + 1):
        a = 2 * math.pi * i / seg
        pos.append((rt * math.cos(a), hy, rt * math.sin(a)))
        nor.append((0, 1, 0))
    for i in range(seg):
        idx += [base, base + 1 + i, base + 2 + i]
    # bottom cap
    base = len(pos)
    pos.append((0, -hy, 0))
    nor.append((0, -1, 0))
    for i in range(seg + 1):
        a = 2 * math.pi * i / seg
        pos.append((rb * math.cos(a), -hy, rb * math.sin(a)))
        nor.append((0, -1, 0))
    for i in range(seg):
        idx += [base, base + 2 + i, base + 1 + i]
    return _pack(pos, nor, idx)


def geom_sphere(r=1.0, seg=18, rings=12):
    pos, nor, idx = [], [], []
    for j in range(rings + 1):
        phi = math.pi * j / rings
        y = math.cos(phi)
        rr = math.sin(phi)
        for i in range(seg + 1):
            a = 2 * math.pi * i / seg
            x, z = rr * math.cos(a), rr * math.sin(a)
            pos.append((r * x, r * y, r * z))
            nor.append((x, y, z))
    for j in range(rings):
        for i in range(seg):
            a = j * (seg + 1) + i
            b = a + seg + 1
            idx += [a, b, a + 1, a + 1, b, b + 1]
    return _pack(pos, nor, idx)


def geom_torus(R, tube, seg_u=28, seg_v=10):
    pos, nor, idx = [], [], []
    for i in range(seg_u + 1):
        u = 2 * math.pi * i / seg_u
        cu, su = math.cos(u), math.sin(u)
        for j in range(seg_v + 1):
            v = 2 * math.pi * j / seg_v
            cv, sv = math.cos(v), math.sin(v)
            x = (R + tube * cv) * cu
            y = (R + tube * cv) * su
            z = tube * sv
            pos.append((x, y, z))
            nor.append((cv * cu, cv * su, sv))
    for i in range(seg_u):
        for j in range(seg_v):
            a = i * (seg_v + 1) + j
            b = a + seg_v + 1
            idx += [a, b, a + 1, a + 1, b, b + 1]
    return _pack(pos, nor, idx)


def geom_star(outer=0.09, inner=0.04, depth=0.024, points=5):
    pts = []
    for i in range(points * 2):
        ang = math.pi / 2 + math.pi * i / points
        r = outer if i % 2 == 0 else inner
        pts.append((r * math.cos(ang), r * math.sin(ang)))
    hz = depth / 2
    pos, nor, idx = [], [], []
    # front (+Z) and back (-Z) fans
    for zsign, nz in ((1, 1), (-1, -1)):
        center = len(pos)
        pos.append((0, 0, zsign * hz))
        nor.append((0, 0, nz))
        for x, y in pts:
            pos.append((x, y, zsign * hz))
            nor.append((0, 0, nz))
        n = len(pts)
        for i in range(n):
            a = center + 1 + i
            b = center + 1 + (i + 1) % n
            if nz > 0:
                idx += [center, a, b]
            else:
                idx += [center, b, a]
    # sides
    n = len(pts)
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        nx, ny = (y1 - y2), (x2 - x1)
        ln = math.hypot(nx, ny) or 1.0
        nx, ny = nx / ln, ny / ln
        base = len(pos)
        for z in (hz, -hz):
            pos.append((x1, y1, z))
            nor.append((nx, ny, 0))
            pos.append((x2, y2, z))
            nor.append((nx, ny, 0))
        # base+0 (x1,+z) base+1 (x2,+z) base+2 (x1,-z) base+3 (x2,-z)
        idx += [base, base + 2, base + 1, base + 1, base + 2, base + 3]
    return _pack(pos, nor, idx)


# ── glTF helpers ────────────────────────────────────────────────────────────
def read_glb(path):
    raw = path.read_bytes()
    magic, version, length = struct.unpack("<4sII", raw[:12])
    if magic != b"glTF" or version != 2:
        raise ValueError(f"not a GLB v2: {path}")
    off = 12
    jlen, jtype = struct.unpack("<II", raw[off : off + 8])
    if jtype != 0x4E4F534A:
        raise ValueError("first chunk is not JSON")
    j = json.loads(raw[off + 8 : off + 8 + jlen].decode("utf-8"))
    off += 8 + jlen
    blen, btype = struct.unpack("<II", raw[off : off + 8])
    if btype != 0x004E4942:
        raise ValueError("second chunk is not BIN")
    bin_data = bytearray(raw[off + 8 : off + 8 + blen])
    return j, bin_data


def write_glb(path, j, bin_data):
    j["buffers"][0]["byteLength"] = len(bin_data)
    jbytes = json.dumps(j, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    jbytes += b" " * ((4 - len(jbytes) % 4) % 4)
    bbytes = bytes(bin_data) + b"\x00" * ((4 - len(bin_data) % 4) % 4)
    total = 12 + 8 + len(jbytes) + 8 + len(bbytes)
    out = bytearray()
    out += struct.pack("<4sII", b"glTF", 2, total)
    out += struct.pack("<II", len(jbytes), 0x4E4F534A) + jbytes
    out += struct.pack("<II", len(bbytes), 0x004E4942) + bbytes
    path.write_bytes(out)


class Builder:
    def __init__(self, path):
        self.path = path
        self.j, self.bin = read_glb(path)
        j = self.j
        extras = j.setdefault("extras", {})
        base = extras.get("mmAccBase")
        if base:
            # strip previously appended accessories, restoring the clean base
            base_nodes = base["nodes"]
            for n in j["nodes"]:
                if "children" in n:
                    n["children"] = [c for c in n["children"] if c < base_nodes]
                    if not n["children"]:
                        del n["children"]
            for key, n in (("nodes", base_nodes), ("meshes", base["meshes"]), ("materials", base["materials"]),
                           ("accessors", base["accessors"]), ("bufferViews", base["bufferViews"])):
                del j[key][n:]
            del self.bin[base["binLength"] :]
        else:
            extras["mmAccBase"] = {
                "nodes": len(j["nodes"]),
                "meshes": len(j["meshes"]),
                "materials": len(j["materials"]),
                "accessors": len(j["accessors"]),
                "bufferViews": len(j["bufferViews"]),
                "binLength": len(self.bin),
            }
        self.mat_cache = {}
        self.bones = {n.get("name"): i for i, n in enumerate(j["nodes"]) if n.get("name") in ("head", "chest")}

    def _append_view(self, data, target):
        while len(self.bin) % 4:
            self.bin.append(0)
        off = len(self.bin)
        self.bin.extend(data)
        j = self.j
        j["bufferViews"].append({"buffer": 0, "byteOffset": off, "byteLength": len(data), "target": target})
        return len(j["bufferViews"]) - 1

    def _add_material(self, color, emissive=None, metallic=0.25, roughness=0.45, opacity=1.0):
        key = (color, emissive, metallic, roughness, opacity)
        if key in self.mat_cache:
            return self.mat_cache[key]
        c = hex_lin(color)
        mat = {
            "name": f"acc-{color[1:]}" + (f"-e{emissive[1:]}" if emissive else ""),
            "doubleSided": True,
            "pbrMetallicRoughness": {
                "baseColorFactor": [c[0], c[1], c[2], opacity],
                "metallicFactor": metallic,
                "roughnessFactor": roughness,
            },
        }
        if emissive:
            e = hex_lin(emissive)
            mat["emissiveFactor"] = [e[0], e[1], e[2]]
        if opacity < 1.0:
            mat["alphaMode"] = "BLEND"
        j = self.j
        j["materials"].append(mat)
        self.mat_cache[key] = len(j["materials"]) - 1
        return self.mat_cache[key]

    def add_part(self, char, part, bone, geom, color, pos=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1),
                 emissive=None, metallic=0.25, roughness=0.45, opacity=1.0):
        if bone not in self.bones:
            raise KeyError(f"missing bone {bone}")
        positions, normals, indices = geom
        j = self.j
        pbytes = b"".join(struct.pack("<3f", *p) for p in positions)
        nbytes = b"".join(struct.pack("<3f", *n) for n in normals)
        if len(positions) < 65536:
            ibytes = struct.pack(f"<{len(indices)}H", *indices)
            icomp = 5123
        else:
            ibytes = struct.pack(f"<{len(indices)}I", *indices)
            icomp = 5125
        pv = self._append_view(pbytes, 34962)
        nv = self._append_view(nbytes, 34962)
        iv = self._append_view(ibytes, 34963)
        j["accessors"].append({
            "bufferView": pv, "componentType": 5126, "count": len(positions), "type": "VEC3",
            "min": [min(p[k] for p in positions) for k in range(3)],
            "max": [max(p[k] for p in positions) for k in range(3)],
        })
        pa = len(j["accessors"]) - 1
        j["accessors"].append({"bufferView": nv, "componentType": 5126, "count": len(normals), "type": "VEC3"})
        na = len(j["accessors"]) - 1
        j["accessors"].append({"bufferView": iv, "componentType": icomp, "count": len(indices), "type": "SCALAR"})
        ia = len(j["accessors"]) - 1
        mat_idx = self._add_material(color, emissive, metallic, roughness, opacity)
        j["meshes"].append({
            "name": f"acc-{char}-{part}",
            "primitives": [{"attributes": {"POSITION": pa, "NORMAL": na}, "indices": ia, "material": mat_idx, "mode": 4}],
        })
        mesh_idx = len(j["meshes"]) - 1
        node = {
            "name": f"acc-{char}-{part}",
            "mesh": mesh_idx,
            "translation": list(pos),
            "rotation": quat_xyz(*rot),
            "scale": list(scale),
        }
        j["nodes"].append(node)
        nidx = len(j["nodes"]) - 1
        bone_idx = self.bones[bone]
        j["nodes"][bone_idx].setdefault("children", []).append(nidx)
        return nidx


# ── character accessory designs ─────────────────────────────────────────────
# NOTE: wonton is now a brand-new from-scratch full-body model built by
# scripts/build-new-character-blender.py (its bowl hat & outfit are part of the
# new mesh), so it is skipped here. The remaining 8 characters keep the
# recolor + baked accessory approach.
def build_moonwing(b):
    ic = "#bfeaff"
    ice = "#eefaff"
    gold = "#ffe38a"
    # halo ring behind / above head
    b.add_part("moonwing", "halo", "head", geom_torus(0.145, 0.013, 32, 10), gold, pos=(0, 0.235, -0.055),
               emissive="#ffcf5a", metallic=0.55, roughness=0.3)
    b.add_part("moonwing", "halo-gem", "head", geom_star(0.032, 0.014, 0.016), ice, pos=(0, 0.385, -0.055),
               emissive="#9fe8ff", metallic=0.4, roughness=0.25)
    # wings on back
    for s, side in ((1, "r"), (-1, "l")):
        for k, (ang, ln, x, y, z) in enumerate([
            (0.50, 0.20, 0.085, 0.075, -0.105),
            (0.78, 0.22, 0.115, 0.035, -0.100),
            (1.05, 0.18, 0.140, -0.010, -0.095),
        ]):
            b.add_part("moonwing", f"wing-{side}{k}", "chest", geom_sphere(1.0, 14, 10), ic if k != 1 else ice,
                       pos=(s * x, y, z), rot=(-0.12, 0, -s * ang), scale=(0.042, ln, 0.015),
                       emissive="#4fd6ff", metallic=0.35, roughness=0.3, opacity=0.96)


def build_wonton(b):
    bowl = "#2f6fc4"
    rim = "#f2f6ff"
    ball = "#fff0cf"
    wood = "#b07a3f"
    b.add_part("wonton", "bowl", "head", geom_cylinder(0.155, 0.095, 0.072, 24), bowl, pos=(0, 0.325, -0.005),
               metallic=0.2, roughness=0.35)
    b.add_part("wonton", "rim", "head", geom_torus(0.155, 0.012, 28, 8), rim, pos=(0, 0.361, -0.005), rot=(math.pi / 2, 0, 0),
               metallic=0.3, roughness=0.3)
    b.add_part("wonton", "soup", "head", geom_cylinder(0.145, 0.145, 0.012, 24), "#e8b45e", pos=(0, 0.356, -0.005),
               metallic=0.05, roughness=0.25)
    for i, (x, z) in enumerate([(0.0, 0.02), (-0.065, -0.015), (0.065, -0.02)]):
        b.add_part("wonton", f"fishball-{i}", "head", geom_sphere(0.038, 16, 10), ball,
                   pos=(x, 0.398, z), metallic=0.05, roughness=0.6)
    for s, side in ((1, "r"), (-1, "l")):
        b.add_part("wonton", f"chopstick-{side}", "head", geom_box(0.011, 0.23, 0.011), wood,
                   pos=(s * 0.032, 0.455, -0.035), rot=(-0.28, 0, s * 0.16), metallic=0.05, roughness=0.6)


def build_chacha(b):
    tea = "#efd4b0"
    lid = "#fff8ee"
    straw = "#ff6fae"
    pearl = "#3c2318"
    # bubble-tea backpack
    b.add_part("chacha", "cup", "chest", geom_cylinder(0.075, 0.055, 0.165, 24), tea, pos=(0, -0.035, -0.135),
               metallic=0.05, roughness=0.35)
    b.add_part("chacha", "lid", "chest", geom_cylinder(0.082, 0.082, 0.018, 24), lid, pos=(0, 0.058, -0.135),
               metallic=0.15, roughness=0.4)
    b.add_part("chacha", "straw", "chest", geom_cylinder(0.008, 0.008, 0.15, 12), straw, pos=(0.03, 0.135, -0.135),
               rot=(0, 0, -0.35), metallic=0.1, roughness=0.4)
    for i, (x, y) in enumerate([(-0.03, -0.105), (0.032, -0.102), (0.0, -0.09)]):
        b.add_part("chacha", f"pearl-{i}", "chest", geom_sphere(0.017, 12, 8), pearl, pos=(x, y, -0.185),
                   metallic=0.05, roughness=0.3)
    # tea leaf hairpin
    for s in (1, -1):
        b.add_part("chacha", f"leaf-{s}", "head", geom_sphere(1.0, 12, 8), "#7bd88a", pos=(s * 0.105, 0.225, 0.025),
                   rot=(0, 0, -s * 1.05), scale=(0.028, 0.058, 0.01), metallic=0.1, roughness=0.5)


def build_redvan(b):
    red = "#d92f36"
    dark = "#221a28"
    cream = "#fff0d8"
    gold = "#ffd76a"
    # driver cap
    b.add_part("redvan", "cap", "head", geom_cylinder(0.125, 0.120, 0.070, 24), red, pos=(0, 0.335, -0.005),
               metallic=0.1, roughness=0.5)
    b.add_part("redvan", "cap-band", "head", geom_cylinder(0.130, 0.124, 0.022, 24), dark, pos=(0, 0.305, -0.005),
               metallic=0.15, roughness=0.5)
    b.add_part("redvan", "cap-brim", "head", geom_box(0.19, 0.016, 0.105), dark, pos=(0, 0.296, 0.075),
               metallic=0.2, roughness=0.45)
    b.add_part("redvan", "cap-badge", "head", geom_sphere(0.028, 14, 10), gold, pos=(0, 0.325, 0.126),
               rot=(0, 0, 0), scale=(1, 1, 0.35), emissive="#ffb84a", metallic=0.6, roughness=0.3)
    # minibus backpack
    b.add_part("redvan", "van-body", "chest", geom_box(0.20, 0.115, 0.095), red, pos=(0, 0.01, -0.135),
               metallic=0.25, roughness=0.4)
    b.add_part("redvan", "van-roof", "chest", geom_box(0.205, 0.022, 0.10), cream, pos=(0, 0.078, -0.135),
               metallic=0.1, roughness=0.5)
    for s in (1, -1):
        b.add_part("redvan", f"van-window-{s}", "chest", geom_box(0.062, 0.042, 0.006), "#283358",
                   pos=(s * 0.05, 0.028, -0.185), metallic=0.5, roughness=0.2)
        b.add_part("redvan", f"van-wheel-{s}", "chest", geom_cylinder(0.03, 0.03, 0.022, 16), dark,
                   pos=(s * 0.102, -0.055, -0.135), rot=(0, 0, math.pi / 2), metallic=0.1, roughness=0.7)
    b.add_part("redvan", "van-sign", "chest", geom_box(0.09, 0.03, 0.012), gold, pos=(0, 0.078, -0.19),
               emissive="#ffbf55", metallic=0.2, roughness=0.4)


def build_star(b):
    gold = "#ffd76a"
    cyan = "#8fe9ff"
    b.add_part("star", "halo-star", "head", geom_star(0.095, 0.041, 0.026), gold, pos=(0, 0.30, 0.0),
               emissive="#ffb84a", metallic=0.5, roughness=0.3)
    for s, ang in ((1, -0.35), (-1, 0.35)):
        b.add_part("star", f"side-star-{s}", "head", geom_star(0.05, 0.022, 0.02), cyan,
                   pos=(s * 0.155, 0.235, -0.01), rot=(0, 0, ang), emissive="#4fd6ff", metallic=0.35, roughness=0.3)
    # tiny comet trail on the back
    for i, (y, sc) in enumerate([(0.06, 0.035), (0.005, 0.028), (-0.045, 0.02)]):
        b.add_part("star", f"comet-{i}", "chest", geom_sphere(1.0, 12, 8), gold if i == 0 else cyan,
                   pos=(0.0, y, -0.135), scale=(sc, sc, sc * 0.3), emissive="#ffcf5a" if i == 0 else "#6fdcff",
                   metallic=0.3, roughness=0.3)


def build_eggtart(b):
    waffle = "#e0a13a"
    bump_c = "#c47a25"
    cream = "#fff3dc"
    b.add_part("eggtart", "waffle", "head", geom_cylinder(0.155, 0.14, 0.048, 28), waffle, pos=(0, 0.325, -0.005),
               rot=(0.12, 0, -0.08), metallic=0.05, roughness=0.6)
    for ix, x in enumerate((-0.075, 0.0, 0.075)):
        for iz, z in enumerate((-0.06, 0.0, 0.06)):
            if abs(x) > 0.06 and abs(z) > 0.04:
                continue
            b.add_part("eggtart", f"bump-{ix}-{iz}", "head", geom_sphere(1.0, 10, 8), bump_c,
                       pos=(x, 0.352 - 0.02 * abs(x), z), scale=(0.026, 0.016, 0.026), metallic=0.05, roughness=0.75)
    b.add_part("eggtart", "cream", "head", geom_sphere(1.0, 12, 8), cream, pos=(0.055, 0.372, 0.03),
               scale=(0.035, 0.026, 0.035), metallic=0.02, roughness=0.6)
    b.add_part("eggtart", "butter", "head", geom_box(0.028, 0.018, 0.028), "#ffe38a", pos=(-0.02, 0.366, 0.0),
               rot=(0, 0.6, 0), metallic=0.05, roughness=0.5)


def build_dingding(b):
    brass = "#ffcf5a"
    dark = "#3a2b4a"
    green = "#2f8f6a"
    cream = "#fff3dc"
    # bell hat
    b.add_part("dingding", "bell", "head", geom_cylinder(0.07, 0.145, 0.12, 28), brass, pos=(0, 0.335, -0.005),
               emissive="#ff9d2e", metallic=0.7, roughness=0.25)
    b.add_part("dingding", "bell-rim", "head", geom_torus(0.145, 0.014, 28, 8), brass, pos=(0, 0.275, -0.005),
               rot=(math.pi / 2, 0, 0), emissive="#ff9d2e", metallic=0.7, roughness=0.25)
    b.add_part("dingding", "bell-knob", "head", geom_sphere(0.03, 14, 10), dark, pos=(0, 0.405, -0.005),
               metallic=0.3, roughness=0.4)
    # tram route plate on back
    b.add_part("dingding", "tram-plate", "chest", geom_box(0.15, 0.075, 0.028), green, pos=(0, 0.03, -0.125),
               metallic=0.2, roughness=0.45)
    b.add_part("dingding", "tram-plate-band", "chest", geom_box(0.11, 0.034, 0.01), cream, pos=(0, 0.03, -0.142),
               metallic=0.1, roughness=0.5)
    for s in (1, -1):
        b.add_part("dingding", f"bell-bead-{s}", "chest", geom_sphere(0.018, 12, 8), brass, pos=(s * 0.09, 0.065, -0.11),
                   emissive="#ff9d2e", metallic=0.6, roughness=0.3)


def build_tongsu(b):
    pink = "#ff9ec4"
    cream = "#fff4ea"
    mango = "#ffcf66"
    glass = "#d9c9ea"
    # dessert cup hat
    b.add_part("tongsu", "cup", "head", geom_cylinder(0.112, 0.072, 0.10, 26), cream, pos=(0, 0.24, -0.005),
               metallic=0.08, roughness=0.4)
    b.add_part("tongsu", "cup-band", "head", geom_cylinder(0.108, 0.094, 0.032, 26), pink, pos=(0, 0.24, -0.005),
               metallic=0.08, roughness=0.4)
    b.add_part("tongsu", "topping", "head", geom_sphere(1.0, 14, 10), cream, pos=(0, 0.305, -0.005),
               scale=(0.085, 0.048, 0.085), metallic=0.02, roughness=0.5)
    for i, (x, z) in enumerate([(-0.04, 0.03), (0.045, 0.015), (0.0, -0.045)]):
        b.add_part("tongsu", f"mango-{i}", "head", geom_sphere(0.026, 12, 8), mango, pos=(x, 0.335, z),
                   metallic=0.05, roughness=0.45)
    b.add_part("tongsu", "spoon-handle", "head", geom_box(0.012, 0.16, 0.012), glass, pos=(0.085, 0.34, 0.01),
               rot=(0, 0, -0.32), metallic=0.5, roughness=0.25)
    b.add_part("tongsu", "spoon-bowl", "head", geom_sphere(1.0, 12, 8), glass, pos=(0.115, 0.42, 0.01),
               rot=(0, 0, -0.32), scale=(0.028, 0.018, 0.024), metallic=0.5, roughness=0.25)


def build_nightingale(b):
    purple = "#6d4fc4"
    dark = "#3b2a68"
    gold = "#ffd76a"
    magenta = "#ff7fc4"
    # feather crown
    for s, ang in ((0, 0.0), (1, -0.32), (-1, 0.32)):
        b.add_part("nightingale", f"crest-{s}", "head", geom_sphere(1.0, 14, 10), purple if s == 0 else magenta,
                   pos=(s * 0.045, 0.245, -0.03), rot=(-0.48, 0, ang * 1.25), scale=(0.028, 0.105, 0.012),
                   emissive="#a06bff", metallic=0.25, roughness=0.35)
    b.add_part("nightingale", "crest-gem", "head", geom_star(0.035, 0.015, 0.016), gold, pos=(0, 0.20, 0.115),
               emissive="#ffbf55", metallic=0.5, roughness=0.3)
    # feathered wings on back
    for s, side in ((1, "r"), (-1, "l")):
        for k, (ang, ln, x, y, z) in enumerate([
            (0.48, 0.22, 0.09, 0.075, -0.11),
            (0.76, 0.24, 0.12, 0.035, -0.105),
            (1.04, 0.20, 0.145, -0.005, -0.10),
        ]):
            b.add_part("nightingale", f"wing-{side}{k}", "chest", geom_sphere(1.0, 14, 10),
                       gold if k == 0 else (purple if k == 1 else dark),
                       pos=(s * x, y, z), rot=(-0.12, 0, -s * ang), scale=(0.042, ln, 0.015),
                       emissive="#7b4dff" if k else "#ffbf55", metallic=0.3, roughness=0.35, opacity=0.97)


BUILDERS = {
    "moonwing": build_moonwing,
    "wonton": build_wonton,
    "chacha": build_chacha,
    "redvan": build_redvan,
    "star": build_star,
    "eggtart": build_eggtart,
    "dingding": build_dingding,
    "tongsu": build_tongsu,
    "nightingale": build_nightingale,
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="one character id")
    args = ap.parse_args()
    for cid in EXTRA_CHARS:
        if cid == "wonton":
            continue
        if args.only and cid != args.only:
            continue
        path = ASSETS / f"char-{cid}.glb"
        if not path.exists():
            print(f"skip {cid}: {path} missing (run build:characters first)")
            continue
        b = Builder(path)
        BUILDERS[cid](b)
        write_glb(path, b.j, b.bin)
        n_nodes = len(b.j["nodes"]) - b.j["extras"]["mmAccBase"]["nodes"]
        n_meshes = len(b.j["meshes"]) - b.j["extras"]["mmAccBase"]["meshes"]
        print(f"{cid:12s}: +{n_meshes} 3D parts, +{n_nodes} bone-attached nodes, {path.stat().st_size} bytes")


if __name__ == "__main__":
    main()
