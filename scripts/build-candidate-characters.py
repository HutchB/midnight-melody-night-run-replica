#!/usr/bin/env python3
"""Build brand-new chibi characters in Blender (redvan / moonwing / star /
nightingale candidates + the playable doubao / dounailong / whalegirl models).

All characters reuse the original 151-bone armature from the golden GLB so any
design is rigged/animated in game immediately (body, arms, legs, head, hair,
tail, skirt and props all follow the skeleton). Geometry is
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


def add_part(name, prim, mat, bone, smooth=True, recalc=False, uv_fn=None, weights=None, uvs=None):
    verts, faces = prim
    if not verts:
        return None
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    if uvs is not None:
        uvl = mesh.uv_layers.new(name="UVMap")
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                vi = mesh.loops[li].vertex_index
                uvl.data[li].uv = uvs[vi]
    elif uv_fn is not None:
        uvl = mesh.uv_layers.new(name="UVMap")
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                vi = mesh.loops[li].vertex_index
                uvl.data[li].uv = uv_fn(verts[vi])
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
    if weights is None:
        vg = obj.vertex_groups.new(name=bone)
        vg.add(list(range(len(mesh.vertices))), 1.0, "REPLACE")
    else:
        groups = {}
        for vi, v in enumerate(mesh.vertices):
            wd = weights(tuple(v.co))
            tot = sum(max(0.0, w) for w in wd.values()) or 1.0
            for bn, w in wd.items():
                w = max(0.0, w) / tot
                if w < 0.01:
                    continue
                if bn not in groups:
                    groups[bn] = obj.vertex_groups.new(name=bn)
                groups[bn].add([vi], w, "REPLACE")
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
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = -0.42
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 720
    scene.render.resolution_y = 720
    world = bpy.data.worlds.new("W")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.055, 0.045, 0.105, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.45
    scene.world = world
    for lname, loc, energy, color in (
        ("key", (1.7, -2.5, 2.3), 180, (1.0, 0.96, 0.92)),
        ("fill", (-2.1, -1.5, 1.5), 70, (0.66, 0.78, 1.0)),
        ("rim", (0.5, 2.3, 1.9), 130, (1.0, 0.66, 0.84)),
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
def prim_anime_head(center=(0.0, 0.0, 0.845), radii=(0.185, 0.168, 0.170), seg=48, rings=36, chin=0.31, flatten=0.12, chin_fwd=0.060):
    """Stylised chibi/anime head: ellipsoid base with a tapered jaw/chin and a
    slightly flattened front face (instead of a plain ball). UVs follow the
    original unit-sphere directions so the equirect face paint still maps on."""
    cx, cy, cz = center
    rx, ry, rz = radii

    def unit_verts():
        out = [(0.0, 0.0, 1.0)]
        for j in range(1, rings):
            phi = math.pi * j / rings
            for i in range(seg):
                th = 2 * math.pi * i / seg
                out.append((math.sin(phi) * math.cos(th), math.sin(phi) * math.sin(th), math.cos(phi)))
        out.append((0.0, 0.0, -1.0))
        faces = []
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
        return out, faces

    uv, faces = unit_verts()
    verts, uvs = [], []
    for ux, uy, uz in uv:
        lon = math.atan2(ux, -uy)
        lat = math.asin(max(-1.0, min(1.0, uz)))
        uvs.append((0.5 + lon / (2 * math.pi), 0.5 + lat / math.pi))
        front = max(0.0, -uy)
        low = smoothstep(0.10, -0.95, uz)  # 0 above centre, 1 at the bottom pole
        taper = 1.0 - chin * (low ** 1.35) * (0.66 + 0.34 * front)
        x = ux * taper * 0.945
        # flatten the front face plane (less ball-like / more sculpted)
        y = uy * (1.0 - flatten * smoothstep(0.20, 0.95, max(0.0, -uy)))
        # pull the chin tip softly forward and slightly down
        y -= chin_fwd * (low ** 2.2) * (front ** 2)
        # soft cheek fullness around the lower-mid face -> heart/oval contour
        cheek = math.exp(-((uz + 0.34) / 0.26) ** 2) * max(0.0, -uy)
        x += ux * 0.040 * cheek * (1.0 - low * 0.62)
        z = uz - 0.012 * (low ** 2.4) * (front ** 1.5)
        verts.append((cx + x * rx, cy + y * ry, cz + z * rz))
    return verts, faces, uvs


def face_surface_y(x, z, rx=0.185, rz=0.170, cz=0.845, cy=0.0, ry=0.168):
    q = 1.0 - (x / rx) ** 2 - ((z - cz) / rz) ** 2
    return cy - ry * math.sqrt(max(0.01, q))


def make_face_material(name, png_path, rough=0.56):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_backface_culling = False
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = 0.0
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    img = bpy.data.images.load(png_path, check_existing=False)
    img.colorspace_settings.name = "sRGB"
    tex.image = img
    tex.interpolation = "Linear"
    mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return mat


def add_head_base(m_skin, m_skin_d, radii=(0.185, 0.168, 0.170), center=(0, 0, 0.845), ear_scale=1.0, face_png=None, anime=False):
    cx, cy, cz = center
    if face_png:
        rx, ry, rz = radii
        face_mat = make_face_material(f"face_{os.path.basename(face_png)}", face_png)

        def uv_fn(p):
            ux = (p[0] - cx) / rx
            uy = (p[1] - cy) / ry
            uz = (p[2] - cz) / rz
            ln = math.sqrt(ux * ux + uy * uy + uz * uz) or 1.0
            ux, uy, uz = ux / ln, uy / ln, uz / ln
            lon = math.atan2(ux, -uy)
            lat = math.asin(max(-1.0, min(1.0, uz)))
            return (0.5 + lon / (2 * math.pi), 0.5 + lat / math.pi)

        if anime:
            hv, hf, huv = prim_anime_head(center, radii)
            add_part("head", (hv, hf), face_mat, "head", uvs=huv)
        else:
            add_part("head", prim_sphere(center, radii, seg=48, rings=32), face_mat, "head", uv_fn=uv_fn)
    else:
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
    skin = make_mat("rv_skin", "#e6af82", 0.62)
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

    # head + painted face texture (flush anime features, no protruding eye spheres)
    add_head_base(skin, skin_d, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-redvan.png"))
    for s, side in ((-1, "r"), (1, "l")):
        # sideburn / ear tuft
        add_part(f"sideburn_{side}", prim_sphere((s * 0.160, -0.045, 0.812), (0.030, 0.050, 0.070), seg=20, rings=12, rot=(0.05, s * -0.18, s * 0.16)), hair, "head")

    # spiky dark hair
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.197, 0.181, 0.183), seg=36, rings=24, keep=lambda p: (p.z > 0.115) or (p.y > 0.020)), hair, "head")
    add_part("hair_back", prim_sphere((0, 0.085, 0.808), (0.165, 0.085, 0.132), seg=28, rings=18), hair, "head")
    add_part("hair_nape", prim_sphere((0, 0.103, 0.712), (0.112, 0.058, 0.060), seg=22, rings=14), hair_l, "head")
    for i, (x, y, z, sx, sy, sz, ry, tone) in enumerate([
        (-0.132, -0.074, 0.958, 0.050, 0.036, 0.062, 0.34, "d"),
        (-0.070, -0.108, 0.976, 0.052, 0.038, 0.058, 0.20, "l"),
        (0.000, -0.115, 0.988, 0.050, 0.038, 0.052, -0.04, "d"),
        (0.070, -0.108, 0.976, 0.052, 0.038, 0.058, -0.20, "l"),
        (0.132, -0.074, 0.958, 0.050, 0.036, 0.062, -0.34, "d"),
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
    skin = make_mat("mw_skin", "#f4cdb8", 0.62)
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

    add_head_base(skin, skin_d, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-moonwing.png"))
    for s, side in ((-1, "r"), (1, "l")):
        # gold drop earring
        add_part(f"earring_{side}", prim_sphere((s * 0.190, -0.018, 0.792), (0.014, 0.014, 0.022), seg=16, rings=10), gold, "head")

    # long silver-blue hair
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.199, 0.185, 0.186), seg=38, rings=26, keep=lambda p: (p.z > 0.115) or (p.y > 0.020)), hair, "head")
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
        (-0.132, -0.076, 0.958, 0.052, 0.034, 0.062, 0.22, hair_d),
        (-0.068, -0.110, 0.978, 0.052, 0.036, 0.058, 0.12, hair),
        (0.002, -0.115, 0.990, 0.048, 0.036, 0.050, -0.04, hair_l),
        (0.070, -0.110, 0.978, 0.052, 0.036, 0.058, -0.14, hair),
        (0.132, -0.076, 0.958, 0.050, 0.034, 0.062, -0.24, hair_d),
    ]):
        add_part(f"bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, 0)), mat, "head")
    # star hairpin on the side (painted crescent mark sits on the forehead)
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
    skin = make_mat("st_skin", "#f0c29c", 0.62)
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

    add_head_base(skin, skin_d, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-star.png"))
    for s, side in ((-1, "r"), (1, "l")):
        # round glasses frames + temples
        add_part(f"glasses_rim_{side}", prim_torus((s * 0.070, -0.183, 0.852), 0.050, 0.005, axis="Y", seg_u=28, seg_v=8), frame, "head", recalc=True)
        add_part(f"glasses_temple_{side}", prim_cylinder((s * 0.120, -0.176, 0.854), (s * 0.168, -0.030, 0.854), 0.004, 0.004, seg=8), frame, "head")
    add_part("glasses_bridge", prim_cylinder((-0.015, -0.184, 0.856), (0.015, -0.184, 0.856), 0.005, 0.005, seg=8), frame, "head")

    # fluffy indigo hair + ahoge
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.854), (0.200, 0.185, 0.187), seg=38, rings=26, keep=lambda p: (p.z > 0.115) or (p.y > 0.020)), hair, "head")
    add_part("hair_back", prim_sphere((0, 0.085, 0.808), (0.170, 0.090, 0.138), seg=28, rings=18), hair, "head")
    add_part("hair_nape", prim_sphere((0, 0.105, 0.708), (0.115, 0.060, 0.064), seg=22, rings=14), hair_d, "head")
    for i, (x, y, z, sx, sy, sz, ry, mat) in enumerate([
        (-0.132, -0.072, 0.958, 0.050, 0.036, 0.062, 0.34, hair_d),
        (-0.070, -0.108, 0.976, 0.052, 0.038, 0.058, 0.16, hair),
        (0.000, -0.115, 0.988, 0.050, 0.038, 0.052, -0.06, hair_l),
        (0.070, -0.108, 0.976, 0.052, 0.038, 0.058, -0.22, hair),
        (0.132, -0.074, 0.958, 0.050, 0.036, 0.062, -0.34, hair_d),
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
    skin = make_mat("ng_skin", "#eabba0", 0.6)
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

    add_head_base(skin, skin_d, radii=(0.185, 0.168, 0.170), face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-nightingale.png"))
    for s, side in ((-1, "r"), (1, "l")):
        # gold drop earring
        add_part(f"earring_top_{side}", prim_sphere((s * 0.188, -0.022, 0.802), (0.010, 0.010, 0.010), seg=12, rings=8), gold, "head")
        add_part(f"earring_drop_{side}", prim_sphere((s * 0.190, -0.024, 0.768), (0.014, 0.014, 0.026), seg=14, rings=10), magenta, "head")

    # long wavy plum hair with side-swept bang
    add_part("hair_cap", prim_sphere_piece((0, 0.010, 0.852), (0.200, 0.185, 0.188), seg=38, rings=26, keep=lambda p: (p.z > 0.115) or (p.y > 0.020)), hair, "head")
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
        (-0.132, -0.076, 0.958, 0.050, 0.036, 0.064, 0.28, -0.12, hair_d),
        (-0.070, -0.110, 0.978, 0.054, 0.038, 0.060, 0.22, -0.08, hair_l),
        (0.000, -0.116, 0.990, 0.054, 0.038, 0.052, 0.14, -0.04, hair),
        (0.068, -0.110, 0.978, 0.050, 0.036, 0.058, -0.10, 0.04, hair),
        (0.130, -0.078, 0.958, 0.048, 0.034, 0.062, -0.26, 0.08, hair_d),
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


# ═════════════════════════════════════════════════════════════════════════════
# Shared helpers for the Doubao / DeepSeek batch
# ═════════════════════════════════════════════════════════════════════════════
def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a) if b != a else 0.0))
    return t * t * (3 - 2 * t)


def head_surf_pt(x, z, out=0.010, rx=0.200, ry=0.184, rz=0.192, cy=0.008, cz=0.848):
    """A point on the front surface of a hair ellipsoid around the head."""
    q = 1.0 - (x / rx) ** 2 - ((z - cz) / rz) ** 2
    y = cy - ry * math.sqrt(max(0.025, q)) - out
    return (x, y, z)


def prim_lock(points, widths, thick, seg=10, center=None, normal_hint=(0, -1, 0), caps=True):
    """Smooth tapered ribbon / hair-lock built around a 3D curve.

    widths/thick are full sizes per control point. If center is given, the
    thickness axis points radially away from it (great for hair hugging a head);
    otherwise normal_hint gives the thickness direction.
    """
    pts = [Vector(p) for p in points]
    n = len(pts)
    if isinstance(widths, (int, float)):
        widths = [widths] * n
    if isinstance(thick, (int, float)):
        thick = [thick] * n
    cvec = Vector(center) if center is not None else None
    hint = Vector(normal_hint)
    verts, rings = [], []
    for i, pt in enumerate(pts):
        if i == 0:
            tan = pts[1] - pts[0]
        elif i == n - 1:
            tan = pts[-1] - pts[-2]
        else:
            tan = pts[i + 1] - pts[i - 1]
        if tan.length < 1e-6:
            tan = Vector((0, 0, 1))
        tan.normalize()
        if cvec is not None:
            d = pt - cvec
            if d.length < 1e-5:
                d = hint.copy()
        else:
            d = hint.copy()
        d = d - tan * d.dot(tan)
        if d.length < 1e-5:
            alt = Vector((1, 0, 0)) if abs(tan.x) < 0.9 else Vector((0, 1, 0))
            d = alt - tan * alt.dot(tan)
        d.normalize()
        wdir = tan.cross(d)
        if wdir.length < 1e-5:
            wdir = Vector((1, 0, 0))
        wdir.normalize()
        tdir = wdir.cross(tan).normalized()
        if tdir.dot(d) < 0:
            tdir = -tdir
        base = len(verts)
        rings.append(base)
        hw = widths[i] * 0.5
        ht = max(0.0006, thick[i] * 0.5)
        for j in range(seg):
            ang = 2 * math.pi * j / seg
            off = wdir * (hw * math.cos(ang)) + tdir * (ht * math.sin(ang))
            verts.append(tuple(pt + off))
    faces = []
    for i in range(n - 1):
        a, b = rings[i], rings[i + 1]
        for j in range(seg):
            j2 = (j + 1) % seg
            faces.append((a + j, a + j2, b + j2, b + j))
    if caps:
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


def prim_ruffle(center, R, r, a0, a1, axis="Z", seg_u=72, seg_v=8, pleats=12, amp=0.012, closed=False, scallop=True):
    """Pleated ruffled band / ring (headdress frill, cuffs, skirt petticoat)."""
    verts, faces = [], []
    rows = seg_u if closed else seg_u + 1
    for i in range(rows):
        t = i / seg_u
        u = a0 + (a1 - a0) * t
        if scallop:
            rad = R + amp * (0.5 + 0.5 * abs(math.sin(pleats * math.pi * t)))
            rr = r * (0.82 + 0.18 * abs(math.cos(pleats * math.pi * t)))
        else:
            rad = R + amp * math.sin(pleats * 2 * math.pi * t)
            rr = r * (0.86 + 0.14 * math.cos(pleats * 2 * math.pi * t))
        cu, su = math.cos(u), math.sin(u)
        for j in range(seg_v):
            v = 2 * math.pi * j / seg_v
            cv, sv = math.cos(v), math.sin(v)
            a = (rad + rr * cv) * cu
            b = (rad + rr * cv) * su
            c = rr * sv
            if axis == "X":
                px, py, pz = c, a, b
            elif axis == "Y":
                px, py, pz = a, c, b
            else:
                px, py, pz = a, b, c
            verts.append((px + center[0], py + center[1], pz + center[2]))
    total = rows if closed else rows - 1
    for i in range(total):
        i2 = (i + 1) % rows if closed else i + 1
        a = i * seg_v
        b = i2 * seg_v
        for j in range(seg_v):
            j2 = (j + 1) % seg_v
            faces.append((a + j, a + j2, b + j2, b + j))
    return verts, faces


def place_decal(prefix, prim, mat, pos, out_dir, up_dir, bone, scale=1.0):
    """Place a flat XY-plane decal (star, etc.) onto a surface facing out_dir."""
    verts, faces = prim
    outv = Vector(out_dir).normalized()
    upv = Vector(up_dir)
    upv = upv - outv * upv.dot(outv)
    if upv.length < 1e-5:
        upv = Vector((0, 0, 1)) - outv * outv.z
    upv.normalize()
    rightv = upv.cross(outv).normalized()
    p0 = Vector(pos)
    pts = [tuple(p0 + rightv * (x * scale) + upv * (y * scale) + outv * (z * scale)) for x, y, z in verts]
    return add_part(prefix, (pts, faces), mat, bone, recalc=True)


def add_doubao_bob(prefix, m_hair, m_hair_l, m_hair_d, scale=1.0, long_side=-1):
    """Sleek side-parted chin-length brown bob built from soft rounded locks."""
    s = scale

    def surf(x, z, out=0.010):
        return head_surf_pt(x * s, z, out=out, rx=0.200 * s, ry=0.184 * s, rz=0.192 * s, cy=0.008, cz=0.848)

    def L(name, pts, widths, thick, mat, center=(0, 0.004, 0.848), seg=14):
        add_part(
            f"{prefix}_{name}",
            prim_lock(pts, [w * s for w in widths], [t * s for t in thick], seg=seg, center=center),
            mat,
            "head",
        )

    add_part(
        f"{prefix}_cap",
        prim_sphere_piece((0, 0.012, 0.854), (0.203 * s, 0.189 * s, 0.195 * s), seg=44, rings=30, keep=lambda p: (p.z > 0.118) or (p.y > 0.018)),
        m_hair,
        "head",
    )
    add_part(f"{prefix}_back", prim_sphere((0, 0.055, 0.800), (0.188 * s, 0.150 * s, 0.155 * s), seg=40, rings=26), m_hair, "head")
    add_part(f"{prefix}_nape", prim_sphere((0, 0.042, 0.712), (0.178 * s, 0.142 * s, 0.098 * s), seg=34, rings=20), m_hair_d, "head")

    for sg in (-1, 1):
        side_tag = "r" if sg < 0 else "l"
        pts = [
            surf(sg * 0.100, 0.978, out=0.006),
            surf(sg * 0.148, 0.955, out=0.009),
            surf(sg * 0.172, 0.915, out=0.012),
            (sg * 0.176 * s, -0.082, 0.862),
            (sg * 0.179 * s, -0.076, 0.796),
            (sg * 0.172 * s, -0.056, 0.738),
            (sg * 0.152 * s, -0.060, 0.700),
        ]
        widths = [0.042, 0.064, 0.078, 0.084, 0.080, 0.066, 0.036]
        thick = [0.020, 0.030, 0.038, 0.042, 0.040, 0.032, 0.016]
        L(f"side_{side_tag}", pts, widths, thick, m_hair)
        # subtle outer highlight strand (same hue family, soft)
        L(
            f"side_hi_{side_tag}",
            [(p[0] * 1.006, p[1] - 0.010, p[2]) for p in pts[2:6]],
            [0.020, 0.028, 0.028, 0.020],
            [0.012, 0.014, 0.014, 0.010],
            m_hair_l,
            center=(0, 0.0, 0.848),
        )

    # big side-swept fringe across the forehead (part near +X)
    L(
        "bang_main",
        [
            surf(0.020, 1.000, out=0.010),
            surf(-0.025, 0.995, out=0.012),
            surf(-0.075, 0.980, out=0.014),
            surf(-0.118, 0.957, out=0.015),
            surf(-0.148, 0.930, out=0.014),
            surf(-0.166, 0.902, out=0.012),
        ],
        [0.040, 0.066, 0.082, 0.090, 0.084, 0.066, 0.036],
        [0.018, 0.028, 0.038, 0.040, 0.036, 0.028, 0.015],
        m_hair,
    )
    L(
        "bang_right",
        [
            surf(0.026, 1.000, out=0.010),
            surf(0.065, 0.988, out=0.012),
            surf(0.104, 0.968, out=0.014),
            surf(0.136, 0.945, out=0.014),
            surf(0.155, 0.925, out=0.012),
        ],
        [0.036, 0.060, 0.070, 0.062, 0.038],
        [0.016, 0.026, 0.032, 0.028, 0.016],
        m_hair,
    )


def add_rice_bowl(prefix, center, bone, m_bronze, m_bronze_d, m_rice, sz=1.0):
    """Bronze bowl piled with white rice (DeepSeek / DouNailong meme prop)."""
    cx, cy, cz = center
    prof = [
        (0.0, 0.0),
        (0.050 * sz, 0.0),
        (0.068 * sz, 0.010 * sz),
        (0.080 * sz, 0.036 * sz),
        (0.085 * sz, 0.060 * sz),
        (0.081 * sz, 0.070 * sz),
        (0.074 * sz, 0.066 * sz),
        (0.062 * sz, 0.044 * sz),
        (0.0, 0.034 * sz),
    ]
    add_part(f"{prefix}_bowl", prim_lathe(prof, center=(cx, cy, cz), seg=36), m_bronze, bone, recalc=True)
    add_part(f"{prefix}_rim", prim_torus((cx, cy, cz + 0.068 * sz), 0.083 * sz, 0.006 * sz, axis="Z", seg_u=32, seg_v=8), m_bronze_d, bone, recalc=True)
    add_part(f"{prefix}_foot", prim_torus((cx, cy, cz + 0.006 * sz), 0.052 * sz, 0.006 * sz, axis="Z", seg_u=28, seg_v=8), m_bronze_d, bone, recalc=True)
    add_part(
        f"{prefix}_rice",
        prim_sphere_piece((cx, cy, cz + 0.055 * sz), (0.073 * sz, 0.073 * sz, 0.043 * sz), seg=24, rings=14, keep=lambda p: p.z > 0.0),
        m_rice,
        bone,
    )
    grains = [(-.035, .015, .006), (.020, -.030, .010), (.038, .022, .002), (-.012, -.020, .014), (-.040, -.025, .000), (.012, .038, .008)]
    for i, (dx, dy, dz) in enumerate(grains):
        add_part(
            f"{prefix}_grain_{i}",
            prim_sphere((cx + dx * sz, cy + dy * sz, cz + 0.080 * sz + dz * sz), (0.012 * sz, 0.008 * sz, 0.008 * sz), seg=12, rings=8),
            m_rice,
            bone,
        )


def add_whale_tail(prefix, seg_mats, fluke_mat, scale=1.0, bone="pelvis"):
    """Whale tail curving out behind the body (+Y) and up to the character's left (+X)."""
    segs = [
        (0.000, 0.130, 0.455, 0.060),
        (0.020, 0.190, 0.425, 0.052),
        (0.060, 0.240, 0.405, 0.045),
        (0.110, 0.285, 0.415, 0.038),
        (0.165, 0.320, 0.455, 0.032),
        (0.218, 0.340, 0.525, 0.027),
        (0.258, 0.350, 0.600, 0.023),
    ]
    for i in range(len(segs) - 1):
        x1, y1, z1, r1 = segs[i]
        x2, y2, z2, r2 = segs[i + 1]
        mat = seg_mats[min(i, len(seg_mats) - 1)]
        add_part(
            f"{prefix}_tail_{i}",
            prim_capsule(
                (x1 * scale, y1 * scale, z1 * scale),
                (x2 * scale, y2 * scale, z2 * scale),
                r1 * scale,
                r2 * scale,
                seg=22,
                rings=8,
            ),
            mat,
            bone,
        )
    base_x, base_y, base_z = 0.258 * scale, 0.350 * scale, 0.600 * scale
    for k, dx in enumerate((-1, 1)):
        cx = base_x + dx * 0.048 * scale
        cz = base_z + 0.060 * scale
        add_part(
            f"{prefix}_fluke_{k}",
            prim_sphere((cx, base_y, cz), (0.036 * scale, 0.024 * scale, 0.090 * scale), seg=20, rings=14, rot=(0.0, dx * 0.62, 0.0)),
            fluke_mat,
            bone,
        )
    add_part(
        f"{prefix}_fluke_mid",
        prim_sphere((base_x, base_y, base_z + 0.018 * scale), (0.030 * scale, 0.024 * scale, 0.040 * scale), seg=18, rings=12),
        fluke_mat,
        bone,
    )


