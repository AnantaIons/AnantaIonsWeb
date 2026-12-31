# Read by plans.py. One block diagram for every project, from its real code and
# wiring notes. A part or a number that changes in the project changes here.

@plan(720, 430)
def gsm_remote_controller(p):
    p.phone(34, 60, 'Call', 'Your phone'); p.radio(100, 108); p.text(136, 44, 'Call or SMS', 18)
    p.box(176, 66, 148, 84, 'GSM modem', 'SIM900A'); p.mast(300, 66); p.box(446, 56, 180, 104, 'ATtiny85', '8 pins, 8 kB', kind='main', pins=4)
    p.wire((326, 108), (433, 108), both=True); p.text(379, 96, 'serial', 18); p.text(379, 132, '9600 baud', 18)
    for x, a, b, bend in ((417, 'D1', 'Start, 5 s', 486), (536, 'D2', 'On or off', 536), (655, 'D3', 'Stop, 5 s', 586)):
        p.box(x - 53, 224, 106, 64, a, b, size=21, sub=17); p.wire(*([(bend, 162), (bend, 192), (x, 192), (x, 223)] if bend != x else [(x, 162), (x, 223)]))
    p.box(483, 334, 106, 50, 'Relay', size=21); p.wire((536, 290), (536, 333)); p.wire((482, 359), (402, 359)); p.pump(373, 359, t='Pump or light')
    p.box(176, 224, 148, 64, '4 V, 2 A', 'for the modem only', kind='power', size=21, sub=16); p.wire((250, 223), (250, 152), c='red', w=2.8)
    p.note(40, 250, 'Any other', 'number is', 'rejected.', tip=[(110, 232), (142, 232), (142, 136)]); p.note(180, 330, 'Most faults start', 'with a weak supply.', tip=[(192, 312), (192, 292)], size=19)

@plan(720, 410)
def gps_bell_timer(p):
    for x, y in ((78, 40), (168, 30)):
        p.line((x - 32, y), (x + 32, y)); p.fill(p.rr(x - 9, y - 9, 18, 18, 2), 'ink', .16); p.path(p.rr(x - 9, y - 9, 18, 18, 2)); [(p.fill(p.rr(x + s * 25 - 11, y - 7, 22, 14, 1), 'blue', .28), p.path(p.rr(x + s * 25 - 11, y - 7, 22, 14, 1), 'ink', 1.5)) for s in (-1, 1)]
    p.line((82, 56), (104, 122), c='green', w=1.6, dash='4 5'); p.line((162, 46), (128, 122), c='green', w=1.6, dash='4 5')
    p.box(36, 128, 160, 78, 'GPS receiver', 'time and date'); p.box(292, 116, 168, 102, 'ATtiny85', '8 MHz', kind='main', pins=4); p.wire((197, 167), (279, 167)); p.text(238, 155, 'serial', 18)
    p.path(p.rr(536, 28, 162, 76)); p.fill(p.rr(546, 38, 142, 56, 2), 'pen', .12); p.path(p.rr(546, 38, 142, 56, 2), 'line', 1.3); p.text(617, 63, '08:00:00', 21, 'pen', w=500); p.text(617, 85, 'Mon 4 Jan', 17); p.text(617, 128, '16 × 2 screen', 18)
    p.wire((473, 142), (504, 142), (504, 66), (535, 66)); p.text(496, 58, 'two wires', 18, a='end')
    for y, n in ((160, 'Relay 1'), (254, 'Relay 2')): p.box(536, y, 96, 50, n, size=20); p.wire((633, y + 25), (654, y + 25), end=False); p.bell(676, y + 24)
    p.wire((473, 180), (504, 180), (504, 185), (535, 185)); p.wire((473, 204), (488, 204), (488, 279), (535, 279))
    p.box(292, 288, 168, 92, ''); [p.text(306, 316 + i * 24, s, 19, 'ink', 'start') for i, s in enumerate(('08:00', '08:45', '09:30'))]; p.text(414, 328, '15', 30, 'pen', w=500); p.text(414, 354, 'times a day', 16); p.wire((376, 287), (376, 220))
    p.note(48, 274, 'The time comes from', 'satellites. Nobody', 'has to set it.', tip=[(66, 254), (66, 210)])

