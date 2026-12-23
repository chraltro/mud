#!/usr/bin/env python3
"""Cut a painted sheet (8 columns by 4 rows on flat magenta) into the game's format.

  python3 tools/icons.py art/sheet8.png 8            writes icons/sheet8.webp
  python3 tools/icons.py art/sheet8.png 8 --purple 3,18   cells (0-31) that are meant to be purple

Needs: pip install pillow numpy scipy. Always look at the result, on light and on dark:
image models leave magenta crumbs in tight gaps and sometimes cut purple out of the drawing itself.
"""
import argparse, numpy as np
from PIL import Image
from scipy import ndimage as N

ap = argparse.ArgumentParser(); ap.add_argument('png'); ap.add_argument('number', type=int); ap.add_argument('--purple', default='')
o = ap.parse_args(); purple = [int(x) for x in o.purple.split(',') if x]
im = np.asarray(Image.open(o.png).convert('RGB')).astype(float); H, W, _ = im.shape
ground = np.median(np.concatenate([im[:6].reshape(-1, 3), im[-6:].reshape(-1, 3)]), 0)
pinkness = lambda a: np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
bg = np.linalg.norm(im - ground, axis=2) < 60

# tiny holes of ground colour inside an icon are damage: fill them from the nearest good colour
lab, n = N.label(bg); area = N.sum(bg, lab, range(1, n + 1))
hole = np.isin(lab, [i + 1 for i, v in enumerate(area) if v < W * H * 2.5e-5])
if hole.any():
    bad = N.binary_dilation(hole, iterations=2) & (pinkness(im) > 95) | hole
    j = N.distance_transform_edt(bad | bg & ~hole, return_distances=False, return_indices=True)
    im[bad] = im[j[0], j[1]][bad]; bg &= ~hole

# edge: 3 px next to the ground. Colour comes from the nearest inner pixel, alpha from how much ground is mixed in
band = N.binary_dilation(bg, iterations=3) & ~bg
j = N.distance_transform_edt(bg | band, return_distances=False, return_indices=True); near = im[j[0], j[1]]
d = near - ground; mix = np.clip(((im - ground) * d).sum(2) / np.maximum((d * d).sum(2), 1), 0, 1)
alpha = np.where(bg, 0, np.where(band, mix, 1)); out = im.copy(); out[band] = near[band]

# crumbs of ground colour left in tight gaps become outline navy
crumb = (pinkness(out) > 55) & (alpha > 0)
for c in purple: crumb[c // 8 * H // 4:(c // 8 + 1) * H // 4, c % 8 * W // 8:(c % 8 + 1) * W // 8] = False
out[crumb] = (20, 40, 79)

# every blob belongs to the cell its middle is in, so an icon may stick out of its cell a little
lab, n = N.label(alpha > .35); size = N.sum(alpha > .35, lab, range(1, n + 1)); box = {}
for (y, x), s in zip(N.find_objects(lab), size):
    if s < 30: continue
    c = min(3, int((y.start + y.stop) / 2 / H * 4)) * 8 + min(7, int((x.start + x.stop) / 2 / W * 8))
    b = box.get(c, [W, H, 0, 0]); box[c] = [min(b[0], x.start), min(b[1], y.start), max(b[2], x.stop), max(b[3], y.stop)]
missing = [c for c in range(32) if c not in box]
if missing: raise SystemExit(f'Empty cells: {missing}. The sheet is not a clean 8 by 4 grid.')

rgba = Image.fromarray(np.dstack([out, alpha * 255]).round().astype('uint8'), 'RGBA'); sheet = Image.new('RGBA', (1408, 704))
for c, b in box.items():
    g = rgba.crop([max(0, b[0] - 2), max(0, b[1] - 2), min(W, b[2] + 2), min(H, b[3] + 2)]); s = max(g.size)
    q = Image.new('RGBA', (s, s)); q.paste(g, ((s - g.width) // 2, (s - g.height) // 2))
    sheet.paste(q.resize((168, 168), Image.LANCZOS), (c % 8 * 176 + 4, c // 8 * 176 + 4))
sheet.save(f'icons/sheet{o.number}.webp', quality=90, method=6)
print(f'icons/sheet{o.number}.webp written. Crumbs recoloured: {int(crumb.sum())} px. Holes filled: {int(hole.sum())} px.')