# ═════════════════════════════════════════════════════════════════════════════
# 豆包娘 (Doubao) — rebuilt from the official app icon + 3-view reference:
# sleek side-parted brown bob, fair face with warm brown eyes & coral lips,
# chunky red knit scarf, black crew-neck sweater, charcoal trousers, black shoes.
# ═════════════════════════════════════════════════════════════════════════════
def build_doubao(arm):
    skin = make_mat("db_skin", "#f8d8c4", 0.6)
    skin_d = make_mat("db_skin_d", "#efc5ad", 0.64)
    hair = make_mat("db_hair", "#3a2418", 0.42)
    hair_l = make_mat("db_hair_l", "#4f3524", 0.4)
    hair_d = make_mat("db_hair_d", "#2a1911", 0.46)
    red = make_mat("db_red", "#d42b2e", 0.64)
    red_d = make_mat("db_red_d", "#9f1c22", 0.66)
    red_l = make_mat("db_red_l", "#f04a45", 0.58)
    sweater = make_mat("db_sweater", "#25262e", 0.72)
    sweater_l = make_mat("db_sweater_l", "#363943", 0.68)
    rib = make_mat("db_rib", "#1b1c22", 0.74)
    pants = make_mat("db_pants", "#2c2f38", 0.68)
    pants_l = make_mat("db_pants_l", "#3c404c", 0.64)
    shoe = make_mat("db_shoe", "#1b1c21", 0.4)
    shoe_l = make_mat("db_shoe_l", "#33353e", 0.38)
    sole = make_mat("db_sole", "#26272e", 0.55)
    lace = make_mat("db_lace", "#a7abb8", 0.55)

    add_head_base(skin, skin_d, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-doubao.png"), anime=True)
    add_doubao_bob("db", hair, hair_l, hair_d, scale=1.0, long_side=-1)
    add_neck(skin)

    # charcoal crew-neck sweater
    add_part("db_sweater", prim_sphere((0, -0.002, 0.585), (0.140, 0.112, 0.143), seg=40, rings=26), sweater, "chest")
    add_part("db_hem", prim_torus((0, 0.0, 0.474), 0.124, 0.021, axis="Z", seg_u=38, seg_v=10), rib, "spine", recalc=True)
    add_part("db_hem_line", prim_torus((0, 0.0, 0.492), 0.129, 0.006, axis="Z", seg_u=38, seg_v=8), sweater_l, "spine", recalc=True)
    add_part("db_collar", prim_torus((0, -0.004, 0.690), 0.064, 0.017, axis="Z", seg_u=34, seg_v=10), rib, "chest", recalc=True)
    add_part("db_collar_line", prim_torus((0, -0.003, 0.676), 0.070, 0.006, axis="Z", seg_u=34, seg_v=8), sweater_l, "chest", recalc=True)

    # sleeves
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"db_shoulder_{side}", prim_sphere((sd * 0.116, 0.004, 0.632), (0.063, 0.063, 0.066), seg=28, rings=18), sweater, f"upper_{side}")
        add_part(f"db_sleeve_upper_{side}", prim_capsule((sd * 0.120, 0.004, 0.629), (sd * 0.222, 0.006, 0.627), 0.056, 0.051, seg=26, rings=6), sweater, f"upper_{side}")
        add_part(f"db_elbow_{side}", prim_sphere((sd * 0.222, 0.006, 0.627), (0.051, 0.051, 0.053), seg=24, rings=16), sweater, f"elbow_{side}")
        add_part(f"db_sleeve_lower_{side}", prim_capsule((sd * 0.225, 0.006, 0.627), (sd * 0.318, 0.002, 0.624), 0.050, 0.046, seg=26, rings=6), sweater, f"elbow_{side}")
        add_part(f"db_cuff_{side}", prim_torus((sd * 0.322, 0.002, 0.624), 0.043, 0.015, axis="X", seg_u=26, seg_v=8), rib, f"elbow_{side}", recalc=True)
        add_basic_hand(side, sd, skin)

    # chunky red knit scarf: wrapped loops + diagonal fold + knot + hanging tail with fringe
    add_part("db_scarf_loop_a", prim_torus((0, -0.002, 0.700), 0.078, 0.036, axis="Z", seg_u=36, seg_v=12), red, "chest", recalc=True)
    add_part("db_scarf_loop_b", prim_torus((0, -0.006, 0.682), 0.083, 0.031, axis="Z", seg_u=36, seg_v=12), red_l, "chest", recalc=True)
    add_part(
        "db_scarf_fold",
        prim_lock(
            [(-0.082, -0.050, 0.712), (-0.048, -0.112, 0.690), (0.004, -0.132, 0.666), (0.056, -0.122, 0.646), (0.088, -0.076, 0.632)],
            [0.070, 0.084, 0.086, 0.078, 0.056],
            [0.024, 0.030, 0.032, 0.028, 0.020],
            seg=12,
            normal_hint=(0, -1, 0),
        ),
        red,
        "chest",
        recalc=True,
    )
    add_part("db_scarf_knot", prim_sphere((-0.050, -0.126, 0.660), (0.037, 0.030, 0.036), seg=24, rings=16), red_d, "chest")
    add_part(
        "db_scarf_tail",
        prim_lock(
            [(-0.046, -0.128, 0.648), (-0.036, -0.146, 0.585), (-0.050, -0.152, 0.520), (-0.036, -0.150, 0.462), (-0.040, -0.146, 0.428)],
            [0.062, 0.088, 0.096, 0.092, 0.084],
            [0.018, 0.024, 0.027, 0.025, 0.020],
            seg=12,
            normal_hint=(0, -1, 0),
        ),
        red,
        "chest",
        recalc=True,
    )
    add_part(
        "db_scarf_tail_short",
        prim_lock(
            [(0.024, -0.132, 0.646), (0.046, -0.150, 0.590), (0.040, -0.150, 0.530), (0.052, -0.144, 0.486)],
            [0.050, 0.068, 0.066, 0.056],
            [0.015, 0.020, 0.020, 0.016],
            seg=12,
            normal_hint=(0, -1, 0),
        ),
        red_l,
        "chest",
        recalc=True,
    )
    # knit ribs on the long tail
    for k, z in enumerate((0.565, 0.520, 0.475)):
        add_part(
            f"db_scarf_rib_{k}",
            prim_sphere((-0.040, -0.159, z), (0.040, 0.007, 0.006), seg=18, rings=8),
            red_d,
            "chest",
        )
    for k in range(5):
        fx = -0.076 + k * 0.018
        add_part(
            f"db_fringe_{k}",
            prim_lock([(fx, -0.147, 0.445), (fx - 0.003, -0.149, 0.424), (fx + 0.002, -0.150, 0.408)], [0.015, 0.012, 0.006], [0.014, 0.011, 0.005], seg=8, normal_hint=(0, -1, 0)),
            red_d,
            "spine",
        )

    # charcoal straight trousers
    add_part("db_pelvis", prim_sphere((0, 0.0, 0.452), (0.132, 0.104, 0.084), seg=32, rings=20), pants, "pelvis")
    for sd, side in ((-1, "r"), (1, "l")):
        hx = sd * 0.058
        add_part(f"db_thigh_{side}", prim_capsule((hx, -0.002, 0.428), (hx, 0.0, 0.270), 0.071, 0.061, seg=26, rings=6), pants, f"hip_{side}")
        add_part(f"db_shin_{side}", prim_capsule((hx, -0.001, 0.266), (hx, 0.010, 0.112), 0.060, 0.054, seg=24, rings=6), pants, f"knee_{side}")
        add_part(f"db_crease_{side}", prim_capsule((hx, -0.060, 0.420), (hx, -0.048, 0.130), 0.0045, 0.004, seg=8, rings=4), pants_l, f"hip_{side}")
        add_part(f"db_hem_{side}", prim_torus((hx, 0.012, 0.116), 0.055, 0.010, axis="Z", seg_u=24, seg_v=8), pants_l, f"knee_{side}", recalc=True)
        # black lace-up shoes
        add_part(f"db_sole_{side}", prim_sphere((hx, -0.036, 0.022), (0.061, 0.134, 0.022), seg=28, rings=16), sole, f"ankle_{side}")
        add_part(f"db_shoe_{side}", prim_sphere((hx, -0.035, 0.060), (0.056, 0.120, 0.050), seg=28, rings=18), shoe, f"ankle_{side}")
        add_part(f"db_toe_{side}", prim_sphere((hx, -0.126, 0.055), (0.051, 0.048, 0.038), seg=24, rings=14), shoe_l, f"ankle_{side}")
        add_part(f"db_heel_{side}", prim_sphere((hx, 0.056, 0.063), (0.045, 0.040, 0.046), seg=22, rings=14), shoe, f"ankle_{side}")
        add_part(f"db_tongue_{side}", prim_sphere((hx, -0.044, 0.102), (0.036, 0.038, 0.018), seg=18, rings=10), shoe_l, f"ankle_{side}")
        for k in range(3):
            add_part(f"db_lace_{side}_{k}", prim_sphere((hx, -0.070 - k * 0.025, 0.108 - k * 0.008), (0.030, 0.0055, 0.0055), seg=16, rings=8), lace, f"ankle_{side}")

    obj = finalize(arm, "doubao", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# 豆奶 (DouNai = Doubao × Nailong) — rebuilt from the @BKSLXM 3-view:
# smooth pear-shaped yellow bean-dragon body, cream belly, very short chubby
# limbs with brown claws, Doubao brown bob, big laughing face, bronze rice bowl.
# ═════════════════════════════════════════════════════════════════════════════
def build_dounailong(arm):
    skin = make_mat("dn_skin", "#f7cf49", 0.56)
    skin_d = make_mat("dn_skin_d", "#e9b733", 0.6)
    cream = make_mat("dn_cream", "#fff2cf", 0.64)
    cream_d = make_mat("dn_cream_d", "#f5e2b0", 0.68)
    hair = make_mat("dn_hair", "#3a2418", 0.42)
    hair_l = make_mat("dn_hair_l", "#4f3524", 0.4)
    hair_d = make_mat("dn_hair_d", "#2a1911", 0.46)
    claw = make_mat("dn_claw", "#6b3f1e", 0.42)
    bronze = make_mat("dn_bronze", "#b97b3c", 0.28, metal=0.75)
    bronze_d = make_mat("dn_bronze_d", "#805127", 0.35, metal=0.6)
    rice = make_mat("dn_rice", "#fbf6e8", 0.82)

    add_head_base(skin, skin_d, ear_scale=0.72, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-dounailong.png"), anime=True)
    add_doubao_bob("dn", hair, hair_l, hair_d, scale=1.045, long_side=-1)

    # smooth pear/bean body (one lathe, blended chest/pelvis weights for gentle bending)
    body_profile = [
        (0.0, 0.705), (0.082, 0.705), (0.130, 0.682), (0.160, 0.626),
        (0.176, 0.556), (0.182, 0.480), (0.176, 0.405), (0.158, 0.335),
        (0.124, 0.276), (0.064, 0.242), (0.0, 0.232),
    ]
    add_part(
        "dn_body",
        prim_lathe(body_profile, center=(0, 0, 0), seg=52, scale=(1.0, 0.86, 1.0)),
        skin,
        "chest",
        recalc=True,
        weights=lambda p: {"chest": smoothstep(0.40, 0.58, p[2]) + 0.001, "pelvis": 1.0 - smoothstep(0.40, 0.58, p[2]) + 0.001},
    )
    add_part("dn_belly", prim_sphere((0, -0.124, 0.480), (0.116, 0.045, 0.156), seg=34, rings=22), cream, "chest")

    add_neck(skin, r0=0.062, r1=0.068)

    # chubby short arms with brown claws
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"dn_shoulder_{side}", prim_sphere((sd * 0.118, 0.004, 0.618), (0.071, 0.068, 0.072), seg=28, rings=18), skin, f"upper_{side}")
        add_part(f"dn_arm_upper_{side}", prim_capsule((sd * 0.124, 0.004, 0.616), (sd * 0.218, 0.006, 0.615), 0.067, 0.062, seg=26, rings=6), skin, f"upper_{side}")
        add_part(f"dn_elbow_{side}", prim_sphere((sd * 0.220, 0.006, 0.615), (0.062, 0.061, 0.063), seg=26, rings=16), skin, f"elbow_{side}")
        add_part(f"dn_arm_lower_{side}", prim_capsule((sd * 0.224, 0.006, 0.615), (sd * 0.314, 0.002, 0.612), 0.061, 0.056, seg=26, rings=6), skin, f"elbow_{side}")
        add_part(f"dn_palm_{side}", prim_sphere((sd * 0.365, 0.0, 0.614), (0.055, 0.050, 0.053), seg=26, rings=16), skin, f"palm_{side}")
        for k, (dy, dz) in enumerate(((-0.028, 0.618), (-0.008, 0.618), (0.014, 0.618))):
            add_part(f"dn_finger_{side}_{k}", prim_sphere((sd * 0.408, dy, dz), (0.026, 0.021, 0.022), seg=18, rings=10), skin, f"palm_{side}")
            add_part(f"dn_claw_{side}_{k}", prim_sphere((sd * 0.428, dy, dz + 0.001), (0.014, 0.011, 0.011), seg=14, rings=8), claw, f"palm_{side}")
        add_part(f"dn_thumb_{side}", prim_sphere((sd * 0.350, -0.046, 0.626), (0.024, 0.028, 0.024), seg=18, rings=10), skin, f"palm_{side}")
        add_part(f"dn_thumb_claw_{side}", prim_sphere((sd * 0.338, -0.070, 0.628), (0.013, 0.014, 0.012), seg=14, rings=8), claw, f"palm_{side}")

    # very short chubby legs + rounded feet with brown toe claws
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"dn_thigh_{side}", prim_capsule((sd * 0.086, 0.0, 0.290), (sd * 0.086, 0.0, 0.175), 0.080, 0.074, seg=28, rings=6), skin, f"hip_{side}")
        add_part(f"dn_shin_{side}", prim_capsule((sd * 0.086, -0.002, 0.185), (sd * 0.088, 0.006, 0.078), 0.074, 0.068, seg=26, rings=6), skin, f"knee_{side}")
        add_part(f"dn_foot_{side}", prim_sphere((sd * 0.088, -0.046, 0.052), (0.078, 0.118, 0.052), seg=30, rings=18), skin, f"ankle_{side}")
        for k, dx in enumerate((-0.038, 0.0, 0.038)):
            add_part(f"dn_toe_{side}_{k}", prim_sphere((sd * 0.088 + dx, -0.150, 0.044), (0.020, 0.025, 0.018), seg=16, rings=10), skin, f"ankle_{side}")
            add_part(f"dn_toe_claw_{side}_{k}", prim_sphere((sd * 0.088 + dx, -0.169, 0.039), (0.012, 0.012, 0.010), seg=12, rings=8), claw, f"ankle_{side}")

    # bronze bowl piled with rice resting on the left palm
    add_rice_bowl("dn_bowl", (0.386, -0.012, 0.654), "palm_l", bronze, bronze_d, rice, sz=1.0)

    obj = finalize(arm, "dounailong", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# DeepSeek 鲸鱼娘 (whale girl) — rebuilt from the community Q-version sheet:
# deep-blue → cyan wavy hair + ahoge, fin ears, white pleated maid headdress +
# blue bows, big blue eyes, open smile, navy/white maid dress with gold stars,
# ruffled apron with whale emblem, big back bow, large whale tail, white socks,
# navy Mary Janes, rice bowl.
# ═════════════════════════════════════════════════════════════════════════════
def build_whalegirl(arm):
    skin = make_mat("wg_skin", "#fbe3d6", 0.58)
    skin_d = make_mat("wg_skin_d", "#f0c9ba", 0.64)
    hair_dk = make_mat("wg_hair_dk", "#1b326d", 0.42)
    hair = make_mat("wg_hair", "#2956ae", 0.42)
    hair_mid = make_mat("wg_hair_mid", "#3f86d6", 0.4)
    hair_l = make_mat("wg_hair_l", "#5fb8ed", 0.38)
    hair_tip = make_mat("wg_hair_tip", "#96edff", 0.36)
    white = make_mat("wg_white", "#fcfdff", 0.58)
    white_s = make_mat("wg_white_s", "#e0eaf6", 0.62)
    navy = make_mat("wg_navy", "#1a2550", 0.56)
    navy_d = make_mat("wg_navy_d", "#101836", 0.6)
    navy_l = make_mat("wg_navy_l", "#2b3d78", 0.52)
    blue = make_mat("wg_blue", "#3f8be0", 0.4)
    blue_d = make_mat("wg_blue_d", "#2a5fae", 0.44)
    blue_l = make_mat("wg_blue_l", "#7fc8ff", 0.36)
    sky = make_mat("wg_sky", "#68c4f5", 0.38)
    gem = make_mat("wg_gem", "#7fd6ff", 0.18, emission="#5cc4ff", emission_strength=0.4)
    gold = make_mat("wg_gold", "#e8c46a", 0.26, metal=0.65, emission="#d9a94a", emission_strength=0.12)
    pink = make_mat("wg_pink", "#f3b0c6", 0.44)
    tail_a = make_mat("wg_tail_a", "#223b7a", 0.46)
    tail_b = make_mat("wg_tail_b", "#304f9c", 0.42)
    bronze = make_mat("wg_bronze", "#b97b3c", 0.28, metal=0.75)
    bronze_d = make_mat("wg_bronze_d", "#805127", 0.35, metal=0.6)
    rice = make_mat("wg_rice", "#fbf6e8", 0.82)

    add_head_base(skin, skin_d, ear_scale=0.85, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-whalegirl.png"), anime=True)

    # whale-fin ears: nautical dark-blue fins with pale ruffled underside
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(
            f"wg_fin_{side}",
            prim_lock(
                [(sd * 0.152, 0.006, 0.862), (sd * 0.215, 0.012, 0.868), (sd * 0.270, 0.016, 0.852), (sd * 0.308, 0.020, 0.830)],
                [0.078, 0.094, 0.062, 0.012],
                [0.044, 0.042, 0.030, 0.010],
                seg=12,
                normal_hint=(0, 1, 0),
            ),
            navy_d,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_fin_in_{side}",
            prim_lock(
                [(sd * 0.160, -0.014, 0.848), (sd * 0.218, -0.018, 0.850), (sd * 0.265, -0.014, 0.838), (sd * 0.294, -0.010, 0.822)],
                [0.058, 0.072, 0.048, 0.010],
                [0.026, 0.026, 0.018, 0.006],
                seg=10,
                normal_hint=(0, 1, 0),
            ),
            white_s,
            "head",
        )
        add_part(
            f"wg_fin_edge_{side}",
            prim_lock(
                [(sd * 0.160, -0.020, 0.845), (sd * 0.214, -0.024, 0.845), (sd * 0.258, -0.020, 0.833)],
                [0.040, 0.050, 0.030],
                [0.018, 0.018, 0.012],
                seg=10,
                normal_hint=(0, 1, 0),
            ),
            blue_l,
            "head",
        )

    # ── blue gradient long wavy hair ────────────────────────────────────────
    add_part(
        "wg_hair_cap",
        prim_sphere_piece((0, 0.012, 0.854), (0.204, 0.190, 0.196), seg=44, rings=42, keep=lambda p: (p.z > 0.115) or (p.y > 0.018)),
        hair_dk,
        "head",
    )
    add_part("wg_hair_back_top", prim_sphere((0, 0.065, 0.810), (0.180, 0.132, 0.155), seg=36, rings=24), hair_dk, "head")
    add_part("wg_hair_back_mid", prim_sphere((0, 0.080, 0.700), (0.164, 0.108, 0.160), seg=34, rings=22), hair, "head")
    add_part("wg_hair_back_low", prim_sphere((0, 0.090, 0.590), (0.136, 0.085, 0.130), seg=32, rings=20), hair_mid, "head")

    # flowing back locks placed outside the volume so the wavy silhouette reads clearly
    back_locks = [
        ("c1", [(-0.095, 0.120, 0.820), (-0.150, 0.175, 0.720), (-0.115, 0.205, 0.600), (-0.165, 0.210, 0.490), (-0.140, 0.195, 0.415)], [0.075, 0.095, 0.085, 0.065, 0.026], hair, hair_l),
        ("c2", [(-0.030, 0.120, 0.820), (-0.065, 0.185, 0.710), (-0.020, 0.220, 0.590), (-0.060, 0.225, 0.470), (-0.030, 0.208, 0.395)], [0.080, 0.100, 0.090, 0.062, 0.024], hair, hair_l),
        ("c3", [(0.045, 0.120, 0.820), (0.085, 0.185, 0.710), (0.040, 0.220, 0.580), (0.085, 0.224, 0.460), (0.055, 0.208, 0.385)], [0.080, 0.100, 0.090, 0.064, 0.024], hair_mid, hair_tip),
        ("c4", [(0.115, 0.110, 0.810), (0.165, 0.170, 0.710), (0.130, 0.205, 0.595), (0.170, 0.208, 0.485), (0.145, 0.192, 0.415)], [0.072, 0.090, 0.082, 0.060, 0.024], hair, hair_l),
    ]
    for name, pts, ws, m_top, m_tip in back_locks:
        add_part(
            f"wg_backlock_{name}_up",
            prim_lock(pts[:3], ws[:3], [0.045, 0.048, 0.040], seg=14, normal_hint=(0, 1, 0)),
            m_top,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_backlock_{name}_lo",
            prim_lock(pts[2:], ws[2:], [0.040, 0.030, 0.012], seg=14, normal_hint=(0, 1, 0)),
            m_tip,
            "head",
            recalc=True,
        )
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(
            f"wg_backside_{side}",
            prim_lock(
                [(sd * 0.105, 0.110, 0.790), (sd * 0.155, 0.165, 0.700), (sd * 0.125, 0.195, 0.585), (sd * 0.160, 0.195, 0.480), (sd * 0.140, 0.180, 0.420)],
                [0.080, 0.095, 0.080, 0.055, 0.020],
                [0.044, 0.046, 0.040, 0.028, 0.012],
                seg=14,
                normal_hint=(0, 1, 0),
            ),
            hair,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_backside_tip_{side}",
            prim_lock(
                [(sd * 0.152, 0.188, 0.500), (sd * 0.170, 0.186, 0.448), (sd * 0.152, 0.174, 0.405)],
                [0.050, 0.044, 0.018],
                [0.026, 0.022, 0.008],
                seg=12,
                normal_hint=(0, 1, 0),
            ),
            hair_tip,
            "head",
        )
        # long wavy front side locks framing the face and falling past the shoulders
        add_part(
            f"wg_sidelock_top_{side}",
            prim_lock(
                [(sd * 0.160, -0.050, 0.912), (sd * 0.188, -0.052, 0.842), (sd * 0.202, -0.040, 0.758), (sd * 0.190, -0.048, 0.680)],
                [0.044, 0.066, 0.074, 0.066],
                [0.030, 0.040, 0.044, 0.040],
                seg=14,
                normal_hint=(0, 1, 0),
            ),
            hair,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_sidelock_mid_{side}",
            prim_lock(
                [(sd * 0.194, -0.046, 0.692), (sd * 0.214, -0.036, 0.622), (sd * 0.198, -0.048, 0.552), (sd * 0.214, -0.040, 0.490)],
                [0.064, 0.070, 0.058, 0.040],
                [0.038, 0.040, 0.034, 0.024],
                seg=14,
                normal_hint=(0, 1, 0),
            ),
            hair_mid,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_sidelock_tip_{side}",
            prim_lock(
                [(sd * 0.214, -0.040, 0.502), (sd * 0.202, -0.046, 0.458), (sd * 0.220, -0.042, 0.418)],
                [0.038, 0.034, 0.014],
                [0.022, 0.018, 0.008],
                seg=12,
                normal_hint=(0, 1, 0),
            ),
            hair_tip,
            "head",
        )
        add_part(
            f"wg_sidelock_wave_{side}",
            prim_lock(
                [(sd * 0.176, -0.078, 0.884), (sd * 0.206, -0.070, 0.794), (sd * 0.222, -0.060, 0.704), (sd * 0.208, -0.070, 0.622), (sd * 0.222, -0.064, 0.552)],
                [0.026, 0.036, 0.036, 0.030, 0.016],
                [0.020, 0.026, 0.026, 0.022, 0.012],
                seg=12,
                normal_hint=(0, 1, 0),
            ),
            hair_l,
            "head",
        )

    # face-framing strands in front of the cheeks (make the visible face narrower / oval)
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(
            f"wg_faceframe_{side}",
            prim_lock(
                [(sd * 0.148, -0.068, 0.930), (sd * 0.166, -0.082, 0.872), (sd * 0.172, -0.074, 0.806), (sd * 0.160, -0.066, 0.744), (sd * 0.150, -0.060, 0.706)],
                [0.030, 0.046, 0.052, 0.044, 0.020],
                [0.020, 0.028, 0.030, 0.026, 0.012],
                seg=14,
                normal_hint=(0, 1, 0),
            ),
            hair,
            "head",
            recalc=True,
        )
        add_part(
            f"wg_faceframe_hi_{side}",
            prim_lock(
                [(sd * 0.158, -0.080, 0.905), (sd * 0.176, -0.094, 0.850), (sd * 0.178, -0.086, 0.790)],
                [0.016, 0.024, 0.018],
                [0.012, 0.014, 0.011],
                seg=12,
                normal_hint=(0, 1, 0),
            ),
            hair_mid,
            "head",
        )

    # bangs: curved locks hugging the forehead (part near centre-left)
    def bsurf(x, z, out=0.012):
        return head_surf_pt(x, z, out=out, rx=0.202, ry=0.186, rz=0.194, cy=0.008, cz=0.848)

    bang_defs = [
        ("b1", [bsurf(0.010, 1.000, 0.012), bsurf(-0.030, 0.992, 0.014), bsurf(-0.072, 0.976, 0.016), bsurf(-0.110, 0.956, 0.016), bsurf(-0.140, 0.932, 0.014), bsurf(-0.158, 0.912, 0.011)], [0.032, 0.052, 0.068, 0.072, 0.060, 0.032], [0.020, 0.030, 0.038, 0.040, 0.034, 0.018], hair),
        ("b2", [bsurf(0.020, 1.000, 0.012), bsurf(0.058, 0.990, 0.014), bsurf(0.096, 0.973, 0.016), bsurf(0.132, 0.952, 0.015), bsurf(0.156, 0.932, 0.011)], [0.030, 0.048, 0.062, 0.056, 0.030], [0.018, 0.028, 0.034, 0.030, 0.016], hair),
        ("b3", [bsurf(-0.058, 0.995, 0.014), bsurf(-0.102, 0.978, 0.016), bsurf(-0.145, 0.958, 0.016), bsurf(-0.176, 0.934, 0.013)], [0.026, 0.044, 0.046, 0.028], [0.016, 0.024, 0.026, 0.016], hair_dk),
        ("b4", [bsurf(0.058, 0.995, 0.014), bsurf(0.102, 0.978, 0.016), bsurf(0.145, 0.958, 0.016), bsurf(0.176, 0.934, 0.013)], [0.026, 0.044, 0.046, 0.028], [0.016, 0.024, 0.026, 0.016], hair_dk),
        ("b5", [bsurf(-0.010, 1.001, 0.018), bsurf(-0.022, 0.974, 0.020), bsurf(-0.035, 0.950, 0.018)], [0.020, 0.030, 0.016], [0.012, 0.016, 0.010], hair_mid),
        ("b6", [bsurf(0.020, 1.001, 0.018), bsurf(0.040, 0.974, 0.020), bsurf(0.056, 0.950, 0.018)], [0.018, 0.028, 0.014], [0.011, 0.015, 0.008], hair_mid),
    ]
    for name, pts, ws, ts, mat in bang_defs:
        add_part(f"wg_bang_{name}", prim_lock(pts, ws, ts, seg=12, center=(0, 0.004, 0.848)), mat, "head", recalc=True)

    # ahoge hooking to the right
    add_part(
        "wg_ahoge",
        prim_lock(
            [(0.000, -0.008, 1.018), (0.006, -0.026, 1.074), (0.042, -0.036, 1.116), (0.084, -0.028, 1.112), (0.104, -0.008, 1.078)],
            [0.028, 0.031, 0.028, 0.020, 0.007],
            [0.022, 0.024, 0.022, 0.016, 0.006],
            seg=10,
            normal_hint=(0, 1, 0),
        ),
        hair_mid,
        "head",
        recalc=True,
    )

    # white pleated maid headdress + smooth inner band + blue side bows
    add_part("wg_headband_inner", prim_torus_arc((0, -0.018, 0.862), 0.193, 0.016, math.radians(17), math.radians(163), axis="Y", seg_u=36, seg_v=8), white_s, "head", recalc=True)
    add_part("wg_headband_frill", prim_ruffle((0, -0.018, 0.862), 0.198, 0.022, math.radians(12), math.radians(168), axis="Y", seg_u=88, seg_v=10, pleats=13, amp=0.010), white, "head", recalc=True)
    for sd, side in ((-1, "r"), (1, "l")):
        # blue ribbon bow at each side of the headdress
        add_part(f"wg_hb_loop_a_{side}", prim_sphere((sd * 0.196, -0.056, 0.912), (0.044, 0.020, 0.028), seg=22, rings=14, rot=(0.0, sd * 0.30, sd * 0.45)), blue, "head")
        add_part(f"wg_hb_loop_b_{side}", prim_sphere((sd * 0.200, -0.062, 0.892), (0.036, 0.018, 0.023), seg=20, rings=12, rot=(0.0, sd * -0.22, sd * 0.25)), blue_l, "head")
        add_part(f"wg_hb_knot_{side}", prim_sphere((sd * 0.182, -0.064, 0.902), (0.017, 0.017, 0.017), seg=16, rings=10), blue_d, "head")

    add_neck(skin)

    # ── bodice: white blouse + navy vest/waist + bib + collar bow ───────────
    add_part("wg_blouse", prim_sphere((0, 0.0, 0.604), (0.128, 0.105, 0.130), seg=36, rings=24), white, "chest")
    add_part("wg_bib", prim_sphere((0, -0.101, 0.610), (0.066, 0.022, 0.072), seg=26, rings=16), white, "chest")
    add_part("wg_bodice", prim_sphere((0, 0.0, 0.535), (0.134, 0.113, 0.104), seg=36, rings=24), navy, "chest")
    add_part("wg_collar_ruffle", prim_ruffle((0, 0.0, 0.690), 0.063, 0.014, 0, 2 * math.pi, axis="Z", seg_u=48, seg_v=8, pleats=10, amp=0.005, closed=True), white, "chest", recalc=True)
    for k, z in enumerate((0.640, 0.612, 0.584)):
        add_part(f"wg_bib_btn_{k}", prim_sphere((0, -0.125 + 0.002 * k, z), (0.008, 0.006, 0.008), seg=14, rings=8), white_s, "chest")
    for k, (sx, z) in enumerate(((0.038, 0.560), (0.038, 0.528), (-0.038, 0.560), (-0.038, 0.528))):
        add_part(f"wg_vest_btn_{k}", prim_sphere((sx, -0.116, z), (0.011, 0.008, 0.011), seg=14, rings=8), gold, "chest")
    # navy neck bow with blue gem
    for sd in (1, -1):
        add_part(f"wg_neck_bow_loop_{sd}", prim_sphere((sd * 0.036, -0.113, 0.656), (0.041, 0.020, 0.027), seg=22, rings=12, rot=(0, 0, sd * 0.32)), navy, "chest")
        add_part(f"wg_neck_bow_tail_{sd}", prim_lock([(sd * 0.010, -0.118, 0.640), (sd * 0.030, -0.122, 0.606), (sd * 0.024, -0.120, 0.578)], [0.030, 0.038, 0.018], [0.014, 0.016, 0.008], seg=8, normal_hint=(0, -1, 0)), navy_l, "chest")
    add_part("wg_neck_bow_knot", prim_sphere((0, -0.126, 0.656), (0.021, 0.020, 0.022), seg=18, rings=12), navy_d, "chest")
    add_part("wg_neck_gem", prim_sphere((0, -0.146, 0.656), (0.011, 0.008, 0.012), seg=14, rings=10), gem, "chest")

    # ── skirt: white ruffled petticoat under navy gold-star skirt ───────────
    add_part("wg_waistband", prim_torus((0, 0.0, 0.492), 0.122, 0.018, axis="Z", seg_u=36, seg_v=10), navy_l, "spine", recalc=True)
    add_part("wg_waist_gold", prim_torus((0, 0.0, 0.492), 0.137, 0.004, axis="Z", seg_u=40, seg_v=6), gold, "spine", recalc=True)
    add_part(
        "wg_petticoat",
        prim_lathe([(0.0, 0.0), (0.128, 0.0), (0.184, -0.088), (0.222, -0.215), (0.236, -0.272), (0.224, -0.286), (0.0, -0.286)], center=(0, 0, 0.482), seg=52),
        white,
        "pelvis",
        recalc=True,
    )
    add_part("wg_petticoat_frill", prim_ruffle((0, 0.0, 0.203), 0.230, 0.016, 0, 2 * math.pi, axis="Z", seg_u=112, seg_v=8, pleats=24, amp=0.012, closed=True), white, "pelvis", recalc=True)
    add_part(
        "wg_skirt",
        prim_lathe([(0.0, 0.0), (0.134, 0.0), (0.202, -0.086), (0.252, -0.206), (0.264, -0.244), (0.250, -0.258), (0.0, -0.258)], center=(0, 0, 0.482), seg=52),
        navy,
        "pelvis",
        recalc=True,
    )
    add_part("wg_skirt_hem_line", prim_torus((0, 0.0, 0.240), 0.261, 0.0045, axis="Z", seg_u=56, seg_v=6), gold, "pelvis", recalc=True)
    add_part("wg_skirt_hem_line2", prim_torus((0, 0.0, 0.266), 0.251, 0.0030, axis="Z", seg_u=56, seg_v=6), gold, "pelvis", recalc=True)
    # gold stars & constellation dots on the navy skirt
    for i, (ang_deg, z, sc) in enumerate(((-55, 0.335, 1.0), (-25, 0.305, 0.8), (22, 0.300, 0.85), (55, 0.335, 1.0), (-40, 0.395, 0.65), (42, 0.395, 0.65), (0, 0.285, 0.7))):
        a = math.radians(ang_deg)
        # radius on skirt cone at this z (linear interp between waist & hem)
        rr = 0.136 + (0.482 - z) / 0.256 * (0.262 - 0.136)
        pos = (rr * math.sin(a), -rr * math.cos(a) - 0.004, z)
        outv = (math.sin(a), -math.cos(a), 0.32)
        place_decal(f"wg_skirt_star_{i}", prim_star(0.018 * sc, 0.0075 * sc, 0.006 * sc), gold, pos, outv, (0, 0, 1), "pelvis")
    for i, ang_deg in enumerate((-70, -62, -48, 30, 38, 48, 66)):
        a = math.radians(ang_deg)
        z = 0.37 + (i % 3) * 0.018
        rr = 0.136 + (0.482 - z) / 0.256 * (0.262 - 0.136)
        add_part(f"wg_skirt_dot_{i}", prim_sphere((rr * math.sin(a), -rr * math.cos(a) - 0.004, z), (0.005, 0.004, 0.005), seg=10, rings=6), gold, "pelvis")
    # small ribbon bows on skirt front sides
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"wg_skirt_bow_a_{side}", prim_sphere((sd * 0.156, -0.190, 0.304), (0.030, 0.014, 0.020), seg=18, rings=10, rot=(0.25, sd * 0.3, sd * 0.45)), pink, "pelvis")
        add_part(f"wg_skirt_bow_b_{side}", prim_sphere((sd * 0.156, -0.194, 0.289), (0.026, 0.013, 0.017), seg=16, rings=10, rot=(0.25, sd * -0.2, sd * 0.2)), gold, "pelvis")
        add_part(f"wg_skirt_bow_knot_{side}", prim_sphere((sd * 0.142, -0.200, 0.296), (0.012, 0.011, 0.012), seg=12, rings=8), pink, "pelvis")

    # ── white ruffled apron with blue whale emblem ──────────────────────────
    add_part("wg_apron", prim_sphere((0, -0.192, 0.356), (0.084, 0.030, 0.132), seg=32, rings=20, rot=(-0.33, 0.0, 0.0)), white, "pelvis")
    add_part(
        "wg_apron_ruffle",
        prim_lock(
            [(-0.084, -0.155, 0.306), (-0.068, -0.200, 0.258), (-0.034, -0.225, 0.238), (0.000, -0.232, 0.232), (0.034, -0.225, 0.238), (0.068, -0.200, 0.258), (0.084, -0.155, 0.306)],
            [0.018, 0.024, 0.026, 0.026, 0.026, 0.024, 0.018],
            [0.011, 0.015, 0.016, 0.016, 0.016, 0.015, 0.011],
            seg=10,
            normal_hint=(0, -1, 0),
        ),
        white_s,
        "pelvis",
    )
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(
            f"wg_apron_side_{side}",
            prim_lock(
                [(sd * 0.078, -0.132, 0.452), (sd * 0.086, -0.188, 0.374), (sd * 0.084, -0.202, 0.314)],
                [0.016, 0.020, 0.016],
                [0.011, 0.013, 0.011],
                seg=8,
                normal_hint=(0, -1, 0),
            ),
            white_s,
            "pelvis",
        )
    # whale emblem on apron (enlarged, crisp blue whale)
    add_part("wg_emblem_body", prim_sphere((0, -0.223, 0.344), (0.048, 0.010, 0.028), seg=22, rings=14), blue_d, "pelvis")
    add_part("wg_emblem_belly", prim_sphere((0, -0.233, 0.335), (0.030, 0.004, 0.012), seg=16, rings=8), blue_l, "pelvis")
    add_part("wg_emblem_tail_a", prim_sphere((0.052, -0.223, 0.357), (0.020, 0.006, 0.012), seg=14, rings=8, rot=(0, 0, 0.55)), blue_d, "pelvis")
    add_part("wg_emblem_tail_b", prim_sphere((0.060, -0.223, 0.335), (0.020, 0.006, 0.012), seg=14, rings=8, rot=(0, 0, -0.45)), blue_d, "pelvis")
    add_part("wg_emblem_eye", prim_sphere((-0.024, -0.233, 0.350), (0.006, 0.003, 0.006), seg=10, rings=6), white, "pelvis")
    add_part("wg_emblem_spout", prim_sphere((-0.006, -0.224, 0.386), (0.011, 0.003, 0.011), seg=12, rings=6), sky, "pelvis")

    # ── big white back bow + long tails ──────────────────────────────────────
    for sd in (1, -1):
        add_part(f"wg_back_bow_loop_{sd}", prim_sphere((sd * 0.068, 0.142, 0.492), (0.082, 0.034, 0.056), seg=26, rings=16, rot=(0.0, 0.0, sd * 0.28)), white, "spine")
        add_part(f"wg_back_bow_inner_{sd}", prim_sphere((sd * 0.060, 0.156, 0.492), (0.046, 0.020, 0.030), seg=20, rings=12, rot=(0.0, 0.0, sd * 0.28)), white_s, "spine")
        add_part(
            f"wg_back_bow_tail_{sd}",
            prim_lock(
                [(sd * 0.030, 0.150, 0.472), (sd * 0.054, 0.166, 0.402), (sd * 0.042, 0.164, 0.328), (sd * 0.060, 0.158, 0.272)],
                [0.044, 0.068, 0.060, 0.032],
                [0.017, 0.023, 0.022, 0.012],
                seg=10,
                normal_hint=(0, 1, 0),
            ),
            white,
            "spine",
        )
    add_part("wg_back_bow_knot", prim_sphere((0, 0.160, 0.492), (0.034, 0.026, 0.036), seg=22, rings=14), white, "spine")

    # ── navy puff sleeves + long sleeves + white pleated cuffs ──────────────
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"wg_shoulder_frill_{side}", prim_ruffle((sd * 0.152, 0.004, 0.630), 0.058, 0.014, 0, 2 * math.pi, axis="X", seg_u=40, seg_v=8, pleats=8, amp=0.006, closed=True), white, f"upper_{side}", recalc=True)
        add_part(f"wg_puff_{side}", prim_sphere((sd * 0.175, 0.004, 0.632), (0.062, 0.064, 0.066), seg=28, rings=18), navy, f"upper_{side}")
        add_part(f"wg_sleeve_upper_{side}", prim_capsule((sd * 0.190, 0.004, 0.629), (sd * 0.238, 0.006, 0.627), 0.054, 0.051, seg=26, rings=6), navy, f"upper_{side}")
        add_part(f"wg_elbow_{side}", prim_sphere((sd * 0.240, 0.006, 0.627), (0.051, 0.051, 0.053), seg=24, rings=16), navy, f"elbow_{side}")
        add_part(f"wg_sleeve_lower_{side}", prim_capsule((sd * 0.243, 0.006, 0.627), (sd * 0.316, 0.002, 0.624), 0.049, 0.045, seg=26, rings=6), navy, f"elbow_{side}")
        add_part(f"wg_cuff_line_{side}", prim_torus((sd * 0.316, 0.002, 0.624), 0.048, 0.008, axis="X", seg_u=26, seg_v=8), gold, f"elbow_{side}", recalc=True)
        add_part(f"wg_cuff_frill_{side}", prim_ruffle((sd * 0.331, 0.002, 0.624), 0.046, 0.016, 0, 2 * math.pi, axis="X", seg_u=36, seg_v=8, pleats=8, amp=0.007, closed=True), white, f"elbow_{side}", recalc=True)
        add_basic_hand(side, sd, skin)

    # ── white socks with frills + navy Mary Janes ───────────────────────────
    for sd, side in ((-1, "r"), (1, "l")):
        add_part(f"wg_leg_{side}", prim_capsule((sd * 0.056, 0.0, 0.400), (sd * 0.057, 0.010, 0.112), 0.048, 0.038, seg=24, rings=6), white, f"knee_{side}")
        add_part(f"wg_sock_frill_{side}", prim_ruffle((sd * 0.057, 0.010, 0.148), 0.048, 0.012, 0, 2 * math.pi, axis="Z", seg_u=36, seg_v=8, pleats=9, amp=0.006, closed=True), white, f"knee_{side}", recalc=True)
        add_part(f"wg_sock_frill2_{side}", prim_ruffle((sd * 0.057, 0.010, 0.128), 0.046, 0.011, 0, 2 * math.pi, axis="Z", seg_u=36, seg_v=8, pleats=9, amp=0.006, closed=True), white_s, f"ankle_{side}", recalc=True)
        add_part(f"wg_sole_{side}", prim_sphere((sd * 0.058, -0.036, 0.020), (0.060, 0.132, 0.022), seg=28, rings=16), navy_d, f"ankle_{side}")
        add_part(f"wg_heel_{side}", prim_sphere((sd * 0.058, 0.026, 0.038), (0.044, 0.040, 0.036), seg=20, rings=12), navy_d, f"ankle_{side}")
        add_part(f"wg_shoe_{side}", prim_sphere((sd * 0.058, -0.035, 0.060), (0.056, 0.117, 0.050), seg=28, rings=18), navy, f"ankle_{side}")
        add_part(f"wg_toe_{side}", prim_sphere((sd * 0.058, -0.122, 0.056), (0.048, 0.046, 0.036), seg=24, rings=14), navy_l, f"ankle_{side}")
        add_part(f"wg_strap_{side}", prim_capsule((sd * 0.058 - 0.050, -0.056, 0.084), (sd * 0.058 + 0.050, -0.056, 0.084), 0.010, 0.010, seg=14, rings=5), navy_l, f"ankle_{side}")
        add_part(f"wg_buckle_{side}", prim_sphere((sd * 0.058, -0.072, 0.090), (0.012, 0.008, 0.012), seg=12, rings=8), gold, f"ankle_{side}")

    # ── large whale tail sweeping behind to the right (+X), pelvis-bound ───
    tail_pts = [
        (0.000, 0.135, 0.450), (0.045, 0.205, 0.415), (0.110, 0.265, 0.398),
        (0.185, 0.305, 0.415), (0.255, 0.335, 0.465), (0.310, 0.350, 0.540),
        (0.345, 0.352, 0.620), (0.362, 0.348, 0.700),
    ]
    add_part("wg_tail_stem", prim_lock(tail_pts, [0.128, 0.132, 0.118, 0.098, 0.078, 0.060, 0.044, 0.030], [0.115, 0.118, 0.105, 0.088, 0.070, 0.054, 0.040, 0.028], seg=16, normal_hint=(0, 1, 0)), tail_a, "pelvis", recalc=True)
    add_part("wg_tail_belly", prim_lock([(0.020, 0.190, 0.385), (0.085, 0.245, 0.360), (0.158, 0.288, 0.372), (0.228, 0.321, 0.414), (0.282, 0.340, 0.482), (0.322, 0.344, 0.560)], [0.070, 0.076, 0.072, 0.064, 0.052, 0.036], [0.046, 0.050, 0.046, 0.042, 0.036, 0.026], seg=12, normal_hint=(0, 1, 0)), blue, "pelvis", recalc=True)
    add_part("wg_tail_fluke_joint", prim_sphere((0.362, 0.348, 0.706), (0.040, 0.034, 0.046), seg=24, rings=16), tail_b, "pelvis")
    add_part(
        "wg_tail_fluke_l",
        prim_lock([(0.356, 0.348, 0.702), (0.315, 0.342, 0.748), (0.256, 0.334, 0.790), (0.200, 0.326, 0.814)],
                  [0.055, 0.100, 0.115, 0.050], [0.030, 0.032, 0.028, 0.014], seg=14, normal_hint=(0, 1, 0)),
        tail_b,
        "pelvis",
        recalc=True,
    )
    add_part(
        "wg_tail_fluke_r",
        prim_lock([(0.370, 0.348, 0.702), (0.412, 0.342, 0.752), (0.472, 0.334, 0.796), (0.528, 0.326, 0.822)],
                  [0.055, 0.100, 0.115, 0.050], [0.030, 0.032, 0.028, 0.014], seg=14, normal_hint=(0, 1, 0)),
        tail_b,
        "pelvis",
        recalc=True,
    )
    add_part("wg_tail_fluke_hi", prim_lock([(0.362, 0.332, 0.710), (0.312, 0.324, 0.754), (0.258, 0.316, 0.792)], [0.028, 0.050, 0.026], [0.014, 0.018, 0.011], seg=10, normal_hint=(0, 1, 0)), blue_d, "pelvis")

    # bronze bowl piled with rice on the right palm (keeps the whale tail visible)
    add_rice_bowl("wg_bowl", (-0.386, -0.012, 0.658), "palm_r", bronze, bronze_d, rice, sz=0.95)

    obj = finalize(arm, "whalegirl", OUT_DIR)
    return obj


