import bpy, bmesh, os, sys, math, numpy as np
from mathutils import Vector
ROOT=r"C:/Users/22874/.zcode/workspace/draft-5fe095f8-a239-4c05-b307-a73ff8c3a60b"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'tools/_tmp/whale-base.glb'))
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
orig=bpy.data.objects.get('MelodyOriginal')
print('base objects',[(o.name,o.type) for o in bpy.data.objects], 'orig', orig.name if orig else None)
orig_names=set(o.name for o in bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'build/candidates/procedural/char-whalegirl.glb'))
new=[o for o in bpy.data.objects if o.name not in orig_names]
print('new objects',[(o.name,o.type) for o in new])
old_mesh=[o for o in new if o.type=='MESH' and any(m and m.name.startswith('wg_tail') for m in o.data.materials)][0]
print('old mesh',old_mesh.name,[m.name for m in old_mesh.data.materials])
bpy.ops.object.select_all(action='DESELECT'); old_mesh.select_set(True); bpy.context.view_layer.objects.active=old_mesh
bpy.ops.object.duplicate(); tail=bpy.context.view_layer.objects.active
tail.name='WhaleTailAcc'; tail.data=tail.data.copy(); tail.data.name='WhaleTailAcc'
mw=tail.matrix_world.copy(); tail.data.transform(mw); tail.matrix_world.identity()
me=tail.data
tail_slots=[i for i,m in enumerate(me.materials) if m and m.name.startswith('wg_tail')]
print('tail slots',tail_slots,[me.materials[i].name for i in tail_slots])
bm=bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table()
kill=[f for f in bm.faces if f.material_index not in tail_slots]
print('tail faces keep',len(bm.faces)-len(kill),'delete',len(kill))
bmesh.ops.delete(bm, geom=kill, context='FACES')
loose=[v for v in bm.verts if not v.link_faces]
if loose: bmesh.ops.delete(bm, geom=loose, context='VERTS')
bm.to_mesh(me); bm.free(); me.update()
for vg in list(tail.vertex_groups): tail.vertex_groups.remove(vg)
vg=tail.vertex_groups.new(name='pelvis'); vg.add(list(range(len(me.vertices))), 1.0, 'REPLACE')
for mod in list(tail.modifiers): tail.modifiers.remove(mod)
m=tail.modifiers.new(name='Armature', type='ARMATURE'); m.object=arm
tail.parent=arm; tail.matrix_parent_inverse=arm.matrix_world.inverted(); tail.matrix_world.identity()
for o in new:
    try: bpy.data.objects.remove(o, do_unlink=True)
    except Exception as e: print('rm',o.name,e)

def srgb_lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def make_mat(name, hexcol, rough=0.4, emission=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; m.use_backface_culling=False
    b=m.node_tree.nodes.get('Principled BSDF')
    r,g,bl=[int(hexcol[i:i+2],16)/255 for i in (1,3,5)]
    b.inputs['Base Color'].default_value=(srgb_lin(r),srgb_lin(g),srgb_lin(bl),1.0)
    b.inputs['Roughness'].default_value=rough
    if emission:
        er,eg,eb=[int(emission[i:i+2],16)/255 for i in (1,3,5)]
        for key in ('Emission Color','Emission'):
            if key in b.inputs: b.inputs[key].default_value=(srgb_lin(er),srgb_lin(eg),srgb_lin(eb),1.0)
        if 'Emission Strength' in b.inputs: b.inputs['Emission Strength'].default_value=0.15
    return m
mat_out=make_mat('wg_fin_outer','#274e9e',0.38)
mat_hi=make_mat('wg_fin_hi','#3e85d8',0.36)
mat_in=make_mat('wg_fin_inner','#e6f8ff',0.42,emission='#a8e2ff')
src=open(os.path.join(ROOT,'scripts/build-candidate-characters.py'),encoding='utf-8').read()
a=src.index('def prim_lock('); b=src.index('def prim_ruffle(',a)
ns={'math':math,'Vector':Vector}; exec(src[a:b], ns); prim_lock=ns['prim_lock']
def add_locks(name, pieces, mat):
    verts=[]; faces=[]
    for pts,ws,ths,hint in pieces:
        v,f=prim_lock(pts,ws,ths,seg=14,normal_hint=hint)
        off=len(verts); verts.extend(v); faces.extend([tuple(off+i for i in fc) for fc in f])
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    for p in me.polygons: p.use_smooth=True
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
    me.materials.append(mat)
    g=ob.vertex_groups.new(name='head'); g.add(list(range(len(me.vertices))),1.0,'REPLACE')
    md=ob.modifiers.new(name='Armature',type='ARMATURE'); md.object=arm
    ob.parent=arm; ob.matrix_world.identity()
    return ob
outer=[]; inner=[]
for sd in (-1,1):
    pts=[(sd*0.132,0.020,0.842),(sd*0.188,0.020,0.852),(sd*0.244,0.016,0.876),(sd*0.292,0.010,0.908)]
    outer.append((pts,[0.060,0.088,0.076,0.022],[0.030,0.034,0.026,0.010],(0,1,0)))
    pts2=[(sd*0.168,0.000,0.850),(sd*0.205,0.000,0.860),(sd*0.242,-0.002,0.877),(sd*0.268,0.000,0.895)]
    inner.append((pts2,[0.036,0.052,0.040,0.012],[0.014,0.016,0.012,0.006],(0,1,0)))
    pts3=[(sd*0.154,-0.006,0.862),(sd*0.198,-0.006,0.870),(sd*0.238,-0.004,0.888),(sd*0.272,0.000,0.908)]
    hi=[(pts3,[0.022,0.030,0.024,0.008],[0.010,0.012,0.010,0.005],(0,1,0))]
    add_locks(f'WhaleFinRim_{sd}', hi, mat_hi)
add_locks('WhaleFinOuter', outer, mat_out)
add_locks('WhaleFinInner', inner, mat_in)
bpy.context.view_layer.update()
print('final objects',[(o.name,o.type) for o in bpy.data.objects])
out=os.path.join(ROOT,'assets/char-whalegirl.glb')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_attributes=True, export_animations=False)
print('exported',os.path.getsize(out))
