"""Build a genuinely new chibi character (丸仔 / Wonton) from scratch in Blender.

Pipeline (fully headless, no manual steps):
  1. Import the original Melody GLB only to reuse its exact armature (151 bones).
  2. Delete the original body mesh and build a brand-new character out of
     procedural meshes (head, face, hair, jacket, shorts, shoes, bowl hat).
  3. Rigid-bind each part to the matching bone with vertex groups, join into a
     single skinned mesh and export a glTF binary compatible with the game rig.
  4. Optionally render preview images (Cycles CPU) for visual self-review.

Run:
  blender -b --python scripts/build-new-character-blender.py -- [--out path] [--render dir]
"""
import bpy
import bmesh
import math
import sys
from mathutils import Vector, Matrix, Euler

import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace("\\", "/")
SRC_GLB = f"{ROOT}/mirror/assets/melody-B2SFoUNW.glb"
ARGS = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []


def arg(name, default):
    if name in ARGS:
        return ARGS[ARGS.index(name) + 1]
    return default


OUT_GLB = arg("--out", f"{ROOT}/assets/char-wonton.glb")
RENDER_DIR = arg("--render", "")


def srgb_lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(srgb_lin(int(h[i : i + 2], 16)) for i in (0, 2, 4))


def make_mat(name, col, rough=0.5, metal=0.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_backface_culling = False
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    rgb = hex_rgb(col)
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if emission:
        er = hex_rgb(emission)
        for key in ("Emission Color", "Emission"):
            if key in bsdf.inputs:
                bsdf.inputs[key].default_value = (*er, 1.0)
                break
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def transform(verts, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), pivot=(0, 0, 0)):
    m = Matrix.Translation(Vector(loc) + Vector(pivot)) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*scale, 1.0)) @ Matrix.Translation(-Vector(pivot))
    return [tuple(m @ Vector(v)) for v in verts]


# ── primitive generators (return verts, faces) ──────────────────────────────
def prim_sphere(center=(0, 0, 0), radii=(1, 1, 1), seg=28, rings=18, rot=(0, 0, 0)):
    verts, faces = [], []
    verts.append((0, 0, 1))
    for j in range(1, rings):
        phi = math.pi * j / rings
        for i in range(seg):
            th = 2 * math.pi * i / seg
            verts.append((math.sin(phi) * math.cos(th), math.sin(phi) * math.sin(th), math.cos(phi)))
    verts.append((0, 0, -1))
    # top cap
    for i in range(seg):
        faces.append((0, 1 + i, 1 + (i + 1) % seg))
    # bands
    for j in range(rings - 2):
        a = 1 + j * seg
        b = a + seg
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((a + i, b + i, b + i2, a + i2))
    bottom = 1 + (rings - 1) * seg
    a = 1 + (rings - 2) * seg
    for i in range(seg):
        faces.append((bottom, a + (i + 1) % seg, a + i))
    scaled = [(x * radii[0], y * radii[1], z * radii[2]) for x, y, z in verts]
    scaled = transform(scaled, loc=center, rot=rot)
    return scaled, faces


def centre_nonzero(c):
    return any(abs(v) > 1e-9 for v in c)


def prim_sphere_piece(center, radii, seg=24, rings=14, rot=(0, 0, 0), keep=None):
    """Sphere with optional face filter keep(center_vector)->bool (in unit sphere space before scale)."""
    verts, faces = prim_sphere((0, 0, 0), (1, 1, 1), seg, rings)
    kept = []
    for f in faces:
        c = Vector((0, 0, 0))
        for vi in f:
            c += Vector(verts[vi])
        c /= len(f)
        # evaluate filter in unit-sphere coordinates
        if keep is None or keep(Vector((c.x * radii[0], c.y * radii[1], c.z * radii[2]))):
            kept.append(f)
    used = sorted({vi for f in kept for vi in f})
    remap = {old: new for new, old in enumerate(used)}
    out_v = [verts[i] for i in used]
    out_v = [(x * radii[0], y * radii[1], z * radii[2]) for x, y, z in out_v]
    out_v = transform(out_v, loc=center, rot=rot)
    out_f = [tuple(remap[i] for i in f) for f in kept]
    return out_v, out_f


