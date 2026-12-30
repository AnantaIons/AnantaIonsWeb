import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { solutions } from '../content/solutions.js';
import BoardPrice from './BoardPrice.jsx';
import { PRICES, boardPrice, inr, sizeText } from '../content/pricing.js';


/* What a board can become: each one a complete product, with its real stage. */
export default function Solutions() {
  return (
    <ul className="sols">
      {solutions.map((s) => {
        const size = s.size && sizeText(s.size);
        const type = s.size && `${PRICES[s.kind].name.toLowerCase()}${s.battery ? ', with battery' : ''}`;
        const price = s.size && inr(boardPrice(s.size, s.kind, s.battery).price);
        return (
          <li key={s.id} id={`solution-${s.id}`} className={`sol${s.big ? ' sol--big' : ''}`}>
            <img src={path(s.img)} alt="" width="900" height="562" loading="lazy" />
            <div className="sol__body">
              <p className="sol__stage">{s.stage}</p>
              <h3 className="h-2">{s.title}</h3>
              <p className="sol__text">{s.text}</p>
              <p className="sol__fit">{s.fit}</p>
              <div className="sol__foot">
                {price ? <p><BoardPrice as="strong" className="" note={false} panels={s.size} kind={s.kind} battery={s.battery} /><span>{size}, {type}, + GST</span></p> : <p><span>Quoted for your site</span></p>}
                {s.demo ? <a className="link-more" href={s.demo[0] === '#' ? s.demo : path(s.demo)}>Try the demo<span className="visually-hidden"> of the {s.title}</span></a> : null}
                <a className="link-more" target="_blank" rel="noopener noreferrer"
                  href={waLink(`Hello Ananta Ions, I am interested in the ${s.title}${size ? ` (${size}, ${type}, ${price} + GST)` : ''}. My place: `)}>
                  Ask about this<span className="visually-hidden">, {s.title}, on WhatsApp (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
