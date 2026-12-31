import { path } from '../lib/paths.js';
import { diagrams } from '../content/diagrams.js';

/* The block diagram of a project. One file for each theme, loaded when it comes into view. */
export default function Diagram({ id, className = '' }) {
  const [h, alt] = diagrams[id];
  return <>{['dark', 'light'].map((t) => <img key={t} className={`plan only-${t} ${className}`.trim()} src={path(`/ink/${t === 'light' ? 'light/' : ''}block-${id}.svg`)} alt={alt} width="680" height={h} loading="lazy" decoding="async" />)}</>;
}
