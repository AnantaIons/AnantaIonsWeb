/* Where a digital board goes to work: the use cases on the LED Boards page
   (owner, 31 Dec 2026: education, transport, restaurants). Every message is a
   sample. `at` is where the board hangs.

   A board line is [text, size, colour, options]. size 1 to 4 = letters 7, 14,
   21 or 28 LEDs tall. Colours: a amber, w white, g green, r red.
   scripts/check-uses.mjs fails if a line does not fit its board. */

export const BOARDS = { wide: [6, 3], notice: [6, 4] };          // panels [across, down]; one panel is 1 x 0.5 ft

const run = { run: true };       // a line that scrolls
const L = { left: true };        // lines aligned left, like a timetable
export const USES = [
  { id: 'education', name: 'Educational institutions', board: 'notice', say: 'Classes, exams and buses change. The board changes with them, and nobody walks the corridor with a notice.', boards: [
    { title: 'School', at: 'Which class, which room, until when', lines: [['PERIOD 1    8:15 TO 9:00', 1, 'a', L], ['10-A  MATHS     ROOM 12', 1, 'w', L], ['10-B  SCIENCE   ROOM 13', 1, 'w', L], ['9-A   HINDI     ROOM 8', 1, 'w', L], ['9-B   GAMES     GROUND', 1, 'g', L]] },
    { title: 'College', at: 'Every lecture hall and lab on one board', lines: [['NOW         9:00 TO 9:50', 1, 'a', L], ['LH-1   ECE 5  SIGNALS', 1, 'w', L], ['LH-2   CSE 3  MATHS 3', 1, 'w', L], ['LAB 3  CSE 5  DBMS LAB', 1, 'g', L], ['LH-4   ME 5   MOVED TO 3 PM', 1, 'r', L]] },
    { title: 'Coaching', at: 'Read by parents from the road', lines: [['ADMISSIONS', 3, 'a'], ['CLASS 9 TO 12', 2, 'w'], ['FREE DEMO CLASS TODAY AT 4 PM · ', 1, 'g', run]] },
    { title: 'Exam day', at: 'Seating without a crowd at one sheet of paper', lines: [['MATHS PAPER    9 TO 12', 1, 'a', L], ['ROLL 1 TO 30    ROOM 12', 1, 'w', L], ['ROLL 31 TO 60   ROOM 13', 1, 'w', L], ['ROLL 61 TO 90   LIBRARY', 1, 'w', L], ['NO PHONES. BRING YOUR CARD.', 1, 'r', L]] },
  ] },
  { id: 'transport', name: 'Transportation', board: 'notice', say: 'People on the move read one thing: which one, where and when. They have to see it from far away, and at night.', boards: [
    { title: 'Bus stand', at: 'Departures over the ticket window', lines: [['TIME   TO         PLATFORM', 1, 'a', L], ['10:15  KOTA       2', 1, 'w', L], ['10:30  UDAIPUR    5', 1, 'w', L], ['10:40  AJMER      1', 1, 'g', L], ['11:00  DELHI      LATE 20 MIN', 1, 'r', L]] },
    { title: 'Bus', at: 'Route number on the front', lines: [['24 AIRPORT', 3, 'a'], ['VIA CITY CENTRE', 2, 'w']] },
    { title: 'Parking', at: 'Free places at the entry', lines: [['PARKING', 3, 'g'], ['38 PLACES FREE', 2, 'w'], ['TWO WHEELERS: TURN LEFT', 1, 'a']] },
    { title: 'Road', at: 'A warning before the work site', lines: [['GO SLOW', 4, 'r'], ['ROAD WORK 200 M', 2, 'a']] },
  ] },
  { id: 'restaurant', name: 'Restaurants', board: 'wide', say: 'Breakfast, thali and dinner bring different people. Show each of them the right plate at the right time.', boards: [
    { title: 'Morning', at: 'Over the door', lines: [['BREAKFAST', 3, 'a'], ['IDLI AND DOSA', 2, 'w']] },
    { title: 'Lunch', at: 'Over the door', lines: [['THALI', 3, 'g'], ['12 TO 3 PM', 2, 'w']] },
    { title: 'Order ready', at: 'Over the counter', lines: [['TOKEN 27', 3, 'g'], ['PLEASE COLLECT', 2, 'w']] },
    { title: 'Evening', at: 'On the highway side', lines: [['DINNER', 3, 'a'], ['TABLES FREE NOW · FAMILY ROOM · PARKING BEHIND · ', 2, 'g', run]] },
  ] },
  { id: 'shops', name: 'Shops', board: 'wide', say: 'Change the offer the minute the stock changes. No new flex, no ladder and no old sale left hanging.', boards: [
    { title: 'Sweet shop', at: 'Over the shutter', lines: [['HOT JALEBI', 3, 'a'], ['WITH POHA', 2, 'w']] },
    { title: 'Clothes', at: 'Over the window', lines: [['BUY 2', 3, 'r'], ['GET 1 FREE', 2, 'w']] },
    { title: 'Jeweller', at: 'Beside the door', lines: [['GOLD RATE', 3, 'a'], ['ASK FOR TODAY', 2, 'w']] },
    { title: 'After hours', at: 'Any shop', lines: [['CLOSED', 3, 'r'], ['OPEN 10 AM', 2, 'w']] },
  ] },
  { id: 'health', name: 'Clinics and pharmacies', board: 'wide', say: 'People look for you when they are worried. Say that you are open and that the doctor is in.', boards: [
    { title: 'Pharmacy', at: 'On the main road', lines: [['OPEN 24X7', 3, 'g'], ['RING THE BELL', 2, 'w']] },
    { title: 'Doctor', at: 'At the entrance', lines: [['DOCTOR IN', 3, 'w'], ['1 PM TO 3 PM', 2, 'a']] },
    { title: 'Waiting room', at: 'Inside', lines: [['TOKEN 14', 3, 'a'], ['ROOM 2', 2, 'w']] },
    { title: 'Emergency', at: 'Over the ramp', lines: [['EMERGENCY', 3, 'r'], ['ENTRY ON LEFT', 2, 'w']] },
  ] },
  { id: 'public', name: 'Public places', board: 'notice', say: 'One notice for everybody who walks past, readable in the dark and in a language they speak.', boards: [
    { title: 'Village', at: 'Water, health camp and meetings', lines: [['WATER SUPPLY', 2, 'a'], ['6 TO 8 PM TODAY', 2, 'w'], ['HEALTH CAMP SUNDAY 9 AM · SCHOOL HALL · ', 1, 'g', run]] },
    { title: 'Temple', at: 'Timings at the gate', lines: [['AARTI 7 PM', 3, 'a'], ['SHOES: GATE 2', 2, 'w']] },
    { title: 'Library', at: 'Hours and free seats', lines: [['OPEN', 3, 'g'], ['42 SEATS FREE', 2, 'w'], ['CLOSES 8 PM', 1, 'a']] },
    { title: 'Office', at: 'Queues that need no shouting', lines: [['TOKEN 27', 3, 'g'], ['GO TO WINDOW 3', 2, 'w']] },
  ] },
  { id: 'factory', name: 'Factories', board: 'notice', say: 'Target, shift and safety over the whole floor. Everybody works from the same number.', boards: [
    { title: 'Production', at: 'Made against target', lines: [['LINE 2', 3, 'a'], ['312 OF 480 MADE', 2, 'w']] },
    { title: 'Climate', at: 'Heat and humidity', lines: [['31 C  58 %', 3, 'g'], ['FAN 3 RUNNING', 2, 'w']] },
    { title: 'Shift', at: 'Over the entrance', lines: [['SHIFT B', 3, 'a'], ['STARTS 2:00 PM', 2, 'w']] },
    { title: 'Safety', at: 'Where the danger is', lines: [['HELMET ON', 3, 'r'], ['FORKLIFTS CROSS', 2, 'w']] },
  ] },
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