# ═════════════════════════════════════════════════════════════════════════════
# 鲸鱼娘·大肥鱼摸鱼版 (Whale-chan slacker) — blue whale onesie, white belly,
# twin-tail blue hair, whale hood, fin sleeves, whale tail, open happy mouth,
# rice bowl on palm.
# ═════════════════════════════════════════════════════════════════════════════
def build_whalechibi(arm):
    skin = make_mat("wc_skin", "#f9dccf", 0.6)
    skin_d = make_mat("wc_skin_d", "#edc3b3", 0.65)
    hair_dk = make_mat("wc_hair_dk", "#2a4a96", 0.44)
    hair = make_mat("wc_hair", "#3a6fc4", 0.44)
    hair_l = make_mat("wc_hair_l", "#6cbdf2", 0.42)
    hair_tip = make_mat("wc_hair_tip", "#b0f0ff", 0.4)
    blue = make_mat("wc_blue", "#3c7ad8", 0.58)
    blue_d = make_mat("wc_blue_d", "#2a5aa8", 0.6)
    blue_l = make_mat("wc_blue_l", "#79c4f4", 0.52)
    white = make_mat("wc_white", "#f6fbff", 0.6)
    white_s = make_mat("wc_white_s", "#dfeaf6", 0.64)
    navy_d = make_mat("wc_navy_d", "#1b2f66", 0.58)
    sky = make_mat("wc_sky", "#8de3ff", 0.42)
    bronze = make_mat("wc_bronze", "#b97b3c", 0.28, metal=0.75)
    bronze_d = make_mat("wc_bronze_d", "#805127", 0.35, metal=0.6)
    rice = make_mat("wc_rice", "#fbf6e8", 0.82)

    add_head_base(skin, skin_d, face_png=os.path.join(ROOT, "tools/_tmp/candidates", "face-whalechibi.png"))

    # whale-fin ears
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"wc_fin_{side}", prim_sphere((s * 0.208, 0.015, 0.842), (0.075, 0.034, 0.054), seg=24, rings=14, rot=(0.0, s * 0.22, s * 0.30)), blue_d, "head")
        add_part(f"wc_fin_in_{side}", prim_sphere((s * 0.218, -0.008, 0.825), (0.050, 0.023, 0.033), seg=20, rings=12, rot=(0.0, s * 0.22, s * 0.30)), white, "head")
        add_part(f"wc_fin_rim_{side}", prim_sphere((s * 0.242, 0.012, 0.832), (0.030, 0.024, 0.022), seg=16, rings=10, rot=(0.0, s * 0.35, s * 0.35)), blue_l, "head")

    # blue hair cap + bangs + low twin tails
    add_part("wc_hair_cap", prim_sphere_piece((0, 0.012, 0.854), (0.204, 0.190, 0.192), seg=38, rings=26, keep=lambda p: (p.z > 0.110) or (p.y > 0.018)), hair_dk, "head")
    add_part("wc_hair_back", prim_sphere((0, 0.088, 0.800), (0.174, 0.100, 0.150), seg=28, rings=18), hair_dk, "head")
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"wc_tail_base_{side}", prim_sphere((s * 0.184, 0.042, 0.792), (0.058, 0.064, 0.072), seg=24, rings=16), hair, "head")
        add_part(f"wc_tail_a_{side}", prim_sphere((s * 0.216, 0.056, 0.700), (0.056, 0.060, 0.118), seg=24, rings=16, rot=(0.0, s * -0.12, s * 0.10)), hair, "head")
        add_part(f"wc_tail_b_{side}", prim_sphere((s * 0.228, 0.062, 0.600), (0.046, 0.050, 0.092), seg=22, rings=14, rot=(0.0, s * -0.10, s * 0.08)), hair_l, "head")
        add_part(f"wc_tail_tip_{side}", prim_sphere((s * 0.230, 0.064, 0.535), (0.032, 0.038, 0.060), seg=20, rings=12), hair_tip, "head")
        add_part(f"wc_hair_bow_{side}", prim_sphere((s * 0.192, 0.026, 0.788), (0.036, 0.022, 0.024), seg=18, rings=10, rot=(0, 0, s * 0.35)), blue_l, "head")
        add_part(f"wc_hair_bow2_{side}", prim_sphere((s * 0.192, 0.010, 0.774), (0.030, 0.018, 0.020), seg=16, rings=10, rot=(0, 0, s * -0.15)), white, "head")
        add_part(f"wc_side_lock_{side}", prim_sphere((s * 0.164, -0.058, 0.820), (0.034, 0.050, 0.092), seg=22, rings=14, rot=(0.05, s * -0.12, s * 0.10)), hair_l, "head")
    bangs = [
        (-0.132, -0.076, 0.956, 0.052, 0.034, 0.064, 0.24, hair_dk),
        (-0.068, -0.110, 0.978, 0.054, 0.036, 0.058, 0.12, hair),
        (0.002, -0.116, 0.990, 0.052, 0.036, 0.052, -0.04, hair_l),
        (0.070, -0.110, 0.978, 0.052, 0.036, 0.058, -0.14, hair),
        (0.132, -0.076, 0.956, 0.050, 0.034, 0.064, -0.24, hair_dk),
    ]
    for i, (x, y, z, sx, sy, sz, ry, mat) in enumerate(bangs):
        add_part(f"wc_bang_{i}", prim_sphere((x, y, z), (sx, sy, sz), seg=22, rings=14, rot=(0.10, ry, 0)), mat, "head")
    add_part("wc_ahoge_base", prim_capsule((-0.01, 0.0, 1.018), (0.028, -0.008, 1.098), 0.018, 0.010, seg=16, rings=5), hair_l, "head")
    add_part("wc_ahoge_curl", prim_sphere((0.058, -0.012, 1.122), (0.026, 0.020, 0.032), seg=18, rings=12, rot=(0.2, 0.5, 0.3)), hair_l, "head")

    add_neck(skin)

    # shark/whale hood behind the head
    add_part("wc_hood", prim_sphere((0, 0.088, 0.905), (0.186, 0.108, 0.142), seg=30, rings=18), blue_d, "head")
    add_part("wc_hood_trim", prim_torus_arc((0, 0.038, 0.875), 0.196, 0.020, math.radians(215), math.radians(325), axis="Y", seg_u=22, seg_v=8), white, "head", recalc=True)
    # little whale spout on the hood
    add_part("wc_spout_stem", prim_capsule((0.0, 0.10, 1.032), (0.0, 0.10, 1.078), 0.010, 0.008, seg=12, rings=4), sky, "head")
    for k, dx in enumerate((-0.026, 0.026)):
        add_part(f"wc_spout_drop_{k}", prim_sphere((dx, 0.10, 1.092), (0.014, 0.012, 0.016), seg=14, rings=10), sky, "head")

    # blue whale onesie torso + white belly
    add_part("wc_torso", prim_sphere((0, 0.0, 0.575), (0.156, 0.132, 0.152), seg=34, rings=22), blue, "chest")
    add_part("wc_belly", prim_sphere((0, -0.095, 0.548), (0.112, 0.062, 0.142), seg=32, rings=20), white, "chest")
    add_part("wc_hood_collar", prim_torus((0, -0.004, 0.690), 0.078, 0.026, axis="Z", seg_u=32, seg_v=10), blue_d, "chest", recalc=True)
    add_part("wc_zipper", prim_capsule((0, -0.152, 0.640), (0, -0.155, 0.470), 0.007, 0.007, seg=12, rings=4), white_s, "chest")
    for k, z in enumerate((0.618, 0.575, 0.532)):
        add_part(f"wc_button_{k}", prim_sphere((0, -0.165, z), (0.011, 0.008, 0.011), seg=14, rings=8), blue_l, "chest")
    # small blue whale patch on the upper belly
    add_part("wc_patch_body", prim_sphere((0.044, -0.157, 0.606), (0.027, 0.008, 0.016), seg=18, rings=10), blue_l, "chest")
    add_part("wc_patch_tail", prim_sphere((0.072, -0.157, 0.614), (0.012, 0.006, 0.009), seg=12, rings=8, rot=(0, 0, 0.5)), blue_l, "chest")
    # hoodie drawstrings
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"wc_string_{side}", prim_capsule((s * 0.050, -0.105, 0.674), (s * 0.055, -0.125, 0.628), 0.006, 0.006, seg=10, rings=4), white, "chest")
        add_part(f"wc_string_tip_{side}", prim_sphere((s * 0.055, -0.125, 0.620), (0.010, 0.010, 0.012), seg=12, rings=8), sky, "chest")

    # baggy blue sleeves with white cuffs
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"wc_shoulder_{side}", prim_sphere((s * 0.116, 0.004, 0.630), (0.066, 0.068, 0.070), seg=24, rings=16), blue, f"upper_{side}")
        add_part(f"wc_sleeve_upper_{side}", prim_capsule((s * 0.120, 0.004, 0.628), (s * 0.222, 0.006, 0.627), 0.062, 0.058, seg=24, rings=5), blue, f"upper_{side}")
        add_part(f"wc_elbow_{side}", prim_sphere((s * 0.222, 0.006, 0.627), (0.058, 0.058, 0.060), seg=22, rings=14), blue, f"elbow_{side}")
        add_part(f"wc_sleeve_lower_{side}", prim_capsule((s * 0.225, 0.006, 0.627), (s * 0.320, 0.002, 0.624), 0.056, 0.050, seg=24, rings=5), blue, f"elbow_{side}")
        add_part(f"wc_cuff_{side}", prim_torus((s * 0.322, 0.002, 0.624), 0.044, 0.016, axis="X", seg_u=24, seg_v=8), white, f"elbow_{side}", recalc=True)
        add_part(f"wc_sleeve_fin_{side}", prim_sphere((s * 0.255, 0.052, 0.610), (0.036, 0.020, 0.060), seg=18, rings=12, rot=(0.2, s * 0.15, 0.0)), blue_l, f"elbow_{side}")
        add_basic_hand(side, s, skin)

    # baggy onesie legs + white ankle cuffs + whale slippers
    for s, side in ((-1, "r"), (1, "l")):
        add_part(f"wc_thigh_{side}", prim_capsule((s * 0.058, 0.0, 0.435), (s * 0.058, 0.0, 0.270), 0.080, 0.074, seg=24, rings=5), blue, f"hip_{side}")
        add_part(f"wc_shin_{side}", prim_capsule((s * 0.058, -0.002, 0.280), (s * 0.058, 0.010, 0.125), 0.072, 0.064, seg=22, rings=6), blue, f"knee_{side}")
        add_part(f"wc_ankle_cuff_{side}", prim_torus((s * 0.058, 0.012, 0.132), 0.058, 0.016, axis="Z", seg_u=24, seg_v=8), white, f"ankle_{side}", recalc=True)
        add_part(f"wc_slipper_sole_{side}", prim_sphere((s * 0.060, -0.036, 0.024), (0.066, 0.135, 0.024), seg=24, rings=14), white, f"ankle_{side}")
        add_part(f"wc_slipper_{side}", prim_sphere((s * 0.060, -0.038, 0.068), (0.064, 0.125, 0.055), seg=24, rings=16), blue_l, f"ankle_{side}")
        add_part(f"wc_slipper_toe_{side}", prim_sphere((s * 0.060, -0.132, 0.060), (0.040, 0.040, 0.034), seg=20, rings=12), white, f"ankle_{side}")
        add_part(f"wc_slipper_eye_{side}", prim_sphere((s * 0.060, -0.165, 0.075), (0.011, 0.008, 0.011), seg=12, rings=8), navy_d, f"ankle_{side}")

    # whale tail behind
    add_whale_tail("wc", [blue_d, blue, blue, blue, blue_l], blue_l, scale=0.95, bone="pelvis")

    # bronze bowl of rice on the right palm (keeps the +X whale tail visible)
    add_rice_bowl("wc_bowl", (-0.386, -0.012, 0.660), "palm_r", bronze, bronze_d, rice, sz=0.92)

    obj = finalize(arm, "whalechibi", OUT_DIR)
    return obj


BUILDERS = {
    "redvan": build_redvan,
    "moonwing": build_moonwing,
    "star": build_star,
    "nightingale": build_nightingale,
    "doubao": build_doubao,
    "dounailong": build_dounailong,
    "whalegirl": build_whalegirl,
    "whalechibi": build_whalechibi,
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