@plan(720, 480)
def gsm_water_guard(p):
    p.fill('M30 104C58 97 86 111 112 104S166 97 196 104V136H30z', 'blue', .30); p.line((30, 92), (196, 92), w=2.2); p.line((30, 136), (196, 136), w=2.2); p.path('M30 104C58 97 86 111 112 104S166 97 196 104', 'blue', 2); p.text(113, 162, 'Water in the pipe', 18, 'blue')
    p.box(292, 58, 170, 96, 'ATtiny85', 'every pin in use', kind='main', pins=4, sub=17); p.wire((112, 116), (112, 34), (252, 34), (252, 82), (279, 82)); p.dot(112, 118, 5, 'blue'); p.text(124, 60, 'Sensor', 18, a='start'); p.text(244, 60, 'pin 2', 18, a='end')
    p.box(548, 64, 146, 84, 'GSM modem', 'its own SIM card', sub=17); p.mast(672, 64); p.wire((475, 106), (547, 106), both=True); p.wire((621, 149), (621, 196)); p.phone(594, 198, 'SMS')
    p.box(282, 236, 190, 56, 'Pump starter', size=21); p.wire((326, 156), (326, 235), c='green'); p.wire((428, 156), (428, 235), c='red'); p.text(316, 202, 'start', 18, 'green', 'end'); p.text(438, 202, 'stop', 18, 'red', 'start'); p.wire((281, 264), (200, 264)); p.pump(170, 264, t='')
    y = 366; p.text(36, y + 2, 'Water', 18, 'blue', 'start', 500); p.line((112, y - 26), (234, y - 26), (234, y), (690, y), c='blue', w=2.4)
    p.text(36, y + 48, 'Stop', 18, 'red', 'start', 500); p.line((112, y + 46), (470, y + 46), (470, y + 22), (530, y + 22), (530, y + 46), (690, y + 46), c='red', w=2.4); p.text(542, y + 38, 'held for 5 s', 17, 'red', 'start')
    p.text(36, y + 94, 'SMS', 18, 'ink', 'start', 500); p.line((112, y + 92), (690, y + 92), w=1.6); p.fill(p.rr(530, y + 66, 38, 25, 2), 'pen', .25); p.path(p.rr(530, y + 66, 38, 25, 2), 'pen', 1.8); p.line((531, y + 68), (549, y + 82), (567, y + 68), c='pen')
    p.wire((236, y - 13), (468, y - 13), c='pen', w=1.5, both=True); p.line((470, y - 24), (470, y + 20), c='pen', w=1.2, dash='3 4'); p.text(352, y - 22, '20 s without water', 18, 'pen')

@plan(720, 470)
def industrial_iot_p10_monitor(p):
    p.box(30, 42, 162, 68, 'DHT22', 'heat, humidity', sub=17); p.box(30, 140, 162, 68, 'DS3231', 'clock', sub=17); p.box(276, 50, 184, 150, 'ATmega2560', 'reads every 2 s', kind='main', pins=6); p.wire((193, 76), (263, 76)); p.wire((193, 174), (263, 174))
    p.box(544, 54, 146, 76, 'Modem', 'mobile network', sub=17); p.mast(668, 54); p.wire((473, 92), (543, 92), both=True); p.box(500, 224, 100, 52, 'Server', size=21); p.wire((566, 131), (566, 223)); p.text(556, 184, 'every 60 s', 18, a='end'); p.wire((663, 131), (663, 212), both=True); p.phone(636, 214, 'SMS')
    p.board(254, 268, 212, ['28.3 C 62%'], c='#FF6A4A'); p.wire((368, 202), (368, 262)); p.text(360, 346, 'time, then heat and humidity', 17)
    p.box(60, 268, 112, 50, 'Relays', size=21); p.wire((304, 202), (304, 234), (116, 234), (116, 267)); p.wire((82, 319), (82, 352)); p.wire((150, 319), (150, 352))
    p.path(p.ring(82, 380, 26), 'blue', 1.9); [p.path(f'M82 380Q{n1(82 + 15 * math.cos(a - .7))} {n1(380 + 15 * math.sin(a - .7))} {n1(82 + 20 * math.cos(a))} {n1(380 + 20 * math.sin(a))}Q{n1(82 + 14 * math.cos(a + .55))} {n1(380 + 14 * math.sin(a + .55))} 82 380', 'blue', 1.6) for a in (0, 2.094, 4.189)]; p.text(82, 432, 'Fan', 18)
    p.path(p.rr(122, 356, 58, 48), 'red', 1.9); p.line((130, 380), (136, 380), (141, 367), (151, 393), (161, 367), (166, 380), (172, 380), c='red'); p.text(151, 432, 'Heater', 18)
    p.note(270, 392, 'Above 40 °C or 80% humidity:', 'a buzzer, and an SMS.'); p.note(562, 392, 'Six commands', 'by SMS.', tip=[(664, 374), (664, 318)])

