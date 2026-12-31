import StageRing from './StageRing.jsx';
import ProjectDemo from './ProjectDemo.jsx';
import Diagram from './Plan.jsx';
import { contact } from '../content/site.js';
import { path } from '../lib/paths.js';

/* One project in full: what it is, a demonstration or picture, and the facts.
   `compact` (Displays): one line with a plus sign that opens the rest. */
export default function Case({ p, level = 2, compact }) {
  const H = `h${level}`;
  const nums = p.facts ? <dl className="nums">{p.facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl> : null;
  const plan = <figure className="sheet"><Diagram id={p.id} live /></figure>;
  const snap = p.photo ? (
    <a className="snap" href={contact.instagram.value} target="_blank" rel="noopener noreferrer">
      <img src={path(p.photo[0])} alt={p.photo[1]} width="708" height="576" loading="lazy" /><span>{p.photo[2]}<span className="visually-hidden"> (opens Instagram in a new tab)</span></span>
    </a>
  ) : null;
  const facts = (
    <dl className="case__facts">
      <div><dt>Problem</dt><dd>{p.problem}</dd></div>
      <div><dt>{p.level === 1 ? 'The plan' : 'What we did'}</dt><dd>{p.approach}</dd></div>
      <div><dt>Technology</dt><dd><ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
    </dl>
  );
  if (compact) return (
    <details className={`more case-s case-s--${p.demo}`} data-tone={p.tone} id={p.id}>
      <summary>
        <span className="case-s__t"><H className="h-1">{p.title}</H><span>{p.summary}</span></span>
        <StageRing level={p.level} status={p.status} size={48} />
      </summary>
      <ProjectDemo id={p.demo} />
      {plan}
      {facts}
    </details>
  );
  return (
    <article className="case" data-tone={p.tone} id={p.id} aria-labelledby={`${p.id}-t`}>
      <div className="container">
        <header className="case__head">
          <H className="d-2" id={`${p.id}-t`}>{p.title}</H>
          <StageRing level={p.level} status={p.status} size={84} />
        </header>
        <p className="case__sum">{p.summary}</p>
        {p.demo ? <div className="case__demo"><ProjectDemo id={p.demo} /></div> : null}
        <div className="case__plan">{plan}<div className="case__side">{nums}{snap}</div></div>
        {facts}
      </div>
    </article>
  );
}
