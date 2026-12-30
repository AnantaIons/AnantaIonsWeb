import { boardPrice, inr, PRICES } from '../content/pricing.js';

/* The only way a page shows the price of a board. The number comes from
   boardPrice(); data-board lets scripts/check-prices.mjs work it out again
   from the finished page and stop the build if anything differs. */
export default function BoardPrice({ panels, kind = 'single', battery = false, className = 'pcard__price', note = true, as: Tag = 'p' }) {
  const p = boardPrice(panels, kind, battery);
  return (
    <>
      <Tag className={className} data-board={`${panels[0]}x${panels[1]}|${kind}|${battery ? 1 : 0}`}>{inr(p.price)}</Tag>
      {note ? <p className="price-note">{p.smallest ? 'Smallest order' : `${p.sqft} sq ft at ${inr(PRICES[kind].price)}`}{battery ? ', plus battery' : ''}, + GST</p> : null}
    </>
  );
}
