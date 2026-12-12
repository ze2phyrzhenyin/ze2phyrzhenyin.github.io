"""The still life: slate table, plaster wall, celadon bowl, three oranges, sunlight through a window.

Everything is built from numbers; every moving value is a function of the frame number (film/layout.py).
`variant` switches one thing at a time, to compare pictures: see film/render.py --variant.
"""
import math
import random

import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

from . import layout as L
from .lib import box, key, lathe, look_at, material, mesh, node, ramp


def build(sc, frames, quality, variant=()):
    has = set(variant).__contains__
    plain = has('plain')                              # no bevel, no bump, one roughness
    mats = dict(slate=slate(plain), plaster=plaster(plain), glaze=celadon(plain), peel=peel(plain), green=green(), leaf=leaf_mat())
    table = box(sc, 'table', (-1.1, -0.62, -0.04), (1.4, 0.42, 0.0), mats['slate'], 0 if plain else 0.003)
    box(sc, 'wall', (-1.4, 0.42, -0.5), (2.2, 0.47, 1.8), mats['plaster'])
    bowl(sc, mats['glaze'], plain)
    fruits = [orange(sc, n, mats, seed, plain) for n, seed in (('A', 3), ('B', 8), ('C', 15))]
    place_fruits(fruits, frames, lift=0.004 if has('floating') else 0.0)
    if has('flat'):
        flat_light(sc)
    else:
        window_light(sc, frames)
    camera(sc, frames, variant)
    if not quality['materials']:
        clay, _, _ = material('clay', Base_Color=(0.45, 0.45, 0.45), Roughness=0.7)
        sc.view_layers[0].material_override = clay
    return table


# ------------------------------------------------------------------ things

def bowl(sc, mat, plain):
    """Thrown bowl: foot ring, curved wall 4 mm thick, rounded lip."""
    R, H = L.BOWL_R, L.BOWL_H
    outer, inner = [], []
    for i in range(41):
        u = i / 40
        r = 0.030 + (R - 0.030) * math.sin(u * math.pi / 2) ** 0.82
        z = 0.007 + (H - 0.007) * (1 - math.cos(u * math.pi / 2)) ** 0.94
        outer.append((r, z))
        inner.append((max(0.0005, r - 0.0042 - 0.002 * (1 - u)), z + 0.0045 * (1 - u)))
    lip = [(R - 0.0021 + 0.0021 * math.cos(a), H + 0.0018 * math.sin(a)) for a in [math.pi * k / 10 for k in range(1, 10)]]
    foot = [(0.0005, 0.005), (0.024, 0.005), (0.0255, 0.0008), (0.0265, 0.0), (0.0290, 0.0), (0.0298, 0.0008)]
    floor = [(0.0005, inner[0][1])]
    if plain:
        lip = []
    lathe(sc, 'bowl', foot + outer + lip + inner[::-1] + floor, mat, wobble=0.0 if plain else 0.0005)


