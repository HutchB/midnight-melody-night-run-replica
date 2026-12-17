"""DouNai-long (豆奶) sculpt-grade rebuild — Blender builder.

Hybrid model: the original hand-sculpted Melody head (scaled to a huge chibi
head, yellow repaint, rest-coordinates preserved via `restMap`) + fully
procedural glossy chocolate bob hair, chubby yellow bean-dragon body with
cream belly, stubby arms/legs and a bronze bowl piled with rice.

Run:  blender -b --python scripts/hybrid/build_dounailong_v2.py
"""
import bpy
import bmesh
import math
import os
import sys

import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(HERE))

ROOT = os.path.dirname(os.path.dirname(HERE))

import prims_common as _pc  # noqa: E402
from prims_common import (  # noqa: E402
    add_part,
    add_rice_bowl,
    make_mat,
    prim_capsule,
    prim_lathe,
    prim_lock,
    prim_sphere,
    prim_torus,
    reset_scene,
    smoothstep,
)

# ── sculpt head parameters (must match mod/content.js restMap) ───────────────
S = 1.90
PIVOT = (0.0, -0.058, 0.817)
TARGET = (0.0, -0.058, 0.76)
TEX = os.path.join(ROOT, 'tools/_tmp/melody-dounai-recolor.jpg')
OUT_DIR = os.path.join(ROOT, 'tools/_tmp/chibi')
RENDER_DIR = os.path.join(ROOT, 'screenshots/candidates')


def torso_w(p):
    c = smoothstep(0.36, 0.56, p[2]) + 0.001
    return {'chest': c, 'pelvis': 1.0 - c}


def import_sculpt(name):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'mirror/assets/melody-B2SFoUNW.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    obj = [o for o in new if o.type == 'MESH' and '_FABRIC' in o.data.attributes][0]
    me = obj.data
    attr = me.attributes['_FABRIC']
    arr = np.zeros(len(attr.data) * 4, dtype=np.float32)
    attr.data.foreach_get('color', arr)
    arr = arr.reshape(-1, 4)
    w = np.round(arr[:, 3], 2)
    keep = (w >= 0.9) & (w <= 1.9)
    co = np.array([list(obj.matrix_world @ v.co) for v in me.vertices])
    newco = (co - np.array(PIVOT)) * S + np.array(TARGET)
    for v, keep_v, nc in zip(me.vertices, keep, newco):
        if keep_v:
            v.co = tuple(nc)
    bm = bmesh.new()
    bm.from_mesh(me)
    bm.faces.ensure_lookup_table()
    kill = [f for f in bm.faces if not all(keep[v.index] for v in f.verts)]
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    loose = [v for v in bm.verts if not v.link_faces]
    if loose:
        bmesh.ops.delete(bm, geom=loose, context='VERTS')
    bm.to_mesh(me)
    bm.free()
    me.update()
    img = bpy.data.images.load(TEX)
    img.name = f'{name}_tex'
    for m in me.materials:
        if m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type == 'TEX_IMAGE' and n.image:
                    n.image = img
    for o in new:
        if o is not obj:
            bpy.data.objects.remove(o, do_unlink=True)
    obj.name = name
    me.name = name
    return obj


def bind(obj, arm):
    for mod in list(obj.modifiers):
        obj.modifiers.remove(mod)
    m = obj.modifiers.new(name='Armature', type='ARMATURE')
    m.object = arm
    obj.parent = arm
    obj.matrix_parent_inverse = arm.matrix_world.inverted()
    obj.matrix_world.identity()


def finalize_with_sculpt(arm, name, out_dir, sculpt):
    parts = _pc.PARTS
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = f'Candidate_{name}'
    obj.data.name = f'Candidate_{name}'
    bind(obj, arm)
    bind(sculpt, arm)
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(ROOT, 'assets', f'char-{name}.glb')
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    sculpt.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        use_selection=True,
        export_animations=False,
        export_skins=True,
        export_yup=True,
        export_apply=False,
        export_materials='EXPORT',
        export_cameras=False,
        export_lights=False,
        export_extras=True,
        export_def_bones=False,
        export_attributes=True,
    )
    print(f'exported {path}: verts={len(obj.data.vertices) + len(sculpt.data.vertices)} polys={len(obj.data.polygons) + len(sculpt.data.polygons)}', flush=True)
    return obj


