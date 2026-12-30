/* What a digital board does through a day: the pitch on the Displays page.
   Every message here is a sample, and the page says so.

   A board line is [text, size, colour, options]. size 1 to 4 = letters 7, 14,
   21 or 28 LEDs tall. Colours: a amber, w white, g green, r red.
   scripts/check-uses.mjs fails if a line does not fit its board. */

export const BOARDS = {          // panels [across, down]; one panel is 1 x 0.5 ft
  shop: [6, 3], notice: [6, 4], door: [3, 1], gate: [6, 2], small: [4, 2],
};

export const TIMES = [
  { id: 'morning', time: '8:00 am', label: 'Morning' },
  { id: 'noon', time: '1:00 pm', label: 'Afternoon' },
  { id: 'evening', time: '6:30 pm', label: 'Evening' },
  { id: 'night', time: '10:00 pm', label: 'Night' },
];

const run = { run: true };       // a line that scrolls
export const SHOPS = [
  { id: 'sweets', name: 'Sweets and snacks', why: 'Tell the road what is hot right now. The jalebi at eight and the samosa at six each get their own hour.',
    day: {
      morning: [['HOT JALEBI', 3, 'a'], ['WITH POHA', 2, 'w']],
      noon: [['COLD LASSI', 3, 'g'], ['BEAT THE HEAT', 2, 'w']],
      evening: [['SAMOSA', 3, 'r'], ['FRESH AND HOT', 2, 'a']],
      night: [['OPEN TILL 11', 2, 'g'], ['WEDDING ORDERS TAKEN · FRESH SWEETS EVERY MORNING · ', 2, 'a', run]],
    } },
  { id: 'medical', name: 'Medical store', why: 'People look for you when they are worried. Say that you are open and that the doctor is in.',
    day: {
      morning: [['OPEN NOW', 3, 'g'], ['BP CHECK HERE', 2, 'w']],
      noon: [['DOCTOR IN', 3, 'w'], ['1 PM TO 3 PM', 2, 'a']],
      evening: [['BABY CARE', 3, 'a'], ['NEW STOCK IN', 2, 'w']],
      night: [['OPEN 24X7', 3, 'g'], ['RING THE BELL', 2, 'w']],
    } },
  { id: 'clothes', name: 'Clothes and shoes', why: 'Change the offer the minute the stock changes. No new flex, no ladder and no old sale left hanging.',
    day: {
      morning: [['UNIFORMS', 3, 'w'], ['ALL SIZES READY', 2, 'a']],
      noon: [['NEW KURTAS', 3, 'a'], ['CAME IN TODAY', 2, 'w']],
      evening: [['BUY 2', 3, 'r'], ['GET 1 FREE', 2, 'w']],
      night: [['CLOSED', 3, 'r'], ['OPEN 10 AM', 2, 'w']],
    } },
  { id: 'restaurant', name: 'Restaurant', why: 'Breakfast, thali and dinner bring different people. Show each of them the right plate at the right time.',
    day: {
      morning: [['BREAKFAST', 3, 'a'], ['IDLI AND DOSA', 2, 'w']],
      noon: [['THALI', 3, 'g'], ['12 TO 3 PM', 2, 'w']],
      evening: [['CHAAT TIME', 3, 'r'], ['4 TO 7 PM', 2, 'w']],
      night: [['DINNER', 3, 'a'], ['TABLES FREE NOW', 2, 'g']],
    } },
  { id: 'coaching', name: 'Coaching centre', why: 'Parents read it on the way past, and students find the right room without asking anyone.',
    day: {
      morning: [['ADMISSIONS', 3, 'a'], ['CLASS 9 TO 12', 2, 'w']],
      noon: [['FREE DEMO', 3, 'g'], ['TODAY AT 4 PM', 2, 'w']],
      evening: [['BATCH B', 3, 'w'], ['ROOM 3 AT 6:45', 2, 'a']],
      night: [['TEST', 3, 'r'], ['SUNDAY 9 AM', 2, 'w']],
    } },
];

/* School and college: one picture of a corridor (two doors and a notice
   board) and four more boards around the campus. L = lines aligned left, like
   a timetable. */
const L = { left: true };
export const PLACES = [['doorA', 'Classroom door', 'door'], ['doorB', 'Next door', 'door'], ['gate', 'Main gate', 'gate'], ['library', 'Library', 'small'], ['bus', 'Bus bay', 'small'], ['canteen', 'Canteen', 'small']];

