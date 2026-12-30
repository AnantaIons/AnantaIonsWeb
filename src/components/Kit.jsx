import { useState } from 'react';
import Icon from './Icon.jsx';
import { path } from '../lib/paths.js';
import { addToBasket } from '../lib/basket.js';
import { productById } from '../content/catalogue.js';

/* A complete parts list that can be added to the quote list in one tap. */
export default function Kit({ k }) {
  const [added, setAdded] = useState(false);
  const addAll = () => {
    k.items.forEach(([id, qty]) => addToBasket(id, qty));
    setAdded(true);
    window.dispatchEvent(new CustomEvent('ai-basket-open'));
    window.setTimeout(() => setAdded(false), 2500);
  };
  return (
    <article className="kit card corner" aria-labelledby={`kit-${k.id}`}>
      <span className="badge badge--ok">Tested build</span>
      <h3 className="h-2" id={`kit-${k.id}`}>{k.title}</h3>
      <p>{k.body}</p>
      <ol className="kit__bom">
        {k.items.map(([id, qty]) => (
          <li key={id}>
            <a href={path(`/shop/${id}/`)}>{productById[id].name}</a>
            <span className="kit__qty">× {qty}</span>
          </li>
        ))}
      </ol>
      <p className="kit__help"><Icon name="wrench" size={16} /> {k.help}</p>
      <button type="button" className="btn btn--primary card__foot" onClick={addAll}>
        <Icon name={added ? 'check' : 'plus'} size={16} /> {added ? 'Kit added' : 'Add whole kit to quote'}
        <span className="visually-hidden">, {k.title}</span>
      </button>
    </article>
  );
}
