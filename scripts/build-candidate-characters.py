#!/usr/bin/env python3
"""Build 4 brand-new chibi character candidates in Blender (preview batch).

All characters reuse the original 151-bone armature from the golden GLB so any
selected design can be rigged/animated in game immediately. Geometry is
generated procedurally with pure Python inside Blender 4.5 LTS; previews are
rendered with Cycles CPU from front / three-quarter / back / face angles.

Usage:
  blender -b --python scripts/build-candidate-characters.py -- \
      --ids redvan,moonwing,star,nightingale \
      --out tools/_tmp/candidates \
      --render screenshots/candidates
"""
import bpy
import bmesh
import math
import os
import sys
from mathutils import Vector, Matrix, Euler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace("\\", "/")
SRC_GLB = f"{ROOT}/mirror/assets/melody-B2SFoUNW.glb"
ARGS = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []


def arg(name, default):
    return ARGS[ARGS.index(name) + 1] if name in ARGS else default


OUT_DIR = arg("--out", f"{ROOT}/tools/_tmp/candidates")
RENDER_DIR = arg("--render", f"{ROOT}/screenshots/candidates")
ONLY = arg("--ids", "redvan,moonwing,star,nightingale").split(",")

# ── material / transform helpers ────────────────────────────────────────────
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
    m = (
        Matrix.Translation(Vector(loc) + Vector(pivot))
        @ Euler(rot, "XYZ").to_matrix().to_4x4()
        @ Matrix.Diagonal((*scale, 1.0))
        @ Matrix.Translation(-Vector(pivot))
    )
    return [tuple(m @ Vector(v)) for v in verts]


# ── primitives ──────────────────────────────────────────────────────────────
def prim_box(dx, dy, dz):
    hx, hy, hz = dx / 2.0, dy / 2.0, dz / 2.0
    verts = [
        (-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
        (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz),
    ]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]
    return verts, faces


def prim_sphere(center=(0, 0, 0), radii=(1, 1, 1), seg=28, rings=18, rot=(0, 0, 0)):
    verts, faces = [], []
    verts.append((0, 0, 1))
    for j in range(1, rings):
        phi = math.pi * j / rings
        for i in range(seg):
            th = 2 * math.pi * i / seg
            verts.append((math.sin(phi) * math.cos(th), math.sin(phi) * math.sin(th), math.cos(phi)))
    verts.append((0, 0, -1))
    for i in range(seg):
        faces.append((0, 1 + i, 1 + (i + 1) % seg))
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
    return transform(scaled, loc=center, rot=rot), faces


def prim_sphere_piece(center, radii, seg=24, rings=14, rot=(0, 0, 0), keep=None):
    verts, faces = prim_sphere((0, 0, 0), (1, 1, 1), seg, rings)
    kept = []
    for f in faces:
        c = Vector((0, 0, 0))
        for vi in f:
            c += Vector(verts[vi])
        c /= len(f)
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
    r2 = r1 if r2 is None else r2
    p1, p2 = Vector(p1), Vector(p2)
    axis = p2 - p1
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
    polar_bottom = len(verts)
    verts.append(tuple(p1 - z * r1))
    for k in range(1, rings):
        a = (math.pi / 2) * (1 - k / rings)
        rings_idx.append(add_ring(p1 - z * (r1 * math.sin(a)), r1 * math.cos(a)))
    rings_idx.append(add_ring(p1, r1))
    for k in range(1, rings):
        a = (math.pi / 2) * (k / rings)
        rings_idx.append(add_ring(p2 + z * (r2 * math.sin(a)), r2 * math.cos(a)))
    polar_top = len(verts)
    verts.append(tuple(p2 + z * r2))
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


def prim_torus_arc(center, R, r, a0, a1, axis="Z", seg_u=24, seg_v=10):
    """Open torus arc (crescent / halo / headband). Angles in radians."""
    verts, faces = [], []
    for i in range(seg_u + 1):
        u = a0 + (a1 - a0) * i / seg_u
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
            b = (i + 1) * seg_v + j
            a2 = i * seg_v + (j + 1) % seg_v
            b2 = (i + 1) * seg_v + (j + 1) % seg_v
            faces.append((a, b, b2, a2))
    return verts, faces


def prim_tube_curve(points, radius, seg=8):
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


def prim_star(outer=0.09, inner=0.04, depth=0.022, points=5):
    """Extruded star in XY plane (faces +Z / -Z), depth along Z."""
    pts = []
    for i in range(points * 2):
        ang = math.pi / 2 + math.pi * i / points
        r = outer if i % 2 == 0 else inner
        pts.append((r * math.cos(ang), r * math.sin(ang)))
    hz = depth / 2
    verts, faces = [], []
    for zsign in (1, -1):
        verts.append((0, 0, zsign * hz))
    front_c, back_c = 0, 1
    n = len(pts)
    for zsign, cidx in ((1, front_c), (-1, back_c)):
        for x, y in pts:
            verts.append((x, y, zsign * hz))
        for i in range(n):
            a = 2 + i
            b = 2 + (i + 1) % n
            if zsign > 0:
                faces.append((cidx, a, b))
            else:
                # back ring starts at index 2+n
                faces.append((cidx, 2 + n + (i + 1) % n, 2 + n + i))
    # sides
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        base = len(verts)
        for z, ring_off in ((hz, 0), (-hz, n)):
            pass
        idx_front = 2 + i
        idx_front2 = 2 + (i + 1) % n
        idx_back = 2 + n + i
        idx_back2 = 2 + n + (i + 1) % n
        faces.append((idx_front, idx_front2, idx_back2, idx_back))
    return verts, faces


# ── scene / rig helpers ─────────────────────────────────────────────────────
PARTS = []


def add_part(name, prim, mat, bone, smooth=True, recalc=False):
    verts, faces = prim
    if not verts:
        return None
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


def reset_scene():
    global PARTS
    PARTS = []
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC_GLB)
    arm = bpy.data.objects.get("Melody")
    if arm is None:
        arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    for o in list(bpy.data.objects):
        if o.type == "MESH":
            bpy.data.objects.remove(o, do_unlink=True)
    return arm


def finalize(arm, name, out_dir):
    bpy.ops.object.select_all(action="DESELECT")
    for o in PARTS:
        o.select_set(True)
    bpy.context.view_layer.objects.active = PARTS[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = f"Candidate_{name}"
    obj.data.name = f"Candidate_{name}"
    mod = obj.modifiers.new("Armature", "ARMATURE")
    mod.object = arm
    mod.use_vertex_groups = True
    obj.parent = arm
    obj.matrix_parent_inverse = arm.matrix_world.inverted()
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, f"char-{name}.glb")
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=path,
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
    print(f"exported {path}: verts={len(obj.data.vertices)} polys={len(obj.data.polygons)} mats={len(obj.data.materials)}", flush=True)
    return obj


def render_views(name, out_dir, target_z=0.62, dist=3.9):
    os.makedirs(out_dir, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 720
    scene.render.resolution_y = 720
    world = bpy.data.worlds.new("W")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.055, 0.045, 0.105, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.72
    scene.world = world
    for lname, loc, energy, color in (
        ("key", (1.7, -2.5, 2.3), 235, (1.0, 0.92, 0.84)),
        ("fill", (-2.1, -1.5, 1.5), 120, (0.58, 0.74, 1.0)),
        ("rim", (0.5, 2.3, 1.9), 190, (1.0, 0.6, 0.82)),
    ):
        ldata = bpy.data.lights.new(lname, "AREA")
        ldata.energy = energy
        ldata.color = color
        ldata.size = 2.2
        lo = bpy.data.objects.new(lname, ldata)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 0.58)) - lo.location).to_track_quat("-Z", "Y").to_euler()
    cam_data = bpy.data.cameras.new("Cam")
    cam_data.lens = 62
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    views = {
        "front": ((0.0, -dist, 1.10), (0, 0, target_z)),
        "three": ((2.35, -3.05, 1.30), (0, 0, target_z)),
        "back": ((0.0, dist, 1.10), (0, 0, target_z)),
        "face": ((0.0, -1.36, 0.97), (0, 0, 0.86)),
    }
    for vname, (loc, tgt) in views.items():
        cam.location = loc
        cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = os.path.join(out_dir, f"{name}-{vname}.png")
        bpy.ops.render.render(write_still=True)


# ── shared face / body building blocks ──────────────────────────────────────
def face_surface_y(x, z, rx=0.185, rz=0.170, cz=0.845, cy=0.0, ry=0.168):
    q = 1.0 - (x / rx) ** 2 - ((z - cz) / rz) ** 2
    return cy - ry * math.sqrt(max(0.01, q))


def add_head_base(m_skin, m_skin_d, radii=(0.185, 0.168, 0.170), center=(0, 0, 0.845), ear_scale=1.0):
    cx, cy, cz = center
    add_part("head", prim_sphere(center, radii, seg=40, rings=26), m_skin, "head")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(
            f"ear_{side}",
            prim_sphere((s * radii[0] * 0.962, cy + 0.005, cz - 0.017), (0.030 * ear_scale, 0.036 * ear_scale, 0.044 * ear_scale), seg=20, rings=14),
            m_skin,
            "head",
        )
        add_part(
            f"ear_in_{side}",
            prim_sphere((s * radii[0] * 1.038, cy - 0.006, cz - 0.019), (0.014 * ear_scale, 0.022 * ear_scale, 0.028 * ear_scale), seg=16, rings=10),
            m_skin_d,
            "head",
        )


def add_neck(m_skin, z0=0.672, z1=0.760, r0=0.056, r1=0.060):
    add_part("neck", prim_capsule((0, 0.0, z0), (0, 0.0, z1), r0, r1, seg=22, rings=6), m_skin, "neck")


