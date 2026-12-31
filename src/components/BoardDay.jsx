import { useEffect, useState } from 'react';
import LedBoard from './LedBoard.jsx';
import { BOARDS, TIMES, SHOPS, CAMPUS, lay, linesFor } from '../content/uses.js';

/* One board, four messages in a day. Shops, schools and colleges share the
   place; a link to #campus opens it on the school. Everything is visible at
   once: nothing runs by itself. */
const KINDS = [
  ...SHOPS.map((s) => ({ id: s.id, name: s.name, board: 'shop', list: TIMES.map((t) => ({ time: t.time, lines: s.day[t.id] })) })),
  ...CAMPUS.map((c) => { const m = c.moments; const pick = [m[1], m[2], m[4], m[m.length - 1]]; return { id: c.id, name: c.name, board: 'notice', list: pick.map((x) => ({ time: `${x.time}, ${x.title.toLowerCase()}`, lines: linesFor(x, 'notice', 'notice') })) }; }),
];

export default function BoardDay() {
  const [who, setWho] = useState(0);
  const k = KINDS[who];
  useEffect(() => {
    const to = () => { if (window.location.hash === '#campus') setWho(SHOPS.length); };
    to(); window.addEventListener('hashchange', to);
    return () => window.removeEventListener('hashchange', to);
  }, []);
  return (
    <div className="bday">
      <div className="chips" role="group" aria-label="Your kind of place">
        {KINDS.map((x, i) => <button key={x.id} type="button" className="chip-btn" aria-pressed={i === who} onClick={() => setWho(i)}>{x.name}</button>)}
      </div>
      <ul className="bday__boards" aria-label={`A day at a ${k.name.toLowerCase()}`}>
        {k.list.map((m, i) => (
          <li key={i}>
            <LedBoard id={`bd-${i}`} panels={BOARDS[k.board]} items={lay(m.lines, BOARDS[k.board])} framed={false} full />
            <p><span className="visually-hidden">{m.lines.map((l) => l[0].replace(/ +/g, ' ')).join(', ')}. </span>{m.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
