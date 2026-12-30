import LedBoard from './LedBoard.jsx';
import RgbBoard from './RgbBoard.jsx';
import BoardPrice from './BoardPrice.jsx';
import LedPicker, { useLed } from './LedPicker.jsx';
import { useEffect, useState } from 'react';
import { EARLIER, PRICE_LABEL, SERIES, earlier, SIZES, boardPrice, inr, sizeText } from '../content/pricing.js';
import { waLink } from '../lib/wa.js';

/* Jyoti (single colour) / Rangoli (full colour): one switch, three boards.
   The switch is a pair of radio buttons and CSS, so it works the moment the
   page appears, even if the script is slow or never arrives. */
/* The price this board really had before, until the date in pricing.js passes. */
function Earlier({ kind, size, now }) {
  const [old, setOld] = useState(false);
  useEffect(() => { setOld(Date.now() > Date.parse(`${EARLIER.show}T23:59:59+05:30`)); }, []);
  const e = earlier(kind, size, now);
  return e && !old ? <p className="pcard__was"><strong>{e.less}% less.</strong> Was <s data-was={`${kind}|${size}`}>{inr(e.was)}</s> till {e.till}</p> : null;
}

export default function BoardSeries() {
  const [led, setLed] = useLed();
  return (
    <div className="pick">
      {SERIES.map((x, i) => <input key={x.id} className="pick__radio" type="radio" name="series" id={`series-${x.id}`} defaultChecked={i === 0} />)}
      <div className="pick__switch" role="group" aria-label="Board series">
        {SERIES.map((x) => (
          <label key={x.id} htmlFor={`series-${x.id}`}>{x.name} <span>{x.id === 'jyoti' ? 'Single colour' : 'Full colour'}</span></label>
        ))}
      </div>
      {SERIES.map((se) => (
        <ul className={`pick__grid pick__grid--${se.id}`} key={se.id} aria-label={`${se.name} boards`}>
          {se.models.map((m) => {
            const z = SIZES[m.size];
            const name = `${se.name} ${z.label}`;
            return (
              <li className="pcard" key={m.size}>
                <div className="pcard__art">{se.kind === 'rgb' ? <span className="board board--framed board--rgb"><LedBoard id={`${se.id}-${m.size}`} panels={z.panels} items={m.demo} full framed={false} /><RgbBoard panels={z.panels} scene={m.size} /></span> : <LedBoard id={`${se.id}-${m.size}`} panels={z.panels} items={m.demo} colour={led || 'amber'} />}</div>
                <div className="pcard__body">
                  <p className="pcard__name">{name}</p>
                  <p className="pcard__size">{sizeText(z.panels)}</p>
                  {PRICE_LABEL ? <p className="pcard__tag">{PRICE_LABEL}</p> : null}
                  <BoardPrice panels={z.panels} kind={se.kind} />
                  <Earlier kind={se.kind} size={m.size} now={boardPrice(z.panels, se.kind).price} />
                  <a className="pcard__buy" href={waLink(`Hello Ananta Ions, I want the ${name} LED board (${sizeText(z.panels)}, ${inr(boardPrice(z.panels, se.kind).price)} + GST).${se.kind === 'single' && led ? ` LED colour: ${led}.` : ''}`)} target="_blank" rel="noopener noreferrer">
                    Order<span className="visually-hidden"> {name} on WhatsApp (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
      <div className="pick__led"><LedPicker value={led || 'amber'} onPick={setLed} /></div>
      <p className="pick__fine">Sample messages shown. For battery backup and other sizes, <a href="#studio">design your board</a>.</p>
    </div>
  );
}
