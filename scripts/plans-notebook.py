# Read by plans.py. The drawings of the notebook: what went wrong, exactly.

@plan(660, 330)
def note_clockwave(p):
    """The chip's own clock is off by up to 10%, so it tunes itself."""
    def sq(y, half, c, w): 
        x = 176; pts = [(x, y)]; up = False
        while x < 560: x = min(560, x + half); pts.append((x, pts[-1][1])); up = not up; pts.append((x, y - 32 if up else y))
        p.line(*pts[:-1], c=c, w=w)
    for i in range(12): p.line((176 + i * 32, 34), (176 + i * 32, 262), c='line', w=1, dash='2 5')
    for y, t, s, h, c, w in ((82, 'Too fast', '+10%', 28.8, 'ink', 1.9), (158, 'Too slow', '−10%', 35.2, 'ink', 1.9), (234, 'Tuned', 'fits', 32, 'pen', 2.8)): p.text(34, y - 12, t, 21, c if c == 'pen' else 'ink', 'start', 500); p.text(34, y + 9, s, 17, a='start'); sq(y, h, c, w)
    p.cross(604, 66); p.cross(604, 142); p.tick(604, 218, 12); p.text(368, 298, 'The setting that works is kept.', 18)

@plan(660, 330)
def note_ringing(p):
    """The modem said OK. The phone kept ringing."""
    X = (110, 340, 566)
    for x, t in zip(X, ('Our chip', 'GSM modem', 'Caller')): p.box(x - 68, 22, 136, 44, t, size=19, kind='main' if x == 110 else 'part'); p.line((x, 68), (x, 312), c='line', w=1.4, dash='4 5')
    p.fill(p.rr(558, 84, 16, 176, 3), 'red', .35); p.path(p.rr(558, 84, 16, 176, 3), 'red', 1.6); p.text(548, 178, 'still ringing', 18, 'red', 'end')
    p.wire((111, 112), (338, 112)); p.text(225, 102, 'hang up', 18, 'ink'); p.wire((338, 146), (112, 146)); p.text(225, 136, 'OK', 18, 'ink', w=500)
    p.wire((111, 226), (338, 226), c='pen', w=2.4); p.text(225, 216, 'second command', 18, 'pen', w=500); p.wire((341, 260), (557, 260), c='pen', w=2.4); p.text(449, 250, 'call ends', 18, 'pen', w=500); p.tick(566, 288, 11)

@plan(660, 400)
def note_chip(p):
    """GSM Water Guard: why the water sensor moved from pin 1 to pin 2."""
    p.fill(p.rr(258, 84, 156, 212, 6), 'ink', .06); p.path(p.rr(258, 84, 156, 212, 6), w=2.2); p.path('M322 84A14 14 0 0 0 350 84', w=2); p.text(336, 198, 'ATtiny85', 25, 'ink', w=500)
    for i in range(4): y = 114 + i * 50; p.path(p.rr(228, y - 9, 30, 18, 2), w=1.8); p.text(276, y + 6, str(i + 1), 18, 'ink', w=500)
    for i in range(4): y = 114 + i * 50; p.path(p.rr(414, y - 9, 30, 18, 2), w=1.8); p.text(396, y + 6, str(8 - i), 18, 'ink', w=500)
    p.fill('M36 292C56 286 72 298 92 292S128 286 148 292V356H36z', 'blue', .28); p.line((36, 246), (36, 356), (148, 356), (148, 246), w=2.2); p.path('M36 292C56 286 72 298 92 292S128 286 148 292', 'blue', 2); p.text(92, 382, 'Tank', 18, 'blue')
    p.line((92, 318), (92, 114), (150, 114), c='red', w=2, dash='6 6'); p.line((186, 114), (228, 114), c='red', w=2, dash='6 6'); p.cross(168, 114, 12); p.dot(92, 320, 5, 'blue'); p.wire((92, 164), (227, 164), c='pen', w=2.8); p.dot(92, 164, 4, 'pen')
    p.text(108, 84, 'Pin 1 also resets the chip', 18, 'red', 'middle'); p.text(160, 188, 'moved to pin 2', 18, 'pen', w=500)
    p.box(520, 84, 112, 84, 'GSM', 'modem', size=21); p.wire((444, 214), (476, 214), (476, 112), (519, 112), end=False); p.wire((444, 264), (494, 264), (494, 142), (519, 142), end=False); p.text(508, 200, 'pins 5 and 6 talk', 17, a='start'); p.text(508, 222, 'to the modem', 17, a='start')

@plan(660, 300)
def note_gate(p):
    """What a missed call may switch: a pump and a light, never a gate."""
    for x in (222, 440): p.line((x, 40), (x, 250), c='line', w=1.2)
    p.pump(112, 124, 34, ''); p.lamp(330, 124, 34); p.line((500, 86), (500, 160), w=4); p.line((612, 86), (612, 160), w=4); [p.line((x, 92), (x, 154), w=1.8) for x in range(516, 612, 16)]; p.line((500, 100), (612, 100), w=1.8); p.line((500, 146), (612, 146), w=1.8)
    for x, t, s in ((112, 'Pump', 'small risk'), (330, 'Light', 'small risk'), (556, 'Gate', 'not safe')): p.text(x, 206, t, 22, 'ink', w=500); p.text(x, 232, s, 18, 'red' if t == 'Gate' else 'mid')
    p.tick(112, 56, 12); p.tick(330, 56, 12); p.cross(556, 54, 11)
