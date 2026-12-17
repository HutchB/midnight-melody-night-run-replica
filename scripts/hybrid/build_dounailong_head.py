import bpy, bmesh, os, sys, math, numpy as np
from mathutils import Vector
ROOT=r"C:/Users/22874/.zcode/workspace/draft-5fe095f8-a239-4c05-b307-a73ff8c3a60b"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'build/candidates/procedural/char-dounailong.glb'))
print('=== custom objects ===')
for o in list(bpy.data.objects):
    print(o.name, o.type, (o.data.name if o.type=='MESH' else ''), ([m.name for m in o.data.materials] if o.type=='MESH' else ''), 'parent', o.parent.name if o.parent else None, 'mods', [m.type for m in o.modifiers] if o.type=='MESH' else '')
arm_custom=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
print('custom arm matrix', [list(r) for r in arm_custom.matrix_world])
# remove old head faces (material face_*) from the single custom mesh
body_obj=[o for o in bpy.data.objects if o.type=='MESH' and any(m and m.name.startswith('face_') for m in o.data.materials)][0]
bm=bmesh.new(); bm.from_mesh(body_obj.data); bm.faces.ensure_lookup_table()
face_slot=[i for i,m in enumerate(body_obj.data.materials) if m and m.name.startswith('face_')][0]
kill=[f for f in bm.faces if f.material_index==face_slot]
print('removing old head faces',len(kill),'of',len(bm.faces))
bmesh.ops.delete(bm, geom=kill, context='FACES')
loose=[v for v in bm.verts if not v.link_faces]
if loose: bmesh.ops.delete(bm, geom=loose, context='VERTS')
bm.to_mesh(body_obj.data); bm.free(); body_obj.data.update()
print('body after trim verts',len(body_obj.data.vertices),'polys',len(body_obj.data.polygons))
# recolor hair to glossy chocolate brown like the DouNai reference
def srgb2lin(c):
    return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def set_base(mat, hexcol):
    r=int(hexcol[1:3],16)/255; g=int(hexcol[3:5],16)/255; b=int(hexcol[5:7],16)/255
    col=(srgb2lin(r),srgb2lin(g),srgb2lin(b),1.0)
    m=bpy.data.materials.get(mat)
    if not m or not m.use_nodes: return
    for n in m.node_tree.nodes:
        if n.type=='BSDF_PRINCIPLED':
            n.inputs['Base Color'].default_value=col
            n.inputs['Roughness'].default_value=0.36
            print('hair mat',mat,hexcol)
set_base('dn_hair','#5b3721'); set_base('dn_hair_d','#3a2114'); set_base('dn_hair_l','#7d5437')
# import melody
before=set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'mirror/assets/melody-B2SFoUNW.glb'))
new=[o for o in bpy.data.objects if o not in before]
print('=== melody new objects ===')
for o in new:
    print(o.name, o.type, (o.data.name if o.type=='MESH' else ''), ([m.name for m in o.data.materials] if o.type=='MESH' else ''), 'parent', o.parent.name if o.parent else None)
head=[o for o in new if o.type=='MESH' and any(m and m.name=='Vanilla & Chestnut' for m in o.data.materials)][0]
print('head matrix', [list(r) for r in head.matrix_world])
# bake world transform into head mesh
me=head.data
mw=head.matrix_world.copy(); me.transform(mw); head.matrix_world.identity()
# also transform normals? uniform scale so normals fine
# keep only faces where fabric.w in [0.9,1.9]
attr=me.attributes['_FABRIC']; arr=np.zeros(len(attr.data)*4,dtype=np.float32); attr.data.foreach_get('color',arr); arr=arr.reshape(-1,4)
keep=(arr[:,3]>=0.9)&(arr[:,3]<=1.9)
bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
kill=[f for f in bm.faces if not all(keep[v.index] for v in f.verts)]
print('head faces total',len(bm.faces),'kill',len(kill))
bmesh.ops.delete(bm, geom=kill, context='FACES')
loose=[v for v in bm.verts if not v.link_faces]
if loose: bmesh.ops.delete(bm, geom=loose, context='VERTS')
bm.to_mesh(me); bm.free(); me.update()
print('head verts',len(me.vertices),'polys',len(me.polygons))
# scale & place into big chibi head slot
S=1.50; CZ=0.817; TX=0.0; TY=0.030; TZ=0.855
for v in me.vertices:
    x,y,z=v.co
    v.co.x = x*S + TX
    v.co.y = y*S + TY
    v.co.z = (z-CZ)*S + TZ