def orange(sc, name, mats, seed, plain):
    """Returns an empty that carries the fruit; the fruit's centre is the empty's origin."""
    rnd = random.Random(seed)
    root = bpy.data.objects.new('fruit_' + name, None)
    sc.collection.objects.link(root)
    phase = [rnd.uniform(0, 6.28) for _ in range(6)]
    rows, cols, verts, faces = 96, 144, [], []
    for i in range(rows + 1):
        th = math.pi * i / rows
        for j in range(cols):
            ph = 2 * math.pi * j / cols
            r = L.R
            if not plain:
                r *= 1 - 0.045 * math.cos(th) ** 2 + 0.016 * math.cos(th) * math.sin(phase[2])                # flatter at the poles
                r *= 1 + 0.014 * math.sin(2 * ph + phase[0]) * math.sin(th) ** 2 + 0.008 * math.sin(3 * ph + phase[3]) * math.sin(th) ** 3
                r *= 1 + 0.003 * math.cos(9 * ph + phase[1]) * math.sin(th) ** 3
                r -= 0.0030 * math.exp(-(th / 0.20) ** 2) + 0.0022 * math.exp(-((math.pi - th) / 0.22) ** 2)
            verts.append((r * math.sin(th) * math.cos(ph), r * math.sin(th) * math.sin(ph), r * math.cos(th)))
    for i in range(rows):
        for j in range(cols):
            k = (j + 1) % cols
            faces.append((i * cols + j, (i + 1) * cols + j, (i + 1) * cols + k, i * cols + k))
    skin = mesh(sc, f'peel_{name}', verts, faces, mats['peel'])
    root['skin'] = skin.name
    parts = [skin]
    if not plain:
        top = min(v[2] for v in verts[:cols])           # the skin at the pole
        star = []
        for k in range(40):
            a = 2 * math.pi * k / 40
            star.append(0.0036 + 0.0013 * math.cos(5 * a))
        v = [(0, 0, top + 0.0016)] + [(star[k] * math.cos(2 * math.pi * k / 40), star[k] * math.sin(2 * math.pi * k / 40), top + 0.0004) for k in range(40)]
        parts.append(mesh(sc, f'calyx_{name}', v, [(0, k + 1, (k + 1) % 40 + 1) for k in range(40)], mats['green']))
        stem_h = rnd.uniform(0.002, 0.004) if name != 'A' else 0.008
        ring = lambda z, r: [(r * math.cos(2 * math.pi * k / 12), r * math.sin(2 * math.pi * k / 12), z) for k in range(12)]
        sv = ring(top, 0.0012) + ring(top + stem_h, 0.0010) + [(0, 0, top + stem_h + 0.0003)]
        sf = [(k, (k + 1) % 12, 12 + (k + 1) % 12, 12 + k) for k in range(12)] + [(12 + k, 12 + (k + 1) % 12, 24) for k in range(12)]
        parts.append(mesh(sc, f'stem_{name}', sv, sf, mats['green']))
        if name == 'A':
            parts.append(leaf(sc, mats['leaf'], top + stem_h * 0.8))
    for p in parts:
        p.parent = root
    root['tilt'] = rnd.uniform(0.10, 0.35)
    root['spin'] = rnd.uniform(0, 6.28)
    return root


def leaf(sc, mat, z):
    """A folded, slightly twisted blade 46 mm long on a short stalk that starts inside the stem."""
    n, m, v, f = 48, 12, [], []
    for i in range(n + 1):
        u = i / n
        blade = max(0.0, (u - 0.10) / 0.90)
        half = max(0.0006 if u < 0.5 else 0.0, 0.0105 * math.sin(math.pi * blade ** 0.85) ** 0.8 if 0 < blade < 1 else 0.0)
        for j in range(m + 1):
            w = 2 * j / m - 1
            twist = 0.5 * (u - 0.3)
            y, up = w * half, abs(w) * half * 0.35 + 0.0005 * math.sin(26 * u) * abs(w)
            v.append((0.051 * u, y * math.cos(twist) - up * math.sin(twist), z + 0.010 * math.sin(2.4 * u) - 0.004 * u + up * math.cos(twist) + y * math.sin(twist)))
    for i in range(n):
        for j in range(m):
            a = i * (m + 1) + j
            f.append((a, a + m + 1, a + m + 2, a + 1))
    ob = mesh(sc, 'leaf', v, f, mat)
    ob.rotation_euler.z = math.radians(-155)
    return ob


def height(root, q):
    """How high the centre must be so that the lowest point of this fruit, turned by q, touches the table."""
    down = q.inverted() @ Vector((0, 0, -1))
    return max(down.dot(v.co) for v in bpy.data.objects[root['skin']].data.vertices)


def clearance(left, xl, ml, right, xr, mr):
    """Free distance along x between the skins of two fruits that stand next to each other."""
    skin = lambda ob: bpy.data.objects[ob['skin']].data
    up = lambda ob, m: height(ob, m.to_quaternion())
    to = [Matrix.Translation((x, 0, up(ob, m))) @ m for ob, x, m in ((left, xl, ml), (right, xr, mr))]
    tree = BVHTree.FromPolygons([to[1] @ v.co for v in skin(right).vertices], [tuple(p.vertices) for p in skin(right).polygons])
    best = 1.0
    for v in skin(left).vertices:
        p = to[0] @ v.co
        if p.x > xl + 0.8 * L.R:
            hit = tree.ray_cast(Vector((p.x - 0.02, p.y, p.z)), Vector((1, 0, 0)))
            if hit[0]:
                best = min(best, hit[0].x - p.x)
    return best


