import { useEffect, useState } from 'react';
import LedBoard from './LedBoard.jsx';
import { BOARDS, USES, lay } from '../content/uses.js';
import { waLink } from '../lib/wa.js';

/* Use cases: choose the kind of place and see what its boards say. A link such
   as #transport opens that one. Everything is visible at once. */
export default function BoardDay() {
  const [who, setWho] = useState(0);
  const k = USES[who]; const panels = BOARDS[k.board];
  useEffect(() => {
    const to = () => { const i = USES.findIndex((u) => `#${u.id}` === window.location.hash); if (i >= 0) { setWho(i); document.getElementById('uses').scrollIntoView(); } };
    to(); window.addEventListener('hashchange', to);
    return () => window.removeEventListener('hashchange', to);
  }, []);
  return (
    <div className="bday">
      <div className="chips" role="group" aria-label="Kind of place">
        {USES.map((x, i) => <button key={x.id} type="button" className="chip-btn" aria-pressed={i === who} onClick={() => setWho(i)}>{x.name}</button>)}
      </div>
      <p className="lede bday__say" aria-live="polite">{k.say}</p>
      <ul className="bday__boards" aria-label={`Boards for ${k.name.toLowerCase()}`}>
        {k.boards.map((m, i) => (
          <li key={i}>
            <LedBoard id={`bd-${i}`} panels={panels} items={lay(m.lines, panels)} framed={false} full />
            <p><strong>{m.title}</strong> {m.at}<span className="visually-hidden">. It says: {m.lines.map((l) => l[0].replace(/ +/g, ' ')).join(', ')}.</span></p>
          </li>
        ))}
      </ul>
      <p className="bday__ask"><a className="btn btn--line" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ananta Ions, I want an LED board for: ${k.name}. The place is `)}>Ask for a board like these<span className="visually-hidden"> on WhatsApp (opens in a new tab)</span></a></p>
    </div>
  );
}
