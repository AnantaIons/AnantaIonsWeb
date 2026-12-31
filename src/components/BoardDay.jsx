import { useEffect, useState } from 'react';
import BoardPrice from './BoardPrice.jsx';
import LedBoard from './LedBoard.jsx';
import { BOARDS, USES, lay } from '../content/uses.js';
import { solutions } from '../content/solutions.js';
import { PRICES, sizeText } from '../content/pricing.js';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';

/* All uses in one collection (owner, 31 Dec 2026: "not scattered"): the kinds
   of place at the side, and one wall with the boards of the chosen one. A
   product that does more than a ready board hangs in the collection it belongs
   to. A link such as #transport opens that collection. */
function More({ s }) {
  return (
    <div className="wall__more">
      <img src={path(s.img)} alt="" width="900" height="562" loading="lazy" />
      <div>
        <h4>{s.title}</h4>
        <p>{s.text}</p>
        {s.size ? <p><BoardPrice as="strong" className="" note={false} panels={s.size} kind={s.kind} battery={s.battery} /> <span>{sizeText(s.size)}, {PRICES[s.kind].name.toLowerCase()}, with battery, + GST</span></p> : <p><strong>{s.stage}</strong></p>}
        {s.demo ? <a className="link-more" href={s.demo[0] === '#' ? s.demo : path(s.demo)}>Try the demo<span className="visually-hidden"> of the {s.title}</span></a> : null}
      </div>
    </div>
  );
}

export default function BoardDay() {
  const [who, setWho] = useState(0);
  useEffect(() => {
    const to = () => { const h = window.location.hash.replace('#campus', '#education'); const i = USES.findIndex((u) => `#${u.id}` === h); if (i >= 0) { setWho(i); document.getElementById('uses').scrollIntoView(); } };
    to(); window.addEventListener('hashchange', to);
    return () => window.removeEventListener('hashchange', to);
  }, []);
  return (
    <div className="wall">
      <div className="wall__list" role="group" aria-label="Kind of place">
        {USES.map((x, i) => <button key={x.id} type="button" aria-pressed={i === who} onClick={() => setWho(i)}>{x.name}</button>)}
      </div>
      {USES.map((k, n) => {
        const s = solutions.find((x) => x.use === k.id);
        return (
          <div key={k.id} className="wall__in" hidden={n !== who}>
            <h3 className="visually-hidden">{k.name}</h3>
            <p className="wall__say">{k.say}</p>
            {n === who ? (
              <ul className="wall__boards">
                {k.boards.map((m, i) => (
                  <li key={i}>
                    <LedBoard id={`bd-${i}`} panels={BOARDS[k.board]} items={lay(m.lines, BOARDS[k.board])} framed={false} full />
                    <p><strong>{m.title}</strong> {m.at}<span className="visually-hidden">. It says: {m.lines.map((l) => l[0].replace(/ +/g, ' ')).join(', ')}.</span></p>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="wall__foot">
              {s ? <More s={s} /> : null}
              <a className="btn btn--line" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ananta Ions, I want an LED board for: ${k.name}${s ? `, or the ${s.title}` : ''}. My place: `)}>Ask for this<span className="visually-hidden"> on WhatsApp: {k.name} (opens in a new tab)</span></a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
