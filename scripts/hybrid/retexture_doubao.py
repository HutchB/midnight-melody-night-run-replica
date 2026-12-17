import bpy, bmesh, os, numpy as np
ROOT=r"C:/Users/22874/.zcode/workspace/draft-5fe095f8-a239-4c05-b307-a73ff8c3a60b"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'mirror/assets/blue-rose-CBKbfkJM.glb'))
obj=bpy.data.objects['MelodyOriginal']; me=obj.data
attr=me.attributes['_FABRIC']; arr=np.zeros(len(attr.data)*4, dtype=np.float32); attr.data.foreach_get('color',arr); arr=arr.reshape(-1,4)
w=np.round(arr[:,3],2)
rem=np.isin(w,[2.0,-4.0,-3.0])
bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
kill=[]
for f in bm.faces:
    cnt=sum(1 for v in f.verts if rem[v.index])
    if cnt>=2: kill.append(f)
print('total faces',len(bm.faces),'kill',len(kill))
bmesh.ops.delete(bm, geom=kill, context='FACES')
# delete loose verts
loose=[v for v in bm.verts if not v.link_faces]
if loose: bmesh.ops.delete(bm, geom=loose, context='VERTS')
bm.to_mesh(me); bm.free(); me.update()
print('after verts',len(me.vertices),'polys',len(me.polygons))
# replace texture
newimg=bpy.data.images.load(os.path.join(ROOT,'tools/_tmp/bluerose-doubao-recolor.jpg')); newimg.name='doubao_tex'
for m in bpy.data.materials:
    if m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type=='TEX_IMAGE' and n.image: n.image=newimg; print('replaced',m.name,n.name)
bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT,'assets/char-doubao.glb'), export_format='GLB', export_attributes=True, export_animations=False)
print('exported', os.path.getsize(os.path.join(ROOT,'assets/char-doubao.glb')))