def prim_cylinder(p1, p2, r1, r2, seg=20, caps=True):
    p1, p2 = Vector(p1), Vector(p2)
    axis = p2 - p1
    L = axis.length
    if L < 1e-8:
        return [], []
    z = axis.normalized()
    ref = Vector((0, 1, 0)) if abs(z.y) < 0.9 else Vector((1, 0, 0))
    x = ref.cross(z).normalized()
    y = z.cross(x).normalized()
    verts, faces = [], []
    for i in range(seg):
        th = 2 * math.pi * i / seg
        d = x * math.cos(th) + y * math.sin(th)
        verts.append(tuple(p1 + d * r1))
        verts.append(tuple(p2 + d * r2))
    for i in range(seg):
        a, b = i * 2, ((i + 1) % seg) * 2
        faces.append((a, b, b + 1, a + 1))
    if caps:
        c1 = len(verts)
        verts.append(tuple(p1))
        c2 = len(verts)
        verts.append(tuple(p2))
        for i in range(seg):
            a, b = i * 2, ((i + 1) % seg) * 2
            faces.append((c1, b, a))
            faces.append((c2, a + 1, b + 1))
    return verts, faces


def prim_capsule(p1, p2, r1, r2=None, seg=20, rings=8):
    """Cylinder with rounded hemispherical-ish caps built as one mesh."""
    r2 = r1 if r2 is None else r2
    p1, p2 = Vector(p1), Vector(p2)
    axis = p2 - p1
    L = axis.length
    z = axis.normalized()
    ref = Vector((0, 1, 0)) if abs(z.y) < 0.9 else Vector((1, 0, 0))
    x = ref.cross(z).normalized()
    y = z.cross(x).normalized()
    verts, faces = [], []

    def add_ring(center, r):
        if r <= 1e-5:
            verts.append(tuple(center))
            return [len(verts) - 1]
        base = len(verts)
        for i in range(seg):
            th = 2 * math.pi * i / seg
            verts.append(tuple(center + (x * math.cos(th) + y * math.sin(th)) * r))
        return [base + i for i in range(seg)]

    rings_idx = []
    # bottom pole
    polar_bottom = len(verts)
    verts.append(tuple(p1 - z * r1))
    for k in range(1, rings):
        a = (math.pi / 2) * (1 - k / rings)
        rings_idx.append(add_ring(p1 - z * (r1 * math.sin(a)), r1 * math.cos(a)))
    rings_idx.append(add_ring(p1, r1))
    # top hemisphere
    for k in range(1, rings):
        a = (math.pi / 2) * (k / rings)
        rings_idx.append(add_ring(p2 + z * (r2 * math.sin(a)), r2 * math.cos(a)))
    polar_top = len(verts)
    verts.append(tuple(p2 + z * r2))
    # connect
    for i in range(seg):
        faces.append((polar_bottom, rings_idx[0][(i + 1) % seg], rings_idx[0][i]))
    for r in range(len(rings_idx) - 1):
        a, b = rings_idx[r], rings_idx[r + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((a[i], a[i2], b[i2], b[i]))
    a = rings_idx[-1]
    for i in range(seg):
        faces.append((polar_top, a[i], a[(i + 1) % seg]))
    return verts, faces


def prim_lathe(profile, center=(0, 0, 0), seg=40, rot=(0, 0, 0), scale=(1, 1, 1)):
    """profile: list of (r, z) from bottom to top; revolve around Z."""
    verts = []
    rings = []
    for r, z in profile:
        if r <= 1e-6:
            rings.append((len(verts), True))
            verts.append((0.0, 0.0, z))
        else:
            base = len(verts)
            rings.append((base, False))
            for i in range(seg):
                th = 2 * math.pi * i / seg
                verts.append((r * math.cos(th), r * math.sin(th), z))
    faces = []
    for k in range(len(profile) - 1):
        (a, a0), (b, b0) = rings[k], rings[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            if a0 and b0:
                continue
            if a0:
                faces.append((a, b + i, b + i2))
            elif b0:
                faces.append((a + i, a + i2, b))
            else:
                faces.append((a + i, a + i2, b + i2, b + i))
    verts = transform(verts, loc=center, rot=rot, scale=scale)
    return verts, faces


def prim_torus(center, R, r, axis="Z", seg_u=32, seg_v=10):
    verts, faces = [], []
    for i in range(seg_u):
        u = 2 * math.pi * i / seg_u
        cu, su = math.cos(u), math.sin(u)
        for j in range(seg_v):
            v = 2 * math.pi * j / seg_v
            cv, sv = math.cos(v), math.sin(v)
            a = (R + r * cv) * cu
            b = (R + r * cv) * su
            c = r * sv
            if axis == "X":
                p = (c, a, b)
            elif axis == "Y":
                p = (a, c, b)
            else:
                p = (a, b, c)
            verts.append((p[0] + center[0], p[1] + center[1], p[2] + center[2]))
    for i in range(seg_u):
        for j in range(seg_v):
            a = i * seg_v + j
            b = ((i + 1) % seg_u) * seg_v + j
            a2 = i * seg_v + (j + 1) % seg_v
            b2 = ((i + 1) % seg_u) * seg_v + (j + 1) % seg_v
            faces.append((a, b, b2, a2))
    return verts, faces


def prim_tube_curve(points, radius, seg=8):
    """Tube mesh along a 3D polyline (used for the mouth / gentle curves)."""
    pts = [Vector(p) for p in points]
    verts, faces = [], []
    rings = []
    up = Vector((0, 1, 0))
    for i, p in enumerate(pts):
        if i == 0:
            tan = (pts[1] - pts[0]).normalized()
        elif i == len(pts) - 1:
            tan = (pts[-1] - pts[-2]).normalized()
        else:
            tan = (pts[i + 1] - pts[i - 1]).normalized()
        n1 = tan.cross(up)
        if n1.length < 1e-5:
            n1 = Vector((1, 0, 0))
        n1.normalize()
        n2 = n1.cross(tan).normalized()
        base = len(verts)
        rings.append(base)
        for j in range(seg):
            a = 2 * math.pi * j / seg
            verts.append(tuple(p + n1 * (radius * math.cos(a)) + n2 * (radius * math.sin(a))))
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        for j in range(seg):
            j2 = (j + 1) % seg
            faces.append((a + j, a + j2, b + j2, b + j))
    # caps
    c0 = len(verts)
    verts.append(tuple(pts[0]))
    c1 = len(verts)
    verts.append(tuple(pts[-1]))
    a, b = rings[0], rings[-1]
    for j in range(seg):
        j2 = (j + 1) % seg
        faces.append((c0, a + j2, a + j))
        faces.append((c1, b + j, b + j2))
    return verts, faces


# ── scene assembly ──────────────────────────────────────────────────────────
PARTS = []


def add_part(name, prim, mat, bone, smooth=True, recalc=False):
    verts, faces = prim
    if not verts:
        return
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    mesh.materials.append(mat)
    for p in mesh.polygons:
        p.use_smooth = smooth
    if recalc:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
    vg = obj.vertex_groups.new(name=bone)
    vg.add(list(range(len(mesh.vertices))), 1.0, "REPLACE")
    PARTS.append(obj)
    return obj


def build_character():
    # materials
    m_skin = make_mat("w_skin", "#f8d7be", rough=0.62)
    m_skin_d = make_mat("w_skin_shadow", "#ecb99e", rough=0.65)
    m_hair = make_mat("w_hair", "#55301f", rough=0.48)
    m_hair_l = make_mat("w_hair_light", "#7a452b", rough=0.45)
    m_hair_h = make_mat("w_hair_hi", "#96593a", rough=0.42)
    m_white = make_mat("w_eye_white", "#fff8ee", rough=0.25)
    m_iris = make_mat("w_iris", "#a35c2a", rough=0.18)
    m_iris_d = make_mat("w_iris_dark", "#6b3717", rough=0.2)
    m_pupil = make_mat("w_pupil", "#20120d", rough=0.12)
    m_hi = make_mat("w_eye_hi", "#ffffff", rough=0.08, emission="#ffffff", emission_strength=0.25)
    m_mouth = make_mat("w_mouth", "#8b3833", rough=0.5)
    m_tongue = make_mat("w_tongue", "#f08e8a", rough=0.5)
    m_blush = make_mat("w_blush", "#f4a095", rough=0.75)
    m_red = make_mat("w_jacket_red", "#d63832", rough=0.55)
    m_red_d = make_mat("w_jacket_dark", "#a7282a", rough=0.58)
    m_cream = make_mat("w_shirt_cream", "#fff0d4", rough=0.62)
    m_gold = make_mat("w_gold", "#ffcf5a", rough=0.3, metal=0.55)
    m_teal = make_mat("w_shorts_teal", "#2d7f86", rough=0.58)
    m_teal_d = make_mat("w_shorts_dark", "#215f68", rough=0.6)
    m_sock = make_mat("w_sock", "#f8f3e7", rough=0.7)
    m_shoe = make_mat("w_shoe_red", "#cf332e", rough=0.45)
    m_sole = make_mat("w_sole", "#fff6e6", rough=0.55)
    m_shoe_acc = make_mat("w_shoe_accent", "#ffe08a", rough=0.4)
    m_bowl = make_mat("w_bowl_white", "#f4f7ff", rough=0.22)
    m_bowl_blue = make_mat("w_bowl_blue", "#2f6fc4", rough=0.25)
    m_soup = make_mat("w_soup", "#e5aa4d", rough=0.22)
    m_fish = make_mat("w_fishball", "#fff2cd", rough=0.45)
    m_fish_d = make_mat("w_fishball_shade", "#e8d29c", rough=0.5)
    m_green = make_mat("w_scallion", "#5cb85c", rough=0.55)
    m_wood = make_mat("w_chopstick", "#7c4e32", rough=0.5)

    HEAD_C = (0.0, 0.0, 0.845)
    # ── head / face ──
    add_part("head", prim_sphere(HEAD_C, (0.185, 0.168, 0.170), seg=40, rings=26), m_skin, "head")
    # ears
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"ear_{side}", prim_sphere((s * 0.178, 0.005, 0.828), (0.030, 0.036, 0.044), seg=20, rings=14), m_skin, "head")
        add_part(f"ear_in_{side}", prim_sphere((s * 0.192, -0.006, 0.826), (0.014, 0.022, 0.028), seg=16, rings=10), m_skin_d, "head")
    # eyes (layered chibi eyes on the face, front is -Y)
    for s, side in ((-1, "r"), (1, "l")):
        ex = s * 0.070
        ez = 0.848
        add_part(f"eye_white_{side}", prim_sphere((ex, -0.146, ez), (0.043, 0.020, 0.056), seg=28, rings=18), m_white, "head")
        add_part(f"eye_iris_{side}", prim_sphere((ex, -0.158, ez - 0.003), (0.031, 0.013, 0.042), seg=26, rings=16), m_iris, "head")
        add_part(f"eye_iris_d_{side}", prim_sphere((ex, -0.164, ez - 0.004), (0.024, 0.010, 0.032), seg=24, rings=14), m_iris_d, "head")
        add_part(f"eye_pupil_{side}", prim_sphere((ex, -0.169, ez - 0.002), (0.015, 0.009, 0.023), seg=22, rings=12), m_pupil, "head")
        add_part(f"eye_hi1_{side}", prim_sphere((ex - s * 0.011, -0.178, ez + 0.016), (0.011, 0.006, 0.013), seg=18, rings=10), m_hi, "head")
        add_part(f"eye_hi2_{side}", prim_sphere((ex + s * 0.012, -0.176, ez - 0.013), (0.0055, 0.004, 0.0065), seg=14, rings=8), m_hi, "head")
        # upper lash line (soft dark arc)
        add_part(f"lash_{side}", prim_sphere((ex, -0.150, ez + 0.052), (0.046, 0.017, 0.011), seg=24, rings=10, rot=(0, 0, 0)), m_hair, "head")
        # eyebrow
        add_part(f"brow_{side}", prim_sphere((ex, -0.156, ez + 0.088), (0.036, 0.010, 0.009), seg=20, rings=8, rot=(0, s * 0.12, s * -0.08)), m_hair, "head")
        # blush
        add_part(f"blush_{side}", prim_sphere((s * 0.118, -0.124, 0.790), (0.034, 0.012, 0.020), seg=20, rings=10), m_blush, "head")
    # nose
    add_part("nose", prim_sphere((0, -0.168, 0.806), (0.012, 0.012, 0.010), seg=16, rings=10), m_skin_d, "head")
    # gentle smiling mouth (curved tube hugging the face)
    smile_pts = []
    for k in range(13):
        t = -1.0 + 2.0 * k / 12
        x = t * 0.036
        z = 0.774 - 0.020 * (1.0 - t * t)
        surf = 1.0 - (x / 0.185) ** 2 - ((z - 0.845) / 0.170) ** 2
        y = -0.168 * math.sqrt(max(0.01, surf)) - 0.005
        smile_pts.append((x, y, z))
    add_part("smile", prim_tube_curve(smile_pts, 0.0055, seg=8), m_mouth, "head")
    # tiny open mouth highlight under the smile centre
    add_part("lower_lip", prim_sphere((0, -0.165, 0.752), (0.016, 0.006, 0.006), seg=16, rings=8), m_tongue, "head")

    # ── hair ──
    # hair cap: sphere trimmed to top + back (keep z > 0.885 or y > 0.01)
    add_part(
        "hair_cap",
        prim_sphere_piece((0, 0.010, 0.852), (0.196, 0.180, 0.182), seg=36, rings=24, keep=lambda p: (p.z > 0.885) or (p.y > 0.012)),
        m_hair,
        "head",
    )
    # back hair volume + nape tufts
    add_part("hair_back", prim_sphere((0, 0.085, 0.805), (0.165, 0.085, 0.135), seg=28, rings=18), m_hair, "head")
    add_part("hair_nape", prim_sphere((0, 0.105, 0.700), (0.115, 0.060, 0.065), seg=22, rings=14), m_hair, "head")
    # bangs: chunky centre-parted-ish locks
    bang_specs = [
        (-0.130, -0.108, 0.915, 0.050, 0.038, 0.078, 0.22, "l"),
        (-0.068, -0.139, 0.927, 0.052, 0.040, 0.085, 0.10, "d"),
        (0.000, -0.152, 0.920, 0.050, 0.040, 0.075, -0.04, "h"),
        (0.066, -0.140, 0.930, 0.052, 0.040, 0.083, -0.10, "l"),
        (0.128, -0.108, 0.918, 0.050, 0.038, 0.078, -0.22, "d"),
    ]
    for i, (x, y, z, sx, sy, sz, ry, tone) in enumerate(bang_specs):
        mat = {"d": m_hair, "l": m_hair_l, "h": m_hair_h}[tone]
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, 0)), mat, "head")
    # side locks framing the face
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"side_lock_{side}", prim_sphere((s * 0.162, -0.072, 0.842), (0.038, 0.055, 0.088), seg=22, rings=14, rot=(0.05, s * -0.22, s * 0.10)), m_hair_l, "head")
        add_part(f"side_lock2_{side}", prim_sphere((s * 0.150, -0.098, 0.900), (0.036, 0.040, 0.055), seg=20, rings=12, rot=(0.1, s * -0.3, s * 0.2)), m_hair, "head")
    # little cowlick / top tuft peeking from under the bowl
    add_part("ahoge", prim_sphere((0.035, 0.015, 1.015), (0.028, 0.025, 0.042), seg=18, rings=12, rot=(0.2, 0.3, 0.4)), m_hair_h, "head")

    # ── neck ──
    add_part("neck", prim_capsule((0, 0.0, 0.672), (0, 0.0, 0.760), 0.058, 0.062, seg=22, rings=6), m_skin, "neck")

    # ── torso: cream shirt + red open jacket ──
    add_part("shirt", prim_sphere((0, -0.004, 0.585), (0.138, 0.112, 0.145), seg=32, rings=20), m_cream, "chest")
    # red jacket side panels (leave cream centre strip visible)
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"jacket_side_{side}", prim_sphere((s * 0.088, -0.002, 0.592), (0.072, 0.120, 0.140), seg=28, rings=18), m_red, "chest")
        # lapel / collar
        add_part(f"lapel_{side}", prim_sphere((s * 0.052, -0.106, 0.678), (0.030, 0.026, 0.048), seg=22, rings=14, rot=(-0.15, s * -0.45, s * 0.22)), m_red_d, "chest")
    # jacket back panel
    add_part("jacket_back", prim_sphere((0, 0.075, 0.590), (0.136, 0.050, 0.138), seg=28, rings=18), m_red, "chest")
    # collar ring
    add_part("collar", prim_torus((0, 0.0, 0.690), 0.074, 0.021, axis="Z", seg_u=30, seg_v=10), m_red_d, "chest", recalc=True)
    # shirt buttons
    for i, z in enumerate((0.520, 0.580, 0.640)):
        add_part(f"button_{i}", prim_sphere((0, -0.121, z), (0.013, 0.008, 0.013), seg=14, rings=8), m_gold, "chest")
    # small chest pocket patch (fishball icon)
    add_part("pocket", prim_sphere((0.055, -0.112, 0.565), (0.026, 0.012, 0.022), seg=18, rings=10), m_cream, "chest")
    add_part("pocket_ball", prim_sphere((0.055, -0.124, 0.565), (0.016, 0.008, 0.016), seg=18, rings=10), m_fish, "chest")
    # waist hem
    add_part("hem", prim_capsule((-0.095, 0.0, 0.475), (0.095, 0.0, 0.475), 0.034, 0.034, seg=18, rings=5), m_red_d, "spine")

    # ── shorts / legs ──
    add_part("pelvis", prim_sphere((0, 0.0, 0.452), (0.132, 0.105, 0.082), seg=30, rings=18), m_teal, "pelvis")
    for s, side in ((-1, "r"), (1, "l")):
        hx = s * 0.056
        # baggy shorts leg
        add_part(f"shorts_{side}", prim_capsule((hx, -0.002, 0.425), (hx * 1.02, 0.002, 0.305), 0.076, 0.072, seg=24, rings=5), m_teal, f"hip_{side}")
        add_part(f"shorts_cuff_{side}", prim_torus((hx * 1.02, 0.002, 0.305), 0.066, 0.013, axis="Z", seg_u=24, seg_v=8), m_teal_d, f"hip_{side}", recalc=True)
        # bare knee/shin
        add_part(f"shin_{side}", prim_capsule((s * 0.056, -0.001, 0.270), (s * 0.057, 0.010, 0.115), 0.043, 0.038, seg=22, rings=6), m_skin, f"knee_{side}")
        add_part(f"knee_{side}", prim_sphere((s * 0.056, -0.010, 0.262), (0.048, 0.050, 0.052), seg=22, rings=14), m_skin, f"knee_{side}")
        # socks
        add_part(f"sock_{side}", prim_capsule((s * 0.057, 0.013, 0.165), (s * 0.057, 0.019, 0.088), 0.047, 0.045, seg=22, rings=5), m_sock, f"knee_{side}")
        add_part(f"sock_band_{side}", prim_torus((s * 0.057, 0.014, 0.165), 0.045, 0.010, axis="Z", seg_u=22, seg_v=8), m_red, f"knee_{side}", recalc=True)
        # chunky sneakers (weighted to ankle/foot)
        add_part(f"shoe_sole_{side}", prim_sphere((s * 0.058, -0.036, 0.024), (0.062, 0.135, 0.024), seg=26, rings=14), m_sole, f"ankle_{side}")
        add_part(f"shoe_body_{side}", prim_sphere((s * 0.058, -0.035, 0.066), (0.057, 0.122, 0.052), seg=26, rings=16), m_shoe, f"ankle_{side}")
        add_part(f"shoe_toe_{side}", prim_sphere((s * 0.058, -0.125, 0.056), (0.054, 0.050, 0.042), seg=22, rings=14), m_sole, f"ankle_{side}")
        add_part(f"shoe_heel_{side}", prim_sphere((s * 0.058, 0.062, 0.070), (0.050, 0.040, 0.045), seg=20, rings=12), m_red_d, f"ankle_{side}")
        add_part(f"shoe_stripe_{side}", prim_sphere((s * 0.058, -0.020, 0.098), (0.036, 0.070, 0.012), seg=20, rings=10), m_shoe_acc, f"ankle_{side}")
        # laces
        for k in range(3):
            add_part(f"lace_{side}_{k}", prim_sphere((s * 0.058, -0.075 - k * 0.026, 0.100 - k * 0.006), (0.030, 0.007, 0.008), seg=16, rings=8), m_sole, f"ankle_{side}")

    # ── arms in T-pose: red sleeves, cream cuffs, skin hands ──
    for s, side in ((-1, "r"), (1, "l")):
        # shoulder ball
        add_part(f"shoulder_{side}", prim_sphere((s * 0.112, 0.004, 0.632), (0.060, 0.062, 0.066), seg=24, rings=16), m_red, f"upper_{side}")
        # upper sleeve
        add_part(f"sleeve_upper_{side}", prim_capsule((s * 0.115, 0.004, 0.628), (s * 0.222, 0.006, 0.627), 0.054, 0.049, seg=24, rings=5), m_red, f"upper_{side}")
        # elbow joint
        add_part(f"elbow_{side}", prim_sphere((s * 0.222, 0.006, 0.627), (0.050, 0.050, 0.052), seg=22, rings=14), m_red, f"elbow_{side}")
        # forearm sleeve
        add_part(f"sleeve_lower_{side}", prim_capsule((s * 0.225, 0.006, 0.627), (s * 0.322, 0.002, 0.624), 0.048, 0.043, seg=24, rings=5), m_red, f"elbow_{side}")
        # cream cuff
        add_part(f"cuff_{side}", prim_torus((s * 0.322, 0.002, 0.624), 0.040, 0.014, axis="X", seg_u=24, seg_v=8), m_cream, f"elbow_{side}", recalc=True)
        # hand
        add_part(f"hand_{side}", prim_sphere((s * 0.365, 0.000, 0.623), (0.046, 0.040, 0.043), seg=24, rings=16), m_skin, f"palm_{side}")
        add_part(f"thumb_{side}", prim_sphere((s * 0.352, -0.036, 0.632), (0.021, 0.026, 0.022), seg=18, rings=12, rot=(0.3, 0, s * 0.3)), m_skin, f"palm_{side}")
        for k, (dx, dy) in enumerate(((0.020, -0.010), (0.036, -0.004), (0.038, 0.016))):
            add_part(f"finger_{side}_{k}", prim_sphere((s * (0.395 + dx * 0.3), dy, 0.621), (0.020, 0.014, 0.016), seg=16, rings=10), m_skin, f"palm_{side}")

    # ── signature bowl hat (porcelain bowl + soup + fishballs + chopsticks) ──
    bowl_c = (0.0, -0.004, 0.955)
    bowl_rot = (0.05, 0.045, 0.0)
    raw_profile = [
        (0.0, 0.000), (0.080, 0.000), (0.112, 0.012), (0.150, 0.036), (0.182, 0.068),
        (0.194, 0.084), (0.198, 0.094), (0.188, 0.100), (0.150, 0.064), (0.108, 0.036),
        (0.060, 0.020), (0.0, 0.018),
    ]
    bowl_profile = [(r * 0.96, z * 0.82) for r, z in raw_profile]
    add_part("bowl", prim_lathe(bowl_profile, center=bowl_c, seg=44, rot=bowl_rot), m_bowl, "head", recalc=True)
    # blue rim band
    add_part("bowl_rim", prim_torus((0.0, -0.004, 1.034), 0.186, 0.011, axis="Z", seg_u=40, seg_v=8), m_bowl_blue, "head", recalc=True)
    # soup surface
    add_part("soup", prim_lathe([(0.0, 0.0), (0.146, 0.0), (0.146, 0.005), (0.0, 0.005)], center=(0, -0.004, 0.994), seg=40), m_soup, "head", recalc=True)
    # fishballs peeking above the rim
    fish_specs = ((0.0, -0.028, 1.046, 0.038), (-0.066, -0.006, 1.041, 0.034), (0.062, 0.006, 1.040, 0.032))
    for i, (x, y, z, r) in enumerate(fish_specs):
        add_part(f"fishball_{i}", prim_sphere((x, y, z), (r, r, r), seg=22, rings=14), m_fish if i != 1 else m_fish_d, "head")
        add_part(f"fishball_hi_{i}", prim_sphere((x - r * 0.3, y - r * 0.55, z + r * 0.5), (r * 0.28, r * 0.22, r * 0.2), seg=14, rings=8), m_hi, "head")
    # scallions
    for i, (x, y, z) in enumerate(((0.045, -0.062, 1.024), (-0.035, -0.064, 1.020), (0.086, -0.036, 1.020))):
        add_part(f"scallion_{i}", prim_sphere((x, y, z), (0.013, 0.010, 0.008), seg=12, rings=8), m_green, "head")
    # chopsticks resting in the bowl, angled up and out
    for i, (sx, top_z) in enumerate(((-0.038, 1.165), (0.024, 1.175))):
        p1 = (sx, -0.048, 0.992)
        p2 = (sx * 1.7 + 0.010, 0.070, top_z)
        add_part(f"chopstick_{i}", prim_cylinder(p1, p2, 0.0085, 0.0065, seg=10), m_wood, "head")

    return armature_parent()


