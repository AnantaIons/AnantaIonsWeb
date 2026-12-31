# Read by ink.py. One block diagram for every project, drawn from its real code
# and wiring notes. Keep them true: a part or a number that changes in the
# project changes here. The campus network shows no inside of our own controller.

def _box(p, x, y, w, h, *t, main=0, size=27, sub=20, c='ink'):
    """A part: its name, then what it does. `main` is the chip that decides, drawn with that many legs."""
    p.rect(x, y, w, h, w=3.4 if main else 2.4, over=4, step=8, layer=c)
    if main:
        for i in range(main):
            u = y + h * (i + .5) / main
            for a in (x - 13, x + 1 + w): p.line(a, u, a + 12, u, w=2.6)
    hs = [size] + [sub] * (len(t) - 1); yy = y + h / 2 - sum(v * 1.1 for v in hs) / 2
    for i, s in enumerate(t): yy += hs[i] * 1.1; p.text(x + w / 2, yy - hs[i] * .27, s, hs[i], p.r.uniform(-1.4, 1.2), 'middle', c if i == 0 else 'mid')
def _wire(p, *pts, t=None, at=None, both=False, layer='ink', size=20, tl='mid', rot=0, anchor='middle', w=2.2):
    """A connection. It bends at the points given and ends in an arrow; `both` puts one at each end."""
    for a, b in zip(pts[:-2], pts[1:-1]): p.line(*a, *b, w=w, layer=layer, step=8)
    p.arrow([pts[-2], pts[-1]], w=w, layer=layer, head=12, step=7)
    if both:
        (x0, y0), (x1, y1) = pts[1], pts[0]; a = math.atan2(y1 - y0, x1 - x0)
        for q in (1, -1): b = a + math.pi + q * .52; p.line(x1, y1, x1 + 12 * math.cos(b), y1 + 12 * math.sin(b), w=w, layer=layer)
    if t: p.text(*at, t, size, rot, anchor, tl)
def _phone(p, x, y, t=None, say=None):
    p.rect(x, y, 48, 86, w=2.6, step=8); p.line(x + 17, y + 9, x + 31, y + 9, w=1.8); p.ell(x + 24, y + 76, 4, w=1.8)
    if say: p.text(x + 24, y + 48, say, 19, -2, 'middle', 'pen')
    if t: p.text(x + 24, y + 110, t, 21, -1, 'middle')
def _air(p, x, y, n=3, way=1, layer='green'):
    """Radio: Wi-Fi, Bluetooth, the mobile network."""
    for i in range(n): r = 9 + i * 11; p.curve([(x + way * r * .5, y - r * .9), (x + way * r, y), (x + way * r * .5, y + r * .9)], w=2.4, layer=layer)
def _mast(p, x, y): p.line(x, y, x, y - 30, w=2.2); p.line(x - 11, y - 24, x + 11, y - 25, w=2); p.line(x - 7, y - 15, x + 7, y - 15, w=1.8)
def _pump(p, x, y, t='pump'):
    p.rect(x, y, 70, 44, w=2.6, step=8); p.ell(x + 88, y + 22, 20, w=2.6); p.line(x + 88, y + 1, x + 89, y - 22, w=2.4); p.line(x + 89, y - 22, x + 112, y - 23, w=2.4); p.line(x - 6, y + 47, x + 116, y + 47, w=2.4)
    for i in (16, 30, 44, 58): p.line(x + i, y + 9, x + i, y + 36, w=1.5, layer='soft')
    if t: p.text(x + 50, y + 72, t, 22, -1, 'middle')
def _bell(p, x, y): p.curve([(x, y + 40), (x + 8, y + 32), (x + 11, y + 8), (x + 28, y - 6), (x + 45, y + 9), (x + 47, y + 32), (x + 56, y + 40)], w=2.6, layer='pen'); p.line(x - 4, y + 41, x + 60, y + 41, w=2.6, layer='pen'); p.dot(x + 28, y + 50, 6, layer='pen')
def _lamp(p, x, y):
    p.ell(x, y, 24, w=2.6, turns=1.03); p.line(x - 9, y + 24, x - 8, y + 40, w=2.4); p.line(x + 9, y + 24, x + 8, y + 40, w=2.4); p.line(x - 9, y + 33, x + 9, y + 32, w=1.8)
    for a in (-160, -125, -90, -55, -20): r = math.radians(a); p.line(x + 32 * math.cos(r), y + 32 * math.sin(r), x + 43 * math.cos(r), y + 43 * math.sin(r), w=2, layer='pen')
