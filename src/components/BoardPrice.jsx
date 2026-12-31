import { boardPrice, inr, withBattery } from '../content/pricing.js';

/* The only way a page shows the price of a board: one price, the one we ask.
   It comes from pricing.js; data-board and data-battery let
   scripts/check-prices.mjs work it out again from the finished page and stop
   the build if anything differs. No earlier, crossed-out or "less than" prices
   (owner, 31 Dec 2026). */
export default function BoardPrice({ panels, kind = 'single', battery = false, className = 'pcard__price', note = true, as: Tag = 'p' }) {
  const p = boardPrice(panels, kind, battery);
  const key = `${panels[0]}x${panels[1]}|${kind}`;
  const sum = battery ? withBattery(panels, kind) : null;
  return (
    <>
      <Tag className={className}><span data-board={`${key}|${battery ? 1 : 0}`}>{inr(p.price)}</span></Tag>
      {sum ? (
        <span className="sum">
          <span>Board <b data-board={`${key}|0`}>{inr(sum.board)}</b></span>
          <span>+ battery <b data-battery={key}>{inr(sum.battery)}</b></span>
          <span>= <b>{inr(sum.total)}</b></span>
        </span>
      ) : null}
      {note ? <p className="price-note">{p.smallest ? 'Smallest order' : `${inr(p.perSqft)} per sq ft`}{battery ? ' with battery' : ''}, + GST</p> : null}
    </>
  );
}
