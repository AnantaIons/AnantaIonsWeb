import AddToQuote from './AddToQuote.jsx';
import ProductArt from './ProductArt.jsx';
import { path } from '../lib/paths.js';

export const priceLabel = (p) => (p.stock === 'out' ? 'Out of stock' : p.priceText ? p.priceText : p.price != null ? `₹${p.price.toLocaleString('en-IN')}` : 'Ask price');

/* A part: its picture, its name, what matters about it, and one button. The
   price shows only when there is one; the page says once that we reply with it. */
export default function ProductCard({ p }) {
  const price = priceLabel(p);
  return (
    <article className="product-card" aria-labelledby={`pc-${p.id}`}>
      <a className="product-card__media" href={path(`/shop/${p.id}/`)} tabIndex={-1} aria-hidden="true">
        <ProductArt id={p.id} />
      </a>
      <div className="product-card__body">
        <h3 className="h-1" id={`pc-${p.id}`}><a href={path(`/shop/${p.id}/`)}>{p.name}</a></h3>
        <p className="product-card__spec">{p.tags.join(', ')}</p>
        {price === 'Ask price' ? null : <p className="product-card__price">{price}</p>}
        <AddToQuote id={p.id} name={p.name} />
      </div>
    </article>
  );
}