def _panel(p, x, y, w, h, t, size=30, n=1, c='pen'):
    """An LED board: n panels side by side, with the dots that are not lit."""
    p.rect(x, y, w, h, w=3, step=8)
    for i in range(1, n): p.line(x + w * i / n, y + 2, x + w * i / n, y + h - 2, w=1.8, layer='mid')
    for j in (.16, .86):
        for i in range(int(w / 15)): p.stroke([(x + 9 + i * 15, y + h * j), (x + 11 + i * 15, y + h * j)], w=2.4, wob=0, step=3, layer='soft')
    p.text(x + w / 2, y + h / 2 + size * .34, t, size, 0, 'middle', c)
def _fan(p, x, y): p.ell(x, y, 24, w=2.4, layer='blue'); [p.curve([(x, y), (x + 15 * math.cos(a - .5), y + 15 * math.sin(a - .5)), (x + 19 * math.cos(a + .2), y + 19 * math.sin(a + .2)), (x, y)], w=1.9, layer='blue') for a in (0.3, 2.4, 4.5)]

@drawing(680, 440, 51, 'picture')
def block_gsm_remote_controller(p):
    _phone(p, 34, 40, 'your phone', 'ring'); _air(p, 92, 82); p.text(142, 40, 'missed call', 21, -3, 'middle'); p.text(152, 122, 'or SMS', 21, -2, 'middle')
    _box(p, 200, 44, 140, 86, 'GSM modem', 'SIM900A', size=23); _mast(p, 322, 43)
    _box(p, 440, 40, 168, 94, 'ATtiny85', 'eight legs, 8 kB', main=4)
    _wire(p, (342, 74), (424, 74), both=True, t='two wires', at=(383, 62)); p.text(384, 100, '9600 baud', 20, 0, 'middle', 'mid')
    for x, a, b in ((452, 'D1', 'on, 5 s'), (536, 'D2', 'on / off'), (620, 'D3', 'off, 5 s')): p.line(x if x < 600 else 594, 136, x if x < 600 else 594, 176, w=2.2) if x != 620 else p.line(594, 136, 620, 178, w=2.2); _box(p, x - 38, 180, 76, 58, a, b, size=22, sub=17); p.dot(x + 25, 192, 8, layer={'D1': 'red', 'D2': 'pen', 'D3': 'green'}[a])
    _wire(p, (536, 240), (536, 292)); _box(p, 474, 296, 124, 52, 'relay'); _wire(p, (474, 322), (420, 322)); _pump(p, 292, 300, 'pump or light')
    _box(p, 200, 186, 140, 62, '4 V, 2 A', 'modem only', size=24, sub=18, c='red'); _wire(p, (270, 184), (270, 136), w=3, layer='red')
    p.text(24, 206, 'only numbers', 24, -3, layer='pen'); p.text(24, 232, 'you allow. the', 24, -3, layer='pen'); p.text(24, 258, 'rest are cut off.', 24, -3, layer='pen'); p.arrow([(120, 184), (146, 166), (150, 134)], layer='pen', w=2.4)
    p.text(24, 352, 'a weak supply here', 24, -2, layer='pen'); p.text(24, 378, 'is why most fail.', 24, -2, layer='pen'); p.arrow([(170, 326), (206, 304), (226, 256)], layer='pen', w=2.4)

