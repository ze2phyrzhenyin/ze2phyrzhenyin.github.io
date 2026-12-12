"""Small helpers around bpy (Blender 5.x): nodes, materials, meshes, render settings."""
import json
import math
import os

import bpy
from mathutils import Vector

from . import layout as L

CONFIG = json.load(open(os.path.join(L.ROOT, 'render_config.json'), encoding='utf8'))


def empty_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.world = bpy.data.worlds.new('room')
    return sc


def device():
    """FILM_DEVICE = METAL | OPTIX | CUDA | HIP | ONEAPI | CPU. Without it the first GPU type that has a device is used."""
    prefs = bpy.context.preferences.addons['cycles'].preferences
    wanted = os.environ.get('FILM_DEVICE', '').upper()
    if wanted == 'CPU':
        return 'CPU'
    for kind in ([wanted] if wanted else ['METAL', 'OPTIX', 'CUDA', 'HIP', 'ONEAPI']):
        try:
            prefs.compute_device_type = kind
        except TypeError:
            continue
        prefs.refresh_devices()
        found = [d for d in prefs.devices if d.type == kind]
        for d in prefs.devices:
            d.use = d.type == kind
        if found:
            return 'GPU'
    return 'CPU'


def setup(sc, quality, scale=None, samples=None):
    q = dict(CONFIG[quality])
    if scale:
        q['scale'] = scale
    if samples:
        q['samples'], q['min_samples'] = samples, min(q['min_samples'], samples)
    r, c = sc.render, sc.cycles
    r.engine = 'CYCLES'
    c.device = device()
    print(f'[film] device: {c.device}')
    r.resolution_x, r.resolution_y = L.PLAN['resolution']
    r.resolution_percentage = round(q['scale'] * 100)
    r.fps, sc.frame_start, sc.frame_end = L.FPS, 1, L.FRAMES
    c.samples, c.adaptive_min_samples, c.adaptive_threshold = q['samples'], q['min_samples'], q['threshold']
    c.use_adaptive_sampling = True
    c.use_denoising, c.denoiser = True, 'OPENIMAGEDENOISE'
    c.denoising_input_passes, c.denoising_prefilter = 'RGB_ALBEDO_NORMAL', 'ACCURATE'
    c.denoising_use_gpu = c.device == 'GPU'
    c.use_animated_seed = True                      # the noise pattern changes with the frame number, so it does not stick
    b = CONFIG['bounces']
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces = b['total'], b['diffuse'], b['glossy']
    c.transmission_bounces, c.volume_bounces, c.transparent_max_bounces = b['transmission'], b['volume'], b['transparent']
    c.sample_clamp_indirect = CONFIG['clamp_indirect']
    c.caustics_reflective = c.caustics_refractive = False
    r.use_motion_blur, r.motion_blur_shutter = q['motion_blur'], CONFIG['shutter']
    r.use_persistent_data = True                    # keeps the scene in memory between frames
    r.use_compositing = r.use_sequencer = False
    im = r.image_settings
    im.file_format, im.color_mode, im.color_depth, im.exr_codec = 'OPEN_EXR', 'RGB', '16', 'DWAA'
    view(sc)
    return q


def view(sc):
    v = sc.view_settings
    v.view_transform = CONFIG['view_transform']
    try:
        v.look = CONFIG['look_name']
    except TypeError:
        v.look = 'None'


def node(tree, kind, inputs=None, **props):
    """A node with its properties set first, then its inputs: a value is assigned, a socket is linked."""
    n = tree.nodes.new(kind)
    for k, v in props.items():
        setattr(n, k, v)
    for k, v in (inputs or {}).items():
        if isinstance(v, bpy.types.NodeSocket):
            tree.links.new(v, n.inputs[k])
        else:
            n.inputs[k].default_value = v
    return n


def ramp(tree, fac, stops):
    n = tree.nodes.new('ShaderNodeValToRGB')
    tree.links.new(fac, n.inputs[0])
    e = n.color_ramp.elements
    while len(e) < len(stops):
        e.new(0.5)
    for el, (pos, col) in zip(e, stops):
        el.position, el.color = pos, (*col, 1.0)
    return n.outputs[0]


def material(name, **principled):
    """New material; returns (material, node tree, Principled BSDF)."""
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    p = next(n for n in nt.nodes if n.bl_idname == 'ShaderNodeBsdfPrincipled')
    for k, v in principled.items():
        p.inputs[k.replace('_', ' ')].default_value = (*v, 1.0) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in k else v
    return m, nt, p


def mesh(sc, name, verts, faces, mat=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    if smooth:
        me.shade_smooth()
    if mat:
        me.materials.append(mat)
    return ob


def box(sc, name, lo, hi, mat=None, bevel=0.0):
    x, y, z = zip(lo, hi)
    v = [(x[i & 1], y[i >> 1 & 1], z[i >> 2 & 1]) for i in range(8)]
    f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    ob = mesh(sc, name, v, f, mat, smooth=False)
    if bevel:
        md = ob.modifiers.new('bevel', 'BEVEL')
        md.width, md.segments, md.limit_method = bevel, 4, 'NONE'
        ob.data.shade_smooth()
    return ob


def lathe(sc, name, profile, mat=None, steps=256, wobble=0.0):
    """Turn a closed (radius, z) profile around z. wobble = how far the rim is from a perfect circle, in metres."""
    verts, faces, n = [], [], len(profile)
    top = max(z for _, z in profile)
    for i in range(steps):
        a = 2 * math.pi * i / steps
        w = wobble * (math.sin(2 * a + 0.7) + 0.5 * math.sin(3 * a + 2.1))
        for r, z in profile:
            k = z / top
            verts.append(((r + w * k) * math.cos(a), (r + w * k) * math.sin(a), z + 0.6 * w * k * math.sin(a + 1.0)))
    for i in range(steps):
        j = (i + 1) % steps
        for p in range(n):
            q = (p + 1) % n
            faces.append((i * n + p, j * n + p, j * n + q, i * n + q))
    return mesh(sc, name, verts, faces, mat)


def key(owner, path, values, index=-1):
    """Bake one value per frame: {frame: value}."""
    for f, v in values.items():
        if index >= 0:
            getattr(owner, path)[index] = v
        else:
            setattr(owner, path, v)
        owner.keyframe_insert(path, index=index, frame=f)


def look_at(pos, target):
    return (Vector(target) - Vector(pos)).to_track_quat('-Z', 'Y')
