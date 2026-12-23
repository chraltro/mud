"""Prepares the big pictures. Needs Pillow, numpy and scipy.

  python3 tools/scene.py land art/land.png            two strips on magenta -> scenes/land.webp, scenes/shore.webp
  python3 tools/scene.py land_city art/land-city.png  the same for another place   -> scenes/land_city.webp, scenes/shore_city.webp
  python3 tools/scene.py shutter art/shutter.png      without its awning    -> scenes/shutter.webp
  python3 tools/scene.py cellar art/cellar.png        a full picture        -> scenes/cellar.webp
  python3 tools/scene.py bench art/bench.png 800      the same, with another short side
  python3 tools/scene.py ground art/ground.png        five bands of earth, the green behind the grass taken out -> scenes/ground.webp
  python3 tools/scene.py grown art/land-home.png      what has been added to art/land.png, each in a cell -> icons/grown.webp
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, binary_erosion, binary_fill_holes, distance_transform_edt, find_objects, label

def key(im):
    """Magenta becomes see-through. The rim gets the colour of the nearest solid pixel, so no pink is left."""
    a = np.asarray(im.convert('RGB')).astype(float); m = np.array([255., 0., 255.])
    pink = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
    lab, _ = label(np.sqrt(((a - m) ** 2).sum(-1)) < 60)
    big = np.isin(lab, [i for i, n in enumerate(np.bincount(lab.ravel())) if i and n > 400])
    solid = binary_erosion(~big, iterations=3, border_value=1) & (pink < 25)
    i = distance_transform_edt(~solid, return_distances=False, return_indices=True); f = a[i[0], i[1]]
    d = f - m; alpha = np.clip(((a - m) * d).sum(-1) / (d * d).sum(-1), 0, 1); alpha[solid] = 1; alpha[big] = 0
    out = np.dstack([np.where(solid[..., None], a, f), alpha * 255]).round().astype(np.uint8); return Image.fromarray(out, 'RGBA')

# Where a painted line leaves the upper strip and where it comes in on the lower one, at the seam, from the top down. The lower strip is bent to meet it
MEET = {'shore_sea': ([333, 463, 506, 522], [327, 424, 467, 544])}
def bend(im, there, here, over=560):
    """Moves the left end of a strip up or down until its lines meet the neighbour's, and lets go of it little by little."""
    a = np.asarray(im).astype(float); a[..., :3] *= a[..., 3:] / 255; h, w = a.shape[:2]; out = a.copy(); ys = np.arange(h)
    for x in range(over):
        k = 1 - x / over; k = k * k * (3 - 2 * k); src = np.interp(ys, [0, *[q + (p - q) * k for p, q in zip(there, here)], h - 1], [0, *here, h - 1])
        lo = np.floor(src).astype(int); hi = np.minimum(lo + 1, h - 1); f = (src - lo)[:, None]; out[:, x] = a[lo, x] * (1 - f) + a[hi, x] * f
    out[..., :3] = np.where(out[..., 3:] > 0, out[..., :3] * 255 / np.maximum(out[..., 3:], 1), 0); return Image.fromarray(out.clip(0, 255).round().astype(np.uint8), 'RGBA')

def tuft(left=1697, mid=1769, top=548):
    """The sea: a tuft of grass was cut in two at the seam. Its left half, turned round, becomes its right half."""
    f = [f'scenes/{n}_sea.webp' for n in ('land', 'shore')]; a = np.concatenate([np.asarray(Image.open(n).convert('RGBA')) for n in f], 1).astype(int); w = mid - left
    green = lambda p: (p[..., 1] > p[..., 0] + 8) & (p[..., 1] > p[..., 2] + 8); box = a[top:, mid:mid + w]
    g = binary_dilation(green(box), iterations=2); g[:, 1800 - mid:] = False; i = distance_transform_edt(g, return_distances=False, return_indices=True); box = box[i[0], i[1]]
    half = a[top:, left:mid][:, ::-1]; a[top:, mid:mid + w] = np.where(binary_dilation(green(half))[..., None], half, box)
    for n, part in zip(f, (a[:, :1800], a[:, 1800:])): Image.fromarray(part.astype(np.uint8), 'RGBA').save(n, quality=88, method=6)