export const CAMPUS = [
  { id: 'school', name: 'School', moments: [
    { time: '7:45 am', title: 'Assembly', say: 'The day starts with one message, and nobody has to shout it down the corridor.',
      notice: [['GOOD MORNING', 2, 'a'], ['ASSEMBLY 7:50', 2, 'w'], ['THOUGHT FOR TODAY: ASK ONE GOOD QUESTION · ', 1, 'g', run]],
      doorA: [['10-A ROOM 12', 1, 'a'], ['ASSEMBLY 7:50', 1, 'w']], doorB: [['10-B ROOM 13', 1, 'a'], ['ASSEMBLY 7:50', 1, 'w']],
      gate: [['WELCOME', 2, 'g'], ['GATE CLOSES AT 8:00 AM', 1, 'w']], library: [['OPENS 8:15', 2, 'a'], ['RETURN 2 BOOKS MAX', 1, 'w']],
      bus: [['ALL IN', 2, 'g'], ['BUS 1 2 3 4 5', 1, 'w']], canteen: [['OPENS 10:30', 1, 'a'], ['TODAY: POHA', 1, 'w']] },
    { time: '8:15 am', title: 'Period 1', say: 'Which class, which subject, which room, and until when. New students and substitute teachers find it at a glance.',
      notice: [['PERIOD 1    8:15 TO 9:00', 1, 'a', L], ['10-A  MATHS     ROOM 12', 1, 'w', L], ['10-B  SCIENCE   ROOM 13', 1, 'w', L], ['9-A   HINDI     ROOM 8', 1, 'w', L], ['9-B   GAMES     GROUND', 1, 'g', L]],
      doorA: [['10-A MATHS', 1, 'a'], ['8:15 TO 9:00', 1, 'w']], doorB: [['10-B SCIENCE', 1, 'a'], ['8:15 TO 9:00', 1, 'w']],
      gate: [['CLASSES ON', 2, 'a'], ['VISITORS, PLEASE SEE THE OFFICE', 1, 'w']], library: [['8-C', 2, 'a'], ['LIBRARY PERIOD', 1, 'w']],
      bus: [['NEXT 1:15', 2, 'a'], ['HOME TIME BUSES', 1, 'w']], canteen: [['OPENS 10:30', 1, 'a'], ['TODAY: POHA', 1, 'w']] },
    { time: '9:45 am', title: 'Room change', say: 'A teacher is on leave and one class moves to the lab. Everyone knows before the bell stops ringing.',
      notice: [['ROOM CHANGE', 2, 'r'], ['10-A   GO TO LAB 2', 1, 'w', L], ['9-C    LIBRARY, NOT ROOM 9', 1, 'w', L], ['PERIOD 3    9:45 TO 10:30', 1, 'a', L]],
      doorA: [['10-A SCIENCE', 1, 'a'], ['GO TO LAB 2', 1, 'r']], doorB: [['10-B ENGLISH', 1, 'a'], ['9:45 TO 10:30', 1, 'w']],
      gate: [['CLASSES ON', 2, 'a'], ['FEE COUNTER OPEN 10 AM TO 1 PM', 1, 'w']], library: [['9-C', 2, 'r'], ['COME HERE, PERIOD 3', 1, 'w']],
      bus: [['NEXT 1:15', 2, 'a'], ['HOME TIME BUSES', 1, 'w']], canteen: [['OPENS 10:30', 1, 'a'], ['TODAY: POHA', 1, 'w']] },
    { time: '10:30 am', title: 'Recess', say: 'The boards say when to come back, so the corridor is empty when period 4 begins.',
      notice: [['RECESS', 3, 'g'], ['BACK AT 10:50', 2, 'w'], ['DRINK WATER · PLASTIC GOES IN THE BLUE BIN · ', 1, 'a', run]],
      doorA: [['10-A RECESS', 1, 'g'], ['BACK AT 10:50', 1, 'w']], doorB: [['10-B RECESS', 1, 'g'], ['BACK AT 10:50', 1, 'w']],
      gate: [['GATE CLOSED', 2, 'r'], ['OPENS AT HOME TIME, 1:05 PM', 1, 'w']], library: [['OPEN', 2, 'g'], ['TILL 10:50', 1, 'w']],
      bus: [['NEXT 1:15', 2, 'a'], ['HOME TIME BUSES', 1, 'w']], canteen: [['POHA READY', 2, 'g'], ['PAY AT COUNTER 2', 1, 'w']] },
    { time: '1:05 pm', title: 'Home time', say: 'Bus 4 is late. Parents at the gate and children at the bay read the same thing at the same moment.',
      notice: [['HOME TIME', 3, 'a'], ['BUS 4 LEAVES 1:30', 1, 'r'], ['PARENTS MEETING SATURDAY 9 AM · BRING THE SIGNED DIARY · ', 1, 'w', run]],
      doorA: [['10-A HOMEWORK', 1, 'a'], ['MATHS EX 4.2', 1, 'w']], doorB: [['10-B HOMEWORK', 1, 'a'], ['BIO DIAGRAM 3', 1, 'w']],
      gate: [['DRIVE SLOWLY', 2, 'r'], ['CHILDREN ARE CROSSING', 1, 'w']], library: [['CLOSED', 2, 'r'], ['OPENS 8:15 AM', 1, 'w']],
      bus: [['BUS 4 LATE', 2, 'r'], ['LEAVES 1:30 PM', 1, 'w']], canteen: [['CLOSED', 2, 'r'], ['SEE YOU TOMORROW', 1, 'w']] },
    { time: 'Exam day', title: 'Seating', say: 'Roll numbers, halls and the paper of the day, changed in one go instead of pasted on ten walls.',
      notice: [['MATHS PAPER    9 TO 12', 1, 'a', L], ['ROLL 1 TO 30    ROOM 12', 1, 'w', L], ['ROLL 31 TO 60   ROOM 13', 1, 'w', L], ['ROLL 61 TO 90   LIBRARY', 1, 'w', L], ['NO PHONES. BRING YOUR CARD.', 1, 'r', L]],
      doorA: [['ROLL 1 TO 30', 1, 'a'], ['MATHS 9 TO 12', 1, 'w']], doorB: [['ROLL 31 TO 60', 1, 'a'], ['MATHS 9 TO 12', 1, 'w']],
      gate: [['EXAMS ON', 2, 'r'], ['PLEASE DO NOT USE THE HORN', 1, 'w']], library: [['61 TO 90', 2, 'a'], ['MATHS 9 TO 12', 1, 'w']],
      bus: [['NEXT 12:20', 2, 'a'], ['AFTER THE PAPER', 1, 'w']], canteen: [['OPENS 12:00', 1, 'a'], ['LEMON WATER READY', 1, 'g']] },
    { time: 'Any time', title: 'Urgent', say: 'One message takes over every board. It stays until you clear it, and then the timetable comes back.',
      urgent: true, all: ['HEAVY RAIN', 'SCHOOL CLOSES 12 PM'] },
  ] },
  { id: 'college', name: 'College', moments: [
    { time: '9:00 am', title: 'First lecture', say: 'Every lecture hall and lab on one board, like departures at a station. First-year students stop asking for directions.',
      notice: [['NOW         9:00 TO 9:50', 1, 'a', L], ['LH-1   ECE 5  SIGNALS', 1, 'w', L], ['LH-2   CSE 3  MATHS 3', 1, 'w', L], ['LAB 3  CSE 5  DBMS LAB', 1, 'g', L], ['LH-4   ME 5   HEAT TRANSFER', 1, 'w', L]],
      doorA: [['LH-1 SIGNALS', 1, 'a'], ['ECE 5 TILL 9:50', 1, 'w']], doorB: [['LAB 3 DBMS', 1, 'a'], ['CSE 5 BATCH B2', 1, 'w']],
      gate: [['GOOD MORNING', 2, 'a'], ['SHOW YOUR ID CARD AT THE GATE', 1, 'w']], library: [['OPEN', 2, 'g'], ['42 SEATS FREE', 1, 'w']],
      bus: [['ROUTE 6 IN', 2, 'g'], ['ROUTE 2 IN 10 MIN', 1, 'w']], canteen: [['OPEN', 2, 'g'], ['TEA AND SAMOSA', 1, 'w']] },
    { time: '11:00 am', title: 'Class moved', say: 'The professor is travelling. The class moves to 3 pm, and sixty people hear it before they climb the stairs.',
      notice: [['CLASS MOVED', 2, 'r'], ['ECE 5 CONTROL SYSTEMS', 1, 'w', L], ['TODAY 3 PM IN LH-2', 1, 'a', L], ['LH-1 IS FREE TILL 12', 1, 'g', L]],
      doorA: [['LH-1 FREE NOW', 1, 'g'], ['ECE 5 AT 3 PM', 1, 'r']], doorB: [['LAB 3 DSA', 1, 'a'], ['CSE 3 BATCH A1', 1, 'w']],
      gate: [['OPEN DAY SATURDAY', 1, 'a'], ['REGISTER AT THE FRONT OFFICE', 1, 'w']], library: [['OPEN', 2, 'g'], ['18 SEATS FREE', 1, 'w']],
      bus: [['NEXT 1:00', 2, 'a'], ['CITY AND STATION', 1, 'w']], canteen: [['LUNCH 12:30', 1, 'a'], ['RAJMA CHAWAL', 1, 'w']] },
    { time: '12:40 pm', title: 'Notices', say: 'Last dates are missed because the paper is under six other papers. A lit board is read twice a day.',
      notice: [['EXAM FORMS', 2, 'r'], ['LAST DATE FRIDAY', 2, 'w'], ['SCHOLARSHIP PAPERS AT WINDOW 3 · LIBRARY FINES CLOSE THURSDAY · ', 1, 'a', run]],
      doorA: [['LH-1 LUNCH', 1, 'g'], ['NEXT 1:30 VLSI', 1, 'w']], doorB: [['LAB 3 LUNCH', 1, 'g'], ['NEXT 1:30 OS LAB', 1, 'w']],
      gate: [['EXAM FORMS', 2, 'r'], ['LAST DATE FRIDAY, WINDOW 1', 1, 'w']], library: [['OPEN', 2, 'g'], ['CLOSES 8 PM', 1, 'w']],
      bus: [['NEXT 1:00', 2, 'a'], ['CITY AND STATION', 1, 'w']], canteen: [['THALI READY', 1, 'g'], ['TOKEN 41 TO 60', 1, 'a']] },
    { time: '2:00 pm', title: 'Placement drive', say: 'Visitors are welcomed by name, and each round has its own room on the board.',
      notice: [['PLACEMENT DRIVE', 2, 'a'], ['TEST       LAB 1 AND LAB 2', 1, 'w', L], ['INTERVIEW  ROOM 104', 1, 'w', L], ['RESULTS    SEMINAR HALL 5 PM', 1, 'g', L]],
      doorA: [['LH-1 VLSI', 1, 'a'], ['ECE 7 TILL 2:20', 1, 'w']], doorB: [['LAB 3 OS LAB', 1, 'a'], ['CSE 5 BATCH B1', 1, 'w']],
      gate: [['WELCOME', 2, 'g'], ['PLACEMENT TEAMS: BLOCK A, FLOOR 1', 1, 'w', run]], library: [['OPEN', 2, 'g'], ['6 SEATS FREE', 1, 'r']],
      bus: [['NEXT 4:15', 2, 'a'], ['ALL ROUTES', 1, 'w']], canteen: [['OPEN', 2, 'g'], ['COLD COFFEE', 1, 'w']] },
    { time: 'Exam day', title: 'Seating', say: 'Hall and roll number for every branch. No crowd in front of one sheet of paper.',
      notice: [['SEMESTER EXAM  10 TO 1', 1, 'a', L], ['ECE  1 TO 60    HALL A', 1, 'w', L], ['CSE  1 TO 60    HALL B', 1, 'w', L], ['ME   1 TO 45    HALL C', 1, 'w', L], ['ENTRY CLOSES AT 10:15', 1, 'r', L]],
      doorA: [['HALL A   ECE', 1, 'a'], ['ROLL 1 TO 60', 1, 'w']], doorB: [['HALL B   CSE', 1, 'a'], ['ROLL 1 TO 60', 1, 'w']],
      gate: [['EXAMS ON', 2, 'r'], ['ENTRY WITH ADMIT CARD ONLY', 1, 'w']], library: [['SILENCE', 2, 'r'], ['EXAMS TILL 1 PM', 1, 'w']],
      bus: [['NEXT 1:20', 2, 'a'], ['AFTER THE EXAM', 1, 'w']], canteen: [['OPENS 12:45', 1, 'a'], ['TEA AND POHA', 1, 'w']] },
    { time: '5:30 pm', title: 'Evening', say: 'After class the same boards sell the event, call the bus and tell the hostel what is for dinner.',
      notice: [['TECH FEST', 3, 'a'], ['FRIDAY 5 PM', 2, 'w'], ['ROBOTS · CODE · MUSIC · OPEN TO ALL BRANCHES · ', 1, 'g', run]],
      doorA: [['LH-1 CLUB', 1, 'g'], ['ROBOTICS 6 PM', 1, 'w']], doorB: [['LAB 3 CLOSED', 1, 'r'], ['OPENS 9 AM', 1, 'w']],
      gate: [['TECH FEST', 2, 'a'], ['FRIDAY 5 PM, MAIN GROUND', 1, 'w']], library: [['OPEN', 2, 'g'], ['CLOSES 8 PM', 1, 'w']],
      bus: [['LAST BUS', 2, 'r'], ['LEAVES 6:15 PM', 1, 'w']], canteen: [['MESS 7:30', 2, 'a'], ['PANEER AND ROTI', 1, 'w']] },
    { time: 'Any time', title: 'Urgent', say: 'One message takes over every board. It stays until you clear it, and then the timetable comes back.',
      urgent: true, all: ['LEAVE NOW', 'USE THE NEAREST EXIT'] },
  ] },
];

