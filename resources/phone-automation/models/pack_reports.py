"""Packs the CoreXY assembly and the AirPods fixture into small gzip files for the two report pages.
  python3 -I pack_reports.py <REX_CoreXY_3D.html> <REX_CoreXY_V1 dir> <REX_AirPods dir> <out dir>      (needs numpy)
File: uint32 header length, JSON header, padding to 4, int8x4 normals, uint16 vertices (1/100 mm), uint16 indices. Identical parts share one mesh."""
import base64, gzip, hashlib, json, re, struct, sys
from pathlib import Path
import numpy as np
src, kit, pods, out = map(Path, sys.argv[1:5])

class Pack:
    def __init__(s): s.geoms, s.parts, s.seen, s.src, s.v, s.n, s.i, s.nv, s.ni = [], [], {}, {}, [], [], [], 0, 0
    @staticmethod
    def crease(v, f, deg=32):
        """One vertex per (position, smooth normal): corners average the faces around them that turn less than deg."""
        _, inv = np.unique(np.round(v, 2), axis=0, return_inverse=True); c = inv.reshape(-1)[f]
        a, b, d = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; n = np.cross(b - a, d - a); L = np.linalg.norm(n, axis=1); keep = L > 1e-9
        f, c, n, L = f[keep], c[keep], n[keep], L[keep]; u = n / L[:, None]
        at = [[] for _ in range(c.max() + 1)]
        for t, tri in enumerate(c.tolist()):
            for q in tri: at[q].append(t)
        cos, keys, V, N, F = np.cos(np.radians(deg)), {}, [], [], np.zeros_like(f)
        for t in range(len(f)):
            for k in range(3):
                m = np.array(at[c[t, k]]); m = m[u[m] @ u[t] > cos]; w = n[m].sum(0); w = w / (np.linalg.norm(w) or 1)
                q = tuple(np.round(w * 127).astype(int).tolist()); key = (int(c[t, k]), q)
                if key not in keys: keys[key] = len(V); V.append(v[f[t, k]]); N.append(q)
                F[t, k] = keys[key]
        return np.array(V), F, np.array(N, np.int8)
    def add(s, pid, name, v, f):
        src = hashlib.md5(np.round((v - v.min(0)) * 50).astype(np.int64).tobytes() + f.tobytes()).digest()
        if src in s.src: g, d = s.src[src]; s.parts.append([pid, name, g, *(round(x, 2) for x in v.min(0).tolist())]); return
        v, f, normals = s.crease(v, f)
        v = np.round(np.asarray(v, float) * 100).astype(np.int64); o = v.min(0); q = v - o
        key = hashlib.md5(q.tobytes() + f.tobytes()).digest()
        if key not in s.seen:
            # near-identical instances (same triangles, vertices within 0.03 mm) share a mesh too
            for k, g in enumerate(s.geoms):
                if g['nv'] == len(q) and g['ni'] == f.size and np.array_equal(s.i[k], f.astype('<u2').ravel()) and np.abs(s.v[k] - q).max() <= 3: s.seen[key] = k; break
        if key not in s.seen:
            assert q.max() < 65536 and len(q) < 65536
            s.seen[key] = len(s.geoms)
            s.geoms.append(dict(vo=s.nv, nv=len(q), io=s.ni, ni=int(f.size)))
            s.v.append(q); s.n.append(np.pad(normals, ((0, 0), (0, 1)))); s.i.append(f.astype('<u2').ravel()); s.nv += len(q); s.ni += f.size
        s.src[src] = (s.seen[key], 0)
        s.parts.append([pid, name, s.seen[key], *(round(x / 100, 2) for x in o.tolist())])
    def save(s, path):
        h = json.dumps(dict(geoms=s.geoms, parts=s.parts, nv=s.nv), separators=(',', ':')).encode()
        h += b' ' * (-(len(h) + 4) % 4)
        raw = struct.pack('<I', len(h)) + h + np.concatenate(s.n).tobytes() + np.concatenate(s.v).astype('<u2').tobytes() + b'\0' * (s.nv * 6 % 4) + np.concatenate(s.i).tobytes()
        path.write_bytes(gzip.compress(raw, 9, mtime=0)); print(path.name, len(s.parts), 'parts', len(s.geoms), 'meshes', sum(len(i) for i in s.i) // 3, 'tris', len(raw), '->', path.stat().st_size)

def stl(p):
    raw = p.read_bytes(); n = struct.unpack_from('<I', raw, 80)[0]
    t = np.frombuffer(raw, np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')]), n, 84)['v'].reshape(-1, 3)
    u, inv = np.unique(np.round(t, 3), axis=0, return_inverse=True); return u, inv.reshape(-1, 3)

html = src.read_text('utf8'); meta = json.loads(re.search(r'const data=(\[\[.*?\]\]);', html).group(1))
raw = gzip.decompress(base64.b64decode(re.search(r"atob\('([A-Za-z0-9+/=]+)'\)", html).group(1))); p = 0
P = Pack()
for i, n, m, l, k in meta:
    v = np.frombuffer(raw, '<i2', m * 3, p).reshape(-1, 3) / 100; p += m * 6
    f = np.frombuffer(raw, '<u2', l, p).reshape(-1, 3); p += l * 2 + k * 2
    if i in (237, 243, 245, 324, 330): continue   # belts, spring, tube and gooseneck are drawn by the page so they can move
    P.add(i, n, v, f)
v, f = stl(kit / '04_REX/R1_i15_insert_x1.stl'); P.add(400, 'R1', v - v.min(0) + [-41.55, -88.1, -17], f)
P.save(out / 'gantry.bin.gz')
A = Pack()
for pid, n, file in ((1, 'deck', 'Deck_216x84'), (2, 'insert', 'Insert_D10')): v, f = stl(pods / f'fixture/{file}.stl'); print(n, v.min(0), v.max(0)); A.add(pid, n, v, f)
A.save(out / 'airpods.bin.gz')
