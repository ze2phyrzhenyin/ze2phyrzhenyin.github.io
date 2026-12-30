"""Small modelling kit: rounded boxes, turned shapes, tubes, materials."""
import bpy, math
from mathutils import Vector, Matrix
COL = None; PART = 'static'; STACK = [Matrix.Identity(4)]
class at:
    """with at(x,y,z, rz=deg, s=scale): everything inside is placed there"""
    def __init__(s, x=0, y=0, z=0, rx=0, ry=0, rz=0, k=1): s.m = Matrix.Translation((x, y, z))@Matrix.Rotation(math.radians(rz), 4, 'Z')@Matrix.Rotation(math.radians(ry), 4, 'Y')@Matrix.Rotation(math.radians(rx), 4, 'X')@Matrix.Scale(k, 4)
    def __enter__(s): STACK.append(STACK[-1]@s.m)
    def __exit__(s, *a): STACK.pop()
def reg(o): COL.objects.link(o); o['part'] = PART; return o
class part:
    """with part('cup'): what is built inside moves on its own"""
    def __init__(s, n): s.n = n
    def __enter__(s): global PART; s.old = PART; PART = s.n
    def __exit__(s, *a): global PART; PART = s.old
def lin(h): h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]; return [((v+.055)/1.055)**2.4 if v > .04045 else v/12.92 for v in c]+[1]
M = {}
def mat(n, color, rough=.5, metal=0, emit=0, trans=0, coat=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c = lin(color)
    b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = emit
    if trans: b.inputs['Transmission Weight'].default_value = trans; b.inputs['IOR'].default_value = 1.45
    if coat: b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .15
    M[n] = m; return m
def obj(me, m, bevel=0, smooth=False, seg=3):
    o = bpy.data.objects.new(me.name, me); reg(o); o.matrix_world = STACK[-1]; me.materials.append(M[m])
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.harden_normals = False
    if smooth or bevel: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = False
    return o
def box(x, y, z, w, d, h, m, b=.012, seg=3):
    """centred on x,y; standing on z"""
    v = [(x+i*w/2, y+j*d/2, z+k*h) for k in (0, 1) for i, j in ((-1,-1),(1,-1),(1,1),(-1,1))]
    me = bpy.data.meshes.new('box'); me.from_pydata(v, [], [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); return obj(me, m, min(b, w/2.2, d/2.2, h/2.2), seg=seg)
def turn(x, y, z, prof, m, n=48):
    """profile [(radius, height)] around a vertical axis"""
    v = [(x+r*math.cos(2*math.pi*i/n), y+r*math.sin(2*math.pi*i/n), z+h) for r, h in prof for i in range(n)]
    f = [(k*n+i, k*n+(i+1)%n, (k+1)*n+(i+1)%n, (k+1)*n+i) for k in range(len(prof)-1) for i in range(n)]
    me = bpy.data.meshes.new('turn'); me.from_pydata(v, [], f); o = obj(me, m, 0); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); e = o.modifiers.new('e', 'EDGE_SPLIT'); e.split_angle = math.radians(38); return o
def disc(x, y, z, r, h, m, n=48, b=.01): return turn(x, y, z, [(0, 0), (r-b, 0), (r, b), (r, h-b), (r-b, h), (0, h)], m, n)
def tube(pts, r, m, cyc=False, res=12):
    c = bpy.data.curves.new('tube', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 2 if r < .02 else 4; c.use_fill_caps = True; c.resolution_u = 6
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); s.use_cyclic_u = cyc
    for p, q in zip(s.bezier_points, pts): p.co = q; p.handle_left_type = p.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('tube', c); reg(o); o.matrix_world = STACK[-1]; c.materials.append(M[m]); return o
def rod(a, b, r, m):
    c = bpy.data.curves.new('rod', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 1 if r < .02 else 3; c.use_fill_caps = True
    s = c.splines.new('POLY'); s.points.add(1); s.points[0].co = (*a, 1); s.points[1].co = (*b, 1); o = bpy.data.objects.new('rod', c); reg(o); o.matrix_world = STACK[-1]; c.materials.append(M[m]); return o
def ball(x, y, z, r, m):
    n, k = (12, 7) if r < .03 else (16, 10) if r < .09 else (28, 16) if r < .3 else (48, 28); v = [(0, 0, r)]+[(r*math.sin(math.pi*j/k)*math.cos(2*math.pi*i/n), r*math.sin(math.pi*j/k)*math.sin(2*math.pi*i/n), r*math.cos(math.pi*j/k)) for j in range(1, k) for i in range(n)]+[(0, 0, -r)]
    f = [(0, 1+i, 1+(i+1)%n) for i in range(n)]+[(1+(j-1)*n+i, 1+j*n+i, 1+j*n+(i+1)%n, 1+(j-1)*n+(i+1)%n) for j in range(1, k-1) for i in range(n)]+[(1+(k-2)*n+i, len(v)-1, 1+(k-2)*n+(i+1)%n) for i in range(n)]
    me = bpy.data.meshes.new('ball'); me.from_pydata(v, [], f); o = obj(me, m, smooth=False); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); o.matrix_world = STACK[-1]@Matrix.Translation((x, y, z)); return o
def light(kind, x, y, z, target, power, size=1, color=(1, 1, 1), sy=None, spot=40):
    l = bpy.data.lights.new('l', kind); l.energy = power; l.color = color
    if kind == 'AREA': l.size = size; l.shape = 'RECTANGLE' if sy else 'DISK'; l.size_y = sy or size
    if kind == 'SPOT': l.spot_size = math.radians(spot); l.spot_blend = .8; l.shadow_soft_size = size
    if kind == 'POINT': l.shadow_soft_size = size
    o = bpy.data.objects.new('l', l); reg(o); p = STACK[-1]@Vector((x, y, z)); t = STACK[-1]@Vector(target); o.location = p; o.rotation_euler = (t-p).to_track_quat('-Z', 'Y').to_euler(); return o
