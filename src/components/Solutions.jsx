import Reel from './Reel.jsx';
import BoardPrice from './BoardPrice.jsx';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';
import { waLink } from '../lib/wa.js';
import { solutions } from '../content/solutions.js';
import { PRICES, batterySum, boardPrice, inr, sizeText } from '../content/pricing.js';

/* What a board can become: each one a complete product, with its real stage. */
export default function Solutions() {
  return (
    <Reel label="Solutions, a moving row" speed={30} items={solutions} render={(s, copy) => {
      const size = s.size && sizeText(s.size);
      const type = s.size && `${PRICES[s.kind].name.toLowerCase()}${s.battery ? ', with battery' : ''}`;
      const price = s.size && inr(boardPrice(s.size, s.kind, s.battery).price);
      const tab = copy ? -1 : undefined;
      return (
        <article key={s.id} className="sol">
          <span className="sol__pic"><img src={path(s.img)} alt="" width="900" height="562" loading="lazy" draggable="false" /><Drawn /></span>
          <div className="sol__body">
            <h3 className="h-2">{s.title}</h3>
            <p className="sol__text">{s.text}</p>
            <div className="sol__foot">
              <p>{price ? <><BoardPrice as="strong" className="" note={false} panels={s.size} kind={s.kind} battery={s.battery} /><span>{size}, {type}, + GST</span></> : <><strong>{s.stage}</strong><span>Quoted for your site</span></>}</p>
              {s.demo ? <a className="link-more" tabIndex={tab} href={s.demo[0] === '#' ? s.demo : path(s.demo)}>Try the demo<span className="visually-hidden"> of the {s.title}</span></a> : null}
              <a className="link-more" target="_blank" rel="noopener noreferrer" tabIndex={tab}
                href={waLink(`Hello Ananta Ions, I am interested in the ${s.title}${size ? ` (${size}, ${type}, ${s.battery ? batterySum(s.size, s.kind) : price} + GST)` : ''}. My place: `)}>
                Ask about this<span className="visually-hidden">, {s.title}, on WhatsApp (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </article>
      );
    }} />
  );
}
