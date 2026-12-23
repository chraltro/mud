"""Prepares the big pictures. Needs Pillow, numpy and scipy.

  python3 tools/scene.py land art/land.png            two strips on magenta -> scenes/land.webp, scenes/shore.webp
  python3 tools/scene.py land_city art/land-city.png  the same for another place   -> scenes/land_city.webp, scenes/shore_city.webp
  python3 tools/scene.py shutter art/shutter.png      without its awning    -> scenes/shutter.webp
  python3 tools/scene.py cellar art/cellar.png        a full picture        -> scenes/cellar.webp
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion, distance_transform_edt, label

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

kind, src = sys.argv[1:3]; im = Image.open(src).convert('RGB'); w, h = im.size
if kind.startswith('land'):  # land, land_city, land_sea, land_night
    tail = kind[4:]
    a = np.asarray(im).astype(int); full = (abs(a - [255, 0, 255]).max(-1) < 60).mean(1) > .98  # rows that are all sky
    cut = next(y for y in range(h // 2 - 30, h // 2 + 30) if full[y])  # the first of them under the upper strip
    for name, top, bottom in (('land', cut - h // 2, cut), ('shore', cut, h)):
        s = im.crop((0, max(0, top), w, bottom)); t = Image.new('RGB', (w, h // 2), (255, 0, 255)); t.paste(s, (0, h // 2 - s.height))
        key(t).resize((1800, 600), Image.LANCZOS).save(f'scenes/{name}{tail}.webp', quality=88, method=6); print(name + tail, s.size)
elif kind == 'shutter':  # the painted awning is cut off, the game has its own
    im.crop((0, round(h * .1953), w, h)).save('scenes/shutter.webp', quality=84, method=6)
else:
    s = 1200 / min(w, h); im.resize((round(w * min(1, s)), round(h * min(1, s))), Image.LANCZOS).save(f'scenes/{kind}.webp', quality=84, method=6); print(kind, im.size)
