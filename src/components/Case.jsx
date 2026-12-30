import StageRing from './StageRing.jsx';
import ProjectDemo from './ProjectDemo.jsx';
import { path } from '../lib/paths.js';

/* One project in full: what it is, a demonstration or picture, and the facts. */
export default function Case({ p, level = 2 }) {
  const H = `h${level}`;
  return (
    <article className="case" id={p.id} aria-labelledby={`${p.id}-t`}>
      <div className="container">
        <header className="case__head">
          <H className="d-2" id={`${p.id}-t`}>{p.title}</H>
          <StageRing level={p.level} status={p.status} size={84} />
        </header>
        <p className="case__sum">{p.summary}</p>
        <div className="case__demo">
          {p.demo ? <ProjectDemo id={p.demo} /> : (
            <figure className="case__shot">
              <img src={path(p.img)} alt={p.alt} width="1500" height="1000" loading="lazy" />
              {p.href || p.note ? <figcaption>{p.href ? <a className="link-more" href={p.href} target="_blank" rel="noopener">Visit the website<span className="visually-hidden"> (opens in a new tab)</span></a> : p.note}</figcaption> : null}
            </figure>
          )}
        </div>
        <dl className="case__facts">
          <div><dt>Problem</dt><dd>{p.problem}</dd></div>
          <div><dt>What we did</dt><dd>{p.approach}</dd></div>
          <div><dt>Technology</dt><dd><ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
        </dl>
      </div>
    </article>
  );
}