me.update()
# replace texture with yellow recolor
newimg=bpy.data.images.load(os.path.join(ROOT,'tools/_tmp/melody-dounai-recolor.jpg')); newimg.name='dounai_head_tex'
for m in head.data.materials:
    if m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type=='TEX_IMAGE' and n.image: n.image=newimg; print('replaced tex on',m.name)
# bind to custom armature
for vg in list(head.vertex_groups): head.vertex_groups.remove(vg)
vg=head.vertex_groups.new(name='head'); vg.add(list(range(len(me.vertices))), 1.0, 'REPLACE')
for mod in list(head.modifiers): head.modifiers.remove(mod)
mod=head.modifiers.new(name='Armature', type='ARMATURE'); mod.object=arm_custom
head.parent=arm_custom; head.matrix_parent_inverse=arm_custom.matrix_world.inverted(); head.matrix_world.identity()
# delete other imported objects (melody armature and Icosphere)
for o in new:
    if o is not head:
        try: bpy.data.objects.remove(o, do_unlink=True)
        except Exception as e: print('rm err',e)
# rename head obj nicely
head.name='DounaiHeadSculpt'; me.name='DounaiHeadSculpt'

# ── fuller front fringe covering the forehead of the sculpted head ──────────
src=open(os.path.join(ROOT,'scripts/build-candidate-characters.py'),encoding='utf-8').read()
a=src.index('def prim_lock('); b=src.index('def prim_ruffle(',a)
ns={'math':math,'Vector':Vector}; exec(src[a:b], ns); prim_lock=ns['prim_lock']
def bp(x, z, out=0.0):
    yg = 0.166 - 0.078*(x/0.16)**2 - 0.020*((z-0.94)/0.12)**2 + out
    return (x, -yg, z)
locks = [
    # (name, points, widths, thick)
    ('main', [bp(0.035,0.988), bp(-0.020,0.975), bp(-0.072,0.955), bp(-0.112,0.930), bp(-0.148,0.900,0.004)],
     [0.046,0.066,0.082,0.080,0.060], [0.022,0.028,0.034,0.032,0.022]),
    ('right', [bp(0.022,0.988), bp(0.062,0.973), bp(0.102,0.952), bp(0.138,0.922,0.004)],
     [0.044,0.062,0.068,0.052], [0.020,0.026,0.028,0.020]),
    ('wisp', [bp(-0.012,0.992,0.006), bp(-0.030,0.958,0.004), bp(-0.048,0.930,0.002)],
     [0.036,0.048,0.032], [0.016,0.018,0.014]),
    ('wisp_r', [bp(0.088,0.986,0.004), bp(0.108,0.958,0.002), bp(0.126,0.934,0.0)],
     [0.030,0.040,0.028], [0.014,0.016,0.012]),
]
verts=[]; faces=[]
for nm,pts,ws,ths in locks:
    v,f=prim_lock(pts,ws,ths,seg=14,center=(0,0.02,0.885))
    off=len(verts); verts.extend(v); faces.extend([tuple(off+i for i in fc) for fc in f])
bme=bpy.data.meshes.new('DounaiBangs'); bme.from_pydata(verts,[],faces); bme.update()
# smooth shading
for poly in bme.polygons: poly.use_smooth=True
bangs=bpy.data.objects.new('DounaiBangs',bme)
bpy.context.collection.objects.link(bangs)
bme.materials.append(bpy.data.materials['dn_skin_d'] if False else bpy.data.materials['dn_hair'])
vg=bangs.vertex_groups.new(name='head'); vg.add(list(range(len(bme.vertices))), 1.0, 'REPLACE')
m2=bangs.modifiers.new(name='Armature', type='ARMATURE'); m2.object=arm_custom
bangs.parent=arm_custom; bangs.matrix_world.identity()
bpy.context.view_layer.update()
print('final objects',[(o.name,o.type,[m.name for m in o.data.materials] if o.type=='MESH' else '') for o in bpy.data.objects])
out=os.path.join(ROOT,'assets/char-dounailong.glb')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_attributes=True, export_animations=False)
print('exported', os.path.getsize(out))