kind, src = sys.argv[1:3]; short = int((sys.argv + [1200])[3]); im = Image.open(src).convert('RGB'); w, h = im.size
if kind.startswith('land'):  # land, land_city, land_sea, land_night
    tail = kind[4:]
    a = np.asarray(im).astype(int); full = (abs(a - [255, 0, 255]).max(-1) < 60).mean(1) > .98  # rows that are all sky
    cut = next(y for y in range(h // 2 - 30, h // 2 + 30) if full[y])  # the first of them under the upper strip
    for name, top, bottom in (('land', cut - h // 2, cut), ('shore', cut, h)):
        s = im.crop((0, max(0, top), w, bottom)); t = Image.new('RGB', (w, h // 2), (255, 0, 255)); t.paste(s, (0, h // 2 - s.height))
        t = key(t).resize((1800, 600), Image.LANCZOS)
        if (name + tail) in MEET: t = bend(t, *MEET[name + tail])
        t.save(f'scenes/{name}{tail}.webp', quality=88, method=6); print(name + tail, s.size)
    if tail == '_sea': tuft()
elif kind == 'shutter':  # the painted awning is cut off, the game has its own
    im.crop((0, round(h * .1953), w, h)).save('scenes/shutter.webp', quality=84, method=6)
elif kind == 'ground':
    a = np.asarray(im).astype(float); band = h // 5; back = np.median(a[:6].reshape(-1, 3), 0); near = np.sqrt(((a[:band] - back) ** 2).sum(-1)) < 42
    lab, _ = label(near); sky = np.isin(lab, [i for i, n in enumerate(np.bincount(lab.ravel())) if i and n > 150]) & near; sky[band // 3:] = False
    solid = binary_erosion(~sky, iterations=2, border_value=1); i = distance_transform_edt(~solid, return_distances=False, return_indices=True); f = a[:band][i[0], i[1]]
    d = f - back; al = np.clip(((a[:band] - back) * d).sum(-1) / np.maximum((d * d).sum(-1), 1), 0, 1); al[solid] = 1; al[sky] = 0; out = a.copy(); out[:band] = np.where(solid[..., None], a[:band], f)
    full = np.ones((h, w)); full[:band] = al; Image.fromarray(np.dstack([out, full * 255]).round().astype(np.uint8), 'RGBA').resize((1200, 1800), Image.LANCZOS).save('scenes/ground.webp', quality=86, method=6)
    print('under each band:', ['#%02x%02x%02x' % tuple(int(v) for v in np.median(a[(k + 1) * band - 14:(k + 1) * band - 4].reshape(-1, 3), 0)) for k in range(5)])
elif kind == 'grown':  # both paintings lie on top of each other to the pixel, so whatever differs is new
    old = np.asarray(Image.open('art/land.png').convert('RGB')).astype(int); new = np.asarray(im).astype(int); m = abs(old - new).max(-1) > 34
    lab, _ = label(binary_dilation(m, iterations=9)); boxes = [s for i, s in enumerate(find_objects(lab), 1) if (lab[s] == i).sum() > 6000]; cut = key(im); sheet = Image.new('RGBA', (1408, 704))
    boxes.sort(key=lambda s: (s[0].start > h // 2, s[1].start)); print('left to right, upper strip first:')
    for n, (y, x) in enumerate(boxes):
        part = cut.crop((x.start, y.start, x.stop, y.stop)); hold = m[y, x]; gap, _ = label(binary_fill_holes(hold) & ~hold); hold = hold | np.isin(gap, [i for i, n in enumerate(np.bincount(gap.ravel())) if i and n < 40]); al = np.asarray(part.getchannel('A')) * hold; part.putalpha(Image.fromarray(al.astype(np.uint8))); part = part.crop(part.getbbox())
        s = 168 / max(part.size); q = part.resize((round(part.width * s), round(part.height * s)), Image.LANCZOS); sheet.paste(q, (n % 8 * 176 + (176 - q.width) // 2, 172 - q.height)); print(n, 'middle', (x.start + x.stop) // 2, 'bottom', y.stop, 'size', part.size)
    sheet.save('icons/grown.webp', quality=90, method=6)
else:
    s = short / min(w, h); im.resize((round(w * min(1, s)), round(h * min(1, s))), Image.LANCZOS).save(f'scenes/{kind}.webp', quality=84, method=6); print(kind, im.size)
