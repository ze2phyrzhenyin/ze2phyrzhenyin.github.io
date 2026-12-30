"""Elevation profiles of France, west to east, one every few kilometres. ridges.py <data folder> <out.json>"""
import sys, json
import numpy as np
d, out = sys.argv[1:]; Z = np.load(d+'/relief.npz'); G = json.load(open(d+'/relief.json'))
h, land = Z['h'], Z['land']; X0, X1, Y0, Y1 = G['bounds']; W, H = G['size']; ST = (X1-X0)/W
ROW, COL = 15, 4                       # cells: 10.5 km between lines, 2.8 km between points
rows = []
for r in range(ROW//2, H-ROW//2, ROW):
    band = h[r-3:r+4]; m = land[r-1:r+2].mean(0) > .5; prof = band.mean(0)*.5+band.max(0)*.5
    n = W//COL; p = prof[:n*COL].reshape(n, COL).mean(1); k = m[:n*COL].reshape(n, COL).mean(1) > .5
    for _ in range(2): p = (np.roll(p, 1)+2*p+np.roll(p, -1))/4
    segs, i = [], 0
    while i < n:
        if not k[i]: i += 1; continue
        j = i
        while j < n and k[j]: j += 1
        if j-i >= 3: segs.append([i, [int(round(v/10)) for v in p[i:j]]])
        i = j
    if segs: rows.append([int(Y1-(r+.5)*ST), segs])
json.dump({'x0': X0+COL*ST/2, 'dx': COL*ST, 'rows': rows}, open(out, 'w'), separators=(',', ':'))
print(len(rows), sum(len(s[1]) for r in rows for s in r[1]))
