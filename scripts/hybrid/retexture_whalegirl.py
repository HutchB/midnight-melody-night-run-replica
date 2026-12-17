import bpy, os, sys
ROOT=os.getcwd()
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,'mirror/assets/melody-B2SFoUNW.glb'))
for o in bpy.data.objects:
    print('OBJ',o.name,o.type, len(o.data.vertices) if o.type=='MESH' else '')
for m in bpy.data.materials:
    print('MAT',m.name,m.use_nodes)
    if m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type=='TEX_IMAGE': print('  IMG',n.name, n.image.name if n.image else None, n.image.size[:] if n.image else None, n.image.filepath if n.image else None)
for im in bpy.data.images: print('IMAGE',im.name,im.size[:],im.packed_file is not None, im.filepath)
newimg=bpy.data.images.load(os.path.join(ROOT,'tools/_tmp/melody-whale-recolor.jpg'))
newimg.name='Image_0_new'
for m in bpy.data.materials:
    if m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type=='TEX_IMAGE' and n.image and n.image.name.startswith('Image_0'):
                n.image=newimg
                print('replaced on',m.name,n.name)
# keep only root hierarchy? export all
bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT,'tools/_tmp/whale-base.glb'), export_format='GLB', export_attributes=True, export_animations=False)
print('exported',os.path.getsize(os.path.join(ROOT,'tools/_tmp/whale-base.glb')))
