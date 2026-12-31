"""Pack the rendered 3D frames for the site.

usage: python3 scripts/world.py <render dir>

Stills (s_*, hd0, hm0) become single WebP files. The camera move becomes a few
sheets per set: `d` for wide screens, `m` for tall ones. Every sheet spans the
whole move, so the opening works after the first sheet and gets smoother with
each one. The layout is written to src/content/world.json.

usage: python3 scripts/world.py --heights <dir>

Packs the height maps of the move (scripts/world-3d/height.py) into one small
sheet per set. The page uses them to rebuild the exact view between two frames
(src/components/flight.js), so run it again whenever the board changes.
"""
import glob, json, math, os, sys
import numpy as np
from PIL import Image
def heights(folder):
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); j = os.path.join(root, 'src', 'content', 'world.json'); meta = json.load(open(j))
    for key, w, h, cols in (('d', 400, 225, 4), ('m', 200, 372, 6)):
        n = meta[key]['n']; sheet = Image.new('L', (w * cols, h * math.ceil(n / cols)))
        for i in range(n):
            a = np.asarray(Image.open(os.path.join(folder, f'{key}{i:02d}.png')), dtype=np.float32) / 65535
            sheet.paste(Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((w, h), Image.BOX), ((i % cols) * w, (i // cols) * h))
        p = os.path.join(root, 'public', 'world', f'move-{key}h.webp'); sheet.convert('RGB').save(p, quality=88, method=6); meta[key]['height'] = [w, h, cols]; print(p, os.path.getsize(p) // 1024, 'kB')
    json.dump(meta, open(j, 'w'))

if sys.argv[1] == '--heights': heights(sys.argv[2]); sys.exit()
src = sys.argv[1]; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out = os.path.join(root, 'public', 'world'); os.makedirs(out, exist_ok=True)

def gold(im):
    """Lemon yellows become the warm gold of the brand (hue 40-66 degrees moves to about 35-38, a little softer)."""
    a = np.asarray(im, dtype=np.float32) / 255; mx = a.max(2); mn = a.min(2); c = mx - mn; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    with np.errstate(divide='ignore', invalid='ignore'):
        h = np.where(mx == r, (g - b) / c % 6, np.where(mx == g, (b - r) / c + 2, (r - g) / c + 4)) * 60
    h = np.nan_to_num(h); m = (h > 34) & (h < 72) & (c > .02)
    k = np.clip((h - 34) / 5, 0, 1) * np.clip((72 - h) / 8, 0, 1); n = h + (34.5 + (h - 36) * .12 - h) * k; mn2 = mn + c * .13 * k; c = mx - mn2     # mid hue, all between red and yellow
    q = mn2 + c * n / 60; o = a.copy(); o[..., 0] = np.where(m & (n <= 60), mx, r); o[..., 1] = np.where(m & (n <= 60), np.minimum(q, mx), g); o[..., 2] = np.where(m & (n <= 60), mn2, b)
    return Image.fromarray((o * 255 + .5).astype(np.uint8))

def order(n):
    seen = [0, n - 1]
    for st in (8, 4, 2, 1):
        seen += [i for i in range(0, n, st) if i not in seen]
    return seen

for f in sorted(glob.glob(os.path.join(src, 's_*.png')) + glob.glob(os.path.join(src, 'h?0.png'))):
    gold(Image.open(f).convert('RGB')).save(os.path.join(out, os.path.basename(f)[:-4] + '.webp'), quality=82, method=6)
for f in glob.glob(os.path.join(out, '[dm][0-9]*.webp')) + glob.glob(os.path.join(out, 'move-*.webp')): os.remove(f)

meta = {}
for key, n, cols, rows in (('d', 44, 2, 4), ('m', 36, 3, 2)):
    have = [i for i in order(n) if os.path.exists(os.path.join(src, f'{key}{i:02d}.png'))]
    per = cols * rows; sheets = [have[i:i + per] for i in range(0, len(have), per)]
    w = h = 0
    for s, ids in enumerate(sheets):
        ims = [gold(Image.open(os.path.join(src, f'{key}{i:02d}.png')).convert('RGB')) for i in ids]
        w, h = ims[0].size
        sheet = Image.new('RGB', (w * cols, h * math.ceil(len(ids) / cols)))
        for j, im in enumerate(ims): sheet.paste(im, ((j % cols) * w, (j // cols) * h))
        sheet.save(os.path.join(out, f'move-{key}{s}.webp'), quality=68, method=6)
    meta[key] = {'n': n, 'w': w, 'h': h, 'cols': cols, 'sheets': sheets}
json.dump(meta, open(os.path.join(root, 'src', 'content', 'world.json'), 'w'))
print({k: sum(map(len, v['sheets'])) for k, v in meta.items()})