@plan(720, 480)
def smart_pump_controller(p):
    p.fill('M36 130C62 124 86 136 112 130S162 124 188 130V214H36z', 'blue', .28); p.line((36, 58), (36, 214), (188, 214), (188, 58), w=2.2); p.path('M36 130C62 124 86 136 112 130S162 124 188 130', 'blue', 2)
    p.box(300, 62, 180, 144, 'ESP32', 'decides', kind='main', pins=6, size=26); p.wire((76, 96), (76, 26), (258, 26), (258, 86), (287, 86)); p.wire((146, 186), (146, 40), (242, 40), (242, 112), (287, 112)); p.dot(76, 98, 5, 'pen'); p.dot(146, 188, 5, 'pen'); p.text(88, 104, 'full', 18, 'pen', 'start'); p.text(136, 194, 'low', 18, 'pen', 'end')
    p.box(36, 264, 152, 54, 'Water sensor', c='blue', size=20); p.wire((189, 291), (250, 291), (250, 180), (287, 180)); p.text(112, 342, 'in the pipe', 17)
    p.box(560, 38, 134, 54, '16 × 2 screen', size=18); p.wire((493, 65), (559, 65)); p.box(560, 142, 134, 58, 'Wi-Fi, MQTT', size=19, c='green'); p.wire((493, 171), (559, 171), both=True); p.wire((627, 201), (627, 238), both=True); p.phone(600, 240, 'App')
    for x, a, b, bend in ((316, 'Relay 1', 'start, 5 s', 346), (412, 'Relay 2', 'stop, 5 s', 412), (508, 'Relay 3', 'motor', 446)):
        p.box(x - 43, 262, 86, 60, a, b, size=19, sub=16, c={316: 'green', 412: 'red'}.get(x)); p.wire(*([(bend, 208), (bend, 234), (x, 234), (x, 261)] if bend != x else [(x, 208), (x, 261)])); p.wire(*([(x, 323), (x, 346), (bend + (x > 412) * 20 - (x < 412) * 20, 346), (bend + (x > 412) * 20 - (x < 412) * 20, 371)] if bend != x else [(x, 323), (x, 371)]))
    p.box(300, 372, 224, 54, 'Starter panel', size=21); p.wire((299, 399), (244, 399)); p.pump(214, 399); p.note(48, 390, 'Dry for 25 s,', 'or running too', 'long: it stops', 'by itself.')

@plan(720, 400)
def p10_display_controller(p):
    p.fill(p.rr(36, 132, 138, 88), 'pen', .12); p.path(p.rr(36, 132, 138, 88), w=2); p.line((105, 220), (105, 238), w=2); p.line((72, 239), (138, 239), w=2.4); p.text(105, 172, 'Exam moved', 18, 'ink', w=500); p.text(105, 196, 'to 10 am', 18, 'ink', w=500); p.text(105, 266, 'Typed once', 18)
    p.box(256, 128, 172, 98, 'Server', 'which board,', 'what and when', kind='main'); p.wire((175, 177), (255, 177)); ys = (52, 142, 232, 322); p.wire((429, 177), (474, 177), end=False, c='green'); p.wire((474, ys[0]), (474, ys[3]), end=False, c='green'); p.text(451, 166, 'Wi-Fi', 15, 'green')
    for y, t in zip(ys, ('Gate', 'Library', 'Hostel', 'Canteen')): p.wire((474, y), (500, y), c='green'); p.board(508, y - 23.5, 188, ['EXAM 10 AM']); p.text(602, y + 50, t, 17)
    p.note(256, 296, 'An urgent notice', 'takes over every', 'board at once.', c='red', tip=[(402, 290), (470, 290)])

