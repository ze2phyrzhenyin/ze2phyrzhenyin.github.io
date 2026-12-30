"""Relief of metropolitan France in Lambert-93: heights, land mask and engraved lines.
Inputs (public): AWS Terrain Tiles z8 (terrarium), france-geojson departments, Natural Earth rivers.
Usage: python3 relief.py <geo folder> <output folder>"""
import sys, json, math, glob, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
geo, out = sys.argv[1], sys.argv[2]
Z, TX0, TX1, TY0, TY1 = 8, 124, 135, 85, 95
# Lambert-93
e = 0.0818191910428158; n = 0.7256077650532670; C = 11754255.4261; XS, YS = 700000.0, 12655612.0499
L0 = math.radians(3)
def l93(lon, lat):
    lon, lat = np.radians(lon), np.radians(lat)
    L = np.log(np.tan(np.pi/4+lat/2)*((1-e*np.sin(lat))/(1+e*np.sin(lat)))**(e/2))
    r = C*np.exp(-n*L); g = n*(lon-L0)
    return XS+r*np.sin(g), YS-r*np.cos(g)
def inv(x, y):
    r = np.hypot(x-XS, y-YS); g = np.arctan2(x-XS, YS-y)
    lon = L0+g/n; L = -np.log(r/C)/n
    lat = 2*np.arctan(np.exp(L))-np.pi/2
    for _ in range(6):
        lat = 2*np.arctan(((1+e*np.sin(lat))/(1-e*np.sin(lat)))**(e/2)*np.exp(L))-np.pi/2
    return np.degrees(lon), np.degrees(lat)
X0, X1, Y0, Y1 = 80000, 1260000, 6030000, 7130000     # metres
STEP = 700
W, H = int((X1-X0)/STEP), int((Y1-Y0)/STEP)
if __name__ == '__main__':
    mos = np.zeros(((TY1-TY0+1)*256, (TX1-TX0+1)*256), np.float32)
    for p in glob.glob(geo+'/tiles/*.png'):
        x, y = map(int, os.path.basename(p)[:-4].split('_'))
        a = np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
        mos[(y-TY0)*256:(y-TY0+1)*256, (x-TX0)*256:(x-TX0+1)*256] = a[..., 0]*256+a[..., 1]+a[..., 2]/256-32768
    xs = X0+(np.arange(W)+.5)*STEP; ys = Y1-(np.arange(H)+.5)*STEP
    gx, gy = np.meshgrid(xs, ys); lon, lat = inv(gx, gy)
    N = 2**Z*256
    px = (lon+180)/360*N-TX0*256; py = (1-np.arcsinh(np.tan(np.radians(lat)))/np.pi)/2*N-TY0*256
    px = np.clip(px-.5, 0, mos.shape[1]-2); py = np.clip(py-.5, 0, mos.shape[0]-2)
    ix, iy = px.astype(int), py.astype(int); fx, fy = px-ix, py-iy
    h = (mos[iy, ix]*(1-fx)+mos[iy, ix+1]*fx)*(1-fy)+(mos[iy+1, ix]*(1-fx)+mos[iy+1, ix+1]*fx)*fy
    h = np.maximum(h, 0)
    S = 3
    def pts(ring):
        a = np.array(ring)[:, :2]; x, y = l93(a[:, 0], a[:, 1])
        return [((u-X0)/STEP*S, (Y1-v)/STEP*S) for u, v in zip(x, y)]
    land = Image.new('L', (W*S, H*S), 0); line = Image.new('L', (W*S, H*S), 0); riv = Image.new('L', (W*S, H*S), 0)
    dl, dn, dr = ImageDraw.Draw(land), ImageDraw.Draw(line), ImageDraw.Draw(riv)
    cent = {}
    for f in json.load(open(geo+'/dep.geojson'))['features']:
        g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        best = 0
        for poly in polys:
            p = pts(poly[0]); dl.polygon(p, fill=255); dn.line(p+[p[0]], fill=255, width=3)
            a = np.array(p); x, y = a[:, 0], a[:, 1]; cr = x*np.roll(y, -1)-np.roll(x, -1)*y; A = cr.sum()/2
            if abs(A) > best:
                best = abs(A); cx = ((x+np.roll(x, -1))*cr).sum()/(6*A); cy = ((y+np.roll(y, -1))*cr).sum()/(6*A)
                cent[f['properties']['code']] = [X0+cx/S*STEP, Y1-cy/S*STEP, f['properties']['nom']]
    keep = {'Loire', 'Seine', 'Garonne', 'Rhône', 'Dordogne', 'Rhine', 'Rhin', 'Gironde', 'Marne', 'Saône', 'Lot', 'Tarn', 'Allier', 'Moselle', 'Rhone', 'Saone'}
    for fn in ('rivers2', 'rivers'):
        for f in json.load(open(f'{geo}/{fn}.geojson'))['features']:
            nm = f['properties'].get('name'); g = f['geometry']
            if not g or not nm or nm not in keep: continue
            for ln in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
                a = np.array(ln)
                if a[:, 0].min() < -6 or a[:, 0].max() > 11 or a[:, 1].min() < 41 or a[:, 1].max() > 52: continue
                dr.line(pts(ln), fill=255, width=4, joint='curve')
    f = lambda im: np.asarray(im.resize((W, H), Image.LANCZOS)).astype(np.float32)/255
    np.savez_compressed(out+'/relief.npz', h=h.astype(np.float32), land=f(land), dep=f(line), riv=f(riv))
    json.dump({'bounds': [X0, X1, Y0, Y1], 'size': [W, H], 'dep': cent}, open(out+'/relief.json', 'w'), ensure_ascii=False)
    print(W, H, h.max())
    v = np.clip(h/2500, 0, 1)*f(land)*200+f(land)*55-f(line)*40; v[f(riv) > .4] = 0
    Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).save(out+'/preview.png')
