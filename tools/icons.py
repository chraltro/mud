#!/usr/bin/env python3
"""Cut a painted sheet (8 columns by 4 rows unless --grid says otherwise, on flat magenta) into the game's format.

  python3 tools/icons.py art/sheet8.png 8            writes icons/sheet8.webp
  python3 tools/icons.py art/sheet8.png 8 --purple 3,18   cells (0-31) that are meant to be purple
  python3 tools/icons.py heads.png --grid 5x3 --cell 176 --out icons/heads.webp   another grid (columns x rows)
  python3 tools/icons.py art/mend1.png --grid 4x3 --into 26:2,21:15,-   puts every cell into a finished sheet, at sheet:cell, and leaves the rest of that sheet alone

Needs: pip install pillow numpy scipy. Always look at the result, on light and on dark:
image models leave magenta crumbs in tight gaps and sometimes cut purple out of the drawing itself.
"""
import argparse, numpy as np
from PIL import Image
from scipy import ndimage as N

ap = argparse.ArgumentParser(); ap.add_argument('png'); ap.add_argument('number', type=int, nargs='?'); ap.add_argument('--purple', default='')
ap.add_argument('--keep', default='', help='cells where ground colour that is shut in by the drawing belongs to it, such as a light in a doorway'); ap.add_argument('--plain', default='', help='cells with nothing pink in them: what pink there is has come from the ground, and turns grey')
ap.add_argument('--glow', default='', help='cells with a lamp in them: where its light has fallen on the ground it is pink, and turns yellow')
ap.add_argument('--mist', default='', help='cells with snow or mist painted half see-through on the ground: the pink comes out of it, and it turns blue grey'); ap.add_argument('--halo', default='', help='cells with a green light painted half see-through on the ground: it stays green and fades out'); ap.add_argument('--without', default='', help='x0,y0,x1,y1 on the painting: what stands there is left out')
ap.add_argument('--swap', default='', help='22:3 puts cell 3 of art/again.png in the place of cell 22 before the cut. More of them with a comma between')
ap.add_argument('--grid', default='8x4', help='columns x rows'); ap.add_argument('--cell', type=int, default=176); ap.add_argument('--out', help='default icons/sheetN.webp'); ap.add_argument('--into', help='26:2,again:12,- for each cell in turn the finished sheet and the cell there. - leaves one out'); ap.add_argument('--row', action='store_true', help='put the cells side by side in the first row of an ordinary sheet of 8 by 4'); ap.add_argument('--specks', type=int, default=30, help='loose blobs smaller than this many pixels are thrown away')
o = ap.parse_args(); purple, keep, plain, glow, mist, halo, less = ([int(x) for x in l.split(',') if x] for l in (o.purple, o.keep, o.plain, o.glow, o.mist, o.halo, o.without))
if o.number is None and not o.out and not o.into: ap.error('give a sheet number or --out')
cols, rows = map(int, o.grid.lower().split('x')); count, cell = cols * rows, o.cell; inner = cell - cell // 22   # 4 px margin at 176
out_path = o.out or f'icons/sheet{o.number}.webp'
im = np.asarray(Image.open(o.png).convert('RGB')).astype(float); H, W, _ = im.shape
ground = np.median(np.concatenate([im[:6].reshape(-1, 3), im[-6:].reshape(-1, 3)]), 0)
square = lambda c: (slice(c // cols * H // rows, (c // cols + 1) * H // rows), slice(c % cols * W // cols, (c % cols + 1) * W // cols))
for w in filter(None, o.swap.split(',')): new = np.asarray(Image.open('art/again.png').convert('RGB').resize((W, H))).astype(float); a, b = map(int, w.split(':')); im[square(a)] = new[square(b)]
if less: im[less[1]:less[3], less[0]:less[2]] = ground
pinkness = lambda a: np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
bg = np.linalg.norm(im - ground, axis=2) < 60

lab, n = N.label(bg); around = 1 + int(np.argmax(N.sum(bg, lab, range(1, n + 1)))); inside = np.zeros_like(bg)
for c in keep: inside[square(c)] = (bg & (lab != around))[square(c)]
bg &= ~inside

# tiny holes of ground colour inside an icon are damage: fill them from the nearest good colour
lab, n = N.label(bg); area = N.sum(bg, lab, range(1, n + 1))
hole = np.isin(lab, [i + 1 for i, v in enumerate(area) if v < W * H * 2.5e-5])
if hole.any():
    bad = N.binary_dilation(hole, iterations=2) & (pinkness(im) > 95) | hole
    j = N.distance_transform_edt(bad | bg & ~hole, return_distances=False, return_indices=True)
    im[bad] = im[j[0], j[1]][bad]; bg &= ~hole

# edge: the pixels next to the ground are part ground and part drawing. For each of them the pixel close by is found that explains it best:
# this much of that colour, and the rest is ground. The colour comes from there, and how much of it there is becomes alpha.
# (It used to take the nearest colour 3 px further in, and where an outline is thinner than that it jumped over it and left dashes.)
reach = max(3, round(W / 512)); band = N.binary_dilation(bg, iterations=reach) & ~bg; y, x = np.nonzero(band); I = im[y, x] - ground
best = np.full(len(y), np.inf); near = im[y, x].copy(); mix = np.ones(len(y))
for dy in range(-reach - 1, reach + 2):
    for dx in range(-reach - 1, reach + 2):
        v, u = np.clip(y + dy, 0, H - 1), np.clip(x + dx, 0, W - 1); F = im[v, u]; d = F - ground; t = np.clip((I * d).sum(1) / np.maximum((d * d).sum(1), 1), 0, 1)
        cost = np.linalg.norm(I - t[:, None] * d, axis=1) + .5 * np.maximum(pinkness(F) - 8, 0) + 2 * np.hypot(dy, dx) + np.where(bg[v, u], 1e6, 0); q = cost < best
        best[q] = cost[q]; near[q] = F[q]; mix[q] = t[q]
alpha = np.where(bg, 0., 1.); alpha[y, x] = mix; out = im.copy(); out[y, x] = near

# crumbs of ground colour left in tight gaps become outline navy
crumb = (pinkness(out) > 55) & (alpha > 0)
for c in purple + plain + glow + mist + halo: crumb[square(c)] = False
thin = crumb & ~N.binary_dilation(N.binary_erosion(~bg, iterations=4), iterations=5)   # a ray or a drop has no outline to speak of, so there it takes the colour of the stroke instead
if thin.any(): j = N.distance_transform_edt(bg | crumb, return_distances=False, return_indices=True); out[thin] = out[j[0], j[1]][thin]
out[crumb & ~thin] = (20, 40, 79)
for c in plain: a = out[square(c)]; a[..., 1] = np.maximum(a[..., 1], np.minimum(a[..., 0], a[..., 2]) - 4)

for c in glow:   # the light is everything bright that hangs together with the pink, as far as the next outline. What is already yellow in it stays
    a = out[square(c)]; l, _ = N.label((a[..., 0] > 200) & (alpha[square(c)] > 0)); p = np.isin(l, np.setdiff1d(l[pinkness(a) > 12], [0])) & ~((a[..., 1] > 185) & (a[..., 2] < 90)); a[p] = (255, 226, 128)

for c in mist:   # what is pink there is so much ground, so much mist and so much snow. The ground goes, and the mist gets thicker so that it can be seen on white
    a = im[square(c)]; p = pinkness(a) > 25; q = np.linalg.solve(np.stack([ground, (60, 80, 120), (255, 255, 255)]).T, a[p].T).clip(0, 1); q[1] = np.minimum(q[1] * 3, 1); m = q[1] + q[2]
    out[square(c)][p] = ((np.outer(q[1], (104, 128, 172)) + np.outer(q[2], (255, 255, 255))) / np.maximum(m, .01)[:, None]).clip(0, 255); alpha[square(c)][p] = np.where(m > .16, np.minimum(m, 1), 0)

for c in halo:   # between the ground and the green, only the green is kept, as much of it as there is
    a = im[square(c)]; g = np.array([128., 232., 24.]); d = g - ground; t = (((a - ground) * d).sum(2) / (d * d).sum()).clip(0, 1); p = (np.linalg.norm(a - ground - t[..., None] * d, axis=2) < 70) & (t < .93)
    out[square(c)][p] = g; alpha[square(c)][p] = t[p]

# every blob belongs to the cell its middle is in, so an icon may stick out of its cell a little
lab, n = N.label(alpha > .35); size = N.sum(alpha > .35, lab, range(1, n + 1)); home = np.zeros(n + 1, int) - 1
for k, ((y, x), s) in enumerate(zip(N.find_objects(lab), size), 1):
    if s < o.specks: alpha[lab == k] = 0; continue
    home[k] = min(rows - 1, int((y.start + y.stop) / 2 / H * rows)) * cols + min(cols - 1, int((x.start + x.stop) / 2 / W * cols))
# a crumb that lies right between two rows goes with the icon it lies closest to
large = np.isin(lab, [k + 1 for k, s in enumerate(size) if s > 2000]); at = N.distance_transform_edt(~large, return_distances=False, return_indices=True); box = {}
for k, ((y, x), s) in enumerate(zip(N.find_objects(lab), size), 1):
    if home[k] < 0: continue
    m = (y.start + y.stop) // 2, (x.start + x.stop) // 2
    if s < 600 and abs(m[0] * rows / H - round(m[0] * rows / H)) < .06: home[k] = home[lab[at[0][m], at[1][m]]]
    c = home[k]; b = box.get(c, [W, H, 0, 0]); box[c] = [min(b[0], x.start), min(b[1], y.start), max(b[2], x.stop), max(b[3], y.stop)]
missing = [c for c in range(count) if c not in box]
if missing: raise SystemExit(f'Empty cells: {missing}. The sheet is not a clean {cols} by {rows} grid.')

# a neighbour that reaches in over the edge stays out: every pixel goes with the blob it lies closest to
near = N.distance_transform_edt(home[lab] < 0, return_distances=False, return_indices=True); whose = home[lab][near[0], near[1]]
rgba = np.dstack([out, alpha * 255]).round().astype('uint8'); sheet = Image.new('RGBA', (cols * cell, rows * cell))
for c, b in box.items():
    own = rgba.copy(); own[..., 3][whose != c] = 0; g = Image.fromarray(own, 'RGBA').crop([max(0, b[0] - 2), max(0, b[1] - 2), min(W, b[2] + 2), min(H, b[3] + 2)]); s = max(g.size)
    q = Image.new('RGBA', (s, s)); q.paste(g, ((s - g.width) // 2, (s - g.height) // 2))
    sheet.paste(q.resize((inner, inner), Image.LANCZOS), (c % cols * cell + (cell - inner) // 2, c // cols * cell + (cell - inner) // 2))
if o.into:   # one finished sheet after the other, so that each is only packed once
    goes = {}
    for c, w in enumerate(o.into.split(',')):
        if w != '-': f, k = w.split(':'); goes.setdefault(f'icons/sheet{f}.webp' if f.isdigit() else f'icons/{f}.webp', []).append((c, int(k)))
    for f, l in goes.items():
        old = Image.open(f).convert('RGBA'); assert old.width == 8 * cell, f'{f} has other cells'
        for c, k in l: old.paste(sheet.crop((c % cols * cell, c // cols * cell, (c % cols + 1) * cell, (c // cols + 1) * cell)), (k % 8 * cell, k // 8 * cell))
        old.save(f, quality=95, method=6)
    raise SystemExit(f'{sum(map(len, goes.values()))} icons put into {len(goes)} sheets. Crumbs recoloured: {int(crumb.sum())} px. Holes filled: {int(hole.sum())} px.')
if o.row:
    wide = Image.new('RGBA', (8 * cell, 4 * cell))
    for c in range(count): wide.paste(sheet.crop([c % cols * cell, c // cols * cell, (c % cols + 1) * cell, (c // cols + 1) * cell]), (c * cell, 0))
    sheet = wide
sheet.save(out_path, quality=90, method=6)
print(f'{out_path} written. Crumbs recoloured: {int(crumb.sum())} px. Holes filled: {int(hole.sum())} px.')