@drawing(680, 420, 52, 'picture')
def block_gps_bell_timer(p):
    for x, y, t in ((70, 40, -16), (190, 28, 10)):
        c, q = math.cos(math.radians(t)), math.sin(math.radians(t)); R = lambda u, v: (x + u * c - v * q, y + u * q + v * c)
        for a, w, h in ((0, 20, 15), (-28, 26, 11), (28, 26, 11)): p.poly([R(a - w / 2, -h / 2), R(a + w / 2, -h / 2), R(a + w / 2, h / 2), R(a - w / 2, h / 2)], over=1, w=2)
    p.line(78, 60, 102, 122, w=1.7, layer='pen'); p.line(182, 48, 138, 122, w=1.7, layer='pen')
    _box(p, 34, 132, 164, 78, 'GPS receiver', 'time and date'); _box(p, 284, 124, 170, 94, 'ATtiny85', 'runs at 8 MHz', main=4); _wire(p, (200, 170), (268, 170), t='serial', at=(236, 158))
    p.rect(512, 26, 146, 74, w=2.8, step=8); p.rect(524, 38, 122, 50, w=1.8, step=8); p.text(585, 61, '08:00:00', 23, 0, 'middle', 'pen'); p.text(585, 81, 'Mon 4 Jan', 17, 0, 'middle', 'mid')
    _wire(p, (470, 136), (494, 136), (494, 66), (510, 66), t='two wires', at=(470, 52)); p.text(585, 122, '16 × 2 screen', 20, 0, 'middle', 'mid')
    for y, n in ((158, 'relay 1'), (262, 'relay 2')): _box(p, 500, y, 88, 48, n, size=23); _bell(p, 612, y - 4); p.line(590, y + 24, 606, y + 24, w=2.2)
    _wire(p, (470, 182), (498, 182)); _wire(p, (470, 206), (482, 206), (482, 286), (498, 286))
    p.rect(300, 272, 132, 122, w=2.4, step=8); [p.text(318, 300 + i * 25, s, 22, -1, layer='ink') for i, s in enumerate(('08:00', '08:45', '09:30', '...'))]; p.text(392, 338, '15', 32, -3, 'middle', 'pen'); p.text(392, 362, 'bells', 21, -3, 'middle', 'pen'); _wire(p, (366, 270), (366, 222))
    p.text(28, 300, 'nobody sets', 25, -3, layer='pen'); p.text(34, 328, 'the clock.', 25, -3, layer='pen'); p.arrow([(96, 272), (112, 250), (112, 218)], layer='pen', w=2.4)

@drawing(680, 470, 53, 'picture')
def block_gsm_water_guard(p):
    p.line(24, 74, 168, 74, w=2.8); p.line(24, 116, 168, 116, w=2.8); p.curve([(26, 94), (60, 88), (92, 97), (126, 88), (166, 94)], w=2.4, layer='blue'); p.line(98, 38, 98, 90, w=2.8); p.dot(98, 92, 5, layer='blue'); p.text(96, 142, 'water in the pipe', 20, -1, 'middle', 'blue'); p.text(38, 32, 'sensor', 23, -2)
    _box(p, 268, 34, 168, 98, 'ATtiny85', 'no free legs', main=4); _wire(p, (98, 38), (98, 20), (232, 20), (232, 46), (252, 46), t='pin 2', at=(212, 60))
    _box(p, 520, 38, 138, 84, 'GSM modem', 'needs a SIM', size=22); _mast(p, 640, 37); _wire(p, (452, 80), (518, 80), both=True)
    _wire(p, (588, 124), (588, 178)); _phone(p, 564, 184, None, 'SMS')
    _box(p, 262, 196, 180, 58, 'pump starter'); _wire(p, (304, 134), (304, 193), layer='green', t='start', at=(292, 170), tl='green', anchor='end'); _wire(p, (398, 134), (398, 193), layer='red', w=3, t='stop', at=(410, 170), tl='red', anchor='start', size=23); _wire(p, (260, 226), (176, 226)); _pump(p, 46, 206, None)
    # what happens when the water stops
    y = 330; p.text(24, y, 'water', 23, -1, layer='blue'); p.stroke([(112, y - 24), (212, y - 23), (214, y), (440, y - 1), (650, y)], w=3, wob=.7, layer='blue')
    p.text(24, y + 56, 'stop', 23, -1, layer='red'); p.stroke([(112, y + 56), (440, y + 55), (442, y + 32), (516, y + 32), (518, y + 56), (650, y + 55)], w=3, wob=.7, layer='red')
    p.text(24, y + 112, 'SMS', 23, -1); p.stroke([(112, y + 112), (650, y + 111)], w=2, wob=.7); p.rect(530, y + 84, 40, 27, w=2.6, layer='pen'); p.poly([(531, y + 86), (550, y + 101), (569, y + 86)], closed=False, w=2.2, layer='pen')
    _wire(p, (218, y + 18), (438, y + 18), both=True, layer='pen', t='20 seconds without water', at=(342, y - 13), tl='pen', size=22); p.text(480, y + 24, '5 s', 21, 0, 'middle', 'red')