def armature_parent():
    # join all parts into one mesh object
    bpy.ops.object.select_all(action="DESELECT")
    for o in PARTS:
        o.select_set(True)
    bpy.context.view_layer.objects.active = PARTS[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = "WontonNew"
    obj.data.name = "WontonNew"
    arm = bpy.data.objects.get("Melody")
    if arm is None:
        raise RuntimeError("armature not found")
    mod = obj.modifiers.new("Armature", "ARMATURE")
    mod.object = arm
    mod.use_vertex_groups = True
    obj.parent = arm
    obj.matrix_parent_inverse = arm.matrix_world.inverted()
    return obj, arm


def render_previews(obj, arm, outdir):
    import os

    os.makedirs(outdir, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 720
    scene.render.resolution_y = 720
    scene.render.film_transparent = False
    world = bpy.data.worlds.new("W")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.06, 0.05, 0.11, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.8
    scene.world = world
    # lights
    for name, loc, energy, color in (
        ("key", (1.6, -2.4, 2.2), 260, (1.0, 0.92, 0.82)),
        ("fill", (-2.0, -1.4, 1.4), 130, (0.55, 0.72, 1.0)),
        ("rim", (0.4, 2.2, 1.8), 200, (1.0, 0.55, 0.75)),
    ):
        ldata = bpy.data.lights.new(name, "AREA")
        ldata.energy = energy
        ldata.color = color
        ldata.size = 2.0
        lo = bpy.data.objects.new(name, ldata)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        direction = Vector((0, 0, 0.58)) - lo.location
        lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam_data = bpy.data.cameras.new("Cam")
    cam_data.lens = 62
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    views = {
        "front": (0.0, -3.4, 1.05),
        "three": (2.2, -2.9, 1.25),
        "back": (0.0, 3.4, 1.05),
        "side": (3.4, 0.0, 1.0),
        "face": (0.0, -1.35, 0.95),
    }
    for name, loc in views.items():
        cam.location = loc
        target = Vector((0, 0, 0.60 if name != "face" else 0.86))
        cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = os.path.join(outdir, f"wonton-new-{name}.png")
        bpy.ops.render.render(write_still=True)
        print("rendered", scene.render.filepath)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC_GLB)
    arm = bpy.data.objects.get("Melody")
    if arm is None:
        arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    # remove imported meshes and bone helper shape
    for o in list(bpy.data.objects):
        if o.type == "MESH":
            bpy.data.objects.remove(o, do_unlink=True)
    obj, arm = build_character()
    # export
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_animations=False,
        export_skins=True,
        export_yup=True,
        export_apply=False,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_extras=True,
        export_def_bones=False,
    )
    print("exported", OUT_GLB, "verts", len(obj.data.vertices), "polys", len(obj.data.polygons), "mats", len(obj.data.materials))
    if RENDER_DIR:
        render_previews(obj, arm, RENDER_DIR)


main()
