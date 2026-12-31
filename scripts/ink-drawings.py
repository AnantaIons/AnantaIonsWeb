# Read by ink.py. One function per drawing; the numbers are the size of the sheet and the "hand".

@drawing(660, 470, 5)
def chip(p):
    """GSM Water Guard: why the water sensor moved from pin 1 to pin 2."""
    p.rect(196, 168, 262, 122, w=3.2, over=4); p.curve([(196, 214), (212, 220), (213, 238), (196, 246)], w=2.4); p.dot(222, 268, 5)
    p.text(327, 240, 'ATtiny85', 38, -2, 'middle')
    for i, x in enumerate((226, 292, 358, 424)):
        p.poly([(x - 9, 291), (x - 8, 320), (x + 9, 320), (x + 9, 291)], closed=False, over=1, w=2.2); p.poly([(x - 9, 167), (x - 9, 139), (x + 8, 139), (x + 9, 167)], closed=False, over=1, w=2.2)
        p.text(x + 15, 313, str(i + 1), 19, 0, layer='soft'); p.text(x + 15, 158, str(8 - i), 19, 0, layer='soft')
    # the modem, on pins 5 and 6
    p.rect(494, 26, 134, 84, w=2.8); p.text(561, 62, 'GSM', 26, 1, 'middle'); p.text(561, 90, 'modem', 24, 1, 'middle'); p.line(606, 25, 606, -2, w=2.2); p.line(594, 4, 619, 3, w=2)
    p.curve([(424, 138), (426, 96), (452, 72), (492, 70)], w=2.2); p.curve([(357, 138), (358, 78), (400, 44), (492, 46)], w=2.2)
    # lights
    p.curve([(293, 138), (291, 112), (288, 96)], w=2.2); p.ell(287, 78, 15, w=2.4); p.line(306, 62, 318, 50, w=1.8); p.line(312, 74, 327, 68, w=1.8)
    p.curve([(358, 321), (360, 350), (366, 368)], w=2.2); p.ell(368, 386, 15, w=2.4)
    # tank with the probe
    p.poly([(38, 330), (44, 446), (166, 446), (172, 328)], closed=False, w=2.8); p.curve([(43, 392), (66, 385), (88, 394), (112, 385), (138, 393), (168, 386)], w=2.4, layer='blue'); p.hatch(50, 398, 112, 42, 11, -30, layer='blue')
    p.line(104, 306, 105, 412, w=2.6); p.dot(105, 414, 5)
    # first try, crossed out
    p.curve([(226, 321), (222, 352), (180, 334), (150, 306), (105, 305)], w=2, layer='soft')
    p.line(204, 318, 249, 350, layer='red', w=3.4); p.line(246, 312, 208, 354, layer='red', w=3.4); p.text(150, 285, 'also RESET!', 25, -5, 'end', 'red')
    p.arrow([(120, 296), (160, 312), (198, 322)], layer='red', w=2.4)
    # and where it lives now
    p.curve([(292, 321), (292, 372), (250, 410), (206, 404), (190, 370), (150, 352), (105, 356)], layer='pen', w=2.8); p.text(310, 432, 'moved it here.', 27, -2, layer='pen'); p.arrow([(326, 408), (312, 384), (299, 336)], layer='pen', w=2.4)

@drawing(620, 300, 9)
def gate(p):
    """What a missed call may switch: a pump and a light, never a gate."""
    # pump
    p.rect(40, 150, 96, 62, w=2.8); p.ell(158, 181, 28, w=2.8); p.curve([(158, 152), (160, 120), (186, 108), (206, 122), (208, 150)], w=2.6); p.line(30, 214, 200, 214, w=2.6)
    for x in (58, 76, 94, 112): p.line(x, 160, x - 1, 202, w=1.7, layer='soft')
    p.curve([(208, 160), (204, 172), (210, 180), (206, 192)], w=1.8); p.curve([(216, 158), (214, 172), (219, 184)], w=1.8); p.text(110, 252, 'pump', 27, -2, 'middle'); p.curve([(82, 92), (96, 112), (136, 58)], layer='green', w=4.6)
    # lamp
    p.ell(300, 148, 34, w=2.8, turns=1.03); p.line(287, 182, 288, 204, w=2.6); p.line(314, 181, 313, 204, w=2.6); p.line(287, 194, 314, 192, w=2); p.line(288, 206, 313, 205, w=2.6); p.curve([(290, 150), (296, 136), (302, 152), (308, 136), (313, 150)], w=1.9)
    for a in (-150, -120, -90, -60, -30): r = math.radians(a); p.line(300 + 46 * math.cos(r), 148 + 46 * math.sin(r), 300 + 60 * math.cos(r), 148 + 60 * math.sin(r), w=2)
    p.text(301, 252, 'light', 27, 1, 'middle'); p.curve([(330, 74), (342, 92), (378, 42)], layer='green', w=4.6)
    # gate
    p.line(446, 78, 447, 216, w=4); p.line(588, 76, 587, 216, w=4); p.line(448, 104, 588, 102, w=2.6); p.line(448, 196, 587, 197, w=2.6)
    for x in range(466, 584, 20): p.line(x, 92, x + 1, 204, w=2.2)
    p.rect(502, 140, 30, 26, w=2.8); p.curve([(508, 140), (509, 124), (525, 124), (526, 140)], w=2.4); p.text(518, 252, 'gate', 27, -1, 'middle')
    p.line(440, 62, 598, 224, layer='red', w=5); p.line(596, 58, 438, 226, layer='red', w=5)