@drawing(680, 450, 54, 'picture')
def block_industrial_iot_p10_monitor(p):
    _box(p, 24, 36, 152, 70, 'DHT22', 'heat and humidity', size=25, sub=18); _box(p, 24, 134, 152, 70, 'DS3231', 'keeps the time', size=25, sub=18)
    _box(p, 262, 44, 176, 150, 'ATmega2560', 'reads every 2 s', main=6); _wire(p, (178, 72), (246, 72)); _wire(p, (178, 168), (246, 168))
    _box(p, 516, 50, 132, 76, 'modem', 'mobile network'); _mast(p, 632, 49); _wire(p, (454, 88), (514, 88), both=True)
    _wire(p, (560, 128), (560, 196), t='every 60 s', at=(550, 166), anchor='end'); _box(p, 486, 200, 100, 50, 'server', size=24); _wire(p, (626, 128), (626, 196)); _phone(p, 604, 200, None, 'SMS')
    _panel(p, 212, 256, 224, 66, '28.3°C  62%', 29, 2, 'red'); _wire(p, (350, 196), (350, 252)); p.text(324, 348, 'time, then heat and humidity', 19, 0, 'middle', 'mid')
    _wire(p, (262, 184), (198, 226), (198, 226), (160, 262)); _box(p, 92, 266, 88, 46, 'relays', size=23); p.line(110, 314, 78, 354, w=2.2); p.line(150, 314, 158, 354, w=2.2); _fan(p, 66, 378); p.text(66, 424, 'fan', 21, 0, 'middle')
    p.rect(132, 356, 56, 44, w=2.4, layer='red'); p.curve([(140, 378), (148, 366), (156, 390), (164, 366), (172, 390), (180, 377)], w=2.2, layer='red'); p.text(160, 424, 'heater', 21, 0, 'middle')
    p.text(250, 398, 'above 40°C or 80%:', 25, -2, layer='pen'); p.text(262, 428, 'a buzzer and an SMS.', 25, -2, layer='pen'); p.text(660, 322, '1 fan on', 20, 0, 'end', 'mid'); p.text(660, 344, '2 fan off', 20, 0, 'end', 'mid'); p.text(660, 366, '... 6 quiet!', 20, 0, 'end', 'mid')

@drawing(680, 480, 55, 'picture')
def block_smart_pump_controller(p):
    p.poly([(30, 52), (36, 208), (176, 208), (182, 50)], closed=False, w=2.8, step=8); p.ell(106, 51, 76, 9, w=2.4); p.curve([(32, 128), (64, 121), (104, 130), (142, 121), (180, 127)], w=2.4, layer='blue'); p.hatch(40, 132, 134, 72, 13, -28, layer='blue')
    p.line(74, 34, 74, 88, w=2.4); p.dot(74, 91, 5, layer='pen'); p.line(136, 34, 135, 180, w=2.4); p.dot(135, 183, 5, layer='pen'); p.line(74, 34, 74, 18, w=2.2); p.line(136, 34, 136, 26, w=2.2)
    _box(p, 292, 56, 170, 134, 'ESP32', 'decides', main=6); _wire(p, (74, 16), (244, 16), (244, 78), (276, 78), t='full', at=(100, 98)); _wire(p, (136, 27), (228, 27), (228, 104), (276, 104), t='low', at=(112, 188))
    _box(p, 30, 254, 146, 52, 'water sensor', size=23, c='blue'); p.line(176, 280, 232, 280, w=2.2); _wire(p, (232, 280), (232, 168), (276, 168), t='in the pipe', at=(103, 328))
    _box(p, 534, 34, 124, 54, '16 × 2 screen', size=21); _wire(p, (478, 62), (532, 62))
    p.curve([(534, 176), (522, 154), (542, 138), (560, 140), (572, 122), (604, 124), (614, 142), (640, 144), (648, 164), (636, 178), (534, 177)], w=2.6); p.text(586, 164, 'MQTT', 22, 0, 'middle'); _wire(p, (478, 158), (520, 158), both=True, t='Wi-Fi', at=(500, 146)); _wire(p, (586, 182), (586, 222), both=True); _phone(p, 562, 228, 'app')
    for x, a, b in ((296, 'relay 1', 'start, 5 s'), (378, 'relay 2', 'stop, 5 s'), (460, 'relay 3', 'motor')): p.line(min(x, 440) + 0, 192, x, 236, w=2.2); _box(p, x - 38, 240, 76, 56, a, b, size=20, sub=16, c={296: 'green', 378: 'red'}.get(x, 'ink'))
    for x in (296, 378, 460): p.line(x, 298, 378 + (x - 378) * .5, 340, w=2)
    _box(p, 302, 344, 152, 50, 'starter panel', size=23); _wire(p, (300, 370), (190, 370)); _pump(p, 58, 350, None)
    p.text(206, 436, '25 seconds without water, or a very', 24, -1, layer='pen'); p.text(206, 464, 'long run, and it stops by itself.', 24, -1, layer='pen')

