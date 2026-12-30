import { useEffect, useState } from 'react';
import { LED_COLOURS } from './LedBoard.jsx';

/* LED colour for the single-colour boards. One choice for the whole page: pick
   red in any place and every single-colour board on the page turns red. Until
   someone picks, each board keeps the colour it was drawn in. */
let current = null;
const hear = new Set();
export function useLed() {
  const [led, set] = useState(current);
  useEffect(() => { hear.add(set); set(current); return () => hear.delete(set); }, []);
  return [led, (v) => { current = v; hear.forEach((f) => f(v)); }];
}

/* `full` adds "Full colour" as the first choice. */
export default function LedPicker({ value, onPick, full = false, label = 'LED colour' }) {
  const list = [...(full ? [['full', 'Full colour']] : []), ...Object.entries(LED_COLOURS).map(([k, c]) => [k, c.label])];
  return (
    <div className="ledpick" role="group" aria-label={label}>
      <span className="ledpick__label" aria-hidden="true">{label}</span>
      {list.map(([k, name]) => (
        <button key={k} type="button" aria-pressed={value === k} onClick={() => onPick(k)}>
          <i className={k === 'full' ? 'is-full' : undefined} style={k === 'full' ? undefined : { background: LED_COLOURS[k].on, boxShadow: `0 0 9px rgba(${LED_COLOURS[k].glow}, .8)` }} />{name}
        </button>
      ))}
    </div>
  );
}