/* Painted or flex sign against a digital board, told straight: where the plain
   sign wins, it says so. */
export const COMPARE = [
  ['A new message', 'New design, new print, someone on a ladder', 'Typed on a phone, up in a minute'],
  ['Messages in a day', 'One', 'As many as you like, each at its own hour'],
  ['Old offers', 'Stay up until they are replaced', 'Gone when you change them'],
  ['After dark', 'Needs its own light', 'Lights itself, and dims so it is easy to read'],
  ['Languages', 'Whatever was printed', 'Hindi and English, in turn'],
  ['Electricity', 'Only for the light', 'Needs a plug point. Battery backup is an option'],
  ['Cost', 'Less at first, then again for every change', 'More at first, then nothing to change the words'],
];

/* Lines to LedBoard items: centred as a block, evenly spaced. */
export function lay(lines, panels) {
  const rows = panels[1] * 16; const tall = lines.reduce((n, l) => n + l[1] * 7, 0);
  let gap = Math.floor((rows - tall) / (lines.length + 1)); if (!gap && lines.length > 1) gap = Math.floor((rows - tall) / (lines.length - 1));   // tight boards: use the edges
  let y = Math.floor((rows - tall - gap * (lines.length - 1)) / 2);
  return lines.map(([text, size, colour, o = {}]) => {
    const it = { text, size, y, colour, ...(o.run ? { effect: 'scroll', speed: 30 } : {}), ...(o.left ? { x: panels[0] * 32 >= 192 ? 8 : 2 } : {}) };
    y += size * 7 + gap; return it;
  });
}