def place_fruits(fruits, frames, lift):
    a, b, c = fruits
    for ob in fruits:
        ob.rotation_mode = 'QUATERNION'
    rest = [Matrix.Rotation(o['tilt'], 4, 'X') @ Matrix.Rotation(o['spin'], 4, 'Z') for o in fruits]
    # C: the stem stands off the rolling axis, so that the eye can follow the turn; at rest it points up and to the camera
    end = Vector((-0.42, -0.62, 0.66)).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    rest[2] = Matrix.Rotation(-L.fruit_c(L.FRAMES)[2], 4, 'Y') @ end
    a.rotation_quaternion = rest[0].to_quaternion()
    a.location = (*L.FRUIT_A, height(a, a.rotation_quaternion) + lift)
    roll = L.PLAN['action']['roll']
    pose = lambda fn, base, f: (fn(f)[0], Matrix.Rotation(fn(f)[2], 4, 'Y') @ base)
    # real fruits are not spheres: move C along x until the skins touch, on the contact frame and on every frame after it
    space = lambda f: clearance(b, *pose(L.fruit_b, rest[1], f), c, *pose(L.fruit_c, rest[2], f))
    close = {f: space(f) for f in range(roll['contact'], roll['rest'] + 1)}
    follow = lambda f: -close[min(max(f, roll['contact']), roll['rest'])]
    span = range(min(frames) - 1, max(frames) + 2)    # one frame on each side, for the motion blur
    for ob, fn, base, shift in ((b, L.fruit_b, rest[1], lambda f: 0.0), (c, L.fruit_c, rest[2], follow)):
        last = None
        for f in span:
            x, y, ang = fn(f)
            q = (Matrix.Rotation(ang, 4, 'Y') @ base).to_quaternion()
            if last and q.dot(last) < 0:
                q.negate()
            ob.rotation_quaternion, last = q, q
            ob.location = (x + shift(f), y, height(ob, q) + lift)
            ob.keyframe_insert('location', frame=f)
            ob.keyframe_insert('rotation_quaternion', frame=f)
    linear(b), linear(c)


def linear(ob):
    from bpy_extras import anim_utils
    ad = ob.animation_data
    for fc in anim_utils.action_get_channelbag_for_slot(ad.action, ad.action_slot).fcurves:
        for k in fc.keyframe_points:
            k.interpolation = 'LINEAR'


# ------------------------------------------------------------------ materials

def slate(plain):
    m, nt, p = material('slate', Base_Color=(0.030, 0.032, 0.036), Roughness=0.35)
    if plain:
        return m
    pos = node(nt, 'ShaderNodeTexCoord').outputs['Object']
    big = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 3.0, 'Detail': 8.0, 'Roughness': 0.62}).outputs[0]
    stretch = node(nt, 'ShaderNodeMapping', {'Vector': pos, 'Rotation': (0, 0, 0.35), 'Scale': (9, 34, 9)}).outputs[0]
    cleft = node(nt, 'ShaderNodeTexNoise', {'Vector': stretch, 'Scale': 1.0, 'Detail': 9.0, 'Roughness': 0.68}).outputs[0]
    fine = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 900.0, 'Detail': 3.0}).outputs[0]
    nt.links.new(ramp(nt, big, [(0.30, (0.017, 0.019, 0.022)), (0.70, (0.046, 0.048, 0.052))]), p.inputs['Base Color'])
    nt.links.new(node(nt, 'ShaderNodeMapRange', {'Value': cleft, 'From Min': 0.3, 'From Max': 0.7, 'To Min': 0.26, 'To Max': 0.52}).outputs[0], p.inputs['Roughness'])
    h = node(nt, 'ShaderNodeMath', {0: cleft, 1: node(nt, 'ShaderNodeMath', {0: fine, 1: 0.05}, operation='MULTIPLY').outputs[0]}, operation='ADD').outputs[0]
    nt.links.new(node(nt, 'ShaderNodeBump', {'Height': h, 'Strength': 0.55, 'Distance': 0.0016}).outputs[0], p.inputs['Normal'])
    return m


def plaster(plain):
    m, nt, p = material('plaster', Base_Color=(0.30, 0.265, 0.22), Roughness=0.85)
    if plain:
        return m
    pos = node(nt, 'ShaderNodeTexCoord').outputs['Object']
    warp = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 2.2, 'Detail': 3.0}, noise_dimensions='3D').outputs[1]
    moved = node(nt, 'ShaderNodeVectorMath', {0: pos, 1: node(nt, 'ShaderNodeVectorMath', {0: warp, 'Scale': 0.35}, operation='SCALE').outputs[0]}, operation='ADD').outputs[0]
    trowel = node(nt, 'ShaderNodeTexNoise', {'Vector': node(nt, 'ShaderNodeMapping', {'Vector': moved, 'Scale': (5, 1, 12)}).outputs[0], 'Scale': 1.0, 'Detail': 7.0, 'Roughness': 0.6}).outputs[0]
    grain = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 420.0, 'Detail': 2.0}).outputs[0]
    nt.links.new(ramp(nt, trowel, [(0.25, (0.235, 0.205, 0.170)), (0.75, (0.350, 0.312, 0.262))]), p.inputs['Base Color'])
    h = node(nt, 'ShaderNodeMath', {0: trowel, 1: node(nt, 'ShaderNodeMath', {0: grain, 1: 0.10}, operation='MULTIPLY').outputs[0]}, operation='ADD').outputs[0]
    nt.links.new(node(nt, 'ShaderNodeBump', {'Height': h, 'Strength': 0.7, 'Distance': 0.004}).outputs[0], p.inputs['Normal'])
    return m


