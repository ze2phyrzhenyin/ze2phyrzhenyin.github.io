"""Top projections of the two SO-101 follower print plates, for the bed-fit figure.
Input: <src>/stl/{Ender,Prusa}_Follower_SO101.stl (TheRobotStudio/SO-ARM100@141aea7, Apache-2.0)
Run: python outlines.py <src> <out>   (numpy, trimesh, shapely). Output: <out>/outlines.json, mm, y down.
Only upward-facing triangles are projected, then merged, slightly closed and simplified (0.25 mm)."""
import json, sys, numpy as np, trimesh
from shapely.geometry import Polygon
from shapely.ops import unary_union
src, out = sys.argv[1], sys.argv[2]
res = {}
for name in ['Ender_Follower_SO101', 'Prusa_Follower_SO101']:
    m = trimesh.load_mesh(f'{src}/stl/{name}.stl')
    c = (m.bounds[0] + m.bounds[1]) / 2
    tri = (m.triangles[m.face_normals[:, 2] > 1e-6] - c)[:, :, :2]
    u = unary_union([Polygon(t) for t in tri if Polygon(t).area > 1e-6]).buffer(0.05).buffer(-0.05).simplify(0.25)
    d = ''
    for g in getattr(u, 'geoms', [u]):
        for ring in [g.exterior, *g.interiors]:
            d += 'M' + 'L'.join(f'{x:.1f},{-y:.1f}' for x, y in np.asarray(ring.coords)) + 'Z'
    res[name] = {'extent': m.extents[:2].round(2).tolist(), 'd': d}
json.dump(res, open(f'{out}/outlines.json', 'w'), separators=(',', ':'))
