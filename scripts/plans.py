"""The technical drawings of the site (public/plans/*.svg, one file for each theme):
a block diagram for every project and the drawings of the notebook.

Exact on purpose: straight wires, right angles, one line weight, Jost for every
word. Colour has a meaning and only that one:
     gold   the part that decides, and our remarks
     red    power, and "stop"
     blue   water
     green  radio, and "it works"
What is drawn comes from the real code and wiring notes of each project. A part
or a number that changes there changes in plans-*.py. The campus network shows
no inside of our own controller.

usage: python3 scripts/plans.py [name ...]"""
import io, math, os, re, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.varLib import instancer

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'public', 'plans')
THEME = {'': dict(ink='#EFE9DE', mid='#BDB4A8', line='#8C8275', pen='#E3BE79', red='#F0876A', blue='#8DB4E2', green='#8CCBA6'),
         'light': dict(ink='#1C1812', mid='#5C5448', line='#8B8172', pen='#85570B', red='#B23E25', blue='#2F5F9E', green='#2C7554')}
n1 = lambda v: ('%.1f' % v).rstrip('0').rstrip('.').replace('-0.', '-.') if abs(v) >= .05 else '0'


class Face:
    """Jost at one weight, as outlines. Pictures cannot load web fonts."""
    def __init__(s, w):
        f = instancer.instantiateVariableFont(TTFont(os.path.join(ROOT, 'public', 'fonts', 'jost-latin-var.woff2')), {'wght': w})
        s.w, s.gs, s.cm, s.hm, s.upm, s.memo = w, f.getGlyphSet(), f.getBestCmap(), f['hmtx'], f['head'].unitsPerEm, {}
    def adv(s, ch): return s.hm[s.cm[ord(ch)]][0] / s.upm
    def width(s, t, size): return sum(s.adv(c) for c in t) * size
    def d(s, ch):
        g = s.cm[ord(ch)]
        if g in s.memo: return s.memo[g]
        pen = DecomposingRecordingPen(s.gs); s.gs[g].draw(pen); o = ''; r = lambda p: f'{round(p[0])} {round(p[1])}'
        for op, a in pen.value:
            if op == 'moveTo': o += 'M' + r(a[0])
            elif op == 'lineTo': o += 'L' + r(a[0])
            elif op == 'curveTo': o += 'C' + ' '.join(r(p) for p in a)
            elif op == 'qCurveTo':
                for i in range(len(a) - 1): e = a[-1] if i == len(a) - 2 else ((a[i][0] + a[i + 1][0]) / 2, (a[i][1] + a[i + 1][1]) / 2); o += 'Q' + r(a[i]) + ' ' + r(e)
            elif op == 'closePath': o += 'Z'
        s.memo[g] = o; return o
FACE = {w: Face(w) for w in (400, 500)}
_led = open(os.path.join(ROOT, 'src', 'components', 'LedMatrix.jsx'), encoding='utf8').read(); _led = _led[_led.index('export const FONT'):]; _led = _led[:_led.index('\n};')]
LED = {m[0].strip("'\"") or "'": re.findall(r'[01]{5}', m[1]) for m in re.findall(r"^\s*('?[^\s:]'?|\"'\"|':'): \[([^\]]*)\]", _led, re.M)}