@drawing(560, 330, 3)
def ringing(p):
    """The modem said OK. The phone kept ringing."""
    p.rect(52, 176, 168, 104, w=3); p.text(136, 238, 'modem', 32, -2, 'middle'); p.line(196, 175, 197, 128, w=2.6); p.line(183, 134, 212, 132, w=2.2); p.dot(76, 262, 4); p.dot(94, 263, 4, layer='pen')
    p.curve([(60, 128), (28, 116), (26, 62), (82, 40), (138, 48), (156, 84), (138, 118), (102, 126), (92, 152), (82, 128), (60, 128)], w=2.6); p.text(90, 97, 'OK', 44, -3, 'middle')
    p.rect(360, 92, 104, 178, w=3, tilt=9); p.rect(374, 116, 80, 118, w=2, tilt=9); p.ell(405, 251, 8, w=2.2)
    p.text(416, 168, 'still', 24, 9, 'middle'); p.text(412, 194, 'ringing', 24, 9, 'middle')
    for r in (0, 16, 32): p.curve([(338 - r, 122 + r * .3), (324 - r * 1.25, 160), (332 - r * 1.1, 200 - r * .2)], layer='pen', w=3); p.curve([(500 + r, 150 - r * .2), (510 + r * 1.2, 190), (494 + r, 232 + r * .1)], layer='pen', w=3)
    p.arrow([(228, 214), (262, 200), (292, 196)], w=2.2); p.text(238, 252, 'hang up', 23, -3)

@drawing(600, 330, 12)
def powercut(p):
    """Two copies of the message, so a power cut cannot lose both."""
    p.rect(40, 84, 200, 86, w=3); p.text(140, 122, 'copy A', 24, -1, 'middle', 'soft'); p.text(140, 152, 'last good one', 26, -1, 'middle')
    p.rect(300, 90, 200, 86, w=3); p.text(400, 126, 'copy B', 24, 1, 'middle', 'soft'); p.text(388, 158, 'new mess', 26, 1, 'middle')
    p.stroke([(438, 152), (446, 146), (450, 158), (456, 144), (462, 160), (467, 148), (478, 158)], w=2.2, wob=.3, step=2)
    p.poly([(470, 14), (430, 72), (462, 70), (436, 124), (504, 54), (470, 56), (500, 12)], layer='red', w=3.4, over=1)
    p.text(520, 40, 'power', 25, 4, layer='red'); p.text(518, 66, 'gone', 25, 4, layer='red')
    p.line(302, 92, 498, 174, w=2.2, layer='soft'); p.arrow([(150, 292), (120, 256), (134, 186)], layer='pen', w=3); p.text(168, 296, 'so it shows this one', 28, -2, layer='pen')

@drawing(620, 330, 21)
def clockwave(p):
    """The chip's own clock is off by up to 10%, so it tunes itself."""
    def sq(x, y, n, half, h=30, **k):
        P = [(x, y)]
        for i in range(n): u = i % 2; P += [(P[-1][0], y - h * (1 - u)), (P[-1][0] + half * p.r.uniform(.95, 1.05), y - h * (1 - u))]
        p.poly(P, closed=False, over=1, wob=.5, **k)
    p.text(24, 62, 'too fast', 25, -2); sq(150, 66, 21, 14.5, w=2.2)
    p.text(24, 142, 'too slow', 25, -2); sq(150, 146, 14, 21.6, w=2.2)
    p.text(24, 232, 'there.', 29, -2, layer='pen'); sq(150, 234, 17, 17.8, layer='pen', w=3)
    for y in (62, 142): p.line(474, y - 22, 492, y - 4, w=2.8, layer='red'); p.line(492, y - 23, 474, y - 3, w=2.8, layer='red')
    p.curve([(476, 218), (486, 230), (510, 196)], layer='green', w=4)
    p.arrow([(520, 218), (556, 236), (552, 276), (500, 284)], w=2.2); p.text(486, 296, 'remembers it', 26, -2, 'end')

