/* Every sample message must fit its board, letter by letter. Runs in the build. */
import { USES, BOARDS, lay } from '../src/content/uses.js';
let bad = 0; let n = 0;
const look = (where, lines, kind) => {
  const p = BOARDS[kind]; const cols = p[0] * 32; const rows = p[1] * 16;
  if (!lines) { console.error(`uses: ${where} is empty`); bad += 1; return; }
  lay(lines, p).forEach((i) => {
    n += 1; const w = i.text.length * 6 * i.size - i.size + (i.x || 0);
    if (i.effect !== 'scroll' && w > cols) { console.error(`uses: "${i.text}" is ${w} LEDs wide, ${where} has ${cols}`); bad += 1; }
    if (i.y < 0 || i.y + i.size * 7 > rows) { console.error(`uses: "${i.text}" is too tall for ${where}`); bad += 1; }
  });
};
USES.forEach((u) => u.boards.forEach((b) => look(`${u.id} ${b.title}`, b.lines, u.board)));
if (bad) process.exit(1);
console.log(`uses: ${n} sample lines fit their boards`);