class Sheet:
    def __init__(s, w, h): s.w, s.h, s.out, s.defs, s.words, s.solid, s.wires, s.flow = w, h, [[], [], [], []], {}, [], [], [], []
    # --- shapes. z: 0 fills, 1 wires, 2 outlines, 3 words
    def path(s, d, c='ink', w=1.8, z=2, dash='', fill='none', op=1, cap=''): s.out[z].append((d, c, w, dash, fill, op, cap))
    def fill(s, d, c, op=1, z=0): s.path(d, '', 0, z, fill=c, op=op)
    def rr(s, x, y, w, h, r=4): return f'M{n1(x + r)} {n1(y)}h{n1(w - 2 * r)}a{r} {r} 0 0 1 {r} {r}v{n1(h - 2 * r)}a{r} {r} 0 0 1 -{r} {r}h{n1(2 * r - w)}a{r} {r} 0 0 1 -{r} -{r}v{n1(2 * r - h)}a{r} {r} 0 0 1 {r} -{r}z'
    def ring(s, x, y, r): return f'M{n1(x - r)} {n1(y)}a{n1(r)} {n1(r)} 0 1 0 {n1(2 * r)} 0a{n1(r)} {n1(r)} 0 1 0 {n1(-2 * r)} 0z'
    def dot(s, x, y, r=4, c='ink'): s.fill(s.ring(x, y, r), c, z=2)
    def text(s, x, y, t, size=18, c='mid', a='middle', w=400):
        f = FACE[w]; W = f.width(t, size); x0 = x - {'start': 0, 'middle': W / 2, 'end': W}[a]; s.words.append((x0, y - size * .72, x0 + W, y + size * .2, t)); u = 0; o = ''
        for ch in t:
            if ch != ' ': k = f'{"b" if w == 500 else "a"}{ord(ch):x}'; s.defs[k] = f.d(ch); o += f'<use href="#{k}" x="{round(u * f.upm)}"/>'
            u += f.adv(ch)
        k = size / f.upm; s.out[3].append(f'<g fill="{{{c}}}" transform="matrix({k:.4f} 0 0 {-k:.4f} {n1(x0)} {n1(y)})">{o}</g>'); return W
    def box(s, x, y, w, h, *t, kind='part', pins=0, size=23, sub=18, c=None):
        """A part. `main` is the one that decides and has legs, `power` feeds others."""
        col = c or {'part': 'ink', 'main': 'pen', 'power': 'red', 'idea': 'line'}[kind]; s.solid.append((x, y, x + w, y + h, t[0] if t else ''))
        s.fill(s.rr(x, y, w, h), col, {'part': .05, 'main': .13, 'power': .09, 'idea': 0}[kind]); s.path(s.rr(x, y, w, h), col if kind != 'part' or c else 'ink', 2.4 if kind == 'main' else 1.7, dash='5 6' if kind == 'idea' else '')
        for i in range(pins):
            u = y + h * (i + .5) / pins
            for a in (x - 11, x + w): s.path(f'M{n1(a)} {n1(u)}h11', 'pen', 2.4)
        hs = [size] + [sub] * (len(t) - 1); yy = y + h / 2 - sum(v * 1.24 for v in hs) / 2
        for i, q in enumerate(t if any(t) else ()):
            W = s.text(x + w / 2, yy + hs[i] * .93, q, hs[i], 'ink' if i == 0 else 'mid', w=500 if i == 0 else 400); yy += hs[i] * 1.24
            if W > w - 10: print(f'   too wide: "{q}" {W:.0f} in {w}')
    def wire(s, *p, c='ink', w=1.8, both=False, end=True, dash=''):
        """A connection with right angles. `both` puts an arrow at each end."""
        s.wires += [(a, b) for a, b in zip(p, p[1:])]; s.flow.append((''.join(f'{"L" if i else "M"}{n1(a)} {n1(b)}' for i, (a, b) in enumerate(p)), c, w)); q = list(p); k = 8.5 + w
        def head(a, b):
            m = math.hypot(b[0] - a[0], b[1] - a[1]); ux, uy = (b[0] - a[0]) / m, (b[1] - a[1]) / m; g = k * .44
            s.fill(f'M{n1(b[0])} {n1(b[1])}L{n1(b[0] - ux * k - uy * g)} {n1(b[1] - uy * k + ux * g)}L{n1(b[0] - ux * k + uy * g)} {n1(b[1] - uy * k - ux * g)}z', c, z=1); return b[0] - ux * k * .7, b[1] - uy * k * .7
        if end: q[-1] = head(p[-2], p[-1])
        if both: q[0] = head(p[1], p[0])
        s.path('M' + 'L'.join(f'{n1(a)} {n1(b)}' for a, b in q), c, w, 1, dash)
    def line(s, *p, c='ink', w=1.8, dash='', z=2): s.path('M' + 'L'.join(f'{n1(a)} {n1(b)}' for a, b in p), c, w, z, dash)
    def note(s, x, y, *t, tip=None, c='pen', size=20):
        """A remark: a coloured rule beside it and a thin line to what it is about."""
        h = len(t) * size * 1.3; s.line((x - 12, y - size * .86), (x - 12, y - size * .86 + h - size * .1), c=c, w=2.4)
        for i, q in enumerate(t): s.text(x, y + i * size * 1.3, q, size, c, 'start')
        if tip: s.path('M' + 'L'.join(f'{n1(a)} {n1(b)}' for a, b in tip), c, 1.2, 1); s.path(s.ring(*tip[-1], 3.4), c, 1.6, 2, fill='none')
    # --- things
    def phone(s, x, y, say='', t=''):
        s.solid.append((x, y, x + 54, y + 98, 'phone')); s.fill(s.rr(x, y, 54, 98, 9), 'ink', .05); s.path(s.rr(x, y, 54, 98, 9), 'ink', 1.8); s.line((x + 21, y + 9), (x + 33, y + 9), w=2)
        if say: s.text(x + 27, y + 57, say, 18, 'pen', w=500)
        if t: s.text(x + 27, y + 122, t, 18)
    def radio(s, x, y, n=3, way=1, c='green'):
        for i in range(n): r = 9 + i * 10; a = math.radians(44); s.path(f'M{n1(x + way * r * math.cos(a))} {n1(y - r * math.sin(a))}A{r} {r} 0 0 {1 if way > 0 else 0} {n1(x + way * r * math.cos(a))} {n1(y + r * math.sin(a))}', c, 2.2)
    def mast(s, x, y): s.line((x, y), (x, y - 26)); s.line((x - 9, y - 26), (x, y - 13), (x + 9, y - 26))
    def pump(s, x, y, r=27, t='Pump'):
        s.solid.append((x - r, y - r, x + r, y + r, 'pump')); s.fill(s.ring(x, y, r), 'ink', .05); s.path(s.ring(x, y, r), 'ink', 1.9); a = r * .80; s.line((x - r * .5, y - a), (x + r, y), (x - r * .5, y + a), w=1.9)
        if t: s.text(x, y + r + 24, t, 18)
    def lamp(s, x, y, r=25): k = r * .707; s.fill(s.ring(x, y, r), 'pen', .14); s.path(s.ring(x, y, r), 'ink', 1.9); s.line((x - k, y - k), (x + k, y + k), w=1.9); s.line((x - k, y + k), (x + k, y - k), w=1.9)
    def bell(s, x, y, k=1.0):
        p = lambda a, b: f'{n1(x + a * k)} {n1(y + b * k)}'; s.path(f'M{p(-21, 14)}C{p(-13, 7)} {p(-15, -20)} {p(0, -20)}C{p(15, -20)} {p(13, 7)} {p(21, 14)}Z', 'pen', 1.9); s.path(f'M{p(-6, 19)}A{n1(6 * k)} {n1(6 * k)} 0 0 0 {p(6, 19)}', 'pen', 1.9); s.line((x, y - 20 * k), (x, y - 25 * k), c='pen', w=1.9)
    def cross(s, x, y, r=11, c='red', w=3.2): s.line((x - r, y - r), (x + r, y + r), c=c, w=w); s.line((x - r, y + r), (x + r, y - r), c=c, w=w)
    def tick(s, x, y, r=11, c='green', w=3.2): s.line((x - r, y), (x - r * .25, y + r * .72), (x + r, y - r * .72), c=c, w=w)
    def board(s, x, y, w, lines, cols=64, rows=16, scale=1, c='#FFB347'):
        """An LED board that shows what the real one would: the letters of the site's own LED font."""
        p = w / cols; h = p * rows; s.solid.append((x, y, x + w, y + h, 'board')); s.fill(s.rr(x - 5, y - 5, w + 10, h + 10, 4), '#0C0B0A'); s.path(s.rr(x - 5, y - 5, w + 10, h + 10, 4), 'line', 1.4); s.defs['_pat'] = p
        s.out[0].append(f'<rect x="{n1(x)}" y="{n1(y)}" width="{n1(w)}" height="{n1(h)}" fill="url(#p)"/>'); s.defs['_at'] = (x, y); k = 0; o = ''; top = (rows - len(lines) * 7 * scale - (len(lines) - 1)) // 2
        for j, t in enumerate(lines):
            x0 = (cols - (len(t) * 6 - 1) * scale) // 2; y0 = top + j * (7 * scale + 1)
            if x0 < 0: print('   too long for the board:', t)
            for i, ch in enumerate(t):
                for r_, row in enumerate(LED.get(ch, [])):
                    for q, b in enumerate(row):
                        if b == '1':
                            for a in range(scale):
                                for e in range(scale): o += f'M{n1(x + (x0 + (i * 6 + q) * scale + a + .5) * p)} {n1(y + (y0 + r_ * scale + e + .5) * p)}h0'
        s.path(o, c, p * .78, 3, cap='round')
    # --- out
    def check(s, name):
        for i, a in enumerate(s.words):
            if a[0] < 2 or a[2] > s.w - 2 or a[1] < 2 or a[3] > s.h - 1: print(f'   {name}: "{a[4]}" leaves the sheet')
            for b in s.words[i + 1:]:
                if a[0] < b[2] and b[0] < a[2] and a[1] + 2 < b[3] and b[1] + 2 < a[3]: print(f'   {name}: "{a[4]}" on "{b[4]}"')
            for (x0, y0), (x1, y1) in s.wires:
                if min(x0, x1) < a[2] + 1 and max(x0, x1) > a[0] - 1 and min(y0, y1) < a[3] and max(y0, y1) > a[1] + 1: print(f'   {name}: a wire runs through "{a[4]}"')
            for b in s.solid:
                if a[0] < b[2] - 1 and b[0] + 1 < a[2] and a[1] < b[3] - 1 and b[1] + 1 < a[3] and not (b[0] <= a[0] and a[2] <= b[2] and b[1] - 2 <= a[1] and a[3] <= b[3] + 2): print(f'   {name}: "{a[4]}" crosses the edge of {b[4]}')
    def svg(s, th):
        C = THEME[th]; col = lambda c: C.get(c, c); d = ''
        if '_pat' in s.defs: p = s.defs['_pat']; x, y = s.defs['_at']; d += f'<pattern id="p" x="{n1(x)}" y="{n1(y)}" width="{p:.3f}" height="{p:.3f}" patternUnits="userSpaceOnUse"><circle cx="{p / 2:.2f}" cy="{p / 2:.2f}" r="{p * .33:.2f}" fill="#2C2723"/></pattern>'
        d += ''.join(f'<path id="{k}" d="{v}"/>' for k, v in s.defs.items() if k[0] != '_'); o = ''
        for z in s.out:
            seen = {}; flat = []
            for q in z:
                if isinstance(q, str): flat.append(q.format(**C) if q.startswith('<g') else q); continue
                if q[1:] in seen: flat[seen[q[1:]]][0] += q[0]
                else: seen[q[1:]] = len(flat); flat.append([q[0], q[1:]])
            for q in flat:
                if isinstance(q, str): o += q; continue
                (c, w, dash, fill, op, cap) = q[1]; o += f'<path d="{q[0]}"' + (f' stroke="{col(c)}" stroke-width="{w:g}"' if c else '') + (f' stroke-dasharray="{dash}"' if dash else '') + (f' fill="{col(fill)}"' if fill != 'none' else '') + (f' opacity="{op}"' if op != 1 else '') + (f' stroke-linecap="{cap}"' if cap else '') + '/>'
        run = ''.join(f'<path d="{q}" stroke="{C["pen"] if c in ("ink", "mid") else col(c)}" stroke-width="{w + 2.6:g}"/>' for q, c, w in s.flow)   # lights that run along the wires: only where the page asks for them with #live
        if run: o += f'<g class="f" stroke-linecap="round" stroke-dasharray=".1 29.9">{run}</g>'; d += '<style>.f{display:none}svg:target .f{display:inline;animation:f 1.5s steps(30) infinite}@keyframes f{from{stroke-dashoffset:30}to{stroke-dashoffset:0}}@media(prefers-reduced-motion:reduce){svg:target .f{display:none}}</style>'
        return f'<svg id="live" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" fill="none" stroke-linejoin="round" stroke-linecap="butt"><defs>{d}</defs>{o}</svg>'


PLANS = {}
def plan(w, h):
    def deco(f): PLANS[f.__name__.strip('_').replace('_', '-')] = (f, w, h); return f
    return deco
for part in ('plans-projects.py', 'plans-notebook.py'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), part), encoding='utf8').read())
if __name__ == '__main__':
    for name in sys.argv[1:] or PLANS:
        f, w, h = PLANS[name]; p = Sheet(w, h); f(p); p.check(name); size = 0
        for th in THEME:
            os.makedirs(os.path.join(OUT, th), exist_ok=True); t = p.svg(th); size = len(t); open(os.path.join(OUT, th, name + '.svg'), 'w', encoding='utf8').write(t)
        print(f'{name:30s} {w} x {h}  {size / 1024:5.1f} kB')
