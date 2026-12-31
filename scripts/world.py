"""Pack the stills of the 3D board for the site.

usage: python3 scripts/world.py <dark render folder> <light render folder>
       (scripts/world-3d/stills.py d|l writes them)

hd0, hm0 and one s_* per division become WebP files in public/world/ and
public/world/light/.

       python3 scripts/world.py --white <folder>
       (scripts/world-3d/daylight.py writes them)

The white versions of the making-of strips go to public/world/light/, those of
the careers and research pictures to public/work/light/."""
import glob, os, sys
import numpy as np
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); out = os.path.join(root, 'public', 'world')

def gold(im):
    """Lemon yellows become the warm gold of the brand (hue 40-66 degrees moves to about 35-38, a little softer)."""
    a = np.asarray(im, dtype=np.float32) / 255; mx = a.max(2); mn = a.min(2); c = mx - mn; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    with np.errstate(divide='ignore', invalid='ignore'):
        h = np.where(mx == r, (g - b) / c % 6, np.where(mx == g, (b - r) / c + 2, (r - g) / c + 4)) * 60
    h = np.nan_to_num(h); m = (h > 34) & (h < 72) & (c > .02)
    k = np.clip((h - 34) / 5, 0, 1) * np.clip((72 - h) / 8, 0, 1); n = h + (34.5 + (h - 36) * .12 - h) * k; mn2 = mn + c * .13 * k; c = mx - mn2     # mid hue, all between red and yellow
    q = mn2 + c * n / 60; o = a.copy(); o[..., 0] = np.where(m & (n <= 60), mx, r); o[..., 1] = np.where(m & (n <= 60), np.minimum(q, mx), g); o[..., 2] = np.where(m & (n <= 60), mn2, b)
    return Image.fromarray((o * 255 + .5).astype(np.uint8))

PAGE = np.array([246, 245, 242], np.float32) / 255
def day(im):
    """The white board meets the page: its greys are lifted to the colour of the
    paper, while gold and copper keep their depth."""
    a = np.asarray(gold(im), dtype=np.float32) / 255; mx = a.max(2, keepdims=True); mn = a.min(2, keepdims=True); sat = (mx - mn) / np.maximum(mx, 1e-3)
    k = np.clip(1 - sat / .22, 0, 1) * np.clip((mx - .42) / .34, 0, 1); k = k * k * (3 - 2 * k)
    lift = np.clip((a - .45) * 1.42 + .45, 0, 1); o = a * (1 - k) + lift * k; o = np.minimum(o, 1 - (1 - o) * (1 - k * .0)) ; o = o * (1 - .55 * k * np.clip((o - .9) / .1, 0, 1)) + PAGE * (.55 * k * np.clip((o - .9) / .1, 0, 1))
    return Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8))

if __name__ == '__main__':
    os.makedirs(os.path.join(out, 'light'), exist_ok=True)
    if sys.argv[1] == '--white':
        for f in sorted(glob.glob(os.path.join(sys.argv[2], '*.png'))):
            n = os.path.basename(f)[:-4]; im = Image.open(f); g = np.asarray(day(im.convert('RGB')), dtype=np.float32); g = Image.fromarray(np.clip(g * (PAGE * 255 / np.median(g[:max(8, g.shape[0] // 14)], axis=(0, 1))), 0, 255).astype(np.uint8)); p = os.path.join(out if n.startswith('cycle') else os.path.join(root, 'public', 'work'), 'light', n + '.webp')
            if im.mode == 'RGBA': g.putalpha(im.getchannel('A'))
            g.save(p, quality=82, method=6); print(p, g.size, os.path.getsize(p) // 1024, 'kB')
            if n == 'careers': g.resize((1000, 500), Image.LANCZOS).save(p[:-5] + '-small.webp', quality=80, method=6)
        sys.exit()
    for folder, to, grade in ((sys.argv[1], out, gold), (sys.argv[2], os.path.join(out, 'light'), day)):
        for f in sorted(glob.glob(os.path.join(folder, 's_*.png')) + glob.glob(os.path.join(folder, 'h?0.png'))):
            p = os.path.join(to, os.path.basename(f)[:-4] + '.webp'); grade(Image.open(f).convert('RGB')).save(p, quality=82, method=6); print(p, os.path.getsize(p) // 1024, 'kB')
