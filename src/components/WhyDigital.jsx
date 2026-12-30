import { useState } from 'react';
import LedBoard from './LedBoard.jsx';
import RgbBoard from './RgbBoard.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { PRICES, SIZES, boardPrice, inr, sizeText } from '../content/pricing.js';
import { ADVANTAGES, QUESTIONS } from '../content/why.js';

/* Reasons to buy, each one shown on a small board of its own. */
export function Advantages() {
  return (
    <ul className="gains">
      {ADVANTAGES.map((a) => (
        <li key={a.id}>
          <span className="gain__board" aria-hidden="true">{a.scene ? <span className="board board--rgb"><LedBoard id={`g-${a.id}`} panels={[4, 1]} items={a.items} colour={a.colour} framed={false} /><RgbBoard panels={[4, 1]} scene={a.scene} /></span> : <LedBoard id={`g-${a.id}`} panels={[4, 1]} items={a.items} colour={a.colour} framed={false} />}</span>
          <h3 className="h-2">{a.title}</h3>
          <p>{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* One line that turns interest into a message. */
export function Ask({ say, label, second = ['Design your board', '#studio'] }) {
  return (
    <div className="btn-row ask">
      <a className="btn btn--primary btn--lg" href={waLink(say)} target="_blank" rel="noopener noreferrer">{label}<span className="visually-hidden"> (opens WhatsApp in a new tab)</span></a>
      <a className="btn btn--line btn--lg" href={second[1]}>{second[0]}</a>
    </div>
  );
}

/* What the visitor already spends on printed signs against one board. Only
   the visitor's own numbers and our price rule go in; the starting numbers are
   an example and the page says so. data-own marks amounts that are the
   visitor's, so check-prices.mjs does not look for them in the price rule. */
const CHOICES = [['mini', 'single'], ['shop', 'single'], ['max', 'single'], ['shop', 'rgb'], ['max', 'rgb']];
export function Payback() {
  const [cost, setCost] = useState(900);
  const [times, setTimes] = useState(12);
  const [pick, setPick] = useState(1);
  const [size, kind] = CHOICES[pick]; const panels = SIZES[size].panels;
  const { price } = boardPrice(panels, kind); const year = Math.max(0, cost) * times;
  const months = year ? Math.ceil(price / (year / 12)) : 0;
  const span = months < 12 ? `${months} ${months === 1 ? 'month' : 'months'}` : `${Math.floor(months / 12)} ${months < 24 ? 'year' : 'years'}${months % 12 ? ` and ${months % 12} ${months % 12 === 1 ? 'month' : 'months'}` : ''}`;
  const name = `${sizeText(panels)}, ${PRICES[kind].name.toLowerCase()}`;
  return (
    <div className="payback">
      <div className="payback__in">
        <label htmlFor="pb-cost">One printed or painted sign costs you <span className="payback__money"><span aria-hidden="true">₹</span><input id="pb-cost" type="number" inputmode="numeric" min="0" step="100" value={cost} onInput={(e) => setCost(+e.currentTarget.value || 0)} /></span></label>
        <label htmlFor="pb-times">You change it <output>{times} {times === 1 ? 'time' : 'times'} a year</output><input id="pb-times" type="range" min="1" max="52" value={times} onInput={(e) => setTimes(+e.currentTarget.value)} /></label>
        <label htmlFor="pb-size">Board you would buy<select id="pb-size" value={pick} onChange={(e) => setPick(+e.currentTarget.value)}>{CHOICES.map(([s, k], i) => <option key={s + k} value={i}>{sizeText(SIZES[s].panels)}, {PRICES[k].name.toLowerCase()}</option>)}</select></label>
      </div>
      <div className="payback__out" aria-live="polite">
        <p>Signs cost you <strong data-own>{inr(year)}</strong> a year.</p>
        <p>One board costs <strong data-board={`${panels.join('x')}|${kind}|0`}>{inr(price)}</strong> once, + GST.</p>
        <p className="payback__end">{months ? <>It pays for itself in <strong>{span}</strong>.</> : 'Enter what a sign costs you.'}</p>
        <a className="btn btn--primary" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ananta Ions, I want a ${name} LED board (${inr(price)} + GST). My shop: `)}>Get this board<span className="visually-hidden"> (opens WhatsApp in a new tab)</span></a>
        <p className="price-note">The first numbers are only an example, so put in your own. Electricity is extra and depends on how long the board runs.</p>
      </div>
    </div>
  );
}

export function Questions() {
  return (
    <div className="asked">
      {QUESTIONS.map(([q, a, link]) => (
        <details key={q}><summary>{q}</summary><p>{a}{link ? <> <a href={path(link[1])}>{link[0]}</a>.</> : null}</p></details>
      ))}
    </div>
  );
}