@drawing(680, 400, 56, 'picture')
def block_p10_display_controller(p):
    p.rect(28, 130, 120, 76, w=2.8, step=8); p.poly([(28, 208), (12, 228), (164, 228), (148, 208)], closed=False, w=2.6, step=8); p.text(88, 163, 'Exam moved', 19, -2, 'middle', 'pen'); p.text(88, 185, 'to 10 am', 19, -2, 'middle', 'pen'); p.text(88, 254, 'typed once', 23, -2, 'middle')
    _box(p, 232, 116, 156, 96, 'server', 'which board shows', 'what, and when', size=27, sub=18); _wire(p, (156, 166), (230, 166)); _air(p, 402, 164, 4); p.text(424, 112, 'Wi-Fi', 22, 0, 'middle')
    for i, n in enumerate(('gate', 'library', 'hostel', 'canteen')): y = 20 + i * 92; _panel(p, 486, y, 172, 50, 'Exam 10 am', 23); p.text(572, y + 72, n, 20, 0, 'middle', 'mid')
    p.text(150, 326, 'urgent? it takes over', 26, -2, layer='red'); p.text(164, 356, 'every board at once.', 26, -2, layer='red'); p.arrow([(384, 316), (430, 296), (462, 244)], layer='red', w=2.6)

@drawing(680, 440, 57, 'picture')
def block_gsm_sms_notice_board(p):
    _phone(p, 36, 44, 'your phone', 'SMS'); _air(p, 94, 84); _box(p, 156, 46, 132, 80, 'SIM800', 'modem'); _mast(p, 272, 45)
    _box(p, 384, 36, 180, 104, 'Arduino Mega', 'checks the number', main=5, size=26, sub=19); _wire(p, (290, 86), (368, 86), both=True, t='serial', at=(329, 74))
    for y, t in ((36, 'copy A'), (92, 'copy B')): _box(p, 600, y, 66, 44, t, size=18)
    p.line(582, 66, 598, 60, w=2); p.line(582, 108, 598, 114, w=2); p.text(664, 164, 'saved twice', 21, -2, 'end', 'pen')
    _panel(p, 300, 226, 330, 84, 'HOLIDAY ON MONDAY', 30, 2); _wire(p, (474, 142), (474, 222), t='six wires', at=(486, 190), anchor='start'); p.text(466, 336, 'two panels, 64 × 16 dots', 20, 0, 'middle', 'mid')
    _box(p, 156, 176, 118, 58, '4 V, 2 A', 'modem', size=23, sub=18, c='red'); _wire(p, (214, 174), (214, 130), w=3, layer='red'); _box(p, 110, 262, 118, 58, '5 V, 3 A', 'panels', size=23, sub=18, c='red'); _wire(p, (230, 290), (296, 280), w=3, layer='red')
    p.text(40, 384, 'two supplies, one shared ground. most', 25, -1, layer='pen'); p.text(40, 414, 'trouble with this board starts here.', 25, -1, layer='pen'); p.arrow([(92, 356), (76, 330), (102, 304)], layer='pen', w=2.4)

