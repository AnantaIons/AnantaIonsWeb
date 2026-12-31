"""Ions Hand: the handwriting used for the notes on the site.

A changed copy of Kalam (Indian Type Foundry, SIL Open Font License; "kalam"
means pen). A font repeats every letter exactly, and that is what makes
handwriting fonts look printed. Here every letter exists three times, each
one bent, turned and set on the line a little differently, and the font moves
to the next version whenever letters follow each other.

usage: python3 scripts/hand-font.py <folder with kalam-latin-400-normal.woff2
       and kalam-latin-ext-400-normal.woff2 from @fontsource/kalam>
writes public/fonts/ions-hand.woff2"""
import math, os, random, sys
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

src = sys.argv[1]; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
F = TTFont(os.path.join(src, 'kalam-latin-400-normal.woff2')); X = TTFont(os.path.join(src, 'kalam-latin-ext-400-normal.woff2'))
LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
REST = '.,;:!?\'"()-–/+=%&@#*’‘“”…×°₹ '
SETS = 3; UPM = 1000
rnd = random.Random(320)

def bend(k, adv):
    """Version 0 is close to the original; 1 and 2 lean and wander more."""
    if k is None: return lambda x, y: (x, y)
    a = math.radians([rnd.uniform(-1.2, .6), rnd.uniform(-2.6, -.9), rnd.uniform(1.1, 2.8)][k]); sx = 1 + rnd.uniform(-.03, .03); sy = 1 + rnd.uniform(-.035, .04)
    dy = [rnd.uniform(-5, 5), rnd.uniform(-15, 4), rnd.uniform(-2, 16)][k]; A = [5, 9, 9][k]; p, q, r = (rnd.uniform(0, 6.28) for _ in range(3)); cx, cy = adv / 2, 240
    def f(x, y):
        u, v = (x - cx) * sx, (y - cy) * sy
        u, v = u * math.cos(a) - v * math.sin(a), u * math.sin(a) + v * math.cos(a)
        return cx + u + A * math.sin(y / 88 + p), cy + v + dy + A * .8 * math.sin(x / 96 + q) + A * .4 * math.sin((x + y) / 47 + r)
    return f

def draw(font, name, f):
    rec = DecomposingRecordingPen(font.getGlyphSet()); font.getGlyphSet()[name].draw(rec); pen = TTGlyphPen(None)
    for op, args in rec.value: getattr(pen, op)(*[None if p is None else tuple(round(c) for c in f(*p)) for p in args])
    return pen.glyph()

order = ['.notdef']; cmap = {}; glyphs = {'.notdef': TTGlyphPen(None).glyph()}; hm = {'.notdef': (400, 0)}; sets = [[] for _ in range(SETS)]
for ch in LETTERS + REST:
    font = X if ch == '₹' else F; name = font.getBestCmap()[ord(ch)]; adv = font['hmtx'][name][0]; g = 'space' if ch == ' ' else f'u{ord(ch):04X}'
    cmap[ord(ch)] = g
    if ch == ' ': order.append(g); glyphs[g] = TTGlyphPen(None).glyph(); hm[g] = (270, 0); continue
    if ch == '₹': adv = font['hmtx'][name][0]
    for k in range(SETS if ch in LETTERS else 1):
        n = g if k == 0 else f'{g}.{k}'; w = round(adv + (0 if k == 0 else rnd.uniform(-9, 9)))
        order.append(n); glyphs[n] = draw(font, name, bend(k if ch in LETTERS else None, adv)); hm[n] = (w, 0)
        if ch in LETTERS: sets[k].append(n)
cmap[0xA0] = 'space'
fb = FontBuilder(UPM, isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
for n in order: g = fb.font['glyf'][n]; g.recalcBounds(fb.font['glyf']); hm[n] = (hm[n][0], getattr(g, 'xMin', 0) or 0)
fb.setupHorizontalMetrics(hm); fb.setupHorizontalHeader(ascent=930, descent=-330)
fb.setupNameTable({'familyName': 'Ions Hand', 'styleName': 'Regular', 'uniqueFontIdentifier': 'IonsHand-1', 'fullName': 'Ions Hand', 'psName': 'IonsHand-Regular', 'version': 'Version 1.0',
                   'copyright': 'Changed from Kalam. Copyright (c) 2014, Indian Type Foundry.', 'licenseDescription': 'SIL Open Font License, Version 1.1', 'licenseInfoURL': 'https://openfontlicense.org'})
fb.setupOS2(sTypoAscender=930, sTypoDescender=-330, sTypoLineGap=0, usWinAscent=1000, usWinDescent=400, sxHeight=470, sCapHeight=690); fb.setupPost()
cls = ''.join(f"@S{k} = [{' '.join(s)}];\n" for k, s in enumerate(sets))
# After version 0 comes 1, after 1 comes 2, after 2 comes 0 again. A space does not break the turn.
fea = cls + 'feature calt {\n  lookup turn {\n    sub @S0 @S0\' by @S1;\n    sub @S1 @S0\' by @S2;\n    sub @S0 space @S0\' by @S1;\n    sub @S1 space @S0\' by @S2;\n  } turn;\n} calt;\n'
addOpenTypeFeaturesFromString(fb.font, fea)
fb.font.flavor = 'woff2'; out = os.path.join(root, 'public', 'fonts', 'ions-hand.woff2'); fb.font.save(out); print(out, os.path.getsize(out), 'bytes', len(order), 'glyphs')
