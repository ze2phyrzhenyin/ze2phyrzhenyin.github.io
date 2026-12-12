"""Render frames. Frames that exist are skipped, so the same command continues after a stop.

  blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py -- --quality grey  --frames 1-192:4
  blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py -- --quality look  --frames 1 60 100
  blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py -- --quality final --frames 1-192

grey, look  → out/<quality>/f_0001.png        final → out/exr/f_0001.exr, then film/grade.py makes the PNG
--variant flat plain sharp shallow wide floating noblur standard    one or more changes, for side-by-side pictures
--tag NAME  adds a suffix to the file name        --force  renders a frame again

The output folder remembers the version of the scripts. After a change the command stops instead of mixing
old and new frames: choose another folder with --out, or empty this one.
"""
import argparse
import glob
import hashlib
import json
import os
import sys
import time

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
import bpy  # noqa: E402

from film import grade, lib, scene  # noqa: E402
from film import layout as L  # noqa: E402


def frame_list(specs):
    out = []
    for s in specs:
        a, _, step = s.partition(':')
        a, _, b = a.partition('-')
        out += range(int(a), int(b or a) + 1, int(step or 1))
    return out


ap = argparse.ArgumentParser()
ap.add_argument('--quality', choices=['grey', 'look', 'final'], default='grey')
ap.add_argument('--frames', nargs='+', required=True)
ap.add_argument('--scale', type=float)
ap.add_argument('--samples', type=int)
ap.add_argument('--variant', nargs='*', default=[])
ap.add_argument('--tag', default='')
ap.add_argument('--out', default=os.path.join(L.ROOT, 'out'))
ap.add_argument('--force', action='store_true')
a = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])

frames = frame_list(a.frames)
folder = os.path.join(a.out, 'exr' if a.quality == 'final' else a.quality)
os.makedirs(folder, exist_ok=True)
sources = sorted(glob.glob(os.path.join(L.ROOT, 'film', '*.py'))) + [os.path.join(L.ROOT, n) for n in ('shots.json', 'render_config.json')]
version = hashlib.sha256(b''.join(open(p, 'rb').read() for p in sources)).hexdigest()[:12]
note = os.path.join(folder, 'version.txt')
if os.path.exists(note) and glob.glob(os.path.join(folder, 'f_*')) and open(note).read().strip() != version:
    print(f'[film] STOP: the frames in {folder} come from another version of the scripts. Use --out with a new folder, or empty this one.')
    sys.exit(4)
with open(note, 'w') as h:
    h.write(version + '\n')

sc = lib.empty_scene()
q = lib.setup(sc, a.quality, a.scale, a.samples)
if 'noblur' in a.variant:
    sc.render.use_motion_blur = False
t0 = time.time()
scene.build(sc, frames, q, a.variant)
print(f'[film] scene built in {time.time() - t0:.1f} s, {len(sc.objects)} objects')

for i, f in enumerate(frames, 1):
    name = f'f_{f:04d}' + (f'_{a.tag}' if a.tag else '')
    done = os.path.join(folder, name + ('.exr' if a.quality == 'final' else '.png'))
    if os.path.exists(done) and not a.force:
        continue
    part = os.path.join(folder, name + '.part.exr')
    sc.frame_set(f)
    sc.camera = bpy.data.objects['cam_' + L.shot_at(f)['id']]
    sc.render.filepath = part
    t0 = time.time()
    bpy.ops.render.render(write_still=True)
    sec = time.time() - t0
    if a.quality == 'final':
        os.replace(part, done)                        # a half-written frame never gets the final name
    else:
        grade.develop(part, done, standard='standard' in a.variant, plain=a.quality == 'grey')
        os.remove(part)
    with open(os.path.join(folder, 'timing.jsonl'), 'a') as fh:
        fh.write(json.dumps(dict(frame=f, quality=a.quality, samples=q['samples'], scale=q['scale'], seconds=round(sec, 2), tag=a.tag)) + '\n')
    print(f'[film] {i}/{len(frames)}  frame {f}  {sec:.1f} s  {done}', flush=True)