def celadon(plain):
    """Green-grey glaze: lighter where it is thin (lip), deeper where it pools (foot), bare clay under the foot ring."""
    m, nt, p = material('celadon', Base_Color=(0.36, 0.46, 0.39), Roughness=0.12, Coat_Weight=1.0, Coat_Roughness=0.02)
    if plain:
        return m
    p.inputs['Subsurface Weight'].default_value = 0.25
    p.inputs['Subsurface Radius'].default_value = (0.0030, 0.0036, 0.0028)
    p.inputs['Subsurface Scale'].default_value = 1.0
    pos = node(nt, 'ShaderNodeTexCoord').outputs['Object']
    z = node(nt, 'ShaderNodeSeparateXYZ', {'Vector': pos}).outputs['Z']
    cloud = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 38.0, 'Detail': 4.0}).outputs[0]
    thick = node(nt, 'ShaderNodeMath', {0: node(nt, 'ShaderNodeMapRange', {'Value': z, 'From Min': 0.004, 'From Max': L.BOWL_H * 1.06}).outputs[0],
                                        1: node(nt, 'ShaderNodeMath', {0: cloud, 1: 0.14}, operation='MULTIPLY').outputs[0]}, operation='ADD').outputs[0]
    glaze = ramp(nt, thick, [(0.02, (0.100, 0.190, 0.150)), (0.45, (0.245, 0.365, 0.300)), (0.86, (0.365, 0.465, 0.390)), (1.00, (0.520, 0.530, 0.430))])
    speck = node(nt, 'ShaderNodeTexVoronoi', {'Vector': pos, 'Scale': 210.0}).outputs[0]
    dots = node(nt, 'ShaderNodeMapRange', {'Value': speck, 'From Min': 0.04, 'From Max': 0.09, 'To Min': 1.0, 'To Max': 0.0}).outputs[0]
    few = node(nt, 'ShaderNodeMath', {0: node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 90.0}).outputs[0], 1: 0.60}, operation='GREATER_THAN').outputs[0]
    iron = node(nt, 'ShaderNodeMath', {0: dots, 1: few}, operation='MULTIPLY').outputs[0]
    mix = node(nt, 'ShaderNodeMix', data_type='RGBA')
    nt.links.new(node(nt, 'ShaderNodeMath', {0: iron, 1: 0.55}, operation='MULTIPLY').outputs[0], mix.inputs[0])
    nt.links.new(glaze, mix.inputs[6])
    mix.inputs[7].default_value = (0.070, 0.045, 0.025, 1)
    foot = node(nt, 'ShaderNodeMath', {0: z, 1: 0.0035}, operation='LESS_THAN').outputs[0]
    mix2 = node(nt, 'ShaderNodeMix', data_type='RGBA')
    nt.links.new(foot, mix2.inputs[0])
    nt.links.new(mix.outputs[2], mix2.inputs[6])
    mix2.inputs[7].default_value = (0.21, 0.115, 0.065, 1)
    nt.links.new(mix2.outputs[2], p.inputs['Base Color'])
    nt.links.new(node(nt, 'ShaderNodeMath', {0: 1.0, 1: foot}, operation='SUBTRACT').outputs[0], p.inputs['Coat Weight'])
    rings = node(nt, 'ShaderNodeTexNoise', {'Vector': node(nt, 'ShaderNodeMapping', {'Vector': pos, 'Scale': (9, 9, 260)}).outputs[0], 'Scale': 1.0, 'Detail': 2.0}).outputs[0]
    bump = node(nt, 'ShaderNodeBump', {'Height': rings, 'Strength': 0.22, 'Distance': 0.0006}).outputs[0]
    nt.links.new(bump, p.inputs['Normal'])
    nt.links.new(node(nt, 'ShaderNodeBump', {'Height': cloud, 'Strength': 0.10, 'Distance': 0.0006, 'Normal': bump}).outputs[0], p.inputs['Coat Normal'])
    return m


