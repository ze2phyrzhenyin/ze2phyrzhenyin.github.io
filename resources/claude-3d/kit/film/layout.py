"""Where everything is at frame f. Plain Python, no Blender: these functions can be tested in milliseconds.

Units: metres, seconds, degrees. Table top is z = 0. Frame 1 is t = 0.
"""
import json
import math
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
with open(os.path.join(ROOT, 'shots.json'), encoding='utf8') as fh:
    PLAN = json.load(fh)

FPS, FRAMES = PLAN['fps'], PLAN['frames']
R = 0.036                                   # radius of the fruit
BOWL_R, BOWL_H = 0.078, 0.064

FRUIT_A = (0.121, 0.055)                    # stays still, next to the bowl
FRUIT_B = (0.181, 0.004)                    # at rest until it is touched


def smoother(u):
    """0 to 1 with zero speed and zero acceleration at both ends."""
    u = min(1.0, max(0.0, u))
    return u * u * u * (u * (6 * u - 15) + 10)


EASE = {'linear': lambda u: min(1.0, max(0.0, u)), 'smoother': smoother}


def shot_at(frame):
    for s in PLAN['shots']:
        if s['from'] <= frame <= s['to'] + 0.999:
            return s
    raise ValueError(f'no shot at frame {frame}')


def camera(frame):
    """pos, target, focus point, lens (mm), f-number."""
    s = shot_at(frame)
    u = EASE[s['camera'].get('ease', 'smoother')]((frame - s['from']) / (s['to'] - s['from']))
    a, b = s['camera']['start'], s['camera']['end']
    f0, f1 = s['camera'].get('focus_frames', (s['from'], s['to']))       # the focus may move faster than the camera
    w = smoother((frame - f0) / (f1 - f0))
    mix = lambda p, q: tuple(x + (y - x) * u for x, y in zip(p, q))
    num = lambda k: a[k] + (b[k] - a[k]) * u
    return dict(pos=mix(a['pos'], b['pos']), target=mix(a['target'], b['target']), focus=tuple(x + (y - x) * w for x, y in zip(a['focus'], b['focus'])),
                lens=num('lens'), fstop=num('fstop'))


_r = PLAN['action']['roll']
_T = (_r['contact'] - _r['start']) / FPS                                  # travel time
_X1 = FRUIT_B[0] + 2 * R                                                  # centre of C when it touches B
_D = _r['from_x'] - _X1                                                   # travel distance
_V1 = _r['speed_at_contact']
_V0 = 2 * _D / _T - _V1                                                   # constant deceleration
_A = (_V0 - _V1) / _T


def _after(frame):
    return max(0.0, (frame - _r['contact']) / FPS)


def _push(frame):
    """After the touch the two fruits go on together for 1.6 mm, at first with half the speed, and stop."""
    return 0.0016 * (1 - math.exp(-14 * _after(frame)))


def fruit_c(frame):
    """x, y and roll angle (radians) of the orange that rolls in. It never slides: angle = distance / radius."""
    t = min(max(0.0, (frame - _r['start']) / FPS), _T)
    x = _r['from_x'] - (_V0 * t - 0.5 * _A * t * t) - _push(frame)
    return x, FRUIT_B[1], (x - _r['from_x']) / R


def fruit_b(frame):
    """The touched orange. It stays in contact with the other one."""
    dx = _push(frame)
    return FRUIT_B[0] - dx, FRUIT_B[1], -dx / R


def sun(frame):
    """Strength of the sun (1 = clear, 0 = behind the cloud) and its azimuth drift in degrees."""
    s3 = PLAN['shots'][2]
    cloud = smoother((frame - s3['from'] - 6) / (s3['to'] - s3['from'] - 18))
    drift = 5.0 * (frame - 1) / (FRAMES - 1)
    return 1.0 - 0.93 * cloud, drift
