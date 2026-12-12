#!/usr/bin/env python3
"""Contact sheet: many frames in one picture, each with its file name.   Needs Pillow.

  python3 tools/sheet.py out/look/*.png -o out/sheet.jpg [--columns 4] [--width 480]
  python3 tools/sheet.py out/png/f_0109.png -o out/crop.jpg --crop 900 500 800      one 800 px square at full size
"""
import argparse
import os

from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument('files', nargs='+')
ap.add_argument('-o', '--out', required=True)
ap.add_argument('--columns', type=int, default=4)
ap.add_argument('--width', type=int, default=480)
ap.add_argument('--crop', nargs=3, type=int, metavar=('X', 'Y', 'SIZE'))
a = ap.parse_args()
tiles = []
for f in a.files:
    im = Image.open(f).convert('RGB')
    if a.crop:
        x, y, s = a.crop
        im = im.crop((x, y, x + s, y + s))
    else:
        im = im.resize((a.width, round(im.height * a.width / im.width)), Image.LANCZOS)
    tiles.append((os.path.basename(f), im))
w, h, pad = max(t.width for _, t in tiles), max(t.height for _, t in tiles), 22
cols = min(a.columns, len(tiles))
rows = -(-len(tiles) // cols)
sheet = Image.new('RGB', (cols * w, rows * (h + pad)), (18, 18, 18))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.load_default(size=14)
except TypeError:
    font = ImageFont.load_default()
for i, (name, im) in enumerate(tiles):
    x, y = i % cols * w, i // cols * (h + pad)
    sheet.paste(im, (x, y + pad))
    draw.text((x + 6, y + 3), name, fill=(220, 220, 220), font=font)
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
sheet.save(a.out, quality=90)
print(a.out, sheet.size)