def peel(plain):
    m, nt, p = material('peel', Base_Color=(0.80, 0.235, 0.012), Roughness=0.38)
    if plain:
        return m
    p.inputs['Subsurface Weight'].default_value = 0.30
    p.inputs['Subsurface Radius'].default_value = (0.0060, 0.0022, 0.0005)
    p.inputs['Subsurface Scale'].default_value = 1.0
    pos = node(nt, 'ShaderNodeTexCoord').outputs['Object']
    who = node(nt, 'ShaderNodeObjectInfo').outputs['Random']
    tone = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'W': who, 'Scale': 28.0, 'Detail': 5.0}, noise_dimensions='4D').outputs[0]
    nt.links.new(ramp(nt, tone, [(0.28, (0.700, 0.165, 0.006)), (0.55, (0.830, 0.245, 0.012)), (0.80, (0.860, 0.330, 0.025))]), p.inputs['Base Color'])
    patch = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'W': who, 'Scale': 55.0, 'Detail': 4.0}, noise_dimensions='4D').outputs[0]
    uneven = node(nt, 'ShaderNodeVectorMath', {0: pos, 1: node(nt, 'ShaderNodeVectorMath', {0: node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 240.0}).outputs[1], 'Scale': 0.0011}, operation='SCALE').outputs[0]}, operation='ADD').outputs[0]
    pores = node(nt, 'ShaderNodeTexVoronoi', {'Vector': uneven, 'Scale': 620.0, 'Randomness': 1.0}, feature='SMOOTH_F1').outputs[0]
    pit = node(nt, 'ShaderNodeMapRange', {'Value': pores, 'From Min': 0.0, 'From Max': 0.45}, interpolation_type='SMOOTHSTEP').outputs[0]
    depth = node(nt, 'ShaderNodeMapRange', {'Value': patch, 'From Min': 0.32, 'From Max': 0.68, 'To Min': 0.15, 'To Max': 1.0}).outputs[0]
    pit_h = node(nt, 'ShaderNodeMath', {0: pit, 1: depth}, operation='MULTIPLY').outputs[0]
    wave = node(nt, 'ShaderNodeTexNoise', {'Vector': pos, 'Scale': 130.0, 'Detail': 3.0}).outputs[0]
    b1 = node(nt, 'ShaderNodeBump', {'Height': pit_h, 'Strength': 0.60, 'Distance': 0.00040}).outputs[0]
    nt.links.new(node(nt, 'ShaderNodeBump', {'Height': wave, 'Strength': 0.45, 'Distance': 0.0014, 'Normal': b1}).outputs[0], p.inputs['Normal'])
    wax = node(nt, 'ShaderNodeMapRange', {'Value': patch, 'From Min': 0.3, 'From Max': 0.7, 'To Min': 0.60, 'To Max': 0.40}).outputs[0]
    nt.links.new(wax, p.inputs['Roughness'])
    return m


def green():
    return material('stem', Base_Color=(0.10, 0.125, 0.035), Roughness=0.6)[0]


def leaf_mat():
    m, nt, p = material('leaf', Base_Color=(0.030, 0.085, 0.018), Roughness=0.32, Coat_Weight=0.4, Coat_Roughness=0.15)
    p.inputs['Transmission Weight'].default_value = 0.0
    out = next(n for n in nt.nodes if n.bl_idname == 'ShaderNodeOutputMaterial')
    through = node(nt, 'ShaderNodeBsdfTranslucent', {'Color': (0.16, 0.30, 0.03, 1)})
    mix = node(nt, 'ShaderNodeMixShader', {0: 0.28})
    nt.links.new(p.outputs[0], mix.inputs[1])
    nt.links.new(through.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs['Surface'])
    return m


# ------------------------------------------------------------------ light and camera

