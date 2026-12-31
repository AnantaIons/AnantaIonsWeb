import { path } from '../lib/paths.js';
import { diagrams } from '../content/diagrams.js';

/* The technical drawings (scripts/plans.py). One file for each theme; only the
   one that fits is shown, and it loads when it comes into view. With `live`
   small lights run along its wires. */
export function Plan({ name, alt, w = 720, h, className = '', live }) {
  return <>{['dark', 'light'].map((t) => <img key={t} className={`plan only-${t} ${className}`.trim()} src={path(`/plans/${t === 'light' ? 'light/' : ''}${name}.svg${live ? '#live' : ''}`)} alt={alt} width={w} height={h} loading="lazy" decoding="async" />)}</>;
}

/* The block diagram of a project. */
export default function Diagram({ id, live }) {
  const [h, alt] = diagrams[id];
  return <Plan name={id} h={h} alt={alt} live={live} />;
}

/* One story from the notebook: the drawing, what went wrong, what we did. */
export function Story({ s }) {
  return (
    <article className="story">
      <Plan name={s.plan} w={660} h={s.h} alt={s.alt} live />
      <h3 className="d-3">{s.title}</h3>
      <p>{s.text}</p>
      <p className="story__from">{s.from}</p>
    </article>
  );
}
