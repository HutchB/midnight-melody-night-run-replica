"""Whale-girl (鲸鱼娘) sculpt-grade rebuild — Blender builder.

Hybrid model: the original hand-sculpted Melody head + long wavy hair
(scaled into a chibi head, rest-coordinates preserved via `restMap`) plus a
fully procedural Q-version maid body: navy dress, white apron with whale
emblem, ruffled headdress, whale-fin ears, ahoge, big whale tail, socks and
Mary Janes. Everything is rigged to the original 151-bone armature.

Run:  blender -b --python scripts/hybrid/build_whalegirl_v2.py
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
    add_basic_hand,
    add_part,
    finalize,
    make_mat,
    place_decal,
    prim_capsule,
    prim_lathe,
    prim_lock,
    prim_ruffle,
    prim_sphere,
    prim_sphere_piece,
    prim_star,
    prim_torus,
    prim_torus_arc,
    reset_scene,
    smoothstep,
)

# ── sculpt head parameters (must match mod/content.js restMap) ───────────────
S = 1.55
PIVOT = (0.0, -0.058, 0.817)
TARGET = (0.0, -0.02, 0.80)
TEX = os.path.join(ROOT, 'tools/_tmp/melody-whale-hairbake.jpg')
OUT_DIR = os.path.join(ROOT, 'tools/_tmp/chibi')
RENDER_DIR = os.path.join(ROOT, 'screenshots/candidates')


def torso_w(p):
    c = smoothstep(0.40, 0.58, p[2]) + 0.001
    return {'chest': c, 'pelvis': 1.0 - c}


def prim_lathe_folds(profile, center=(0, 0, 0), seg=56, folds=16, amp=0.007, fade=0.55):
    """Lathe with soft vertical fold modulation (fabric skirt)."""
    cx, cy, cz = center
    z_top = max(p[1] for p in profile)
    z_bot = min(p[1] for p in profile)
    verts, faces = [], []
    rings = []
    n = len(profile)
    for i, (r, z) in enumerate(profile):
        fade_w = 1.0 - fade * smoothstep(z_bot, z_top, z) if fade else 1.0
        base = len(verts)
        rings.append(base)
        for j in range(seg):
            th = 2 * math.pi * j / seg
            rr = r * (1.0 + amp * fade_w * math.sin(folds * th))
            verts.append((cx + rr * math.cos(th), cy + rr * math.sin(th), cz + z))
    for i in range(n - 1):
        a, b = rings[i], rings[i + 1]
        for j in range(seg):
            j2 = (j + 1) % seg
            faces.append((a + j, b + j, b + j2, a + j2))
    return verts, faces


def add_frill_arc(name, mat, center, rx, rz, a0, a1, height, pleats, amp, y_tilt=0.04, seg_u=120, seg_s=7):
    """Pleated fan-frill arc standing outward from the hair (maid headdress)."""
    cx, cy, cz = center
    verts, faces = [], []
    for i in range(seg_u + 1):
        t = i / seg_u
        a = math.radians(a0 + (a1 - a0) * t)
        ca, sa = math.cos(a), math.sin(a)
        nx, nz = ca / rx, sa / rz
        nl = math.hypot(nx, nz)
        nx, nz = nx / nl, nz / nl
        tx, tz = -sa, ca
        wob = math.sin(pleats * 2 * math.pi * t)
        for j in range(seg_s + 1):
            s = j / seg_s
            w = amp * wob * (s ** 0.85)
            h = height * (1.0 + 0.10 * math.cos(pleats * 2 * math.pi * t)) * s
            px = cx + rx * ca + nx * h + tx * w
            pz = cz + rz * sa + nz * h + tz * w
            py = cy + y_tilt * s + 0.35 * amp * math.cos(pleats * 2 * math.pi * t) * s
            verts.append((px, py, pz))
    for i in range(seg_u):
        for j in range(seg_s):
            a0i = i * (seg_s + 1) + j
            b0 = (i + 1) * (seg_s + 1) + j
            faces.append((a0i, b0, b0 + 1, a0i + 1))
    add_part(name, (verts, faces), mat, 'head', recalc=True)


def import_sculpt(mode, name):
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
    if mode == 'whale':
        keep = (arr[:, 0] > 0.5) | ((w >= 0.9) & (w <= 1.9))
    else:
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
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.84, 0.85, 0.88, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
    scene.world = world
    for lname, loc, energy, color in (
        ('key', (1.5, -2.5, 2.2), 240, (1.0, 0.97, 0.94)),
        ('fill', (-2.0, -1.5, 1.4), 95, (0.8, 0.86, 1.0)),
        ('rim', (0.4, 2.2, 1.9), 150, (1.0, 0.9, 0.95)),
    ):
        ld = bpy.data.lights.new(lname, 'AREA')
        ld.energy = energy
        ld.color = color
        ld.size = 2.2
        lo = bpy.data.objects.new(lname, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 0.62)) - lo.location).to_track_quat('-Z', 'Y').to_euler()
    camd = bpy.data.cameras.new('Cam')
    camd.lens = 62
    cam = bpy.data.objects.new('Cam', camd)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    views = {
        'front': ((0.0, -2.95, 0.92), (0, 0, 0.58)),
        'three': ((1.9, -2.35, 1.05), (0, 0, 0.58)),
        'back': ((0.0, 2.95, 0.92), (0, 0, 0.58)),
        'face': ((0.0, -1.1, 0.88), (0, 0, 0.80)),
    }
    for vn, (loc, tgt) in views.items():
        cam.location = loc
        cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(out_dir, f'{name}-{vn}.png')
        bpy.ops.render.render(write_still=True)


def build():
    arm = reset_scene()
    sculpt = import_sculpt('whale', 'WhaleSculpt')

    skin = make_mat('wg_skin', '#ffe9df', 0.5)
    navy = make_mat('wg_navy', '#202c62', 0.55)
    navy_d = make_mat('wg_navy_d', '#161e4a', 0.6)
    navy_l = make_mat('wg_navy_l', '#2c3f80', 0.5)
    white = make_mat('wg_white', '#f8fbff', 0.58)
    white_s = make_mat('wg_white_s', '#e2ecf7', 0.62)
    gold = make_mat('wg_gold', '#e8c46a', 0.26, metal=0.75)
    gem = make_mat('wg_gem', '#6fd0ff', 0.18, emission='#5cc4ff', emission_strength=0.35)
    blue = make_mat('wg_blue', '#4d94ea', 0.42)
    blue_d = make_mat('wg_blue_d', '#2e66b4', 0.46)
    blue_l = make_mat('wg_blue_l', '#8cc8f8', 0.38)
    tail_a = make_mat('wg_tail', '#223a7c', 0.45)
    tail_b = make_mat('wg_tail_b', '#33549e', 0.42)
    hair_m = make_mat('wg_ahoge', '#3f6fc9', 0.36)
    emblem = make_mat('wg_emblem', '#3b7bd8', 0.46)

    # ── neck + collar ────────────────────────────────────────────────────────
    add_part('wg_neck', prim_capsule((0, -0.004, 0.596), (0, -0.004, 0.668), 0.042, 0.046, seg=22, rings=6), skin, 'neck')
    add_part('wg_collar_frill', prim_ruffle((0, -0.004, 0.668), 0.058, 0.012, 0, 2 * math.pi, axis='Z', seg_u=48, seg_v=8, pleats=10, amp=0.005, closed=True), white, 'chest', recalc=True)

    # ── bodice: blouse + bib + navy vest + neck bow ──────────────────────────
    add_part('wg_blouse', prim_sphere((0, -0.002, 0.612), (0.112, 0.096, 0.098), seg=36, rings=24), white, 'chest', weights=torso_w)
    add_part('wg_bib', prim_sphere((0, -0.098, 0.575), (0.052, 0.020, 0.052), seg=26, rings=16), white, 'chest')
    for k, z in enumerate((0.600, 0.577, 0.554)):
        add_part(f'wg_bib_btn_{k}', prim_sphere((0, -0.116, z), (0.0075, 0.006, 0.0075), seg=14, rings=8), navy_l, 'chest')
    add_part('wg_bodice', prim_sphere((0, 0.002, 0.548), (0.126, 0.106, 0.082), seg=36, rings=24), navy, 'chest', weights=torso_w)
    for sd in (1, -1):
        add_part(f'wg_neck_bow_loop_{sd}', prim_sphere((sd * 0.034, -0.100, 0.652), (0.038, 0.018, 0.025), seg=22, rings=12, rot=(0, 0, sd * 0.32)), navy, 'chest')
        add_part(f'wg_neck_bow_tail_{sd}', prim_lock([(sd * 0.010, -0.106, 0.640), (sd * 0.028, -0.110, 0.608), (sd * 0.022, -0.108, 0.582)], [0.028, 0.036, 0.016], [0.013, 0.015, 0.008], seg=8, normal_hint=(0, -1, 0)), navy_l, 'chest')
    add_part('wg_neck_bow_knot', prim_sphere((0, -0.112, 0.652), (0.019, 0.018, 0.020), seg=18, rings=12), navy_d, 'chest')
    add_part('wg_neck_gem', prim_sphere((0, -0.124, 0.652), (0.010, 0.007, 0.010), seg=14, rings=10), gem, 'chest')
    # vest gold buttons
    for sd in (1, -1):
        for z in (0.566, 0.540):
            add_part(f'wg_vest_btn_{sd}_{z}', prim_sphere((sd * 0.037, -0.110, z), (0.009, 0.007, 0.009), seg=14, rings=8), gold, 'chest')

    # ── waist + skirt ────────────────────────────────────────────────────────
    add_part('wg_waistband', prim_torus((0, 0.0, 0.494), 0.127, 0.014, axis='Z', seg_u=36, seg_v=10), navy_l, 'spine', recalc=True)
    add_part('wg_waist_gold', prim_torus((0, 0.0, 0.494), 0.134, 0.003, axis='Z', seg_u=40, seg_v=6), gold, 'spine', recalc=True)
    add_part('wg_petticoat', prim_lathe([(0.0, 0.0), (0.140, 0.0), (0.215, -0.085), (0.268, -0.185), (0.282, -0.248), (0.268, -0.266), (0.0, -0.266)], center=(0, 0, 0.488), seg=56), white, 'pelvis', recalc=True)
    add_part('wg_petticoat_frill', prim_ruffle((0, 0.0, 0.228), 0.280, 0.014, 0, 2 * math.pi, axis='Z', seg_u=104, seg_v=8, pleats=26, amp=0.011, closed=True), white_s, 'pelvis', recalc=True)
    add_part('wg_skirt', prim_lathe_folds([(0.0, 0.0), (0.146, 0.0), (0.215, -0.082), (0.274, -0.176), (0.294, -0.232), (0.282, -0.260), (0.0, -0.260)], center=(0, 0, 0.488), seg=64, folds=16, amp=0.008), navy, 'pelvis', recalc=True)
    add_part('wg_skirt_hem_line', prim_torus((0, 0.0, 0.246), 0.284, 0.0035, axis='Z', seg_u=56, seg_v=6), gold, 'pelvis', recalc=True)
    add_part('wg_skirt_hem_line2', prim_torus((0, 0.0, 0.229), 0.290, 0.0022, axis='Z', seg_u=56, seg_v=6), gold, 'pelvis', recalc=True)
    # gold stars on the skirt
    for i, (ang_deg, z, sc) in enumerate(((-52, 0.365, 1.0), (-24, 0.335, 0.8), (24, 0.335, 0.85), (52, 0.365, 1.0), (0, 0.305, 0.7))):
        a = math.radians(ang_deg)
        rr = 0.146 + (0.488 - z) / 0.260 * (0.286 - 0.146)
        pos = (rr * math.sin(a), -rr * math.cos(a) - 0.002, z)
        place_decal(f'wg_skirt_star_{i}', prim_star(0.017 * sc, 0.0072 * sc, 0.005 * sc), gold, pos, (math.sin(a), -math.cos(a), 0.3), (0, 0, 1), 'pelvis')
    # small gold bows on the skirt front sides
    for sd in (1, -1):
        add_part(f'wg_skirt_bow_a_{sd}', prim_sphere((sd * 0.168, -0.222, 0.268), (0.030, 0.013, 0.020), seg=18, rings=10, rot=(0.25, sd * 0.3, sd * 0.5)), gold, 'pelvis')
        add_part(f'wg_skirt_bow_b_{sd}', prim_sphere((sd * 0.173, -0.227, 0.252), (0.026, 0.012, 0.017), seg=16, rings=10, rot=(0.25, sd * -0.2, sd * 0.25)), gold, 'pelvis')
        add_part(f'wg_skirt_bow_knot_{sd}', prim_sphere((sd * 0.152, -0.232, 0.260), (0.012, 0.011, 0.012), seg=12, rings=8), gold, 'pelvis')

    # ── white apron with whale emblem ────────────────────────────────────────
    _sk_prof = [(0.488, 0.146), (0.406, 0.215), (0.312, 0.274), (0.256, 0.294), (0.228, 0.282)]

    def skirt_r(z):
        zs = [p[0] for p in _sk_prof][::-1]
        rs = [p[1] for p in _sk_prof][::-1]
        return float(np.interp(z, zs, rs))

    def apron_xz(t_x, t_z):
        hw = 0.104 + t_z * (0.192 - 0.104)
        u = max(0.0, (t_z - 0.70) / 0.30)
        hw *= math.sqrt(max(0.35, 1.0 - 0.50 * u * u))
        fx = t_x * 2 - 1
        z = 0.492 - 0.262 * t_z + 0.034 * (u * u) * (abs(fx) ** 2.2)
        return fx * hw, z

    def apron_pt(t_x, t_z):
        x, z = apron_xz(t_x, t_z)
        y = -(skirt_r(z) + 0.014) - 0.007 * math.sin(math.pi * t_x) * (0.4 + 0.6 * t_z)
        return (x, y, z)

    verts, faces = [], []
    nz, nx = 14, 17
    for zi in range(nz):
        t_z = zi / (nz - 1)
        for xi in range(nx):
            t_x = xi / (nx - 1)
            verts.append(apron_pt(t_x, t_z))
    for zi in range(nz - 1):
        for xi in range(nx - 1):
            a0 = zi * nx + xi
            b0 = (zi + 1) * nx + xi
            faces.append((a0, b0, b0 + 1, a0 + 1))
    add_part('wg_apron', (verts, faces), white, 'pelvis', recalc=True)

    for sd in (1, -1):
        pts = [apron_pt(0.5 + sd * 0.5, t) for t in (0.0, 0.3, 0.55, 0.8, 1.0)]
        add_part(f'wg_apron_ruffle_{sd}', prim_lock(pts, [0.020, 0.024, 0.024, 0.024, 0.020], [0.012, 0.015, 0.015, 0.015, 0.012], seg=10, normal_hint=(0, -1, 0)), white_s, 'pelvis')
    pts_b = [apron_pt(t, 1.0) for t in (0.0, 0.16, 0.34, 0.5, 0.66, 0.84, 1.0)]
    add_part('wg_apron_ruffle_bot', prim_lock(pts_b, [0.020, 0.025, 0.025, 0.025, 0.025, 0.025, 0.020], [0.012, 0.016, 0.016, 0.016, 0.016, 0.016, 0.012], seg=10, normal_hint=(0, -1, 0)), white_s, 'pelvis')
    # small scalloped frill beads along the apron bottom edge
    for k in range(11):
        t = 0.08 + 0.84 * k / 10
        px, py, pz = apron_pt(t, 1.0)
        add_part(f'wg_apron_frill_{k}', prim_sphere((px, py - 0.004, pz - 0.016), (0.016, 0.009, 0.012), seg=14, rings=8), white, 'pelvis')
    # whale emblem
    ez = 0.338
    ey = apron_pt(0.5, (0.492 - ez) / 0.262)[1] - 0.003
    add_part('wg_emblem_body', prim_sphere((0, ey - 0.004, ez), (0.054, 0.010, 0.032), seg=24, rings=14), emblem, 'pelvis')
    add_part('wg_emblem_belly', prim_sphere((0, ey - 0.012, ez - 0.009), (0.034, 0.005, 0.014), seg=16, rings=8), white, 'pelvis')
    add_part('wg_emblem_tail_a', prim_sphere((0.058, ey - 0.004, ez + 0.014), (0.022, 0.006, 0.013), seg=14, rings=8, rot=(0, 0, 0.55)), emblem, 'pelvis')
    add_part('wg_emblem_tail_b', prim_sphere((0.068, ey - 0.004, ez - 0.008), (0.022, 0.006, 0.013), seg=14, rings=8, rot=(0, 0, -0.45)), emblem, 'pelvis')
    add_part('wg_emblem_eye', prim_sphere((-0.028, ey - 0.014, ez + 0.009), (0.007, 0.003, 0.007), seg=10, rings=6), white, 'pelvis')
    add_part('wg_emblem_spout_a', prim_sphere((-0.006, ey - 0.003, ez + 0.050), (0.012, 0.003, 0.012), seg=12, rings=6), blue_l, 'pelvis')
    add_part('wg_emblem_spout_b', prim_sphere((0.014, ey - 0.003, ez + 0.058), (0.008, 0.003, 0.008), seg=12, rings=6), blue_l, 'pelvis')

    # ── big white back bow (rests on top of the hair at waist height) ───────
    for sd in (1, -1):
        add_part(f'wg_back_bow_loop_{sd}', prim_sphere((sd * 0.088, 0.438, 0.502), (0.098, 0.032, 0.062), seg=26, rings=16, rot=(0, 0, sd * 0.30)), white, 'spine')
        add_part(f'wg_back_bow_inner_{sd}', prim_sphere((sd * 0.068, 0.454, 0.502), (0.052, 0.019, 0.033), seg=20, rings=12, rot=(0, 0, sd * 0.30)), white_s, 'spine')
        add_part(f'wg_back_bow_tail_{sd}', prim_lock([(sd * 0.036, 0.455, 0.480), (sd * 0.070, 0.462, 0.400), (sd * 0.056, 0.452, 0.325), (sd * 0.082, 0.434, 0.248)], [0.048, 0.078, 0.070, 0.042], [0.016, 0.022, 0.020, 0.011], seg=10, normal_hint=(0, 1, 0)), white, 'spine')
    add_part('wg_back_bow_knot', prim_sphere((0, 0.462, 0.505), (0.034, 0.023, 0.034), seg=22, rings=14), white, 'spine')

    # ── sleeves + hands ──────────────────────────────────────────────────────
    for sd, side in ((-1, 'r'), (1, 'l')):
        add_part(f'wg_shoulder_frill_{side}', prim_ruffle((sd * 0.148, 0.004, 0.632), 0.063, 0.016, 0, 2 * math.pi, axis='X', seg_u=44, seg_v=10, pleats=9, amp=0.008, closed=True), white, f'upper_{side}', recalc=True)
        add_part(f'wg_puff_{side}', prim_sphere((sd * 0.172, 0.004, 0.630), (0.058, 0.060, 0.062), seg=28, rings=18), navy, f'upper_{side}')
        add_part(f'wg_sleeve_upper_{side}', prim_capsule((sd * 0.185, 0.004, 0.629), (sd * 0.238, 0.006, 0.627), 0.050, 0.048, seg=26, rings=6), navy, f'upper_{side}')
        add_part(f'wg_elbow_{side}', prim_sphere((sd * 0.240, 0.006, 0.627), (0.049, 0.049, 0.051), seg=24, rings=16), navy, f'elbow_{side}')
        add_part(f'wg_sleeve_lower_{side}', prim_capsule((sd * 0.243, 0.006, 0.627), (sd * 0.322, 0.002, 0.624), 0.046, 0.043, seg=26, rings=6), navy, f'elbow_{side}')
        add_part(f'wg_cuff_gold_{side}', prim_torus((sd * 0.318, 0.002, 0.624), 0.044, 0.006, axis='X', seg_u=26, seg_v=8), gold, f'elbow_{side}', recalc=True)
        add_part(f'wg_cuff_frill_{side}', prim_ruffle((sd * 0.334, 0.002, 0.624), 0.042, 0.013, 0, 2 * math.pi, axis='X', seg_u=36, seg_v=8, pleats=8, amp=0.006, closed=True), white, f'elbow_{side}', recalc=True)
        add_basic_hand(side, sd, skin)

    # ── socks + Mary Janes ───────────────────────────────────────────────────
    for sd, side in ((-1, 'r'), (1, 'l')):
        add_part(f'wg_leg_{side}', prim_capsule((sd * 0.056, 0.0, 0.300), (sd * 0.057, 0.010, 0.118), 0.046, 0.036, seg=24, rings=6), white, f'knee_{side}')
        add_part(f'wg_sock_frill_{side}', prim_ruffle((sd * 0.057, 0.006, 0.300), 0.048, 0.011, 0, 2 * math.pi, axis='Z', seg_u=36, seg_v=8, pleats=9, amp=0.005, closed=True), white, f'knee_{side}', recalc=True)
        add_part(f'wg_sock_frill2_{side}', prim_ruffle((sd * 0.057, 0.008, 0.178), 0.046, 0.013, 0, 2 * math.pi, axis='Z', seg_u=40, seg_v=9, pleats=10, amp=0.007, closed=True), white, f'knee_{side}', recalc=True)
        add_part(f'wg_sole_{side}', prim_sphere((sd * 0.058, -0.034, 0.023), (0.052, 0.118, 0.021), seg=28, rings=16), navy_d, f'ankle_{side}')
        add_part(f'wg_shoe_{side}', prim_sphere((sd * 0.058, -0.038, 0.056), (0.050, 0.110, 0.042), seg=28, rings=18), navy, f'ankle_{side}')
        add_part(f'wg_toe_{side}', prim_sphere((sd * 0.058, -0.116, 0.050), (0.041, 0.040, 0.030), seg=24, rings=14), navy_l, f'ankle_{side}')
        add_part(f'wg_strap_{side}', prim_capsule((sd * 0.058 - 0.044, -0.054, 0.082), (sd * 0.058 + 0.044, -0.054, 0.082), 0.0085, 0.0085, seg=14, rings=5), navy_l, f'ankle_{side}')
        add_part(f'wg_buckle_{side}', prim_sphere((sd * 0.058, -0.068, 0.086), (0.009, 0.007, 0.009), seg=12, rings=8), gold, f'ankle_{side}')

    # ── whale tail ───────────────────────────────────────────────────────────
    tail_pts = [
        (0.010, 0.105, 0.400), (0.070, 0.165, 0.392), (0.160, 0.215, 0.402),
        (0.260, 0.248, 0.442), (0.350, 0.266, 0.522), (0.412, 0.270, 0.622), (0.442, 0.268, 0.712),
    ]
    add_part('wg_tail_stem', prim_lock(tail_pts, [0.100, 0.120, 0.126, 0.116, 0.100, 0.078, 0.055], [0.075, 0.086, 0.086, 0.076, 0.062, 0.048, 0.034], seg=18, normal_hint=(0, 1, 0)), tail_a, 'pelvis', recalc=True)
    add_part('wg_tail_belly', prim_lock([(p[0], p[1] - 0.026, p[2]) for p in tail_pts[:6]], [0.055, 0.066, 0.068, 0.062, 0.052, 0.040], [0.040, 0.046, 0.046, 0.040, 0.032, 0.024], seg=12, normal_hint=(0, 1, 0)), tail_b, 'pelvis', recalc=True)
    add_part('wg_tail_joint', prim_sphere((0.442, 0.268, 0.718), (0.038, 0.032, 0.042), seg=24, rings=16), tail_b, 'pelvis')
    add_part('wg_fluke_a', prim_lock([(0.432, 0.268, 0.710), (0.380, 0.266, 0.778), (0.330, 0.264, 0.835), (0.286, 0.262, 0.870)], [0.055, 0.100, 0.120, 0.050], [0.024, 0.026, 0.022, 0.010], seg=14, normal_hint=(0, 1, 0)), tail_b, 'pelvis', recalc=True)
    add_part('wg_fluke_b', prim_lock([(0.452, 0.268, 0.710), (0.505, 0.266, 0.778), (0.560, 0.264, 0.835), (0.614, 0.262, 0.870)], [0.055, 0.100, 0.120, 0.050], [0.024, 0.026, 0.022, 0.010], seg=14, normal_hint=(0, 1, 0)), tail_b, 'pelvis', recalc=True)

    # ── headdress + fin ears + ahoge ────────────────────────────────────────
    add_part('wg_hb_band', prim_torus_arc((0, -0.042, 0.818), 0.252, 0.008, math.radians(6), math.radians(174), axis='Y', seg_u=44, seg_v=8), white_s, 'head', recalc=True)
    add_frill_arc('wg_hb_frill', white, (0, -0.042, 0.818), 0.250, 0.252, 6, 174, 0.046, 14, 0.012, y_tilt=0.055, seg_u=120, seg_s=7)
    for sd in (1, -1):
        add_part(f'wg_hb_loop_a_{sd}', prim_sphere((sd * 0.262, -0.060, 0.914), (0.052, 0.020, 0.032), seg=22, rings=14, rot=(0, sd * 0.35, sd * 0.5)), blue, 'head')
        add_part(f'wg_hb_loop_b_{sd}', prim_sphere((sd * 0.268, -0.066, 0.893), (0.043, 0.017, 0.026), seg=20, rings=12, rot=(0, sd * -0.22, sd * 0.3)), blue_l, 'head')
        add_part(f'wg_hb_knot_{sd}', prim_sphere((sd * 0.245, -0.066, 0.904), (0.018, 0.016, 0.018), seg=16, rings=10), blue_d, 'head')
    for sd in (1, -1):
        add_part(f'wg_fin_{sd}', prim_lock([(sd * 0.238, -0.002, 0.786), (sd * 0.316, -0.002, 0.770), (sd * 0.372, -0.006, 0.740), (sd * 0.406, -0.010, 0.702)], [0.064, 0.108, 0.094, 0.026], [0.030, 0.036, 0.028, 0.010], seg=14, normal_hint=(0, 1, 0)), navy_d, 'head', recalc=True)
        add_part(f'wg_fin_membrane_{sd}', prim_lock([(sd * 0.256, 0.002, 0.744), (sd * 0.316, 0.002, 0.728), (sd * 0.360, -0.002, 0.700)], [0.032, 0.062, 0.042], [0.010, 0.014, 0.010], seg=12, normal_hint=(0, 1, 0)), white_s, 'head')
        for k, (fx, fz, r) in enumerate(((0.288, 0.726, 0.012), (0.330, 0.706, 0.010), (0.364, 0.686, 0.008))):
            add_part(f'wg_fin_scallop_{sd}_{k}', prim_sphere((sd * fx, 0.002, fz), (r * 1.35, r * 0.55, r * 0.9), seg=14, rings=8), white, 'head')
    add_part('wg_ahoge', prim_lock([(0.0, -0.004, 1.056), (0.008, -0.018, 1.098), (0.028, -0.030, 1.132), (0.060, -0.033, 1.154), (0.098, -0.028, 1.158), (0.132, -0.016, 1.144), (0.150, 0.0, 1.118)], [0.032, 0.038, 0.040, 0.036, 0.028, 0.018, 0.006], [0.022, 0.026, 0.026, 0.022, 0.016, 0.011, 0.004], seg=14, normal_hint=(0, 1, 0)), hair_m, 'head', recalc=True)

    finalize_with_sculpt(arm, 'whalegirl', OUT_DIR, sculpt)
    render_preview('whalegirl-v2', RENDER_DIR)
    print('whalegirl v2 done')


build()