def add_eye_standard(
    side,
    s,
    ex,
    ez,
    m_white,
    m_iris,
    m_iris_d,
    m_pupil,
    m_hi,
    m_lash,
    m_brow,
    white=(0.043, 0.020, 0.056),
    iris=(0.031, 0.013, 0.042),
    iris_d=(0.024, 0.010, 0.032),
    pupil=(0.015, 0.009, 0.023),
    hi_scale=1.0,
    brow_rot=0.0,
    brow_z=0.934,
    brow_w=0.036,
    lash_scale=1.0,
    face_rx=0.185,
    face_rz=0.170,
    face_ry=0.168,
    cz=0.845,
):
    y_surface = face_surface_y(ex, ez, face_rx, face_rz, cz, 0.0, face_ry)
    y_eye = y_surface + 0.012
    add_part(f"eye_white_{side}", prim_sphere((ex, y_eye, ez), white, seg=28, rings=18), m_white, "head")
    add_part(f"eye_iris_{side}", prim_sphere((ex, y_eye - 0.012, ez - 0.003), iris, seg=26, rings=16), m_iris, "head")
    add_part(f"eye_iris_d_{side}", prim_sphere((ex, y_eye - 0.018, ez - 0.004), iris_d, seg=24, rings=14), m_iris_d, "head")
    add_part(f"eye_pupil_{side}", prim_sphere((ex, y_eye - 0.023, ez - 0.002), pupil, seg=22, rings=12), m_pupil, "head")
    add_part(
        f"eye_hi1_{side}",
        prim_sphere((ex - s * 0.011, y_eye - 0.032, ez + 0.016), (0.011 * hi_scale, 0.006, 0.013 * hi_scale), seg=18, rings=10),
        m_hi,
        "head",
    )
    add_part(
        f"eye_hi2_{side}",
        prim_sphere((ex + s * 0.012, y_eye - 0.030, ez - 0.013), (0.0055 * hi_scale, 0.004, 0.0065 * hi_scale), seg=14, rings=8),
        m_hi,
        "head",
    )
    add_part(
        f"lash_{side}",
        prim_sphere((ex, y_eye - 0.004, ez + 0.052 * lash_scale + 0.052 * (1 - lash_scale)), (0.046, 0.017, 0.011 * lash_scale), seg=24, rings=10),
        m_lash,
        "head",
    )
    add_part(
        f"brow_{side}",
        prim_sphere((ex, face_surface_y(ex, brow_z, face_rx, face_rz, cz, 0.0, face_ry) - 0.004, brow_z), (brow_w, 0.010, 0.009), seg=20, rings=8, rot=(0, s * 0.1, brow_rot)),
        m_brow,
        "head",
    )


def add_smile(m_mouth, width=0.036, dip=0.020, z0=0.774, radius=0.0055, tongue=None, center_x=0.0, tilt=0.0):

    def yaw(x, z):
        return face_surface_y(x, z) - 0.005

    pts = []
    for k in range(13):
        t = -1.0 + 2.0 * k / 12
        x = center_x + t * width
        z = z0 - dip * (1.0 - t * t) + tilt * t
        pts.append((x, yaw(x, z), z))
    add_part("smile", prim_tube_curve(pts, radius, seg=8), m_mouth, "head")
    if tongue:
        add_part("lower_lip", prim_sphere((center_x, yaw(center_x, z0 - dip - 0.016) - 0.003, z0 - dip - 0.016), (0.016, 0.006, 0.007), seg=16, rings=8), tongue, "head")


def add_basic_hand(side, s, m_skin):
    add_part(f"hand_{side}", prim_sphere((s * 0.365, 0.000, 0.623), (0.046, 0.040, 0.043), seg=24, rings=16), m_skin, f"palm_{side}")
    add_part(f"thumb_{side}", prim_sphere((s * 0.352, -0.036, 0.632), (0.021, 0.026, 0.022), seg=18, rings=12, rot=(0.3, 0, s * 0.3)), m_skin, f"palm_{side}")
    for k, (dx, dy) in enumerate(((0.020, -0.010), (0.036, -0.004), (0.038, 0.016))):
        add_part(f"finger_{side}_{k}", prim_sphere((s * (0.395 + dx * 0.3), dy, 0.621), (0.020, 0.014, 0.016), seg=16, rings=10), m_skin, f"palm_{side}")


def add_feather_wing(prefix, s, side, base, specs, width=0.046, thick=0.017, tip_scale=1.0, tip_mat=None, tip_pos=0.86):
    """Radial feather fan anchored at shoulder-blade `base` (Blender world: Z up, back +Y).

    Feathers use a Z-long ellipsoid rotated around Y so they fan in the XZ plane.
    """
    bx, by, bz = base
    for k, (ang, ln, mat) in enumerate(specs):
        dx = s * math.sin(ang)
        dz = math.cos(ang)
        cx = bx * s + dx * ln * 0.42
        cz = bz + dz * ln * 0.42
        add_part(
            f"{prefix}_{side}_{k}",
            prim_sphere((cx, by, cz), (width, thick, ln * 0.5), seg=20, rings=14, rot=(0.0, s * ang, 0.0)),
            mat,
            "chest",
        )
        if tip_mat is not None:
            tx = bx * s + dx * ln * tip_pos
            tz = bz + dz * ln * tip_pos
            add_part(
                f"{prefix}_tip_{side}_{k}",
                prim_sphere((tx, by, tz), (width * 0.62 * tip_scale, thick * 0.9, ln * 0.13 * tip_scale), seg=16, rings=10, rot=(0.0, s * ang, 0.0)),
                tip_mat,
                "chest",
            )


