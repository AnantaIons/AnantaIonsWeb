import { terms } from '../content/owner.js';

/* Warranty, delivery, advance and refund, right below the prices. Shows only
   what the owner has confirmed (content/owner.js), and nothing at all before
   that. */
export default function Terms() {
  if (!terms.length) return null;
  return <dl className="terms" id="terms">{terms.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>;
}
