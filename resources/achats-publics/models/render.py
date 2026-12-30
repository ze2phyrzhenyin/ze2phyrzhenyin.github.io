"""blender -b -P render.py -- <out folder> <width> <samples> [ids]   one transparent picture per small model"""
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
a = sys.argv[sys.argv.index('--')+1:]; out, W, spp = a[0], int(a[1]), int(a[2]); ids = [int(i) for i in a[3].split(',')] if len(a) > 3 else range(1, 53); os.makedirs(out, exist_ok=True)
import kit, look; from kit import *
bpy.ops.wm.read_factory_settings(use_empty=True); look.materials(); sc = bpy.context.scene; look.engine(sc, spp)
from minis import MINI
sc.render.film_transparent = True; sc.render.resolution_x, sc.render.resolution_y = W, W*3//4; sc.render.image_settings.color_mode = 'RGBA'; sc.view_settings.exposure = .1
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 85; cam.data.sensor_width = 36
lights = bpy.data.collections.new('lights'); sc.collection.children.link(lights); kit.COL = lights
light('AREA', 0, 3.0, 3.6, (0, 0, .4), 190, 2.6, (.86, .93, 1), 1.2); light('AREA', -2.4, -3.0, 3.2, (0, 0, .4), 150, 1.7, (1, .97, .92)); light('AREA', 3.2, -2.2, 1.2, (0, 0, .4), 45, 2.4, (.85, .92, 1))
for i in ids:
    c = bpy.data.collections.new('m%d' % i); sc.collection.children.link(c); kit.COL = c; before = set(sc.collection.objects); MINI[i]()
    for o in set(sc.collection.objects)-before: sc.collection.objects.unlink(o); c.objects.link(o)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); P = []
    for o in c.objects:
        if o.type == 'LIGHT': o.hide_render = True; continue
        e = o.evaluated_get(dg); me = e.to_mesh(); P += [o.matrix_world@v.co for v in me.vertices]; e.to_mesh_clear()
    pitch, yaw = math.radians(15), math.radians(-16); f = Vector((math.sin(yaw)*math.cos(pitch), -math.cos(yaw)*math.cos(pitch), math.sin(pitch)))
    cam.rotation_euler = (-f).to_track_quat('-Z', 'Y').to_euler(); R = cam.rotation_euler.to_matrix(); r, u = R@Vector((1, 0, 0)), R@Vector((0, 1, 0))
    xs, ys = [p.dot(r) for p in P], [p.dot(u) for p in P]; cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2; size = max((max(xs)-min(xs)), (max(ys)-min(ys))*4/3)*1.1; zc = sum(p.dot(f) for p in P)/len(P)
    d = size*85/36; tan = 18/85
    for _ in range(6):                                                                     # perspective: centre again and step back until everything is inside
        X = [((p.dot(r)-cx)/(d-(p.dot(f)-zc))/tan, (p.dot(u)-cy)/(d-(p.dot(f)-zc))/tan*4/3) for p in P]; x0, x1, y0, y1 = min(q[0] for q in X), max(q[0] for q in X), min(q[1] for q in X), max(q[1] for q in X)
        cx += (x0+x1)/2*d*tan; cy += (y0+y1)/2*d*tan*3/4; d *= max((x1-x0)/2, (y1-y0)/2)/.92
    cam.location = r*cx+u*cy+f*(zc+d); sc.render.filepath = '%s/%d.png' % (out, i); bpy.ops.render.render(write_still=True)
    for o in list(c.objects): bpy.data.objects.remove(o)
    print('done', i, flush=True)
