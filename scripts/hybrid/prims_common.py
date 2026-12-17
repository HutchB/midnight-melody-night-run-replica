"""Shared geometry/material/rig helpers for the hybrid chibi builders.

Extracted verbatim from scripts/build-candidate-characters.py so the
sculpt-grade rebuilds can reuse the exact same primitives, materials and
151-bone armature wiring as the original candidate pipeline.
"""
import bpy
import bmesh
import math
import os
import sys
import numpy as np
from mathutils import Vector, Matrix, Euler

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))).replace("\\", "/")
SRC_GLB = f"{ROOT}/mirror/assets/melody-B2SFoUNW.glb"
PARTS = []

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


def add_basic_hand(side, s, m_skin):
    add_part(f"hand_{side}", prim_sphere((s * 0.365, 0.000, 0.623), (0.046, 0.040, 0.043), seg=24, rings=16), m_skin, f"palm_{side}")
    add_part(f"thumb_{side}", prim_sphere((s * 0.352, -0.036, 0.632), (0.021, 0.026, 0.022), seg=18, rings=12, rot=(0.3, 0, s * 0.3)), m_skin, f"palm_{side}")
    for k, (dx, dy) in enumerate(((0.020, -0.010), (0.036, -0.004), (0.038, 0.016))):
        add_part(f"finger_{side}_{k}", prim_sphere((s * (0.395 + dx * 0.3), dy, 0.621), (0.020, 0.014, 0.016), seg=16, rings=10), m_skin, f"palm_{side}")


def add_neck(m_skin, z0=0.672, z1=0.760, r0=0.056, r1=0.060):
    add_part("neck", prim_capsule((0, 0.0, z0), (0, 0.0, z1), r0, r1, seg=22, rings=6), m_skin, "neck")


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

