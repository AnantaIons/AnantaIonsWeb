import { useEffect, useState } from 'react';
import { boardPrice, earlier, EARLIER, inr, withBattery } from '../content/pricing.js';

/* The only way a page shows the price of a board: the price this site really
   asked before, crossed out, and the price now. Both numbers come from
   pricing.js; data-board and data-was let scripts/check-prices.mjs work them
   out again from the finished page and stop the build if anything differs.
   The old price goes away by itself after EARLIER.show. */
export const OLD_NOTE = `Crossed-out prices are what this site asked from ${EARLIER.from} to ${EARLIER.till}.`;
export default function BoardPrice({ panels, kind = 'single', battery = false, className = 'pcard__price', note = true, as: Tag = 'p' }) {
  const p = boardPrice(panels, kind, battery);
  const key = `${panels[0]}x${panels[1]}|${kind}`;
  const [over, setOver] = useState(false);
  useEffect(() => { setOver(Date.now() > Date.parse(`${EARLIER.show}T23:59:59+05:30`)); }, []);
  const e = battery || over ? null : earlier(panels, kind, p.price);
  const sum = battery ? withBattery(panels, kind) : null;
  return (
    <>
      <Tag className={className}>
        {e ? <><span className="visually-hidden">Earlier price </span><s data-was={key}>{inr(e.was)}</s><span className="visually-hidden">, now </span></> : null}
        <span data-board={`${key}|${battery ? 1 : 0}`}>{inr(p.price)}</span>
      </Tag>
      {sum ? (
        <span className="sum">
          <span>Board <b data-board={`${key}|0`}>{inr(sum.board)}</b></span>
          <span>+ battery <b data-battery={key}>{inr(sum.battery)}</b></span>
          <span>= <b>{inr(sum.total)}</b></span>
        </span>
      ) : null}
      {note ? <p className="price-note">{p.smallest ? 'Smallest order' : `${inr(p.perSqft)} per sq ft`}{battery ? ' with battery' : ''}, + GST</p> : null}
      {note && e ? <p className="pcard__was"><strong>{e.less}% less</strong> than till {EARLIER.till}</p> : null}
    </>
  );
}
