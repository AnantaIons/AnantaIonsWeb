"""The pen drawings on the site (public/ink/*.svg).

Every drawing is written here as plain shapes. The Pen turns them into strokes
the way a hand does: the line bends a little, the pressure changes, corners
overshoot and circles do not quite close. Colours come from the page:
`currentColor` for ink and `--pen` for the gold pencil, so one file works in
the dark and in the light theme. Three more pencils mean something: red is
power, stop and mistakes, blue is water, green is radio and "it works".

usage: python3 scripts/ink.py            writes all drawings
       python3 scripts/ink.py chip bell  writes only these"""
import math, os, random, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'public', 'ink')
FONT = TTFont(os.path.join(ROOT, 'public', 'fonts', 'ions-hand.woff2')); GS = FONT.getGlyphSet(); CMAP = FONT.getBestCmap(); HM = FONT['hmtx']
num = lambda v: (('%.1f' % v).rstrip('0').rstrip('.') or '0').replace('-0.', '-.').lstrip('0') if abs(v) >= .05 else '0'

class Pen:
    def __init__(s, w, h, seed=1):
        s.w, s.h, s.r = w, h, random.Random(seed); s.d = {l: [] for l in ('soft', 'mid', 'blue', 'green', 'ink', 'red', 'pen')}
    def noise(s, n, step, lam):
        """Smooth wander along a stroke: a slow drift and a small tremble."""
        a, b, c = (s.r.uniform(0, 6.28) for _ in range(3)); l1, l2 = lam * s.r.uniform(.8, 1.3), lam * s.r.uniform(.22, .34)
        return [.78 * math.sin(i * step / l1 * 6.28 + a) + .22 * math.sin(i * step / l2 * 6.28 + b) + .12 * math.sin(i * step / (l2 * .4) * 6.28 + c) for i in range(n)]
    def stroke(s, pts, w=2.4, wob=1.1, layer='ink', taper=(.5, .3), step=5):
        P = [pts[0]]; acc = 0                                             # even steps along the line
        for p, q in zip(pts, pts[1:]):
            L = math.hypot(q[0] - p[0], q[1] - p[1]); t = step - acc
            while t <= L: P.append((p[0] + (q[0] - p[0]) * t / L, p[1] + (q[1] - p[1]) * t / L)); t += step
            acc = (acc + L) % step
        if math.dist(P[-1], pts[-1]) > step * .3: P.append(pts[-1])
        n = len(P)
        if n < 2: return
        wa = s.noise(n, step, 110); pr = s.noise(n, step, 70); L = []; R = []
        for i, (x, y) in enumerate(P):
            a, b = P[max(0, i - 1)], P[min(n - 1, i + 1)]; dx, dy = b[0] - a[0], b[1] - a[1]; m = math.hypot(dx, dy) or 1; nx, ny = -dy / m, dx / m
            t = i / (n - 1); e = min(1, taper[0] + (1 - taper[0]) * min(1, t * n * step / 14)); e = min(e, taper[1] + (1 - taper[1]) * min(1, (1 - t) * n * step / 22))
            o = wa[i] * wob; hw = w / 2 * (1 + .24 * pr[i]) * e; x += nx * o; y += ny * o; L.append((x + nx * hw, y + ny * hw)); R.append((x - nx * hw, y - ny * hw))
        q = L + R[::-1]; out = 'M' + num(q[0][0]) + ' ' + num(q[0][1]); cx, cy = round(q[0][0], 1), round(q[0][1], 1); seg = 'l'
        for x, y in q[1:]:
            x, y = round(x, 1), round(y, 1); a, b = num(x - cx), num(y - cy); cx, cy = x, y; seg += ('' if a.startswith('-') or seg == 'l' else ' ') + a + ('' if b.startswith('-') else ' ') + b
        s.d[layer].append(out + seg + 'z')
    def line(s, x1, y1, x2, y2, over=0, **k):
        L = math.hypot(x2 - x1, y2 - y1) or 1; ux, uy = (x2 - x1) / L, (y2 - y1) / L; o1, o2 = over * s.r.uniform(.3, 1), over * s.r.uniform(.3, 1); bow = L * s.r.uniform(-.008, .008)
        a = (x1 - ux * o1, y1 - uy * o1); b = (x2 + ux * o2, y2 + uy * o2); m = ((a[0] + b[0]) / 2 - uy * bow, (a[1] + b[1]) / 2 + ux * bow); s.curve([a, m, b], **k)
    def curve(s, pts, closed=False, **k):
        """A smooth line through the points."""
        P = list(pts); n = len(P); out = []
        g = (lambda i: P[i % n]) if closed else (lambda i: P[min(n - 1, max(0, i))])
        for i in range(n if closed else n - 1):
            a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); m = max(4, int(math.dist(b, c) / 5))
            for j in range(m):
                t = j / m; out.append(tuple(.5 * (2 * b[z] + (c[z] - a[z]) * t + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * t * t + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * t ** 3) for z in (0, 1)))
        out.append(g(n) if closed else P[-1]); s.stroke(out, **k)
    def poly(s, pts, closed=True, over=3, **k):
        P = pts + [pts[0]] if closed else pts
        for a, b in zip(P, P[1:]): s.line(*a, *b, over=over, **k)
    def rect(s, x, y, bw, bh, over=3, tilt=0, **k):
        c, q = math.cos(math.radians(tilt)), math.sin(math.radians(tilt)); X, Y = x + bw / 2, y + bh / 2; j = lambda: s.r.uniform(-1.2, 1.2)
        s.poly([(X + (u * bw / 2) * c - (v * bh / 2) * q + j(), Y + (u * bw / 2) * q + (v * bh / 2) * c + j()) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))], over=over, **k)
    def ell(s, cx, cy, rx, ry=None, turns=1.06, start=None, drift=.03, **k):
        """A circle by hand: it passes its own start and lands slightly beside it."""
        ry = ry or rx; a0 = s.r.uniform(-2.6, -1.8) if start is None else start; n = max(18, int((rx + ry) * turns * .75)); f = s.r.uniform(-1, 1) * drift; p = s.r.uniform(0, 6)
        s.stroke([(cx + rx * (1 + f * (i / n - .5) * 2 + drift * .5 * math.sin(2 * a + p)) * math.cos(a), cy + ry * (1 - f * (i / n - .5) + drift * .5 * math.sin(2 * a + p + 1)) * math.sin(a)) for i in range(n + 1) for a in [a0 + 6.283 * turns * i / n]], **{'wob': .5, **k})
    def dot(s, x, y, r=3, **k): s.ell(x, y, r * .5, turns=1.5, w=r * 1.15, wob=.1, **{'step': 1.6, **k}) if r > 2.4 else s.stroke([(x - r * .4, y), (x + r * .4, y + .3)], w=r * 1.6, wob=0, step=1, taper=(1, 1), **k)
    def hatch(s, x, y, bw, bh, gap=9, ang=-55, **k):
        a = math.radians(ang); dx, dy = math.cos(a), math.sin(a); k = {'w': 1.5, 'wob': .7, 'layer': 'soft', **k}; m = (abs(bw * dy) + abs(bh * dx)); n = int(m / gap)
        for i in range(-1, n + 2):
            o = -m / 2 + i * gap + s.r.uniform(-1.4, 1.4); px, py = x + bw / 2 - dy * o, y + bh / 2 + dx * o; t0, t1 = -9e9, 9e9
            for p, d, lo, hi in ((px, dx, x, x + bw), (py, dy, y, y + bh)):
                if abs(d) > 1e-6: u, v = sorted(((lo - p) / d, (hi - p) / d)); t0, t1 = max(t0, u), min(t1, v)
            if t1 - t0 > 5: s.line(px + dx * (t0 + s.r.uniform(0, 3)), py + dy * (t0 + s.r.uniform(0, 3)), px + dx * (t1 - s.r.uniform(0, 5)), py + dy * (t1 - s.r.uniform(0, 5)), **k)
    def arrow(s, pts, head=13, open_=30, **k):
        s.curve(pts, **k); (x0, y0), (x1, y1) = pts[-2], pts[-1]
        if len(pts) > 2: x0, y0 = (pts[-2][0] + 2 * pts[-1][0]) / 3 - (pts[-3][0] - pts[-1][0]) * -.02, (pts[-2][1] + 2 * pts[-1][1]) / 3
        a = math.atan2(y1 - y0, x1 - x0)
        for q, f in ((1, 1), (-1, .86)): b = a + math.pi + q * math.radians(open_ + s.r.uniform(-5, 5)); s.line(x1 + math.cos(a) * 1.5, y1 + math.sin(a) * 1.5, x1 + head * f * math.cos(b), y1 + head * f * math.sin(b), **k)
    def text(s, x, y, t, size=26, rot=0, anchor='start', layer='ink'):
        """Handwriting as outlines. Every letter is placed by itself."""
        k = size / 1000; seen = -1; adv = 0; g = []
        for ch in t:
            n = CMAP[ord(ch)]
            if ch != ' ' and n + '.2' in GS: seen = (seen + 1) % 3; n = n if seen == 0 else f'{n}.{seen}'
            g.append((n, adv)); adv += HM[n][0] * k * s.r.uniform(.985, 1.015)
        off = {'start': 0, 'middle': -adv / 2, 'end': -adv}[anchor]; a = math.radians(rot)
        for n, u in g:
            rec = DecomposingRecordingPen(GS); GS[n].draw(rec); b = a + math.radians(s.r.uniform(-1.6, 1.6)); dy = s.r.uniform(-.018, .018) * size; c, q = math.cos(b), math.sin(b)
            f = lambda p: (x + (u + off) * math.cos(a) + p[0] * k * c + (p[1] * k + dy) * q, y + (u + off) * math.sin(a) + p[0] * k * q - (p[1] * k + dy) * c); o = ''
            cx = cy = 0
            def step(*P):                                                   # relative to the last point, so the file stays small
                nonlocal cx, cy; out = ''
                for u_, v_ in P: a_, b_ = num(u_ - cx), num(v_ - cy); out += (' ' if out and not a_.startswith('-') else '') + a_ + ('' if b_.startswith('-') else ' ') + b_
                cx, cy = round(P[-1][0], 1), round(P[-1][1], 1); return out
            for op, args in rec.value:
                if op == 'moveTo': q0 = f(args[0]); o += 'M' + num(q0[0]) + ' ' + num(q0[1]); cx, cy = round(q0[0], 1), round(q0[1], 1); home = (cx, cy)
                elif op == 'lineTo': o += 'l' + step(f(args[0]))
                elif op == 'qCurveTo':
                    A = [f(p) for p in args]
                    for i in range(len(A) - 1): e = A[-1] if i == len(A) - 2 else ((A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2); o += 'q' + step(A[i], e)
                elif op == 'closePath': o += 'z'; cx, cy = home
            if o: s.d[layer].append(o)
        return adv
    def picture(s, name):
        """As a picture file, once for each theme. Pages load these only when they come into view."""
        for d, ink, pen, red, blue, green in (('', '#EFE9DE', '#E3BE79', '#F0876A', '#8DB4E2', '#8CCBA6'), ('light', '#1C1812', '#94630F', '#B23E25', '#2F5F9E', '#2C7554')):
            st = {'ink': f'fill="{ink}"', 'pen': f'fill="{pen}"', 'soft': f'fill="{ink}" opacity=".42"', 'mid': f'fill="{ink}" opacity=".78"', 'red': f'fill="{red}"', 'blue': f'fill="{blue}"', 'green': f'fill="{green}"'}
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}">' + ''.join(f'<path {st[l]} d="{"".join(s.d[l])}"/>' for l in s.d if s.d[l]) + '</svg>'
            os.makedirs(os.path.join(OUT, d), exist_ok=True); open(os.path.join(OUT, d, name + '.svg'), 'w').write(svg)
        return len(svg)
    def save(s, name, alone=False):
        if alone == 'picture': return s.picture(name)
        os.makedirs(OUT, exist_ok=True); st = {'ink': 'fill="currentColor"', 'pen': 'style="fill:var(--pen,#CFA250)"', 'soft': 'fill="currentColor" opacity=".42"', 'red': 'style="fill:var(--sindoor,#F0876A)"', 'blue': 'style="fill:var(--neel,#8DB4E2)"', 'green': 'style="fill:var(--neem,#8CCBA6)"'}
        body = ''.join(f'<path {"" if alone else st[l] + " "}d="{"".join(s.d[l])}"/>' for l in s.d if s.d[l]); box = f'viewBox="0 0 {s.w} {s.h}"'
        svg = f'<svg xmlns="http://www.w3.org/2000/svg" {box} preserveAspectRatio="none">{body}</svg>' if alone else f'<svg xmlns="http://www.w3.org/2000/svg" {box}><symbol id="i" {box}>{body}</symbol><use href="#i"/></svg>'
        p = os.path.join(OUT, name + '.svg'); open(p, 'w').write(svg); return len(svg)

DRAW = {}
def drawing(w, h, seed=1, alone=False):
    def deco(f): DRAW[f.__name__] = (f, w, h, seed, alone); return f
    return deco
for part in ('ink-drawings.py', 'ink-blocks.py'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), part)).read())
if __name__ == '__main__':
    for n in sys.argv[1:] or DRAW:
        f, w, h, seed, alone = DRAW[n]; p = Pen(w, h, seed); f(p); print(f'{n:12s} {p.save(n.replace("_", "-"), alone) / 1024:6.1f} kB')
        if n == 'strike':                       # drawn behind text line by line, so its colour is part of the file
            t = open(os.path.join(OUT, 'strike.svg')).read(); os.remove(os.path.join(OUT, 'strike.svg'))
            for k, c in (('d', '#F0876A'), ('l', '#B23E25')): open(os.path.join(OUT, f'strike-{k}.svg'), 'w').write(t.replace('<path ', f'<path fill="{c}" '))