@plan(720, 440)
def gsm_sms_notice_board(p):
    p.phone(34, 54, 'SMS', 'Your phone'); p.radio(100, 102); p.box(156, 60, 140, 84, 'SIM800', 'GSM modem'); p.mast(272, 60); p.box(410, 50, 178, 104, 'Arduino Mega', 'checks the number', kind='main', pins=5, size=21, sub=17); p.wire((298, 102), (397, 102), both=True); p.text(347, 90, 'serial', 18)
    for y, t in ((56, 'Copy A'), (112, 'Copy B')): p.box(636, y, 70, 38, t, size=16); p.wire((601, y + 19), (635, y + 19))
    p.text(706, 176, 'saved twice', 17, 'pen', 'end'); p.board(344, 254, 350, ['HOLIDAY ON', 'MONDAY']); p.wire((499, 156), (499, 248)); p.text(510, 212, 'six wires', 18, a='start'); p.text(519, 368, 'Two panels, 64 × 16 LEDs', 18)
    p.box(156, 200, 140, 60, '4 V, 2 A', 'modem', kind='power', size=20, sub=16); p.wire((226, 199), (226, 146), c='red', w=2.8); p.box(156, 292, 140, 60, '5 V, 3 A', 'panels', kind='power', size=20, sub=16); p.wire((297, 322), (338, 322), c='red', w=2.8); p.line((226, 261), (226, 291), w=2, dash='4 4')
    p.note(38, 252, 'Two supplies', 'share one', 'ground.', tip=[(140, 276), (222, 276)])

@plan(720, 310)
def wifi_smart_switch(p):
    p.phone(36, 66, 'On', 'Any browser'); p.radio(102, 114); p.text(134, 62, 'Wi-Fi', 18, 'green'); p.box(206, 68, 180, 92, 'ESP32', 'serves the page', kind='main', pins=5); p.wire((399, 114), (471, 114)); p.text(433, 102, 'one pin', 18); p.box(472, 86, 106, 56, 'Relay', size=21); p.wire((579, 114), (628, 114), c='red', w=2.8, end=False); p.lamp(654, 114)
    p.line((604, 60), (604, 196), c='red', w=1.4, dash='5 5'); p.text(612, 218, '230 V from here on', 18, 'red'); p.note(218, 226, 'No app to install and', 'no cloud to pay for.', tip=[(296, 208), (296, 164)])

@plan(720, 370)
def wifi_led_board(p):
    p.phone(30, 54, 'Hello', 'Type here'); p.radio(96, 102); p.box(162, 56, 152, 92, 'ESP32', '3.3 V signals', kind='main', pins=5); p.wire((327, 102), (397, 102)); p.box(398, 64, 180, 76, 'Level shifter', '3.3 V to 5 V'); p.board(374, 206, 318, ['HELLO'], scale=2); p.wire((488, 141), (488, 200)); p.text(499, 178, 'six wires', 18, a='start')
    p.box(152, 214, 150, 62, '5 V supply', kind='power', size=21); p.wire((303, 245), (367, 245), c='red', w=4.6); p.wire((226, 213), (226, 151), c='red', w=2); p.note(48, 326, 'A thick wire here:', '1024 LEDs draw a lot of current.', tip=[(214, 319), (334, 319), (334, 252)])

@plan(720, 440)
def internet_motor_control(p):
    p.box(30, 36, 150, 64, 'App or web', 'dashboard', size=21, sub=17); p.box(276, 36, 164, 64, 'IoT cloud', 'MQTT or HTTP', size=21, sub=17); p.box(540, 36, 150, 64, '12 V supply', kind='power', size=21); p.wire((181, 68), (275, 68), both=True)
    p.box(270, 180, 176, 94, 'ESP32', 'Wi-Fi built in', kind='main', pins=5); p.wire((330, 101), (330, 178), both=True, c='green'); p.text(320, 146, 'router', 18, 'green', 'end'); p.box(540, 188, 150, 76, 'Motor driver', 'L298N', size=21); p.wire((459, 227), (539, 227)); p.text(498, 215, 'speed', 18)
    p.wire((640, 101), (640, 187), c='red', w=2.8); p.text(650, 150, '12 V', 18, 'red', 'start'); p.wire((590, 101), (590, 134), (400, 134), (400, 178), c='red', w=2); p.text(492, 126, '5 V', 18, 'red'); p.wire((615, 265), (615, 300), c='red', w=2.8); p.path(p.ring(615, 332, 31), w=2); p.text(615, 342, 'M', 28, 'ink', w=500); p.text(615, 390, '12 V motor', 18)
    p.box(30, 172, 152, 62, 'Sensors', 'current, speed', size=21, sub=17); p.wire((183, 203), (257, 203)); p.box(30, 268, 152, 52, 'Push buttons', size=19); p.wire((183, 294), (222, 294), (222, 254), (257, 254)); p.box(288, 336, 140, 50, 'Small screen', size=19); p.wire((358, 276), (358, 335)); p.note(48, 380, 'Planned: drawn,', 'not built yet.')

