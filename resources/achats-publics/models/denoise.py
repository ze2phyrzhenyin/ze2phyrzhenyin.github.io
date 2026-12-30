"""Removes the grain from the baked textures (the noise filter of Cycles does not run while baking).
blender -b -P denoise.py -- <bake folder>      raw/<name>.png -> <name>.png"""
import bpy, sys, os, glob
d = sys.argv[-1]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = 0; sc.display_settings.display_device = 'sRGB'
for raw in sorted(glob.glob(d+'/raw/*.png')):
    n = os.path.basename(raw); f = d+'/'+n
    im = bpy.data.images.load(raw); im.colorspace_settings.name = 'sRGB'; w, h = im.size
    t = bpy.data.node_groups.new('c', 'CompositorNodeTree'); sc.compositing_node_group = t; t.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    a = t.nodes.new('CompositorNodeImage'); a.image = im; b = t.nodes.new('CompositorNodeDenoise'); o = t.nodes.new('NodeGroupOutput'); t.links.new(a.outputs[0], b.inputs[0]); t.links.new(b.outputs[0], o.inputs[0])
    if 'HDR' in b.inputs: b.inputs['HDR'].default_value = False
    cam = sc.camera or bpy.data.objects.new('c', bpy.data.cameras.new('c'))
    if not sc.camera: sc.collection.objects.link(cam); sc.camera = cam
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100; sc.render.use_compositing = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); print('denoised', n, w, flush=True)