/* Free text on any board: the largest letters that fit when the words are
   wrapped; if even the smallest do not fit, it scrolls. */
export function wrap(text, panels, colour = 'a', most = 3) {
  const cols = panels[0] * 32 - 4; const rows = panels[1] * 16; const words = text.split(' ');
  for (let s = most; s >= 1; s -= 1) {
    const max = Math.floor((cols + s) / (6 * s)); const lines = [''];
    words.forEach((w) => { const l = lines[lines.length - 1]; if (!l) lines[lines.length - 1] = w; else if (`${l} ${w}`.length <= max) lines[lines.length - 1] = `${l} ${w}`; else lines.push(w); });
    if (lines.every((l) => l.length <= max) && lines.length * 7 * s + (lines.length - 1) * (s + 1) <= rows - 2) return lines.map((l) => [l, s, colour]);
  }
  return [[`${text} · `, 2, colour, { run: true }]];
}

/* An urgent message, set as large as each board allows. */
const fit = (text, panels, most) => { let s = most; while (s > 1 && text.length * 6 * s - s > panels[0] * 32 - 2) s -= 1; return s; };
export function linesFor(m, place, kind) {
  if (!m.urgent) return m[place];
  const p = BOARDS[kind]; const [a, b] = m.all; const s1 = fit(a, p, p[1] > 3 ? 3 : p[1] > 1 ? 2 : 1); const s2 = fit(b, p, p[1] > 3 ? 2 : 1);
  const two = b.length * 6 * s2 - s2 <= p[0] * 32;
  return [[a, s1, 'r'], two ? [b, s2, 'w'] : [`${b} · `, s2, 'w', { run: true }]];
}
