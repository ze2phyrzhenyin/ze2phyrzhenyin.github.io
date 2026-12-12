"""Checks on the numbers of the film before anything is rendered:  python3 film/test_layout.py"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from film import layout as L  # noqa: E402

fails = []


def check(name, ok, value=''):
    print(('ok    ' if ok else 'FAIL  ') + name + ('  ' + value if value else ''))
    if not ok:
        fails.append(name)


frames = range(1, L.FRAMES + 1)
end = 0
for s in L.PLAN['shots']:
    check(f"{s['id']} starts right after the shot before it", s['from'] == end + 1, f"{s['from']}-{s['to']}")
    end = s['to']
check('the shots cover the film', end == L.FRAMES, f'{end} of {L.FRAMES}')

c = [L.fruit_c(f) for f in frames]
b = [L.fruit_b(f) for f in frames]
slip = max(abs((c[i + 1][0] - c[i][0]) - (c[i + 1][2] - c[i][2]) * L.R) for i in range(len(c) - 1))
check('the fruit rolls without sliding', slip < 1e-9, f'{slip:.1e} m')
gap = min(math.dist(p[:2], q[:2]) - 2 * L.R for p, q in zip(c, b))
check('the two fruits never overlap', gap > -2e-4, f'smallest gap {gap * 1000:.2f} mm')
touch = L.PLAN['action']['roll']['contact']
apart = max(math.dist(p[:2], q[:2]) - 2 * L.R for p, q in list(zip(c, b))[touch - 1:])
check('the two fruits stay together after the touch', apart < 1e-5, f'largest gap {apart * 1000:.2f} mm')
v = [abs(c[i + 1][0] - c[i][0]) * L.FPS for i in range(len(c) - 1)]
rest = L.PLAN['action']['roll']['rest']
check('at rest after the rest frame', max(v[rest:]) < 0.004, f'{max(v[rest:]) * 1000:.2f} mm/s')
jump = max(abs(v[i + 1] - v[i]) for i in range(L.PLAN['action']['roll']['start'] + 1, len(v) - 1))
check('no jump in speed while it rolls', jump < 0.06, f'{jump:.3f} m/s between two frames')
for s in L.PLAN['shots']:
    p = [L.camera(f)['pos'] for f in range(s['from'], s['to'] + 1)]
    step = [math.dist(p[i], p[i + 1]) for i in range(len(p) - 1)]
    check(f"{s['id']} camera starts and stops softly", step[0] < 0.1 * max(step) and step[-1] < 0.1 * max(step), f'top speed {max(step) * L.FPS * 100:.1f} cm/s')
    check(f"{s['id']} camera stays above the table", min(q[2] for q in p) > 0.03)
print('LAYOUT', 'FAIL: ' + ', '.join(fails) if fails else 'OK')
sys.exit(1 if fails else 0)
