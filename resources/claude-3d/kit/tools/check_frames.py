#!/usr/bin/env python3
"""Checks a folder of PNG frames. Needs Pillow and numpy.  Exit code 1 when something must be fixed.

  python3 tools/check_frames.py out/png                    all frames of shots.json
  python3 tools/check_frames.py out/png --partial          while rendering: later frames may still be missing

Must fix:  a missing, unreadable or black frame; a frame of another size; square blocks of pure black or white.
To look at: a frame equal to the one before it; a brightness jump inside a shot; large areas of pure white or black.
Numbers find broken frames. They do not say whether the picture is good: look at the contact sheet too.
"""
import argparse
import json
import os
import re
import sys

import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ap = argparse.ArgumentParser()
ap.add_argument('folder')
ap.add_argument('--partial', action='store_true')
ap.add_argument('--json')
a = ap.parse_args()
plan = json.load(open(os.path.join(ROOT, 'shots.json'), encoding='utf8'))
shot_of = {f: s['id'] for s in plan['shots'] for f in range(s['from'], s['to'] + 1)}
have = {int(m[1]): os.path.join(a.folder, n) for n in os.listdir(a.folder) if (m := re.fullmatch(r'f_(\d+)\.png', n))}
fix, look, rows = [], [], []

last = max(have, default=0) if a.partial else plan['frames']
missing = [f for f in range(1, last + 1) if f not in have]
if missing:
    fix.append(f'missing {len(missing)}: {missing[:12]}')


def blocks(lum):
    """16 px cells that are exactly 0 or 1 everywhere while the cells around them are not: the trace of a NaN pixel."""
    h, w = (lum.shape[0] // 16) * 16, (lum.shape[1] // 16) * 16
    c = lum[:h, :w].reshape(h // 16, 16, w // 16, 16)
    lo, hi = c.min((1, 3)), c.max((1, 3))
    flat = (hi == 0) | (lo == 1)
    around = np.pad((lo > 0.02) & (hi < 0.98), 1)
    n = sum(np.roll(np.roll(around, dy, 0), dx, 1)[1:-1, 1:-1] for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    return int((flat & (n >= 3)).sum())


prev, size = None, None
for f in sorted(have):
    try:
        im = Image.open(have[f]).convert('RGB')
    except Exception as e:  # noqa: BLE001
        fix.append(f'frame {f} cannot be read: {e}')
        prev = None
        continue
    size = size or im.size
    if im.size != size:
        fix.append(f'frame {f} is {im.size}, the others are {size}')
    lum = np.asarray(im, np.float32) @ np.array([.2126, .7152, .0722], np.float32) / 255
    if lum.max() < 0.004:
        fix.append(f'frame {f} is black')
    if b := blocks(lum):
        fix.append(f'frame {f} has {b} flat blocks')
    small = np.asarray(im.convert('L').resize((160, 90), Image.BOX), np.float32) / 255
    diff = None if prev is None or prev[0] != f - 1 else float(np.abs(small - prev[1]).mean())
    if diff == 0:
        look.append(f'frame {f} equals frame {f - 1}')
    if (lum > 0.98).mean() > 0.02:
        look.append(f'frame {f}: {(lum > 0.98).mean() * 100:.1f} % pure white')
    if (lum < 0.004).mean() > 0.25:
        look.append(f'frame {f}: {(lum < 0.004).mean() * 100:.0f} % pure black')
    rows.append((f, float(lum.mean()), diff))
    prev = (f, small)

for i in range(3, len(rows) - 3):
    f, _, d = rows[i]
    near = [rows[j][2] for j in range(i - 3, i + 4) if j != i and rows[j][2] is not None and shot_of.get(rows[j][0]) == shot_of.get(f)]
    cut = shot_of.get(f) != shot_of.get(f - 1)
    if d and near and not cut and d > 3 * float(np.median(near)) + 0.004:
        look.append(f'frame {f}: change {d:.4f}, frames around it {float(np.median(near)):.4f}')

print(f'{len(have)} of {plan["frames"]} frames, {size}')
for t in fix:
    print('FIX   ', t)
for t in look[:40]:
    print('LOOK  ', t)
if a.json:
    json.dump(dict(frames=len(have), fix=fix, look=look, rows=rows), open(a.json, 'w'), indent=1)
print('FRAMES', 'FIX' if fix else 'OK')
sys.exit(1 if fix else 0)
