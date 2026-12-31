import BoardPrice from './BoardPrice.jsx';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';
import { waLink } from '../lib/wa.js';
import { solutions } from '../content/solutions.js';
import { PRICES, batterySum, boardPrice, inr, sizeText } from '../content/pricing.js';

/* What a board can become: complete products, each at its real stage. A plain
   grid; on a phone it is a row to swipe. */
export default function Solutions() {
  return (
    <ul className="sols">
      {solutions.map((s) => {
        const size = s.size && sizeText(s.size);
        const type = s.size && `${PRICES[s.kind].name.toLowerCase()}${s.battery ? ', with battery' : ''}`;
        const price = s.size && inr(boardPrice(s.size, s.kind, s.battery).price);
        return (
          <li key={s.id}>
            <span className="sols__pic"><img src={path(s.img)} alt="" width="900" height="562" loading="lazy" /><Drawn /></span>
            <h3 className="h-2">{s.title}</h3>
            <p>{s.text}</p>
            <p className="sols__price">{price ? <><BoardPrice as="strong" className="" note={false} panels={s.size} kind={s.kind} battery={s.battery} /> <span>{size}, {type}, + GST</span></> : <><strong>{s.stage}</strong> <span>quoted for your site</span></>}</p>
            <p className="sols__do">
              {s.demo ? <a className="link-more" href={s.demo[0] === '#' ? s.demo : path(s.demo)}>Try the demo<span className="visually-hidden"> of the {s.title}</span></a> : null}
              <a className="link-more" target="_blank" rel="noopener noreferrer"
                href={waLink(`Hello Ananta Ions, I am interested in the ${s.title}${size ? ` (${size}, ${type}, ${s.battery ? batterySum(s.size, s.kind) : price} + GST)` : ''}. My place: `)}>
                Ask about this<span className="visually-hidden">, {s.title}, on WhatsApp (opens in a new tab)</span>
              </a>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
