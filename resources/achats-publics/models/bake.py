"""The three large exhibits: light baked into textures, geometry cut to what the visitor can see.
blender -b -P bake.py -- <out folder> <texture size> <samples> [poster] [only=newsite.land,...]"""
import bpy, sys, os, math, json, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
a = sys.argv[sys.argv.index('--')+1:]; out, TS, spp = a[0], int(a[1]), int(a[2]); os.makedirs(out+'/raw', exist_ok=True); ONLY = [x for q in a if q.startswith('only=') for x in q[5:].split(',')]
import kit, look; from kit import *
bpy.ops.wm.read_factory_settings(use_empty=True); look.materials(); sc = bpy.context.scene; kit.COL = sc.collection; look.engine(sc, spp)
from things import *
VW, VH, PX, PITCH, DI, TZ = 1600, 1000, 108.0, math.radians(13), 62.0, .36
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
back = Vector((0, -math.cos(PITCH), math.sin(PITCH))); cam.location = Vector((0, 0, TZ))+back*DI; cam.rotation_euler = (math.pi/2-PITCH, 0, 0); cam.data.angle = 2*math.atan(VW/2/PX/DI); cam.data.clip_end = 300
f = bpy.data.materials.new('floor'); f.use_nodes = True; b = f.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin('#0f1316'); b.inputs['Roughness'].default_value = .3; b.inputs['Specular IOR Level'].default_value = .22
me = bpy.data.meshes.new('floor'); me.from_pydata([(-60, -58, 0), (60, -58, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)]); me.materials.append(f); FL = bpy.data.objects.new('floor', me); sc.collection.objects.link(FL)
X = {'newsite': -4.72, 'kitchen': 0, 'oldsite': 4.54}; groups = {}
for n, x in X.items():
    with at(x, 0, 0): before = set(sc.collection.objects); globals()[n](); groups[n] = [o for o in sc.collection.objects if o not in before]
RIM = []
for x in X.values():
    with at(x, 0, 0):
        RIM.append(light('AREA', 0, 3.4, 6.2, (0, .2, 1.2), 420, 4.6, (.86, .93, 1), 1.0)); light('AREA', -3.2, -5.5, 5.2, (0, 0, 1.3), 350, 1.8, (1, .97, .92)); light('AREA', 3.0, -7, 1.6, (0, 0, 1.2), 45, 3, (.8, .9, 1))
solid = bpy.data.collections.new('solid'); [solid.objects.link(o) for o in sc.collection.objects if o.type in ('MESH', 'CURVE') and o != FL]
for l in RIM: l.light_linking.receiver_collection = solid
sc.render.resolution_x, sc.render.resolution_y = VW, VH
if 'poster' in a: sc.render.resolution_percentage = 200; sc.render.filepath = out+'/poster.png'; bpy.ops.render.render(write_still=True)
# --- join by part
def select(os_): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active = os_[0]
parts = {}
for g, os_ in groups.items():
    names = []; [names.append(o['part']) for o in os_ if o['part'] not in names]
    split = {p: [o for o in os_ if o['part'] == p] for p in names}
    for p, q in split.items():
        for o in q:                                                # own mesh with modifiers, in world coordinates
            dg = bpy.context.evaluated_depsgraph_get(); m = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); m.transform(o.matrix_world)
            n = bpy.data.objects.new(o.name, m); sc.collection.objects.link(n); n['part'] = p; o['new'] = n.name
        new = [bpy.data.objects[o['new']] for o in q]; [bpy.data.objects.remove(o) for o in q]
        select(new); 
        if len(new) > 1: bpy.ops.object.join()
        j = bpy.context.view_layer.objects.active; j.name = g+'.'+p; parts[g, p] = j; solid.objects.link(j)
# --- keep only faces that can be seen from the front, +-34 degrees
bpy.context.view_layer.update(); dirs = [Vector((math.sin(y)*math.cos(p), -math.cos(y)*math.cos(p), math.sin(p))) for y in map(math.radians, (-34, -17, 0, 17, 34)) for p in map(math.radians, (5, 14, 26))]
import bmesh; from mathutils.bvhtree import BVHTree
for g in groups:
    st = parts[g, 'static'].data; bvh = BVHTree.FromPolygons([v.co for v in st.vertices], [tuple(p.vertices) for p in st.polygons])
    for (h, p), o in parts.items():
        if h != g: continue
        own = BVHTree.FromPolygons([v.co for v in o.data.vertices], [tuple(q.vertices) for q in o.data.polygons]) if p == 'land' else None
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); kill = []
        for fc in bm.faces:
            n = fc.normal; pts = [fc.calc_center_median()]; 
            if fc.calc_area() > .004: c = pts[0]; V = [v.co for v in fc.verts]; pts += [c.lerp(v, .9) for v in V]+[c.lerp(v, .5) for v in V]+[c.lerp((V[i]+V[i-1])/2, .92) for i in range(len(V))]
            seen = any(d.dot(n) > .02 and any(bvh.ray_cast(q+n*.0015+d*.0015, d)[0] is None and (own is None or own.ray_cast(q+n*.0015+d*.0015, d)[0] is None) for q in pts) for d in dirs)
            if not seen: kill.append(fc)
        t = len(bm.faces); bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(o.data); bm.free(); print(g, p, t, '->', len(o.data.polygons), flush=True)
# --- unwrap and bake
sc.render.bake.view_from = 'ACTIVE_CAMERA'; sc.render.bake.margin = 6; sc.render.bake.margin_type = 'EXTEND'; sc.render.bake.use_clear = True; sc.cycles.use_denoising = False
SIZE = {'static': TS, 'land': TS, 'dots': 64, 'block': TS//4, 'cable': 64}; info = {}
for (g, p), o in parts.items():
    if ONLY and g+'.'+p not in ONLY: continue
    t0 = time.time(); select([o]); size = SIZE.get(p, TS//8)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0, area_weight=0, correct_aspect=False, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin_method='FRACTION', margin=1.6/size, rotate=True, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    img = bpy.data.images.new(o.name, size, size, float_buffer=True, alpha=False)
    for m in o.data.materials: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; m.node_tree.nodes.active = n
    for (h, q), other in parts.items(): other.hide_render = h == g and q != 'static' and q != p and not (p == 'block' and q == 'hook')
    bpy.ops.object.bake(type='COMBINED')
    for m in o.data.materials: m.node_tree.nodes.remove(m.node_tree.nodes.active)
    img.save_render('%s/raw/%s.%s.png' % (out, g, p), scene=sc)
    me = o.data; me.calc_loop_triangles(); uv = np.empty(len(me.loops)*2, 'f4'); me.uv_layers.active.data.foreach_get('uv', uv); vi = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); co = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('co', co); tr = np.empty(len(me.loop_triangles)*3, 'i4'); me.loop_triangles.foreach_get('loops', tr)
    np.savez('%s/%s.%s.npz' % (out, g, p), pos=co.reshape(-1, 3)[vi], uv=uv.reshape(-1, 2), tri=tr); area = sum(q.area for q in me.polygons); print('baked', g, p, size, len(tr)//3, 'tris', '%.1f u2' % area, '%.0fs' % (time.time()-t0), flush=True)
json.dump({'X': X, 'PX': PX, 'DI': DI, 'TZ': TZ, 'pitch': 13}, open(out+'/bake.json', 'w'))
