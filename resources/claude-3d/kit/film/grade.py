"""EXR → PNG: exposure, bloom, vignette, view transform. Changing the look never needs a new render.

  blender -b --factory-startup -noaudio --python-exit-code 3 -P film/grade.py -- out/exr out/png [--force]
"""
import glob
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
import bpy  # noqa: E402

from film import lib  # noqa: E402

_scenes = {}


def _scene(width, height, plain):
    if (width, height, plain) in _scenes:
        return _scenes[width, height, plain]
    sc = bpy.data.scenes.new(f'grade_{width}x{height}_{plain}')
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = width, height, 100
    nt = bpy.data.node_groups.new(sc.name, 'CompositorNodeTree')
    nt.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    sc.compositing_node_group = nt
    sc.render.use_compositing = True
    g = lib.CONFIG['grade']
    img = lib.node(nt, 'CompositorNodeImage')
    cur = lib.node(nt, 'CompositorNodeExposure', {'Image': img.outputs[0], 'Exposure': g['exposure']}).outputs[0]
    if not plain:
        cur = lib.node(nt, 'CompositorNodeGlare', {'Image': cur, 'Type': 'Bloom', 'Quality': 'High', 'Threshold': g['bloom_threshold'],
                                                   'Strength': g['bloom_strength'], 'Size': g['bloom_size']}).outputs[0]
        oval = lib.node(nt, 'CompositorNodeEllipseMask', {'Size': (1.25, 1.25)}).outputs[0]
        soft = lib.node(nt, 'CompositorNodeBlur', {'Image': oval, 'Size': (width * 0.22, width * 0.22)}).outputs[0]
        fac = lib.node(nt, 'ShaderNodeMapRange', {'Value': soft, 'To Min': 1 - g['vignette'], 'To Max': 1.0}).outputs[0]
        mul = lib.node(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
        mul.inputs[0].default_value = 1.0
        nt.links.new(cur, mul.inputs[6])
        nt.links.new(fac, mul.inputs[7])
        cur = mul.outputs[2]
    out = nt.nodes.new('NodeGroupOutput')
    nt.links.new(cur, out.inputs[0])
    _scenes[width, height, plain] = sc, img
    return sc, img


def develop(exr, png, standard=False, plain=False, depth='16'):
    image = bpy.data.images.load(exr, check_existing=False)
    sc, img = _scene(*image.size, plain)
    img.image = image
    lib.view(sc)
    if standard:
        sc.view_settings.view_transform, sc.view_settings.look = 'Standard', 'None'
    im = sc.render.image_settings
    im.file_format, im.color_mode, im.color_depth, im.compression = 'PNG', 'RGB', depth, 30
    part = png[:-4] + '.part.png'
    sc.render.filepath = part
    bpy.ops.render.render(write_still=True, scene=sc.name)
    os.replace(part, png)
    bpy.data.images.remove(image)


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:]
    src, dst = args[0], args[1]
    os.makedirs(dst, exist_ok=True)
    for exr in sorted(glob.glob(os.path.join(src, 'f_[0-9]*.exr'))):
        if '.part' in exr:
            continue
        png = os.path.join(dst, os.path.basename(exr)[:-4] + '.png')
        if '--force' in args or not os.path.exists(png) or os.path.getmtime(png) < os.path.getmtime(exr):
            develop(exr, png)
            print('[grade]', png, flush=True)