def render_preview(name, out_dir):
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.exposure = -0.25
    scene.render.resolution_x = 620
    scene.render.resolution_y = 620
    world = bpy.data.worlds.new('W')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.88, 0.87, 0.86, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
    scene.world = world
    for lname, loc, energy, color in (
        ('key', (1.5, -2.5, 2.2), 240, (1.0, 0.97, 0.94)),
        ('fill', (-2.0, -1.5, 1.4), 95, (0.82, 0.87, 1.0)),
        ('rim', (0.4, 2.2, 1.9), 150, (1.0, 0.92, 0.9)),
    ):
        ld = bpy.data.lights.new(lname, 'AREA')
        ld.energy = energy
        ld.color = color
        ld.size = 2.2
        lo = bpy.data.objects.new(lname, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 0.58)) - lo.location).to_track_quat('-Z', 'Y').to_euler()
    camd = bpy.data.cameras.new('Cam')
    camd.lens = 62
    cam = bpy.data.objects.new('Cam', camd)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    views = {
        'front': ((0.0, -2.85, 0.88), (0, 0, 0.54)),
        'three': ((1.85, -2.25, 1.0), (0, 0, 0.54)),
        'back': ((0.0, 2.85, 0.88), (0, 0, 0.54)),
        'face': ((0.0, -1.05, 0.84), (0, 0, 0.78)),
    }
    for vn, (loc, tgt) in views.items():
        cam.location = loc
        cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(out_dir, f'{name}-{vn}.png')
        bpy.ops.render.render(write_still=True)


# ── bob hair shell ───────────────────────────────────────────────────────────
def bob_shell_points(n_u=104, n_v=46):
    """Smooth glossy bob shell around the chibi head.

    az = 0 is the front (-Y); the shell wraps the back/sides down to the chin
    and opens over the face; subtle strand ridges + bottom flip."""
    cx, cy, cz = 0.0, 0.020, 0.765
    rx, ry, rz = 0.270, 0.258, 0.292

    def phi_max(az):
        a = abs(az)
        # face opening hairline around the forehead
        hairline = math.radians(56 + 4 * math.cos(az * 2))
        bottom = math.radians(142 + 4.5 * math.sin(az * 6))
        t = smoothstep(math.radians(50), math.radians(72), a)
        return hairline + (bottom - hairline) * t

    verts = []
    for i in range(n_u):
        az = -math.pi + 2 * math.pi * i / n_u
        pm = phi_max(az)
        for j in range(n_v):
            v = j / (n_v - 1)
            phi = 0.02 + (pm - 0.02) * v
            sp, cp = math.sin(phi), math.cos(phi)
            dx, dy, dz = sp * math.sin(az), -sp * math.cos(az), cp
            # strand ridges + bottom outward flip/tuck
            groove = 0.007 * math.sin(az * 10 + 0.6 * math.sin(phi * 3)) * math.sin(phi)
            flip = 0.105 * smoothstep(math.radians(96), math.radians(130), phi) - 0.045 * smoothstep(math.radians(130), math.radians(156), phi)
            f = 1.0 + groove + flip
            verts.append((cx + rx * dx * f, cy + ry * dy * f, cz + rz * dz * f))
    faces = []
    for i in range(n_u):
        i2 = (i + 1) % n_u
        for j in range(n_v - 1):
            a = i * n_v + j
            b = i2 * n_v + j
            faces.append((a, b, b + 1, a + 1))
    return verts, faces


def hair_lock_pts(az_deg, phi0_deg, phi1_deg, n=7, lift=0.012):
    """Points along the bob shell at a given azimuth, slightly lifted."""
    cx, cy, cz = 0.0, 0.020, 0.765
    rx, ry, rz = 0.270, 0.258, 0.292
    az = math.radians(az_deg)
    pts = []
    for k in range(n):
        t = k / (n - 1)
        phi = math.radians(phi0_deg + (phi1_deg - phi0_deg) * t)
        sp, cp = math.sin(phi), math.cos(phi)
        dx, dy, dz = sp * math.sin(az), -sp * math.cos(az), cp
        flip = 0.105 * smoothstep(math.radians(96), math.radians(130), phi) - 0.045 * smoothstep(math.radians(130), math.radians(156), phi)
        f = 1.0 + lift + flip
        pts.append((cx + rx * dx * f, cy + ry * dy * f, cz + rz * dz * f))
    return pts