# ═════════════════════════════════════════════════════════════════════════════
# CANDIDATE A: 红Van (RedVan) — cool racer boy, red cap, letterman jacket, mini-van backpack
# ═════════════════════════════════════════════════════════════════════════════
def build_redvan(arm):
    skin = make_mat("rv_skin", "#f0c39d", 0.62)
    skin_d = make_mat("rv_skin_d", "#dca27a", 0.65)
    hair = make_mat("rv_hair", "#2c1d19", 0.48)
    hair_l = make_mat("rv_hair_l", "#4b2c22", 0.46)
    lash = make_mat("rv_lash", "#221513", 0.5)
    brow = make_mat("rv_brow", "#2a1915", 0.5)
    white = make_mat("rv_eye_white", "#fff8ee", 0.25)
    iris = make_mat("rv_iris", "#d98a2b", 0.18)
    iris_d = make_mat("rv_iris_d", "#8c4a14", 0.2)
    pupil = make_mat("rv_pupil", "#1c110d", 0.12)
    hi = make_mat("rv_eye_hi", "#ffffff", 0.08, emission="#ffffff", emission_strength=0.2)
    blush = make_mat("rv_blush", "#e89d86", 0.75)
    mouth = make_mat("rv_mouth", "#8a3a32", 0.5)
    pl1 = make_mat("rv_bandage", "#f1cda9", 0.6)
    pl2 = make_mat("rv_bandage_pad", "#fbe6cf", 0.6)

    red = make_mat("rv_red", "#d32f2f", 0.55)
    red_d = make_mat("rv_red_d", "#9f2025", 0.58)
    cream = make_mat("rv_cream", "#fff0d6", 0.6)
    tee = make_mat("rv_tee", "#f8f4eb", 0.62)
    gold = make_mat("rv_gold", "#ffd15a", 0.3, metal=0.55)
    charcoal = make_mat("rv_charcoal", "#2c303c", 0.58)
    charcoal_l = make_mat("rv_charcoal_l", "#3a3f4e", 0.6)
    sock = make_mat("rv_sock", "#f8f2e4", 0.7)
    shoe = make_mat("rv_shoe", "#232631", 0.45)
    sole = make_mat("rv_sole", "#fff6e8", 0.55)
    shoe_red = make_mat("rv_shoe_red", "#d33030", 0.45)
    cap_dark = make_mat("rv_cap_brim", "#1e1b22", 0.5)
    window = make_mat("rv_window", "#26345c", 0.2, metal=0.3)

    # head + face
    add_head_base(skin, skin_d)
    for s, side in ((-1, "r"), (1, "l")):
        add_eye_standard(
            side, s, s * 0.072, 0.846, white, iris, iris_d, pupil, hi, lash, brow,
            white=(0.045, 0.020, 0.045), iris=(0.031, 0.013, 0.034), iris_d=(0.024, 0.010, 0.026), pupil=(0.014, 0.008, 0.018),
            brow_rot=s * -0.20, brow_z=0.922, brow_w=0.040, lash_scale=0.85,
        )
        add_part(f"blush_{side}", prim_sphere((s * 0.122, -0.122, 0.788), (0.030, 0.011, 0.016), seg=18, rings=10), blush, "head")
        # sideburn / ear tuft
        add_part(f"sideburn_{side}", prim_sphere((s * 0.160, -0.045, 0.812), (0.030, 0.050, 0.070), seg=20, rings=12, rot=(0.05, s * -0.18, s * 0.16)), hair, "head")
    add_part("nose", prim_sphere((0, -0.168, 0.806), (0.012, 0.012, 0.010), seg=16, rings=10), skin_d, "head")
    add_smile(mouth, width=0.035, dip=0.010, z0=0.772, radius=0.005, tilt=0.009)
    # bandage on cheek
    add_part("bandage", prim_sphere((0.122, face_surface_y(0.122, 0.786) - 0.004, 0.786), (0.026, 0.007, 0.012), seg=16, rings=8, rot=(0, 0.35, 0.18)), pl1, "head")
    add_part("bandage_pad", prim_sphere((0.122, face_surface_y(0.122, 0.786) - 0.008, 0.786), (0.013, 0.006, 0.010), seg=14, rings=8, rot=(0, 0.35, 0.18)), pl2, "head")

    # spiky dark hair
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.197, 0.181, 0.183), seg=36, rings=24, keep=lambda p: (p.z > 0.885) or (p.y > 0.012)), hair, "head")
    add_part("hair_back", prim_sphere((0, 0.085, 0.808), (0.165, 0.085, 0.132), seg=28, rings=18), hair, "head")
    add_part("hair_nape", prim_sphere((0, 0.103, 0.712), (0.112, 0.058, 0.060), seg=22, rings=14), hair_l, "head")
    for i, (x, y, z, sx, sy, sz, ry, tone) in enumerate([
        (-0.140, -0.100, 0.905, 0.050, 0.040, 0.082, 0.38, "d"),
        (-0.075, -0.133, 0.922, 0.052, 0.042, 0.090, 0.22, "l"),
        (-0.005, -0.149, 0.925, 0.050, 0.042, 0.080, -0.12, "d"),
        (0.062, -0.136, 0.920, 0.052, 0.040, 0.086, -0.30, "l"),
        (0.130, -0.101, 0.908, 0.050, 0.040, 0.082, -0.42, "d"),
    ]):
        mat = hair if tone == "d" else hair_l
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.12, ry, 0)), mat, "head")
    # spiky top tuft under cap
    add_part("ahoge", prim_sphere((0.04, 0.02, 1.02), (0.030, 0.030, 0.045), seg=18, rings=12, rot=(0.3, 0.4, 0.5)), hair_l, "head")

    # red driver cap
    cap_c = (0, 0.006, 0.962)
    cap_profile = [(0.0, 0.0), (0.150, 0.0), (0.188, 0.015), (0.200, 0.045), (0.188, 0.080), (0.140, 0.110), (0.070, 0.126), (0.0, 0.130)]
    add_part("cap_crown", prim_lathe(cap_profile, center=cap_c, seg=40, rot=(-0.05, 0.0, 0.0)), red, "head", recalc=True)
    add_part("cap_band", prim_torus((0, 0.002, 0.982), 0.192, 0.018, axis="Z", seg_u=40, seg_v=8), red_d, "head", recalc=True)
    add_part("cap_brim", prim_sphere((0, -0.205, 0.972), (0.155, 0.105, 0.016), seg=28, rings=12, rot=(-0.10, 0, 0)), cap_dark, "head")
    add_part("cap_brim_edge", prim_sphere((0, -0.270, 0.963), (0.135, 0.016, 0.012), seg=24, rings=8, rot=(-0.10, 0, 0)), red, "head")
    add_part("cap_front", prim_sphere((0, -0.172, 1.020), (0.090, 0.022, 0.048), seg=22, rings=12, rot=(-0.15, 0, 0)), cream, "head")
    add_part("cap_badge", prim_star(0.034, 0.015, 0.014), gold, "head", recalc=True)
    # place badge on cap front (rotate star from XY to XZ plane facing -Y)
    # (remove the temporary badge and add placed one properly)
    PARTS.pop()
    bpy.data.objects.remove(bpy.data.objects["cap_badge"], do_unlink=True)
    add_part("cap_badge", prim_star(0.034, 0.015, 0.014), gold, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x + 0.0, -0.200 + p.z * -1.0, 1.018 + p.y)
    add_part("cap_button", prim_sphere((0, 0.006, 1.093), (0.018, 0.018, 0.012), seg=16, rings=10), gold, "head")

    add_neck(skin)

    # white tee + red letterman jacket with cream sleeves
    add_part("tee", prim_sphere((0, -0.004, 0.585), (0.136, 0.110, 0.143), seg=32, rings=20), tee, "chest")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"jacket_side_{side}", prim_sphere((s * 0.088, -0.002, 0.592), (0.072, 0.118, 0.138), seg=28, rings=18), red, "chest")
        add_part(f"lapel_{side}", prim_sphere((s * 0.054, -0.104, 0.678), (0.032, 0.025, 0.045), seg=22, rings=14, rot=(-0.15, s * -0.45, s * 0.22)), red_d, "chest")
    add_part("jacket_back", prim_sphere((0, 0.075, 0.590), (0.134, 0.050, 0.136), seg=28, rings=18), red, "chest")
    add_part("collar_cream", prim_torus((0, 0.0, 0.690), 0.073, 0.020, axis="Z", seg_u=30, seg_v=10), cream, "chest", recalc=True)
    add_part("hem_cream", prim_capsule((-0.092, 0.0, 0.474), (0.092, 0.0, 0.474), 0.030, 0.030, seg=18, rings=5), cream, "spine")
    add_part("zipper", prim_cylinder((0, -0.118, 0.492), (0, -0.113, 0.662), 0.006, 0.006, seg=8), gold, "chest")
    for i, z in enumerate((0.535, 0.580)):
        add_part(f"tee_button_{i}", prim_sphere((0.0, -0.119, z), (0.012, 0.008, 0.012), seg=14, rings=8), red_d, "chest")
    # golden chevron emblem on left chest
    add_part("emblem_a", prim_sphere((0.062, -0.116, 0.616), (0.028, 0.007, 0.009), seg=16, rings=8, rot=(0, 0.55, 0)), gold, "chest")
    add_part("emblem_b", prim_sphere((0.062, -0.116, 0.616), (0.028, 0.007, 0.009), seg=16, rings=8, rot=(0, -0.55, 0)), gold, "chest")
    # sleeves: cream with red cuff
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"shoulder_{side}", prim_sphere((s * 0.112, 0.004, 0.632), (0.060, 0.062, 0.066), seg=24, rings=16), cream, f"upper_{side}")
        add_part(f"sleeve_upper_{side}", prim_capsule((s * 0.115, 0.004, 0.628), (s * 0.222, 0.006, 0.627), 0.054, 0.050, seg=24, rings=5), cream, f"upper_{side}")
        add_part(f"elbow_{side}", prim_sphere((s * 0.222, 0.006, 0.627), (0.050, 0.050, 0.052), seg=22, rings=14), cream, f"elbow_{side}")
        add_part(f"sleeve_lower_{side}", prim_capsule((s * 0.225, 0.006, 0.627), (s * 0.322, 0.002, 0.624), 0.049, 0.044, seg=24, rings=5), cream, f"elbow_{side}")
        add_part(f"cuff_{side}", prim_torus((s * 0.322, 0.002, 0.624), 0.041, 0.015, axis="X", seg_u=24, seg_v=8), red_d, f"elbow_{side}", recalc=True)
        add_basic_hand(side, s, skin)

    # charcoal jogger pants with cream side stripe + custom sneakers
    add_part("pelvis", prim_sphere((0, 0.0, 0.452), (0.130, 0.102, 0.082), seg=30, rings=18), charcoal, "pelvis")
    for s, side in ((-1, "r"), (1, "l")):
        hx = s * 0.056
        add_part(f"thigh_{side}", prim_capsule((hx, -0.002, 0.425), (s * 0.056, 0.0, 0.285), 0.072, 0.062, seg=24, rings=5), charcoal, f"hip_{side}")
        add_part(f"shin_{side}", prim_capsule((s * 0.056, -0.001, 0.270), (s * 0.057, 0.010, 0.115), 0.058, 0.047, seg=22, rings=6), charcoal, f"knee_{side}")
        # cream side stripe
        add_part(f"pant_cuff_{side}", prim_torus((s * 0.057, 0.014, 0.118), 0.050, 0.012, axis="Z", seg_u=22, seg_v=8), charcoal_l, f"knee_{side}", recalc=True)
        # high-top racer sneakers
        add_part(f"shoe_sole_{side}", prim_sphere((s * 0.058, -0.036, 0.024), (0.062, 0.135, 0.024), seg=26, rings=14), sole, f"ankle_{side}")
        add_part(f"shoe_body_{side}", prim_sphere((s * 0.058, -0.035, 0.068), (0.057, 0.122, 0.056), seg=26, rings=16), shoe, f"ankle_{side}")
        add_part(f"shoe_toe_{side}", prim_sphere((s * 0.058, -0.125, 0.056), (0.052, 0.050, 0.040), seg=22, rings=14), sole, f"ankle_{side}")
        add_part(f"shoe_heel_{side}", prim_sphere((s * 0.058, 0.062, 0.078), (0.050, 0.040, 0.050), seg=20, rings=12), shoe_red, f"ankle_{side}")
        add_part(f"shoe_ankle_{side}", prim_torus((s * 0.058, 0.018, 0.128), 0.050, 0.012, axis="Z", seg_u=22, seg_v=8), shoe_red, f"ankle_{side}", recalc=True)
        for k in range(3):
            add_part(f"lace_{side}_{k}", prim_sphere((s * 0.058, -0.075 - k * 0.026, 0.108 - k * 0.008), (0.030, 0.007, 0.008), seg=16, rings=8), sole, f"ankle_{side}")

    # headphones around neck
    add_part("hp_band", prim_torus_arc((0, 0.012, 0.690), 0.095, 0.013, math.radians(200), math.radians(340), axis="Z", seg_u=20, seg_v=8), cap_dark, "chest", recalc=True)
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"hp_cup_{side}", prim_cylinder((s * 0.078, -0.045, 0.672), (s * 0.078, -0.075, 0.672), 0.042, 0.046, seg=22), cap_dark, "chest")
        add_part(f"hp_cup_ring_{side}", prim_torus((s * 0.078, -0.076, 0.672), 0.030, 0.010, axis="Y", seg_u=24, seg_v=8), red, "chest", recalc=True)

    # mini red van backpack on the back (boxy minibus silhouette)
    add_part("van_body", prim_box(0.190, 0.095, 0.125), red, "chest")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.y + 0.148, p.z + 0.612)
    add_part("van_roof", prim_box(0.200, 0.102, 0.024), cream, "chest")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.y + 0.148, p.z + 0.686)
    # rear windows (rectangular, dark blue) + cream frames
    for s in (1, -1):
        add_part(f"van_window_frame_{s}", prim_box(0.070, 0.008, 0.050), cream, "chest")
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (p.x + s * 0.048, p.y + 0.197, p.z + 0.632)
        add_part(f"van_window_{s}", prim_box(0.060, 0.009, 0.040), window, "chest")
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (p.x + s * 0.048, p.y + 0.200, p.z + 0.632)
        # wheels at the sides
        add_part(f"van_wheel_{s}", prim_cylinder((s * 0.098, 0.142, 0.556), (s * 0.114, 0.142, 0.556), 0.030, 0.030, seg=18), cap_dark, "chest")
        # headlights / tail lights
        add_part(f"van_light_{s}", prim_sphere((s * 0.072, 0.201, 0.568), (0.014, 0.007, 0.014), seg=14, rings=10), gold, "chest")
    add_part("van_bumper", prim_box(0.192, 0.012, 0.020), cream, "chest")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.y + 0.198, p.z + 0.552)
    add_part("van_sign", prim_box(0.078, 0.045, 0.020), gold, "chest")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.y + 0.146, p.z + 0.708)
    add_part("van_plate", prim_box(0.050, 0.010, 0.022), cream, "chest")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.y + 0.204, p.z + 0.585)

    obj = finalize(arm, "redvan", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# CANDIDATE B: 月白 (Moonwing) — moon fairy girl, silver-blue long hair, hanfu-modern dress, crescent halo
# ═════════════════════════════════════════════════════════════════════════════
def build_moonwing(arm):
    skin = make_mat("mw_skin", "#fbe4d6", 0.62)
    skin_d = make_mat("mw_skin_d", "#efc5b4", 0.65)
    hair = make_mat("mw_hair", "#b3d4ff", 0.42)
    hair_d = make_mat("mw_hair_d", "#82aee8", 0.45)
    hair_l = make_mat("mw_hair_l", "#e4f2ff", 0.38)
    white = make_mat("mw_eye_white", "#fffbf5", 0.22)
    iris = make_mat("mw_iris", "#7ca9ff", 0.16)
    iris_d = make_mat("mw_iris_d", "#3e63c9", 0.18)
    pupil = make_mat("mw_pupil", "#1b2456", 0.1)
    hi = make_mat("mw_eye_hi", "#ffffff", 0.06, emission="#ffffff", emission_strength=0.3)
    lash = make_mat("mw_lash", "#6c5a78", 0.45)
    brow = make_mat("mw_brow", "#93a6cf", 0.5)
    blush = make_mat("mw_blush", "#f4a8ae", 0.75)
    mouth = make_mat("mw_mouth", "#b45a63", 0.45)
    tongue = make_mat("mw_tongue", "#f09298", 0.5)
    dress = make_mat("mw_dress", "#f2f8ff", 0.55)
    blue = make_mat("mw_blue", "#a4ccff", 0.45)
    blue_d = make_mat("mw_blue_d", "#6f9fe8", 0.45)
    gold = make_mat("mw_gold", "#ffd86b", 0.28, metal=0.6, emission="#ffcf5a", emission_strength=0.25)
    silver = make_mat("mw_silver", "#dfe9ff", 0.3, metal=0.45)
    sock = make_mat("mw_sock", "#fbfdff", 0.65)
    shoe = make_mat("mw_shoe", "#a9c9ff", 0.42)
    sole = make_mat("mw_sole", "#ffffff", 0.5)
    wing_a = make_mat("mw_wing", "#d9f2ff", 0.3, emission="#8fd8ff", emission_strength=0.45)
    wing_b = make_mat("mw_wing2", "#9bd8ff", 0.32, emission="#60c4ff", emission_strength=0.4)

    add_head_base(skin, skin_d)
    # forehead crescent mark
    add_part("moon_mark", prim_torus_arc((0, face_surface_y(0, 0.935) - 0.004, 0.935), 0.022, 0.005, math.radians(40), math.radians(320), axis="Y", seg_u=16, seg_v=6), gold, "head", recalc=True)
    for s, side in ((-1, "r"), (1, "l")):
        add_eye_standard(
            side, s, s * 0.069, 0.847, white, iris, iris_d, pupil, hi, lash, brow,
            white=(0.044, 0.020, 0.058), iris=(0.033, 0.013, 0.046), iris_d=(0.025, 0.010, 0.036), pupil=(0.015, 0.009, 0.026),
            brow_rot=s * 0.08, brow_z=0.940, brow_w=0.032, lash_scale=1.12, hi_scale=1.1,
        )
        # outer lash wing
        add_part(f"lash_wing_{side}", prim_sphere((s * 0.108, -0.160, 0.888), (0.018, 0.009, 0.007), seg=18, rings=8, rot=(0, 0, s * -0.5)), lash, "head")
        add_part(f"blush_{side}", prim_sphere((s * 0.120, -0.126, 0.789), (0.032, 0.011, 0.018), seg=18, rings=10), blush, "head")
        # star earring
        add_part(f"earring_{side}", prim_sphere((s * 0.190, -0.018, 0.792), (0.014, 0.014, 0.022), seg=16, rings=10), gold, "head")
    add_part("nose", prim_sphere((0, -0.167, 0.806), (0.011, 0.011, 0.009), seg=16, rings=10), skin_d, "head")
    add_smile(mouth, width=0.032, dip=0.018, z0=0.773, radius=0.005, tongue=tongue)

    # long silver-blue hair
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.199, 0.185, 0.186), seg=38, rings=26, keep=lambda p: (p.z > 0.885) or (p.y > 0.010)), hair, "head")
    # back hair volume / long flowing locks
    add_part("hair_back_top", prim_sphere((0, 0.088, 0.806), (0.170, 0.095, 0.145), seg=28, rings=18), hair, "head")
    add_part("hair_back_mid", prim_sphere((0, 0.118, 0.690), (0.165, 0.072, 0.200), seg=28, rings=20), hair, "head")
    add_part("hair_back_low", prim_sphere((0, 0.128, 0.540), (0.145, 0.058, 0.145), seg=28, rings=18), hair_d, "head")
    add_part("hair_tip_c", prim_sphere((0, 0.132, 0.435), (0.105, 0.045, 0.105), seg=24, rings=16), hair_l, "head")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"hair_back_side_{side}", prim_sphere((s * 0.118, 0.100, 0.665), (0.070, 0.060, 0.205), seg=26, rings=18), hair_d, "head")
        add_part(f"hair_tip_side_{side}", prim_sphere((s * 0.125, 0.108, 0.470), (0.048, 0.042, 0.095), seg=22, rings=14), hair_l, "head")
        # long front side locks
        add_part(f"side_lock_top_{side}", prim_sphere((s * 0.160, -0.065, 0.800), (0.043, 0.055, 0.135), seg=24, rings=16, rot=(0.05, s * -0.12, s * 0.08)), hair, "head")
        add_part(f"side_lock_mid_{side}", prim_sphere((s * 0.165, -0.072, 0.690), (0.035, 0.045, 0.115), seg=22, rings=14, rot=(0.05, s * -0.08, s * 0.05)), hair_l, "head")
        add_part(f"side_lock_tip_{side}", prim_sphere((s * 0.165, -0.070, 0.595), (0.026, 0.035, 0.075), seg=20, rings=12), hair_d, "head")
        # small ribbon at side lock
        add_part(f"ribbon_lock_{side}", prim_sphere((s * 0.170, -0.055, 0.735), (0.036, 0.032, 0.020), seg=18, rings=10, rot=(0, s * 0.4, s * 0.25)), blue_d, "head")
    # soft bangs (side-swept)
    for i, (x, y, z, sx, sy, sz, ry, mat) in enumerate([
        (-0.132, -0.108, 0.910, 0.052, 0.038, 0.080, 0.22, hair_d),
        (-0.066, -0.140, 0.926, 0.052, 0.040, 0.088, 0.12, hair),
        (0.004, -0.152, 0.922, 0.050, 0.040, 0.078, -0.06, hair_l),
        (0.072, -0.140, 0.928, 0.052, 0.040, 0.084, -0.16, hair),
        (0.134, -0.106, 0.908, 0.050, 0.038, 0.078, -0.24, hair_d),
    ]):
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, 0)), mat, "head")
    # crescent hairpin on left side
    add_part("hairpin_arc", prim_torus_arc((0.132, -0.128, 0.928), 0.050, 0.010, math.radians(60), math.radians(300), axis="Y", seg_u=22, seg_v=8), gold, "head", recalc=True)
    add_part("hairpin_star", prim_star(0.030, 0.013, 0.014), gold, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x + 0.178, p.y * 0 - 0.132 + p.z * -1.0, p.z * 0 + p.y + 0.995)
    # floating crescent halo above head
    add_part("halo", prim_torus_arc((0, 0.015, 1.190), 0.118, 0.012, math.radians(25), math.radians(335), axis="Y", seg_u=32, seg_v=8), gold, "head", recalc=True)
    add_part("halo_star", prim_star(0.036, 0.016, 0.016), gold, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, 0.015 + p.z * -1.0, 1.282 + p.y)

    add_neck(skin)

    # white crossover hanfu top + blue sash
    add_part("dress_top", prim_sphere((0, -0.002, 0.588), (0.132, 0.106, 0.138), seg=32, rings=20), dress, "chest")
    # wrap collar bands (left over right)
    add_part("wrap_a", prim_sphere((0.012, -0.107, 0.628), (0.080, 0.020, 0.022), seg=22, rings=12, rot=(0, 0, 0.55)), blue, "chest")
    add_part("wrap_b", prim_sphere((-0.012, -0.104, 0.608), (0.075, 0.020, 0.022), seg=22, rings=12, rot=(0, 0, -0.55)), blue, "chest")
    add_part("collar_white", prim_torus((0, 0.0, 0.688), 0.074, 0.020, axis="Z", seg_u=30, seg_v=10), blue, "chest", recalc=True)
    # waist sash + bow + ribbons
    add_part("sash", prim_torus((0, 0.0, 0.492), 0.118, 0.022, axis="Z", seg_u=32, seg_v=10), blue_d, "spine", recalc=True)
    add_part("sash_gem", prim_star(0.034, 0.015, 0.016), gold, "spine")
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, p.z * -1.0 - 0.125, p.y + 0.492)
    for s in (1, -1):
        add_part(f"bow_{s}", prim_sphere((s * 0.065, 0.128, 0.492), (0.070, 0.028, 0.045), seg=22, rings=14, rot=(0, 0, s * 0.35)), blue_d, "spine")
        add_part(f"ribbon_{s}", prim_sphere((s * 0.070, 0.140, 0.375), (0.034, 0.018, 0.115), seg=20, rings=14, rot=(0.12, 0, s * 0.16)), blue, "spine")
    add_part("bow_center", prim_sphere((0, 0.150, 0.492), (0.028, 0.022, 0.028), seg=16, rings=10), gold, "spine")
    # gold necklace
    add_part("necklace", prim_torus((0, -0.020, 0.685), 0.066, 0.006, axis="Z", seg_u=28, seg_v=6), gold, "chest", recalc=True)
    add_part("pendant", prim_star(0.024, 0.010, 0.010), gold, "chest", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, -0.124 + p.z * -1.0, 0.648 + p.y)

    # arms: white slim upper sleeves + wide hanging bell sleeves
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"shoulder_{side}", prim_sphere((s * 0.110, 0.004, 0.630), (0.058, 0.060, 0.064), seg=24, rings=16), dress, f"upper_{side}")
        add_part(f"sleeve_upper_{side}", prim_capsule((s * 0.115, 0.004, 0.628), (s * 0.212, 0.006, 0.627), 0.052, 0.048, seg=24, rings=5), dress, f"upper_{side}")
        add_part(f"sleeve_bell_{side}", prim_sphere((s * 0.275, 0.006, 0.590), (0.055, 0.060, 0.102), seg=26, rings=18, rot=(0, 0, s * 0.15)), blue, f"elbow_{side}")
        add_part(f"sleeve_trim_{side}", prim_torus((s * 0.305, 0.004, 0.575), 0.044, 0.010, axis="X", seg_u=24, seg_v=8), dress, f"elbow_{side}", recalc=True)
        add_part(f"cuff_gold_{side}", prim_torus((s * 0.322, 0.002, 0.624), 0.040, 0.010, axis="X", seg_u=24, seg_v=8), gold, f"elbow_{side}", recalc=True)
        add_basic_hand(side, s, skin)

    # layered skirt: inner blue longer, outer white scalloped look
    add_part("skirt_inner", prim_lathe([(0.0, 0.0), (0.135, 0.0), (0.200, -0.13), (0.235, -0.275), (0.220, -0.285), (0.0, -0.285)], center=(0, 0.0, 0.482), seg=44), blue_d, "pelvis", recalc=True)
    add_part("skirt_outer", prim_lathe([(0.0, 0.0), (0.130, 0.0), (0.195, -0.10), (0.235, -0.225), (0.215, -0.235), (0.0, -0.235)], center=(0, 0.0, 0.482), seg=44), dress, "pelvis", recalc=True)
    add_part("skirt_hem", prim_torus((0, 0.0, 0.257), 0.224, 0.013, axis="Z", seg_u=44, seg_v=8), blue, "pelvis", recalc=True)
    # star decorations on skirt
    for i, (ang, z) in enumerate(((0.25, 0.36), (-0.35, 0.31), (0.55, 0.30), (-0.12, 0.27))):
        r = 0.19 if z > 0.33 else 0.225
        x = r * math.sin(ang)
        y = -r * math.cos(ang) - 0.004
        add_part(f"skirt_star_{i}", prim_star(0.022, 0.009, 0.008), gold, "pelvis", recalc=True)
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (p.x + x, y + p.z * -1.0, z + p.y)

    # legs: white tights + blue mary-jane shoes
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"leg_{side}", prim_capsule((s * 0.056, 0.0, 0.410), (s * 0.057, 0.010, 0.115), 0.048, 0.036, seg=22, rings=6), sock, f"knee_{side}")
        add_part(f"shoe_sole_{side}", prim_sphere((s * 0.058, -0.036, 0.022), (0.058, 0.128, 0.022), seg=24, rings=14), sole, f"ankle_{side}")
        add_part(f"shoe_body_{side}", prim_sphere((s * 0.058, -0.036, 0.058), (0.054, 0.115, 0.044), seg=24, rings=14), shoe, f"ankle_{side}")
        add_part(f"shoe_strap_{side}", prim_torus((s * 0.058, -0.015, 0.092), 0.045, 0.010, axis="Z", seg_u=21, seg_v=8), gold, f"ankle_{side}", recalc=True)
        add_part(f"shoe_toe_{side}", prim_sphere((s * 0.058, -0.132, 0.050), (0.038, 0.028, 0.028), seg=18, rings=12), silver, f"ankle_{side}")
        add_part(f"ankle_ribbon_{side}", prim_sphere((s * 0.058, 0.045, 0.115), (0.032, 0.022, 0.045), seg=16, rings=10), blue, f"ankle_{side}")

    # fairy wings on back (radial feather fan, back is +Y)
    for s, side in ((1, "r"), (-1, "l")):
        specs = [
            (0.45, 0.30, wing_a),
            (0.68, 0.34, wing_b),
            (0.92, 0.29, wing_a),
            (1.16, 0.22, wing_b),
        ]
        add_feather_wing("wing", s, side, (0.058, 0.205, 0.615), specs, width=0.064, thick=0.018, tip_mat=None)

    obj = finalize(arm, "moonwing", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# CANDIDATE C: 星仔 (Star) — nerdy-cute star boy, round gold glasses, oversized hoodie, star antenna
# ═════════════════════════════════════════════════════════════════════════════
def build_star(arm):
    skin = make_mat("st_skin", "#f8d6b8", 0.62)
    skin_d = make_mat("st_skin_d", "#ecba98", 0.65)
    hair = make_mat("st_hair", "#3f4696", 0.48)
    hair_d = make_mat("st_hair_d", "#30367a", 0.5)
    hair_l = make_mat("st_hair_l", "#6f79d8", 0.44)
    white = make_mat("st_eye_white", "#fffaf2", 0.24)
    iris = make_mat("st_iris", "#38bfd6", 0.16)
    iris_d = make_mat("st_iris_d", "#1c7f9e", 0.18)
    pupil = make_mat("st_pupil", "#0e2136", 0.1)
    hi = make_mat("st_eye_hi", "#ffffff", 0.07, emission="#ffffff", emission_strength=0.3)
    lash = make_mat("st_lash", "#262a52", 0.48)
    brow = make_mat("st_brow", "#343b7a", 0.5)
    blush = make_mat("st_blush", "#f3a28c", 0.75)
    mouth = make_mat("st_mouth", "#8a3b36", 0.5)
    tongue = make_mat("st_tongue", "#f0918d", 0.5)
    gold = make_mat("st_gold", "#ffd15a", 0.28, metal=0.6, emission="#ffcf5a", emission_strength=0.25)
    cyan = make_mat("st_cyan", "#7be8ff", 0.3, metal=0.25, emission="#4fd6ff", emission_strength=0.35)
    pink = make_mat("st_pink", "#ff8fc4", 0.35, metal=0.15)
    navy = make_mat("st_navy", "#27336b", 0.6)
    navy_d = make_mat("st_navy_d", "#1c2652", 0.62)
    navy_l = make_mat("st_navy_l", "#3e4f96", 0.58)
    cream = make_mat("st_cream", "#fff0d4", 0.62)
    shorts = make_mat("st_shorts", "#8f93d6", 0.58)
    shorts_d = make_mat("st_shorts_d", "#6d71b9", 0.6)
    sock = make_mat("st_sock", "#faf7ee", 0.68)
    shoe = make_mat("st_shoe", "#f4f6ff", 0.42)
    shoe_d = make_mat("st_shoe_d", "#9dd7f2", 0.45)
    sole = make_mat("st_sole", "#ffffff", 0.52)
    frame = make_mat("st_glasses", "#ffd15a", 0.25, metal=0.75)

    add_head_base(skin, skin_d)
    for s, side in ((-1, "r"), (1, "l")):
        add_eye_standard(
            side, s, s * 0.070, 0.846, white, iris, iris_d, pupil, hi, lash, brow,
            white=(0.044, 0.020, 0.055), iris=(0.032, 0.013, 0.043), iris_d=(0.024, 0.010, 0.033), pupil=(0.015, 0.009, 0.024),
            brow_rot=s * -0.1, brow_z=0.932, brow_w=0.032, lash_scale=0.92, hi_scale=1.1,
        )
        # star-shaped eye sparkle
        add_part(f"eye_star_{side}", prim_star(0.013, 0.006, 0.004), cyan, "head", recalc=True)
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (p.x + s * 0.072 - s * 0.010, -0.187 + p.z * -1.0, 0.862 + p.y)
        add_part(f"blush_{side}", prim_sphere((s * 0.122, -0.122, 0.788), (0.032, 0.011, 0.017), seg=18, rings=10), blush, "head")
        # freckles
        for k, (dx, dz) in enumerate(((0.090, 0.801), (0.104, 0.796), (0.118, 0.786))):
            add_part(f"freckle_{side}_{k}", prim_sphere((s * dx, face_surface_y(s * dx, dz) - 0.002, dz), (0.005, 0.004, 0.005), seg=10, rings=6), skin_d, "head")
        # round glasses frames + temples
        add_part(f"glasses_rim_{side}", prim_torus((s * 0.070, -0.183, 0.850), 0.058, 0.006, axis="Y", seg_u=28, seg_v=8), frame, "head", recalc=True)
        add_part(f"glasses_temple_{side}", prim_cylinder((s * 0.126, -0.176, 0.852), (s * 0.168, -0.030, 0.852), 0.004, 0.004, seg=8), frame, "head")
    add_part("glasses_bridge", prim_cylinder((-0.015, -0.184, 0.856), (0.015, -0.184, 0.856), 0.005, 0.005, seg=8), frame, "head")
    add_part("nose", prim_sphere((0, -0.168, 0.806), (0.012, 0.012, 0.010), seg=16, rings=10), skin_d, "head")
    # happy open smile
    add_part("mouth", prim_sphere((0, -0.154, 0.766), (0.034, 0.016, 0.020), seg=22, rings=12), mouth, "head")
    add_part("tongue", prim_sphere((0, -0.163, 0.759), (0.018, 0.009, 0.009), seg=16, rings=10), tongue, "head")

    # fluffy indigo hair + ahoge
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.854), (0.200, 0.185, 0.187), seg=38, rings=26, keep=lambda p: (p.z > 0.885) or (p.y > 0.010)), hair, "head")
    add_part("hair_back", prim_sphere((0, 0.085, 0.808), (0.170, 0.090, 0.138), seg=28, rings=18), hair, "head")
    add_part("hair_nape", prim_sphere((0, 0.105, 0.708), (0.115, 0.060, 0.064), seg=22, rings=14), hair_d, "head")
    for i, (x, y, z, sx, sy, sz, ry, mat) in enumerate([
        (-0.142, -0.098, 0.902, 0.050, 0.040, 0.082, 0.34, hair_d),
        (-0.078, -0.134, 0.922, 0.052, 0.042, 0.090, 0.16, hair),
        (-0.004, -0.150, 0.924, 0.050, 0.042, 0.080, -0.10, hair_l),
        (0.068, -0.136, 0.922, 0.052, 0.040, 0.086, -0.28, hair),
        (0.136, -0.100, 0.904, 0.050, 0.040, 0.082, -0.38, hair_d),
    ]):
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, 0)), mat, "head")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"side_fluff_{side}", prim_sphere((s * 0.165, -0.040, 0.795), (0.038, 0.055, 0.078), seg=22, rings=14, rot=(0.05, s * -0.2, s * 0.14)), hair_l if s > 0 else hair, "head")
    # ahoge / star antenna
    add_part("ahoge_base", prim_capsule((0.025, 0.008, 1.020), (0.055, 0.015, 1.105), 0.018, 0.010, seg=16, rings=5), hair_l, "head")
    add_part("ahoge_curl", prim_sphere((0.070, 0.018, 1.125), (0.028, 0.022, 0.036), seg=18, rings=12, rot=(0.2, 0.4, 0.35)), hair_l, "head")
    add_part("antenna_star", prim_star(0.052, 0.023, 0.020), gold, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x + 0.072, 0.015 + p.z * -1.0, 1.175 + p.y)
    # side star hair clips
    add_part("clip_star", prim_star(0.036, 0.016, 0.014), cyan, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x + 0.152, -0.112 + p.z * -1.0, 0.935 + p.y)

    add_neck(skin)

    # oversized navy hoodie
    add_part("hoodie", prim_sphere((0, 0.0, 0.582), (0.150, 0.120, 0.155), seg=34, rings=22), navy, "chest")
    add_part("hoodie_hem", prim_torus((0, 0.0, 0.470), 0.128, 0.028, axis="Z", seg_u=34, seg_v=10), navy_l, "spine", recalc=True)
    add_part("hood_back", prim_sphere((0, 0.082, 0.680), (0.140, 0.085, 0.080), seg=26, rings=16), navy_l, "chest")
    add_part("hood_rim", prim_torus_arc((0, 0.028, 0.672), 0.092, 0.024, math.radians(10), math.radians(170), axis="Z", seg_u=24, seg_v=8), navy_l, "chest", recalc=True)
    # chest big gold star
    add_part("hoodie_star", prim_star(0.060, 0.026, 0.014), gold, "chest", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, -0.122 + p.z * -1.0, 0.610 + p.y)
    add_part("hoodie_star_small", prim_star(0.024, 0.010, 0.010), cyan, "chest", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x - 0.078, -0.112 + p.z * -1.0, 0.640 + p.y)
    # pocket
    add_part("pocket", prim_sphere((0, -0.111, 0.525), (0.078, 0.022, 0.038), seg=22, rings=12), navy_d, "chest")
    add_part("pocket_trim", prim_sphere((0, -0.124, 0.510), (0.072, 0.012, 0.010), seg=20, rings=8), navy_l, "chest")
    # drawstrings
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"string_{side}", prim_cylinder((s * 0.062, -0.110, 0.660), (s * 0.066, -0.119, 0.612), 0.004, 0.004, seg=8), cream, "chest")
        add_part(f"string_tip_{side}", prim_sphere((s * 0.066, -0.119, 0.607), (0.008, 0.008, 0.011), seg=12, rings=8), gold, "chest")
    # sleeves (oversized) + cream ribbed cuffs
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"shoulder_{side}", prim_sphere((s * 0.120, 0.004, 0.630), (0.066, 0.068, 0.072), seg=24, rings=16), navy, f"upper_{side}")
        add_part(f"sleeve_upper_{side}", prim_capsule((s * 0.125, 0.004, 0.628), (s * 0.222, 0.006, 0.627), 0.060, 0.056, seg=24, rings=5), navy, f"upper_{side}")
        add_part(f"sleeve_star_{side}", prim_sphere((s * 0.185, -0.050, 0.640), (0.026, 0.012, 0.026), seg=16, rings=10), cyan, f"upper_{side}")
        add_part(f"elbow_{side}", prim_sphere((s * 0.222, 0.006, 0.627), (0.056, 0.056, 0.058), seg=22, rings=14), navy, f"elbow_{side}")
        add_part(f"sleeve_lower_{side}", prim_capsule((s * 0.225, 0.006, 0.627), (s * 0.322, 0.002, 0.624), 0.055, 0.050, seg=24, rings=5), navy, f"elbow_{side}")
        # gold star patch on lower sleeve
        add_part(f"sleeve_star2_{side}", prim_star(0.028, 0.012, 0.008), gold, f"elbow_{side}", recalc=True)
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (p.x + s * 0.282, -0.056 + p.z * -1.0, 0.677 + p.y)
        add_part(f"cuff_{side}", prim_torus((s * 0.322, 0.002, 0.624), 0.042, 0.014, axis="X", seg_u=24, seg_v=8), cream, f"elbow_{side}", recalc=True)
        add_basic_hand(side, s, skin)

    # lavender shorts + bare knees + stripe socks + chunky star sneakers
    add_part("shorts_pelvis", prim_sphere((0, 0.0, 0.452), (0.132, 0.105, 0.082), seg=30, rings=18), shorts, "pelvis")
    for s, side in ((-1, "r"), (1, "l")):
        hx = s * 0.056
        add_part(f"shorts_leg_{side}", prim_capsule((hx, -0.002, 0.425), (hx * 1.02, 0.002, 0.315), 0.078, 0.074, seg=24, rings=5), shorts, f"hip_{side}")
        add_part(f"shorts_cuff_{side}", prim_torus((hx * 1.02, 0.002, 0.315), 0.068, 0.014, axis="Z", seg_u=24, seg_v=8), shorts_d, f"hip_{side}", recalc=True)
        add_part(f"shin_{side}", prim_capsule((s * 0.056, -0.001, 0.275), (s * 0.057, 0.010, 0.115), 0.043, 0.038, seg=22, rings=6), skin, f"knee_{side}")
        add_part(f"knee_{side}", prim_sphere((s * 0.056, -0.010, 0.266), (0.048, 0.050, 0.052), seg=22, rings=14), skin, f"knee_{side}")
        add_part(f"sock_{side}", prim_capsule((s * 0.057, 0.013, 0.170), (s * 0.057, 0.019, 0.088), 0.047, 0.045, seg=22, rings=5), sock, f"knee_{side}")
        add_part(f"sock_band_{side}", prim_torus((s * 0.057, 0.014, 0.170), 0.046, 0.010, axis="Z", seg_u=22, seg_v=8), cyan, f"knee_{side}", recalc=True)
        add_part(f"shoe_sole_{side}", prim_sphere((s * 0.058, -0.036, 0.024), (0.063, 0.136, 0.024), seg=26, rings=14), sole, f"ankle_{side}")
        add_part(f"shoe_body_{side}", prim_sphere((s * 0.058, -0.035, 0.066), (0.058, 0.123, 0.052), seg=26, rings=16), shoe, f"ankle_{side}")
        add_part(f"shoe_toe_{side}", prim_sphere((s * 0.058, -0.125, 0.056), (0.055, 0.050, 0.042), seg=22, rings=14), shoe_d, f"ankle_{side}")
        add_part(f"shoe_heel_{side}", prim_sphere((s * 0.058, 0.062, 0.074), (0.050, 0.040, 0.048), seg=20, rings=12), navy, f"ankle_{side}")
        # star on outer shoe side
        add_part(f"shoe_star_{side}", prim_star(0.030, 0.013, 0.010), gold, f"ankle_{side}", recalc=True)
        ob = PARTS[-1]
        for v in ob.data.vertices:
            p = v.co
            v.co = (s * (0.112 + p.z), -0.020 + p.x, 0.070 + p.y)
        for k in range(3):
            add_part(f"lace_{side}_{k}", prim_sphere((s * 0.058, -0.072 - k * 0.026, 0.100 - k * 0.006), (0.030, 0.007, 0.008), seg=16, rings=8), gold, f"ankle_{side}")

    obj = finalize(arm, "star", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# CANDIDATE D: 夜莺 (Nightingale) — elegant songbird diva, plum feathered gown, wings, microphone
# ═════════════════════════════════════════════════════════════════════════════
def build_nightingale(arm):
    skin = make_mat("ng_skin", "#f4d2be", 0.6)
    skin_d = make_mat("ng_skin_d", "#e4b7a3", 0.65)
    hair = make_mat("ng_hair", "#2c1d42", 0.44)
    hair_d = make_mat("ng_hair_d", "#1c1230", 0.48)
    hair_l = make_mat("ng_hair_l", "#5a3787", 0.42)
    white = make_mat("ng_eye_white", "#fffaf4", 0.22)
    iris = make_mat("ng_iris", "#8a54e6", 0.16)
    iris_d = make_mat("ng_iris_d", "#3d2178", 0.18)
    iris_gold = make_mat("ng_iris_gold", "#ffcf6b", 0.2, emission="#ffb84a", emission_strength=0.15)
    pupil = make_mat("ng_pupil", "#180d28", 0.1)
    hi = make_mat("ng_eye_hi", "#ffffff", 0.07, emission="#ffffff", emission_strength=0.28)
    lash = make_mat("ng_lash", "#1d122c", 0.45)
    brow = make_mat("ng_brow", "#2a193f", 0.5)
    blush = make_mat("ng_blush", "#d990b0", 0.72)
    lips = make_mat("ng_lips", "#c24478", 0.4)
    eyeshadow = make_mat("ng_eyeshadow", "#9a589e", 0.45)
    plum = make_mat("ng_plum", "#2e1b46", 0.52)
    plum_d = make_mat("ng_plum_d", "#1a102a", 0.55)
    violet = make_mat("ng_violet", "#6b3fb8", 0.45, emission="#55298f", emission_strength=0.08)
    magenta = make_mat("ng_magenta", "#d63b86", 0.45)
    gold = make_mat("ng_gold", "#ffd15a", 0.26, metal=0.65, emission="#ffbf55", emission_strength=0.2)
    feather_a = make_mat("ng_feather_a", "#54348a", 0.44)
    feather_b = make_mat("ng_feather_b", "#8a5ce0", 0.4, emission="#6b3fd0", emission_strength=0.18)
    feather_c = make_mat("ng_feather_c", "#e04b9a", 0.4, emission="#b5337a", emission_strength=0.12)
    stocking = make_mat("ng_stocking", "#2a1d3c", 0.55)
    boot = make_mat("ng_boot", "#1c1328", 0.4)
    boot_trim = make_mat("ng_boot_trim", "#ffd15a", 0.3, metal=0.5)
    mic_dark = make_mat("ng_mic_dark", "#1a1520", 0.3, metal=0.4)
    mic_gold = make_mat("ng_mic_gold", "#e8c06a", 0.25, metal=0.8)

    add_head_base(skin, skin_d, radii=(0.185, 0.168, 0.170))
    for s, side in ((-1, "r"), (1, "l")):
        add_eye_standard(
            side, s, s * 0.070, 0.848, white, iris, iris_d, pupil, hi, lash, brow,
            white=(0.044, 0.020, 0.048), iris=(0.032, 0.013, 0.036), iris_d=(0.025, 0.010, 0.028), pupil=(0.015, 0.009, 0.020),
            brow_rot=s * 0.22, brow_z=0.928, brow_w=0.040, lash_scale=1.05, hi_scale=1.0,
        )
        # golden inner iris crescent
        add_part(f"iris_gold_{side}", prim_torus_arc((s * 0.070, -0.180, 0.840), 0.012, 0.0035, math.radians(210), math.radians(510), axis="Y", seg_u=14, seg_v=6), iris_gold, "head", recalc=True)
        # winged eyeliner
        add_part(f"wing_lash_{side}", prim_sphere((s * 0.104, -0.165, 0.887), (0.016, 0.008, 0.006), seg=18, rings=8, rot=(0, 0, s * -0.45)), lash, "head")
        # eyeshadow shimmer
        add_part(f"eyeshadow_{side}", prim_sphere((s * 0.078, -0.150, 0.905), (0.036, 0.012, 0.011), seg=18, rings=8, rot=(0, 0, s * -0.12)), eyeshadow, "head")
        add_part(f"blush_{side}", prim_sphere((s * 0.122, -0.122, 0.786), (0.034, 0.011, 0.016), seg=18, rings=10), blush, "head")
        # gold drop earring
        add_part(f"earring_top_{side}", prim_sphere((s * 0.188, -0.022, 0.802), (0.010, 0.010, 0.010), seg=12, rings=8), gold, "head")
        add_part(f"earring_drop_{side}", prim_sphere((s * 0.190, -0.024, 0.768), (0.014, 0.014, 0.026), seg=14, rings=10), magenta, "head")
    add_part("nose", prim_sphere((0, -0.168, 0.806), (0.011, 0.011, 0.009), seg=16, rings=10), skin_d, "head")
    # fuller rose lips
    add_smile(lips, width=0.034, dip=0.012, z0=0.770, radius=0.006, tongue=None, tilt=0.0)
    add_part("lower_lip", prim_sphere((0, -0.158, 0.757), (0.021, 0.008, 0.008), seg=16, rings=8), lips, "head")
    # beauty mark
    add_part("beauty_mark", prim_sphere((0.096, face_surface_y(0.096, 0.792) - 0.004, 0.792), (0.006, 0.004, 0.006), seg=10, rings=6), hair_d, "head")

    # long wavy plum hair with side-swept bang
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.200, 0.185, 0.188), seg=38, rings=26, keep=lambda p: (p.z > 0.885) or (p.y > 0.010)), hair, "head")
    add_part("hair_back_top", prim_sphere((0, 0.090, 0.804), (0.175, 0.100, 0.150), seg=28, rings=18), hair, "head")
    add_part("hair_back_mid", prim_sphere((0, 0.118, 0.680), (0.165, 0.075, 0.205), seg=28, rings=20), hair, "head")
    add_part("hair_back_low", prim_sphere((0, 0.125, 0.525), (0.140, 0.060, 0.150), seg=28, rings=18), hair_d, "head")
    add_part("hair_tip_c", prim_sphere((0, 0.130, 0.415), (0.100, 0.045, 0.105), seg=24, rings=16), hair_l, "head")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"hair_side_vol_{side}", prim_sphere((s * 0.165, 0.025, 0.790), (0.055, 0.075, 0.115), seg=24, rings=16), hair_d, "head")
        add_part(f"hair_back_side_{side}", prim_sphere((s * 0.118, 0.100, 0.660), (0.070, 0.062, 0.190), seg=26, rings=18), hair_d, "head")
        add_part(f"hair_curl_{side}", prim_sphere((s * 0.125, 0.108, 0.470), (0.048, 0.042, 0.085), seg=22, rings=14), hair_l, "head")
        # long front lock
        if s > 0:
            add_part(f"front_lock_{side}", prim_sphere((s * 0.158, -0.070, 0.780), (0.045, 0.055, 0.140), seg=24, rings=16, rot=(0.05, s * 0.10, s * 0.08)), hair, "head")
            add_part(f"front_lock_tip_{side}", prim_sphere((s * 0.165, -0.075, 0.645), (0.034, 0.042, 0.105), seg=22, rings=14), hair_l, "head")
        else:
            add_part(f"front_lock_{side}", prim_sphere((s * 0.162, -0.050, 0.820), (0.034, 0.050, 0.100), seg=22, rings=14, rot=(0.05, s * 0.12, s * 0.10)), hair_d, "head")
    # side-swept bangs (covering more on the left/right)
    for i, (x, y, z, sx, sy, sz, ry, rz, mat) in enumerate([
        (-0.132, -0.104, 0.905, 0.050, 0.038, 0.085, 0.30, -0.15, hair_d),
        (-0.070, -0.138, 0.922, 0.055, 0.042, 0.094, 0.24, -0.10, hair_l),
        (-0.004, -0.150, 0.928, 0.055, 0.042, 0.088, 0.16, -0.05, hair),
        (0.060, -0.140, 0.925, 0.050, 0.040, 0.082, -0.10, 0.04, hair),
        (0.124, -0.108, 0.908, 0.048, 0.038, 0.080, -0.26, 0.10, hair_d),
    ]):
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, rz)), mat, "head")

    # feather hair ornament (left side, +X) + gold brooch — fan in XZ plane
    hf_base = (0.150, -0.072, 0.905)
    for k, (ang, ln, mat) in enumerate([
        (0.92, 0.110, feather_c),
        (1.14, 0.135, feather_b),
        (1.36, 0.105, feather_a),
    ]):
        dx, dz = math.sin(ang), math.cos(ang)
        cx = hf_base[0] + dx * ln * 0.42
        cz = hf_base[2] + dz * ln * 0.42
        add_part(f"hair_feather_{k}", prim_sphere((cx, hf_base[1], cz), (0.036, 0.014, ln * 0.5), seg=20, rings=14, rot=(0.05, ang, 0)), mat, "head")
        tx = hf_base[0] + dx * ln * 0.84
        tz = hf_base[2] + dz * ln * 0.84
        add_part(f"hair_feather_tip_{k}", prim_sphere((tx, hf_base[1], tz), (0.022, 0.011, ln * 0.12), seg=16, rings=10, rot=(0.05, ang, 0)), gold, "head")
    add_part("hair_brooch", prim_star(0.034, 0.015, 0.014), gold, "head", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x + 0.128, -0.112 + p.z * -1.0, 0.890 + p.y)

    add_neck(skin)

    # off-shoulder plum gown bodice
    add_part("bodice", prim_sphere((0, 0.0, 0.580), (0.132, 0.106, 0.138), seg=32, rings=20), plum, "chest")
    # bare shoulder / neckline skin patch
    add_part("decolletage", prim_sphere((0, -0.052, 0.662), (0.105, 0.055, 0.048), seg=24, rings=14), skin, "chest")
    add_part("neckline_trim_l", prim_sphere((0.050, -0.098, 0.648), (0.044, 0.018, 0.017), seg=20, rings=12, rot=(0, 0, -0.35)), violet, "chest")
    add_part("neckline_trim_r", prim_sphere((-0.050, -0.098, 0.648), (0.044, 0.018, 0.017), seg=20, rings=12, rot=(0, 0, 0.35)), violet, "chest")
    # gold opera necklace + pendant
    add_part("necklace", prim_torus((0, -0.025, 0.686), 0.064, 0.006, axis="Z", seg_u=28, seg_v=6), gold, "chest", recalc=True)
    add_part("pendant", prim_sphere((0, -0.105, 0.648), (0.022, 0.012, 0.028), seg=16, rings=10), gold, "chest")
    # waist sash + back bow
    add_part("sash", prim_torus((0, 0.0, 0.492), 0.120, 0.022, axis="Z", seg_u=32, seg_v=10), magenta, "spine", recalc=True)
    add_part("sash_gem", prim_star(0.032, 0.014, 0.014), gold, "spine", recalc=True)
    ob = PARTS[-1]
    for v in ob.data.vertices:
        p = v.co
        v.co = (p.x, -0.124 + p.z * -1.0, 0.492 + p.y)
    for s in (1, -1):
        add_part(f"bow_{s}", prim_sphere((s * 0.068, 0.130, 0.492), (0.080, 0.030, 0.050), seg=22, rings=14, rot=(0, 0, s * 0.30)), magenta, "spine")
        add_part(f"bow_tail_{s}", prim_sphere((s * 0.075, 0.140, 0.360), (0.038, 0.020, 0.125), seg=20, rings=14, rot=(0.10, 0, s * 0.16)), violet, "spine")
    add_part("bow_center", prim_sphere((0, 0.154, 0.492), (0.032, 0.024, 0.032), seg=16, rings=10), gold, "spine")

    # sleeves: puff shoulders + fitted dark sleeves + gold bracelets
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"puff_{side}", prim_sphere((s * 0.118, 0.005, 0.648), (0.064, 0.064, 0.064), seg=24, rings=16), plum, f"upper_{side}")
        add_part(f"puff_trim_{side}", prim_torus((s * 0.150, 0.004, 0.648), 0.046, 0.011, axis="X", seg_u=22, seg_v=8), gold, f"upper_{side}", recalc=True)
        add_part(f"sleeve_upper_{side}", prim_capsule((s * 0.155, 0.004, 0.630), (s * 0.222, 0.006, 0.627), 0.047, 0.043, seg=24, rings=5), plum, f"upper_{side}")
        add_part(f"elbow_{side}", prim_sphere((s * 0.222, 0.006, 0.627), (0.045, 0.045, 0.047), seg=22, rings=14), plum, f"elbow_{side}")
        add_part(f"sleeve_lower_{side}", prim_capsule((s * 0.225, 0.006, 0.627), (s * 0.322, 0.002, 0.624), 0.043, 0.038, seg=24, rings=5), plum, f"elbow_{side}")
        add_part(f"bracelet_{side}", prim_torus((s * 0.318, 0.002, 0.624), 0.038, 0.012, axis="X", seg_u=24, seg_v=8), gold, f"elbow_{side}", recalc=True)
        add_basic_hand(side, s, skin)

    # feathered layered gown skirt
    add_part("skirt_base", prim_lathe([(0.0, 0.0), (0.130, 0.0), (0.195, -0.11), (0.235, -0.245), (0.215, -0.255), (0.0, -0.255)], center=(0, 0.0, 0.482), seg=44), plum, "pelvis", recalc=True)
    add_part("skirt_hem", prim_torus((0, 0.0, 0.232), 0.224, 0.014, axis="Z", seg_u=44, seg_v=8), gold, "pelvis", recalc=True)
    # feather petal layers around skirt (two rings)
    for ring, (z, r, cnt, mats, sc) in enumerate([
        (0.390, 0.165, 10, (violet, plum, magenta), 0.085),
        (0.300, 0.210, 12, (feather_b, plum_d, feather_c), 0.095),
    ]):
        for i in range(cnt):
            ang = 2 * math.pi * i / cnt + (0.16 if ring else 0.0)
            x = r * math.sin(ang)
            y = -r * math.cos(ang)
            mat = mats[i % len(mats)]
            add_part(f"skirt_feather_{ring}_{i}", prim_sphere((x, y, z), (0.040, 0.022, sc), seg=16, rings=12, rot=(0.25, 0, -ang)), mat, "pelvis")
    # soft front slit skin hint? no.

    # legs: dark stockings + ankle boots
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"leg_{side}", prim_capsule((s * 0.056, 0.0, 0.400), (s * 0.057, 0.010, 0.115), 0.047, 0.035, seg=22, rings=6), stocking, f"knee_{side}")
        add_part(f"boot_sole_{side}", prim_sphere((s * 0.058, -0.036, 0.022), (0.056, 0.125, 0.022), seg=24, rings=14), boot, f"ankle_{side}")
        add_part(f"boot_body_{side}", prim_sphere((s * 0.058, -0.032, 0.068), (0.054, 0.112, 0.060), seg=24, rings=16), boot, f"ankle_{side}")
        add_part(f"boot_shaft_{side}", prim_capsule((s * 0.057, 0.012, 0.075), (s * 0.057, 0.012, 0.160), 0.050, 0.048, seg=20, rings=5), boot, f"ankle_{side}")
        add_part(f"boot_trim_{side}", prim_torus((s * 0.057, 0.012, 0.158), 0.048, 0.010, axis="Z", seg_u=22, seg_v=8), boot_trim, f"ankle_{side}", recalc=True)
        add_part(f"boot_toe_{side}", prim_sphere((s * 0.058, -0.125, 0.052), (0.034, 0.030, 0.030), seg=18, rings=12), boot_trim, f"ankle_{side}")
        add_part(f"boot_heel_{side}", prim_sphere((s * 0.058, 0.040, 0.020), (0.028, 0.028, 0.020), seg=14, rings=10), boot_trim, f"ankle_{side}")

    # large feathered wings on back (radial feather fan, back is +Y)
    for s, side in ((1, "r"), (-1, "l")):
        specs = [
            (0.52, 0.32, feather_a),
            (0.72, 0.37, feather_b),
            (0.92, 0.36, feather_a),
            (1.12, 0.32, feather_c),
            (1.32, 0.27, feather_b),
        ]
        add_feather_wing("wing", s, side, (0.060, 0.215, 0.590), specs, width=0.062, thick=0.022, tip_mat=gold, tip_pos=0.93, tip_scale=0.62)

    # vintage gold microphone in the right hand (character right = negative X)
    add_part("mic_handle", prim_cylinder((-0.392, -0.010, 0.612), (-0.392, -0.010, 0.722), 0.015, 0.012, seg=14), mic_dark, "palm_r")
    add_part("mic_handle_band", prim_torus((-0.392, -0.010, 0.672), 0.015, 0.005, axis="Z", seg_u=16, seg_v=6), mic_gold, "palm_r", recalc=True)
    add_part("mic_grille", prim_sphere((-0.392, -0.010, 0.752), (0.038, 0.038, 0.040), seg=22, rings=14), mic_gold, "palm_r")
    add_part("mic_grille_band", prim_torus((-0.392, -0.010, 0.746), 0.034, 0.005, axis="Z", seg_u=22, seg_v=6), mic_dark, "palm_r", recalc=True)
    add_part("mic_grille_top", prim_sphere((-0.392, -0.010, 0.792), (0.020, 0.020, 0.012), seg=16, rings=10), mic_gold, "palm_r")

    obj = finalize(arm, "nightingale", OUT_DIR)
    return obj


BUILDERS = {
    "redvan": build_redvan,
    "moonwing": build_moonwing,
    "star": build_star,
    "nightingale": build_nightingale,
}


def main():
    for cid in ONLY:
        cid = cid.strip()
        if cid not in BUILDERS:
            print("skip unknown", cid)
            continue
        arm = reset_scene()
        obj = BUILDERS[cid](arm)
        render_views(cid, RENDER_DIR)


main()