@drawing(680, 330, 58, 'picture')
def block_wifi_smart_switch(p):
    _phone(p, 40, 78, 'any browser', 'ON'); _air(p, 102, 118, 4); p.text(152, 66, 'Wi-Fi', 22, 0, 'middle')
    _box(p, 226, 72, 170, 96, 'ESP32', 'the page lives here', main=5, sub=19); _wire(p, (412, 118), (464, 118), t='one pin', at=(438, 104)); _box(p, 468, 92, 92, 54, 'relay'); p.line(562, 118, 606, 118, w=3, layer='red'); _lamp(p, 634, 116)
    p.line(514, 148, 514, 206, w=3, layer='red'); p.text(514, 230, '230 V only on this side', 21, 0, 'middle', 'red')
    p.text(180, 276, 'no app to install, no cloud', 26, -2, layer='pen'); p.text(196, 306, 'to pay for.', 26, -2, layer='pen'); p.arrow([(262, 246), (252, 216), (276, 182)], layer='pen', w=2.4)

@drawing(680, 380, 59, 'picture')
def block_wifi_led_board(p):
    _phone(p, 30, 54, 'type here', 'Hi!'); _air(p, 90, 94, 3); _box(p, 152, 52, 140, 88, 'ESP32', 'speaks 3.3 V', main=5); _wire(p, (308, 94), (364, 94)); _box(p, 368, 58, 144, 76, 'level shifter', '3.3 V to 5 V', size=23)
    _panel(p, 334, 200, 316, 82, 'Hi! We are open', 32, 2); _wire(p, (440, 136), (440, 196), t='six wires', at=(452, 172), anchor='start'); _box(p, 110, 214, 134, 56, '5 V supply', size=25, c='red'); _wire(p, (246, 242), (330, 242), w=5, layer='red'); _wire(p, (178, 212), (178, 146), w=2.6, layer='red')
    p.text(152, 330, 'a thick wire here. 1024 LEDs', 26, -2, layer='pen'); p.text(166, 360, 'are hungry.', 26, -2, layer='pen'); p.arrow([(262, 302), (290, 290), (290, 258)], layer='pen', w=2.4)

@drawing(680, 450, 60, 'picture')
def block_internet_motor_control(p):
    _box(p, 24, 30, 144, 64, 'app or web', 'dashboard', size=24, sub=20); _box(p, 262, 30, 144, 64, 'IoT cloud', 'MQTT or HTTP', size=24, sub=19); _box(p, 508, 30, 146, 64, '12 V supply', size=24, c='red'); _wire(p, (170, 62), (260, 62), both=True)
    _box(p, 254, 176, 160, 90, 'ESP32', 'Wi-Fi built in', main=5); _wire(p, (334, 96), (334, 172), both=True, t='router', at=(322, 140), anchor='end'); _box(p, 508, 184, 146, 72, 'motor driver', 'L298N', size=23); _wire(p, (430, 220), (506, 220), t='speed', at=(466, 208))
    _wire(p, (580, 96), (580, 180), w=3.4, layer='red', t='12 V', at=(592, 146), tl='red', anchor='start'); _wire(p, (508, 80), (384, 132), (384, 132), (384, 172), layer='red', t='5 V', at=(440, 134), tl='red'); p.ell(582, 330, 34, w=2.8); p.text(582, 340, 'M', 32, 0, 'middle'); p.line(616, 330, 640, 329, w=4); _wire(p, (580, 258), (580, 292), w=3, layer='red'); p.text(582, 390, '12 V motor', 21, 0, 'middle')
    _box(p, 24, 162, 146, 60, 'sensors', 'current, speed', size=24, sub=19); _wire(p, (172, 194), (238, 194)); _box(p, 24, 250, 146, 60, 'push buttons', size=23); _wire(p, (172, 276), (206, 276), (206, 246), (238, 246)); _box(p, 266, 318, 136, 56, 'small screen', size=22); _wire(p, (334, 268), (334, 314))
    p.text(28, 408, 'planned. we have the drawing,', 25, -1, layer='pen'); p.text(40, 436, 'not the machine.', 25, -1, layer='pen')