@drawing(640, 300, 8)
def frames(p):
    """The camera flight we threw out of our own home page."""
    for i, (x, y, t) in enumerate(((26, 74, -3), (122, 62, 2), (222, 70, -1.5), (322, 56, 2.5), (420, 66, -2))):
        p.rect(x, y, 80, 60, w=2.6, tilt=t); p.ell(x + 39, y + 31, 14 + i * 1.6, 8 + i * 2.6, w=2, turns=.86, start=-.4); p.dot(x + 51, y + 23, 3, layer='pen')
    p.arrow([(508, 98), (546, 92), (584, 96)], w=2.4); p.line(18, 142, 520, 46, layer='red', w=5); p.line(24, 50, 516, 148, layer='red', w=5)
    p.text(60, 206, 'our computer:', 26, -2); p.text(60, 250, 'an office PC:', 26, -2)
    p.stroke([(238, 198), (300, 197), (380, 199), (470, 197)], w=2.6, wob=.6); p.stroke([(238, 242), (262, 242), (262, 226), (288, 226), (288, 256), (322, 256), (322, 218), (352, 218), (352, 250), (392, 250), (392, 230), (430, 230), (430, 254), (470, 254)], w=2.6, wob=.4)
    p.text(494, 232, 'out it goes.', 27, -3, layer='pen')

@drawing(620, 360, 14)
def bell(p):
    """GPS bell timer: the time comes from satellites, the bell rings on it."""
    def sat(x, y, t, l='ink'):
        c, q = math.cos(math.radians(t)), math.sin(math.radians(t)); R = lambda u, v: (x + u * c - v * q, y + u * q + v * c)
        for a, b, w, h in ((0, 0, 24, 18), (-36, 0, 34, 14), (36, 0, 34, 14)): p.poly([R(a - w / 2, b - h / 2), R(a + w / 2, b - h / 2), R(a + w / 2, b + h / 2), R(a - w / 2, b + h / 2)], over=1, w=2.2, layer=l)
        for a in (-44, -36, -28, 28, 36, 44): p.line(*R(a, -6), *R(a, 6), w=1.4, layer='soft')
    sat(96, 54, -18); sat(300, 30, 8); sat(498, 64, 24)
    for a, b in (((112, 78), (236, 196)), ((300, 54), (292, 188)), ((476, 82), (348, 196))): p.line(*a, *b, w=1.6, layer='pen', wob=.6)
    p.rect(214, 206, 158, 78, w=3); p.rect(232, 222, 122, 34, w=2); p.text(293, 249, '08:00:00', 25, 0, 'middle', 'pen'); p.text(293, 276, 'Mon 4 Jan', 17, 0, 'middle', 'soft')
    p.curve([(372, 246), (410, 250), (430, 274), (462, 272)], w=2.4)
    p.curve([(470, 300), (482, 288), (486, 244), (516, 222), (546, 246), (548, 288), (562, 300)], w=3); p.line(464, 302, 568, 301, w=3); p.dot(516, 314, 7); p.curve([(509, 222), (510, 210), (523, 210), (524, 222)], w=2.4)
    for r in (0, 14): p.curve([(452 - r, 236), (444 - r, 258), (450 - r, 284)], layer='pen', w=2.8); p.curve([(580 + r, 234), (588 + r, 258), (580 + r, 284)], layer='pen', w=2.8)
    p.text(26, 322, '15 bells a day. nobody', 26, -2); p.text(40, 350, 'has to remember.', 26, -2)

