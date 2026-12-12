#!/usr/bin/env python3
"""The soundtrack, computed from the same numbers as the picture. Needs numpy.   python3 tools/sound.py out/sound.wav

The rolling noise follows the speed of the orange, the knock falls on the contact frame. Change shots.json and the sound follows.
"""
import os
import sys
import wave

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from film import layout as L  # noqa: E402

SR = 48000
N = round(L.FRAMES / L.FPS * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)


def band(x, lo, hi):
    f = np.fft.rfft(x)
    hz = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / (1 + (lo / np.maximum(hz, 1e-3)) ** 4) / (1 + (hz / hi) ** 4)
    return np.fft.irfft(f * g, len(x))


def at(frame):
    return (frame - 1) / L.FPS


def place(out, sound, when, gain, pan=0.0):
    i = round(when * SR)
    n = min(len(sound), N - i)
    out[0, i:i + n] += sound[:n] * gain * np.cos((pan + 1) * np.pi / 4)
    out[1, i:i + n] += sound[:n] * gain * np.sin((pan + 1) * np.pi / 4)


mix = np.zeros((2, N))
for c in range(2):                                           # the room: two independent noises, so it sounds wide
    mix[c] += 0.0024 * band(rng.standard_normal(N), 60, 900) / 0.1

frames = np.arange(1, L.FRAMES + 1)
x = np.array([L.fruit_c(f)[0] for f in frames])
speed = np.interp(t, (frames - 1) / L.FPS, np.abs(np.gradient(x)) * L.FPS)
turn = np.interp(t, (frames - 1) / L.FPS, [L.fruit_c(f)[2] for f in frames])
roll = band(rng.standard_normal(N), 90, 420) * (1 + 0.5 * np.sin(turn)) * np.clip(speed / 0.35, 0, 1) ** 1.2
pan = np.interp(t, (frames - 1) / L.FPS, np.clip((x - 0.19) / 0.3, -1, 1))
mix[0] += 0.9 * roll * np.cos((pan + 1) * np.pi / 4)
mix[1] += 0.9 * roll * np.sin((pan + 1) * np.pi / 4)

d = np.arange(int(0.35 * SR)) / SR                           # two ripe fruits touching: low, short, soft
knock = (np.sin(2 * np.pi * 148 * d * (1 - 0.15 * d)) * np.exp(-d * 34) + 0.35 * band(rng.standard_normal(len(d)), 300, 1500) * np.exp(-d * 90)) * np.minimum(1, d / 0.002)
place(mix, knock, at(L.PLAN['action']['roll']['contact']), 0.34, 0.15)

for when, notes, gain in ((0.15, (293.66, 440.0), 0.055), (at(L.PLAN['shots'][2]['from']), (220.0, 329.63, 493.88), 0.065)):
    d = np.arange(int(4.5 * SR)) / SR                        # a felt piano-like tone under the first and the last shot
    for k, hz in enumerate(notes):
        tone = sum(a * np.sin(2 * np.pi * hz * m * d) * np.exp(-d * (0.9 + 0.8 * m)) for m, a in ((1, 1), (2, 0.35), (3, 0.12)))
        place(mix, tone * np.minimum(1, d / 0.012), when + 0.11 * k, gain, -0.4 + 0.4 * k)

wet = np.zeros_like(mix)                                     # a small room around everything
tail = int(0.9 * SR)
for c in range(2):
    ir = band(rng.standard_normal(tail), 120, 3800) * np.exp(-np.arange(tail) / SR * 7)
    wet[c] = np.fft.irfft(np.fft.rfft(mix[c], 2 * N) * np.fft.rfft(ir / np.sqrt((ir ** 2).sum()), 2 * N), 2 * N)[:N]
mix = mix + 0.22 * wet
fade = np.clip(np.minimum(t / 0.05, (t[-1] - t) / 0.5), 0, 1)
mix *= fade
mix *= 0.7 / np.abs(mix).max()

out = sys.argv[1] if len(sys.argv) > 1 else 'out/sound.wav'
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
with wave.open(out, 'wb') as w:
    w.setnchannels(2), w.setsampwidth(2), w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype('<i2').tobytes())
print(out, f'{N / SR:.2f} s')