def window_light(sc, frames):
    """One sun through a six-pane window on the left, the sky in the same window, a little bounce from the room."""
    black, _, _ = material('outside', Base_Color=(0.02, 0.02, 0.02), Roughness=1.0)
    X, y0, y1, z0, z1 = -1.0, -0.74, 0.02, 0.22, 1.04
    big = 4.0
    for name, lo, hi in (('left', (X - .05, y1, -big), (X, big, big)), ('right', (X - .05, -big, -big), (X, y0, big)),
                         ('below', (X - .05, y0, -big), (X, y1, z0)), ('above', (X - .05, y0, z1), (X, y1, big))):
        box(sc, 'window_' + name, lo, hi, black)
    bar = 0.026
    mid = (y0 + y1) / 2
    box(sc, 'bar_v', (X - .04, mid - bar / 2, z0), (X - .01, mid + bar / 2, z1), black)
    for k in (1, 2):
        z = z0 + (z1 - z0) * k / 3
        box(sc, f'bar_h{k}', (X - .04, y0, z - bar / 2), (X - .01, y1, z + bar / 2), black)
    s = bpy.data.lights.new('sun', 'SUN')
    s.angle, s.color = math.radians(0.8), (1.0, 0.80, 0.58)
    so = bpy.data.objects.new('sun', s)
    sc.collection.objects.link(so)
    so.rotation_mode = 'QUATERNION'
    sky = bpy.data.lights.new('sky', 'AREA')
    sky.shape, sky.size, sky.size_y, sky.color = 'RECTANGLE', y1 - y0, z1 - z0, (0.62, 0.78, 1.0)
    ko = bpy.data.objects.new('sky', sky)
    ko.location = (X + 0.01, mid, (z0 + z1) / 2)
    ko.rotation_euler = (math.radians(90), 0, math.radians(-90))
    ko.visible_camera = False
    sc.collection.objects.link(ko)
    last = None
    for f in range(min(frames) - 1, max(frames) + 2):
        power, drift = L.sun(max(1, min(L.FRAMES, f)))
        a = math.radians(19 + drift)
        d = Vector((math.cos(a), math.sin(a), -0.47))
        q = d.to_track_quat('-Z', 'Y')
        if last and q.dot(last) < 0:
            q.negate()
        so.rotation_quaternion, last = q, q
        so.keyframe_insert('rotation_quaternion', frame=f)
        s.energy = 7.5 * power
        s.keyframe_insert('energy', frame=f)
        sky.energy = 7.0 + 8.0 * (1 - power)
        sky.keyframe_insert('energy', frame=f)
    bg = next(n for n in sc.world.node_tree.nodes if n.bl_idname == 'ShaderNodeBackground')
    bg.inputs[0].default_value, bg.inputs[1].default_value = (0.95, 0.82, 0.70, 1), 0.06


def flat_light(sc):
    """What a scene looks like when nobody decided on the light: big, white, next to the camera."""
    a = bpy.data.lights.new('front', 'AREA')
    a.size, a.energy = 1.6, 26
    o = bpy.data.objects.new('front', a)
    o.location = (0.1, -1.6, 1.0)
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = look_at(o.location, (0.07, 0, 0.04))
    sc.collection.objects.link(o)
    bg = next(n for n in sc.world.node_tree.nodes if n.bl_idname == 'ShaderNodeBackground')
    bg.inputs[0].default_value, bg.inputs[1].default_value = (1, 1, 1, 1), 0.35


def camera(sc, frames, variant):
    """One camera per shot, one marker per cut."""
    for s in L.PLAN['shots']:
        c = bpy.data.cameras.new('cam_' + s['id'])
        ob = bpy.data.objects.new('cam_' + s['id'], c)
        sc.collection.objects.link(ob)
        ob.rotation_mode = 'QUATERNION'
        c.sensor_width, c.clip_start, c.dof.use_dof, c.dof.aperture_blades = 36, 0.01, 'sharp' not in variant, 9
        last = None
        for f in range(s['from'], s['to'] + 1):
            k = L.camera(f)
            pos, lens = Vector(k['pos']), k['lens']
            if 'wide' in variant:                     # same size of subject with a 24 mm lens: the camera moves in
                t = Vector(k['target'])
                pos, lens = t + (pos - t) * (24 / lens), 24
            q = look_at(pos, k['target'])
            if last and q.dot(last) < 0:
                q.negate()
            ob.location, ob.rotation_quaternion, last = pos, q, q
            c.lens = lens
            c.dof.focus_distance = (Vector(k['focus']) - pos).dot(q @ Vector((0, 0, -1)))
            c.dof.aperture_fstop = 1.0 if 'shallow' in variant else k['fstop']
            for o, path in ((ob, 'location'), (ob, 'rotation_quaternion'), (c, 'lens')):
                o.keyframe_insert(path, frame=f)
            c.dof.keyframe_insert('focus_distance', frame=f)
            c.dof.keyframe_insert('aperture_fstop', frame=f)
        sc.timeline_markers.new(s['id'], frame=s['from']).camera = ob
    sc.camera = next(o for o in sc.objects if o.name == 'cam_' + L.shot_at(min(frames))['id'])