@drawing(600, 420, 17)
def tank(p):
    """Smart water pump controller: two levels and a dry-run guard."""
    p.poly([(330, 44), (336, 220), (536, 220), (542, 42)], closed=False, w=3); p.ell(436, 44, 105, 13, w=2.6)
    p.curve([(334, 118), (370, 110), (408, 120), (448, 110), (492, 119), (538, 111)], w=2.4, layer='blue'); p.hatch(340, 124, 192, 92, 13, -28, layer='blue')
    p.line(396, 26, 397, 92, w=2.4); p.dot(397, 95, 5, layer='pen'); p.text(412, 92, 'full: stop', 23, -2, layer='pen'); p.line(362, 28, 361, 184, w=2.4); p.dot(361, 187, 5, layer='pen'); p.text(376, 192, 'low: start', 23, -2, layer='pen')
    p.poly([(330, 222), (322, 252), (550, 252), (538, 222)], closed=False, w=2.6)
    p.curve([(332, 66), (270, 62), (236, 84), (232, 140), (234, 300)], w=2.8); p.curve([(332, 80), (278, 76), (250, 96), (247, 144), (248, 300)], w=2.8)
    p.rect(196, 300, 92, 50, w=3); p.ell(182, 325, 22, w=2.8); p.text(243, 334, 'pump', 23, -1, 'middle'); p.line(150, 354, 300, 354, w=2.6)
    p.poly([(34, 340), (38, 404), (146, 404), (150, 340)], closed=False, w=2.6); p.curve([(38, 378), (62, 372), (88, 380), (118, 372), (147, 378)], w=2.4, layer='blue'); p.curve([(160, 326), (120, 328), (104, 348), (104, 392)], w=2.6)
    p.text(20, 298, 'no water?', 26, -4, layer='pen'); p.text(28, 324, 'stops itself.', 26, -4, layer='pen')

@drawing(420, 420, 30)
def mark(p):
    """Our mark, with its measurements."""
    c = 206; R = 118; a0 = math.radians(-45 + 20); T = math.radians(320)
    for r, w in ((R - 23, 2.8), (R + 23, 2.8)): p.stroke([(c + r * math.cos(a0 + T * i / 120), c + r * math.sin(a0 + T * i / 120)) for i in range(121)], w=w, wob=.8)
    for a in (a0, a0 + T): p.line(c + (R - 24) * math.cos(a), c + (R - 24) * math.sin(a), c + (R + 24) * math.cos(a), c + (R + 24) * math.sin(a), w=2.8)
    x, y = c + R * math.cos(-math.pi / 4), c - R * math.sin(math.pi / 4); p.ell(x, y, 25, w=3, layer='pen'); p.hatch(x - 15, y - 15, 30, 30, 7, -50, layer='pen')
    p.line(c, c, c - R, c + 1, w=1.8, layer='soft'); p.text(c - 66, c - 9, 'R', 28, 0, layer='soft'); p.dot(c, c, 4)
    p.line(c, c, c + 176 * math.cos(a0), c + 176 * math.sin(a0), w=1.5, layer='pen'); p.line(c, c, c + 176 * math.cos(a0 + T), c + 176 * math.sin(a0 + T), w=1.5, layer='pen'); p.text(c + 142, c - 138, '40°', 28, 3, layer='pen')
    p.stroke([(c + R * math.cos(6.283 * i / 70), c + R * math.sin(6.283 * i / 70)) for i in range(0, 1)] + [(c + R * .01, c)], w=.01) if 0 else None

@drawing(600, 380, 41)
def web(p):
    """A page works even if its scripts do not arrive."""
    p.rect(40, 36, 340, 236, w=3); p.line(41, 70, 379, 69, w=2.4); [p.dot(x, 53, 3.4) for x in (58, 74, 90)]; p.rect(112, 45, 200, 15, w=1.8, over=1)
    p.stroke([(66, 104), (212, 102)], w=6, wob=.8); p.stroke([(66, 124), (170, 123)], w=6, wob=.8)
    for y, L in ((152, 200), (166, 188), (180, 206), (194, 142)): p.line(66, y, L, y - 1, w=1.8, layer='soft')
    p.rect(234, 96, 122, 104, w=2.2); p.curve([(236, 184), (264, 150), (284, 172), (308, 138), (354, 186)], w=2); p.ell(330, 118, 8, w=2, layer='pen'); p.rect(66, 216, 82, 28, w=2.4, layer='pen')
    p.rect(420, 118, 96, 176, w=3, tilt=4); p.stroke([(440, 150), (494, 154)], w=5, wob=.6); p.rect(436, 168, 62, 46, w=1.9, tilt=4)
    for y in (230, 242, 254): p.line(436, y, 490, y + 3, w=1.7, layer='soft')
    p.ell(464, 280, 5, w=2); p.text(60, 330, 'loads without its scripts too', 27, -2, layer='pen')