def build():
    arm = reset_scene()
    sculpt = import_sculpt('DounaiHeadSculpt')

    skin = make_mat('dn_skin', '#f7cd4a', 0.5)
    skin_s = make_mat('dn_skin_soft', '#f3c63f', 0.55)
    cream = make_mat('dn_cream', '#f8df9c', 0.6)
    hair = make_mat('dn_hair', '#4f2c17', 0.32)
    hair_l = make_mat('dn_hair_l', '#6f4a2c', 0.28)
    hair_d = make_mat('dn_hair_d', '#301a0e', 0.34)
    bronze = make_mat('dn_bronze', '#b07a3c', 0.28, metal=0.78)
    bronze_d = make_mat('dn_bronze_d', '#7f5224', 0.34, metal=0.62)
    rice = make_mat('dn_rice', '#fbf6e8', 0.82)

    # ── glossy chocolate bob ─────────────────────────────────────────────────
    add_part('dn_bob_shell', bob_shell_points(), hair, 'head', recalc=True)
    add_part('dn_bob_crown', prim_sphere((0, 0.020, 0.765 + 0.292 * 0.955), (0.040, 0.040, 0.014), seg=24, rings=12), hair, 'head')
    sheen = make_mat('dn_hair_sheen', '#6a4124', 0.3)
    # side-swept fringe lying on the shell surface (part near +X)
    bang_defs = [
        ('top', [(0.050, -0.132, 1.012), (0.018, -0.180, 0.988), (-0.014, -0.205, 0.956), (-0.048, -0.212, 0.926)],
         [0.080, 0.105, 0.105, 0.072], [0.020, 0.024, 0.024, 0.018]),
        ('main', [(0.046, -0.158, 1.004), (0.000, -0.192, 0.972), (-0.055, -0.198, 0.938), (-0.105, -0.196, 0.902), (-0.150, -0.182, 0.868), (-0.178, -0.164, 0.836)],
         [0.086, 0.116, 0.126, 0.112, 0.086, 0.046], [0.020, 0.024, 0.026, 0.024, 0.020, 0.012]),
        ('right', [(0.052, -0.158, 1.002), (0.108, -0.194, 0.965), (0.152, -0.188, 0.918), (0.180, -0.168, 0.868), (0.190, -0.152, 0.822)],
         [0.076, 0.100, 0.095, 0.076, 0.042], [0.020, 0.024, 0.024, 0.020, 0.012]),
    ]
    for nm, pts, ws, ths in bang_defs:
        add_part(f'dn_bang_{nm}', prim_lock(pts, ws, ths, seg=16, center=(0, 0.020, 0.765)), hair, 'head', recalc=True)
    # face-framing side locks hugging the shell's front edge
    for sd in (1, -1):
        add_part(f'dn_sidelock_{sd}', prim_lock(
            [(sd * 0.182, -0.100, 0.940), (sd * 0.208, -0.082, 0.862), (sd * 0.220, -0.070, 0.784), (sd * 0.214, -0.072, 0.704), (sd * 0.200, -0.078, 0.652)],
            [0.060, 0.080, 0.082, 0.070, 0.044], [0.026, 0.032, 0.032, 0.026, 0.016], seg=14, center=(0, 0.020, 0.765)), hair, 'head', recalc=True)
    # two soft sheen highlights on the front-side hair mass (subtle, same hue family)
    for sd in (1, -1):
        add_part(f'dn_front_sheen_{sd}', prim_lock(
            [(sd * 0.168, -0.150, 0.948), (sd * 0.206, -0.116, 0.880), (sd * 0.228, -0.092, 0.800), (sd * 0.228, -0.086, 0.720)],
            [0.020, 0.030, 0.030, 0.018], [0.011, 0.014, 0.014, 0.010], seg=12, center=(0, 0.020, 0.765)), sheen, 'head')

    # ── chubby yellow body ───────────────────────────────────────────────────
    body_prof = [
        (0.0, 0.618), (0.076, 0.608), (0.125, 0.584), (0.158, 0.550),
        (0.181, 0.510), (0.194, 0.466), (0.200, 0.420), (0.197, 0.376),
        (0.188, 0.334), (0.173, 0.294), (0.153, 0.256), (0.130, 0.222),
        (0.102, 0.196), (0.070, 0.178), (0.0, 0.170),
    ]
    add_part('dn_body', prim_lathe(body_prof, center=(0, 0, 0), seg=64), skin, 'chest', recalc=True, weights=torso_w)
    add_part('dn_belly', prim_sphere((0, -0.170, 0.425), (0.118, 0.042, 0.146), seg=36, rings=24, rot=(0.08, 0, 0)), cream, 'chest', weights=torso_w)

    # ── stubby arms + mitten hands ───────────────────────────────────────────
    for sd, side in ((-1, 'r'), (1, 'l')):
        add_part(f'dn_shoulder_{side}', prim_sphere((sd * 0.128, 0.0, 0.598), (0.062, 0.064, 0.064), seg=28, rings=18), skin, f'upper_{side}')
        add_part(f'dn_upper_{side}', prim_capsule((sd * 0.134, 0.0, 0.598), (sd * 0.206, 0.0, 0.598), 0.058, 0.054, seg=26, rings=6), skin, f'upper_{side}')
        add_part(f'dn_elbow_{side}', prim_sphere((sd * 0.208, 0.0, 0.598), (0.054, 0.054, 0.054), seg=26, rings=16), skin, f'elbow_{side}')
        add_part(f'dn_fore_{side}', prim_capsule((sd * 0.210, 0.0, 0.598), (sd * 0.272, -0.002, 0.598), 0.052, 0.049, seg=26, rings=6), skin, f'elbow_{side}')
        add_part(f'dn_hand_{side}', prim_sphere((sd * 0.304, -0.006, 0.597), (0.054, 0.050, 0.052), seg=28, rings=18), skin, f'palm_{side}')
        add_part(f'dn_thumb_{side}', prim_sphere((sd * 0.292, -0.046, 0.586), (0.025, 0.029, 0.025), seg=18, rings=12), skin, f'palm_{side}')
        for k, dy in enumerate((-0.024, 0.004, 0.030)):
            add_part(f'dn_finger_{side}_{k}', prim_sphere((sd * 0.340, dy - 0.004, 0.598), (0.023, 0.020, 0.022), seg=16, rings=10), skin, f'palm_{side}')

    # ── stubby legs + rounded feet ───────────────────────────────────────────
    for sd, side in ((-1, 'r'), (1, 'l')):
        add_part(f'dn_thigh_{side}', prim_capsule((sd * 0.096, 0.0, 0.205), (sd * 0.098, -0.004, 0.100), 0.088, 0.078, seg=28, rings=6), skin, f'hip_{side}')
        add_part(f'dn_knee_{side}', prim_sphere((sd * 0.098, -0.004, 0.100), (0.078, 0.078, 0.072), seg=26, rings=16), skin, f'knee_{side}')
        add_part(f'dn_foot_{side}', prim_sphere((sd * 0.100, -0.034, 0.042), (0.076, 0.102, 0.042), seg=30, rings=18), skin, f'ankle_{side}')
        add_part(f'dn_heel_{side}', prim_sphere((sd * 0.100, 0.008, 0.040), (0.062, 0.062, 0.040), seg=24, rings=14), skin, f'ankle_{side}')
        for k, dx in enumerate((-0.030, 0.0, 0.030)):
            add_part(f'dn_toe_{side}_{k}', prim_sphere((sd * 0.100 + dx, -0.108, 0.030), (0.024, 0.030, 0.023), seg=16, rings=10), skin, f'ankle_{side}')

    # ── bronze bowl piled with rice on the left palm ─────────────────────────
    add_rice_bowl('dn_bowl', (0.0, -0.276, 0.446), 'spine', bronze, bronze_d, rice, sz=1.04)

    finalize_with_sculpt(arm, 'dounailong', OUT_DIR, sculpt)
    render_preview('dounailong-v2', RENDER_DIR)
    print('dounailong v2 done')


build()