@drawing(680, 350, 61, 'picture')
def block_quantum_lab(p):
    for i in range(4): y = 62 + i * 40; p.line(34, y, 214, y, w=2)
    p.rect(58, 46, 32, 32, w=2.6); p.text(74, 71, 'H', 24, 0, 'middle', 'pen'); p.rect(58, 126, 32, 32, w=2.6); p.text(74, 151, 'X', 24, 0, 'middle', 'pen'); p.dot(134, 62, 7); p.line(134, 62, 134, 114, w=2.2); p.ell(134, 102, 12, w=2.4); p.line(122, 102, 146, 102, w=2); p.dot(178, 102, 7); p.line(178, 102, 178, 154, w=2.2); p.ell(178, 142, 12, w=2.4); p.line(166, 142, 190, 142, w=2)
    p.text(124, 220, 'you place the gates', 22, -1, 'middle'); _wire(p, (226, 122), (264, 122))
    p.rect(272, 30, 116, 172, w=2.8, step=8); [p.text(330, 58 + i * 26, s, 21, 0, 'middle', 'mid') for i, s in enumerate(('0000', '0001', '0010', '0011', '...', '1111'))]; p.text(330, 226, '4 qubits,', 22, 0, 'middle'); p.text(330, 250, '16 numbers', 22, 0, 'middle'); _wire(p, (396, 122), (434, 122))
    p.line(446, 196, 640, 195, w=2.4); [p.hatch(456 + i * 24, 194 - h, 15, h, 5, -55, layer='blue', w=2) or p.rect(456 + i * 24, 194 - h, 15, h, w=2, over=1) for i, h in enumerate((116, 14, 30, 8, 92, 10, 52, 22))]; p.text(544, 222, 'how likely is', 22, 0, 'middle'); p.text(544, 246, 'each answer?', 22, 0, 'middle')
    p.text(72, 306, 'all of it runs in your browser.', 26, -2, layer='pen'); p.text(88, 336, 'no quantum computer needed.', 26, -2, layer='pen')

@drawing(680, 420, 62, 'picture')
def block_lora_terminal(p):
    _phone(p, 32, 92, 'your phone', 'Hello'); _air(p, 92, 134, 3); p.text(92, 80, 'Bluetooth', 20, -2, 'middle')
    p.rect(146, 44, 268, 218, w=3.2, step=8, over=5); p.text(280, 288, 'the terminal', 23, -1, 'middle')
    _box(p, 214, 112, 118, 78, 'ESP32', main=4, size=26); _box(p, 164, 58, 104, 36, 'small screen', size=17, sub=17); p.line(240, 96, 240, 110, w=2); _box(p, 164, 208, 104, 38, 'keypad', size=20); p.line(240, 192, 240, 206, w=2); _box(p, 290, 208, 106, 38, 'LoRa radio', size=19); p.line(320, 192, 330, 206, w=2)
    for i in range(4): p.ell(300 + i * 26, 76, 6, w=2, layer=('red', 'blue', 'green', 'pen')[i])
    p.line(396, 226, 432, 226, w=2.2); p.line(432, 226, 432, 60, w=2.6); p.line(424, 60, 440, 60, w=2); _air(p, 444, 74, 5); p.text(492, 146, 'by radio,', 21, 0, 'middle'); p.text(490, 170, 'no towers', 21, 0, 'middle')
    p.line(562, 60, 562, 118, w=2.6); p.line(554, 60, 570, 60, w=2); p.rect(548, 118, 92, 144, w=3, step=8); p.rect(560, 132, 68, 40, w=2); p.text(594, 159, 'Hello', 20, 0, 'middle', 'pen'); [p.dot(570 + (i % 4) * 16, 192 + (i // 4) * 16, 4) for i in range(16)]; p.text(594, 288, 'another one', 23, 0, 'middle')
    p.text(118, 348, 'no SIM card, no internet. the message', 25, -1, layer='pen'); p.text(132, 378, 'goes from one box to the other.', 25, -1, layer='pen')