# ---- small marks. "alone" files are used as masks and may be stretched ----
@drawing(800, 120, 51, True)
def strike(p):
    p.curve([(6, 74), (180, 52), (420, 58), (794, 34)], w=9, wob=2.4, taper=(.4, .5)); p.curve([(786, 46), (560, 66), (300, 78), (24, 92)], w=7.5, wob=2.2, taper=(.6, .3)); p.curve([(40, 88), (260, 66), (520, 74), (770, 62)], w=5, wob=2, taper=(.4, .2))
@drawing(1200, 14, 50, True)
def rule(p): p.curve([(2, 7), (180, 5), (420, 9), (700, 6), (980, 8), (1198, 6)], w=3.2, wob=1.1, taper=(.7, .5))
@drawing(600, 40, 52, True)
def under1(p): p.curve([(4, 24), (150, 15), (330, 20), (596, 10)], w=6, wob=1.6); p.curve([(560, 22), (380, 30), (210, 28)], w=4, wob=1.2, taper=(.4, .15))
@drawing(600, 40, 58, True)
def under2(p): p.curve([(5, 14), (90, 26), (170, 12), (260, 26), (350, 12), (440, 25), (520, 13), (594, 20)], w=5.4, wob=1)
@drawing(420, 160, 53, True)
def circle1(p): p.ell(210, 80, 198, 68, turns=1.18, start=-2.5, drift=.05, w=5, wob=1.4)
@drawing(420, 160, 57, True)
def circle2(p): p.ell(212, 82, 194, 64, turns=1.1, start=2.4, drift=.06, w=4.6, wob=1.6)
@drawing(160, 120, 61)
def arrow_down(p): p.arrow([(14, 12), (70, 16), (112, 46), (118, 104)], 22, layer='pen', w=4)
@drawing(180, 90, 63)
def arrow_left(p): p.arrow([(170, 14), (122, 8), (66, 26), (12, 66)], 22, layer='pen', w=4)
@drawing(180, 90, 64)
def arrow_right(p): p.arrow([(8, 58), (54, 20), (112, 18), (168, 48)], 22, layer='pen', w=4)
@drawing(170, 150, 66)
def arrow_loop(p): p.arrow([(10, 22), (72, 8), (112, 42), (84, 78), (58, 52), (92, 34), (138, 74), (142, 138)], 22, layer='pen', w=4)
@drawing(150, 150, 68)
def arrow_up(p): p.arrow([(20, 138), (22, 84), (54, 40), (124, 16)], 22, layer='pen', w=4)
@drawing(60, 60, 71)
def tick(p): p.curve([(8, 32), (22, 50), (54, 8)], layer='pen', w=6.4, wob=.5)
@drawing(60, 60, 73)
def cross(p): p.line(10, 12, 50, 50, layer='pen', w=6, wob=.6); p.line(49, 9, 11, 52, layer='pen', w=6, wob=.6)
@drawing(60, 60, 75)
def sun(p):
    p.ell(30, 30, 10.5, w=3.4, turns=1.1)
    for i in range(8): a = math.radians(i * 45 + 8 + p.r.uniform(-5, 5)); p.line(30 + 17 * math.cos(a), 30 + 17 * math.sin(a), 30 + p.r.uniform(23, 27) * math.cos(a), 30 + p.r.uniform(23, 27) * math.sin(a), w=3.2, wob=.2)
@drawing(60, 60, 77)
def moon(p): p.curve([(38, 8), (20, 12), (10, 30), (18, 48), (36, 53), (52, 43), (54, 38), (40, 40), (28, 30), (30, 16), (38, 8)], w=3.4, wob=.4)
@drawing(200, 200, 88)
def next(p):
    """The seventh planet: not there yet, so it is only a sketch."""
    p.ell(100, 100, 74, 72, turns=1.12, w=3.4, drift=.05); p.ell(101, 99, 78, 75, turns=.62, start=.4, w=1.8, layer='soft'); p.curve([(42, 146), (66, 160), (100, 168), (138, 158)], w=1.8, layer='soft')
    p.text(101, 134, '?', 104, 4, 'middle', 'pen')
    for a in (-160, -118, -52, -14, 32, 74, 140): r = math.radians(a); p.line(100 + 88 * math.cos(r), 100 + 88 * math.sin(r), 100 + 97 * math.cos(r), 100 + 97 * math.sin(r), w=2.4, layer='pen')