@plan(720, 330)
def quantum_lab(p):
    for i in range(4): p.line((40, 56 + i * 40), (232, 56 + i * 40), w=1.6)
    for y, t in ((40, 'H'), (120, 'X')): p.fill(p.rr(66, y, 32, 32, 3), 'pen', .2); p.path(p.rr(66, y, 32, 32, 3), 'pen', 1.9); p.text(82, y + 23, t, 20, 'pen', w=500)
    for x, y in ((142, 56), (190, 96)): p.dot(x, y, 5.5); p.line((x, y), (x, y + 52), w=1.8); p.path(p.ring(x, y + 40, 12), w=1.8); p.line((x - 12, y + 40), (x + 12, y + 40), w=1.8)
    p.text(136, 218, 'You place the gates', 18); p.wire((244, 116), (284, 116)); p.box(292, 32, 116, 172, ''); [p.text(350, 58 + i * 26, s, 19, 'ink') for i, s in enumerate(('0000', '0001', '0010', '0011', '...', '1111'))]; p.text(350, 230, '4 qubits, 16 numbers', 17); p.wire((416, 116), (456, 116))
    for i, h in enumerate((132, 16, 34, 10, 104, 12, 58, 26)): x = 470 + i * 28; p.fill(f'M{x} {196 - h}h17v{h}h-17z', 'blue', .75)
    p.line((464, 196), (692, 196), w=1.8); p.text(578, 222, 'How likely each answer is', 18); p.note(52, 288, 'All of it runs in your browser. No quantum computer needed.')

@plan(720, 400)
def lora_terminal(p):
    p.phone(30, 100, 'Hello', 'Your phone'); p.radio(96, 148); p.text(76, 78, 'Bluetooth', 18, 'green'); p.path(p.rr(150, 44, 284, 238, 10), w=2.2); p.text(292, 308, 'Our terminal', 18)
    p.box(232, 122, 120, 72, 'ESP32', kind='main', size=22, pins=4); p.box(172, 62, 120, 36, 'Screen', size=17); p.wire((262, 121), (262, 99), end=False); p.box(172, 220, 104, 40, '16 keys', size=17); p.wire((250, 195), (250, 219), end=False); p.box(308, 220, 104, 40, 'LoRa radio', size=17, c='green'); p.wire((334, 195), (334, 219), end=False)
    p.line((412, 240), (456, 240), (456, 66)); p.line((446, 60), (456, 76), (466, 60)); p.radio(472, 78, 4); p.text(520, 146, 'By radio,', 18, 'green'); p.text(520, 170, 'no towers', 18, 'green')
    p.line((620, 66), (620, 122)); p.line((610, 60), (620, 76), (630, 60)); p.path(p.rr(566, 122, 118, 160, 10), w=2.2); p.path(p.rr(582, 138, 86, 42, 3), 'line', 1.5); p.text(625, 166, 'Hello', 18, 'pen', w=500); [p.dot(592 + (i % 4) * 22, 202 + (i // 4) * 19, 5) for i in range(16)]; p.text(625, 308, 'The other one', 18)
    p.note(162, 352, 'No SIM card and no internet: the message goes', 'from one box to the other, which answers back.')

@plan(720, 300)
def yours(p):
    for x, a, b in ((34, 'What it senses', 'a level, a voice, a card'), (276, 'What it decides', 'when, and how much'), (518, 'What it does', 'switches, shows, tells')): p.box(x, 96, 168, 92, a, b, kind='idea', size=19, sub=14.5)
    p.wire((203, 142), (275, 142), c='mid'); p.wire((445, 142), (517, 142), c='mid')
