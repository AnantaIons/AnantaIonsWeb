import Button from './Button.jsx';
import Ions from './Ions.jsx';
import Say from './Say.jsx';
import { path } from '../lib/paths.js';

/* Small layout pieces shared by every page. */

export function Section({ soft, dark, gold, copper, tight, id, labelledBy, children, className = '' }) {
  const cls = ['section', soft && 'section--soft', gold && 'section--soft', copper && 'section--soft', dark && 'dark', tight && 'section--tight', className]
    .filter(Boolean).join(' ');
  return (
    <section className={cls} id={id} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}

/* After a dark part in the light theme: the colour of the page fades up into
   daylight, so no picture ends at an edge. */
export const Melt = ({ into }) => <div className={`melt${into ? ' melt--into' : ''}`} aria-hidden="true" />;

export function SectionHead({ title, id, lede, children }) {
  return (
    <div className="section-head">
      <div>
        <Say className="h-1" id={id}>{title}</Say>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
      {children}
    </div>
  );
}

/* Page opening. `big` is the picture of the company, one object in a dark room
   (scripts/world-3d/works.py), and `learn` the desk of the Learn page; without
   either it is a quiet opening with words only. `name` is for a page that
   belongs to no company: the header already shows a company's name. */

export function PageHero({ name, title, lede, learn, big, alt = '', children }) {
  return (
    <section className={`phero${learn || big ? ' phero--img night' : ''}${big ? ' phero--big' : ''}`} aria-labelledby="page-title">
      {big ? <picture><source media="(max-width: 899px)" srcSet={path(`/world/work-${big}-tall.webp`)} /><img className="phero__img" src={path(`/world/work-${big}.webp`)} alt={alt} width="2080" height="1170" fetchpriority="high" /></picture> : null}
      {big || learn ? <Ions /> : null}
      {learn ? <img className="phero__img" src={path('/world/s_learn.webp')} alt={alt} width="1400" height="1050" fetchpriority="high" /> : null}
      <div className="container phero__copy">
        {name ? <p className="phero__name">{name}</p> : null}
        <Say as="h1" className="d-1 d-1--page" id="page-title">{title}</Say>
        {lede ? <p className="lede">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}

/* What a division does: large names, plain explanations. */
export function Services({ items }) {
  return (
    <dl className="svc-list">
      {items.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}
    </dl>
  );
}

/* A real sequence, drawn as a gold trace with a via at each step. */
export function Trace({ steps }) {
  return (
    <ol className="trace">
      {steps.map(([t, b]) => <li key={t}><h3 className="h-3">{t}</h3><p>{b}</p></li>)}
    </ol>
  );
}

export function Stat({ value, caption }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <p className="stat__caption">{caption}</p>
    </div>
  );
}

export function CtaStrip({ title = 'Have something in mind?', body, cta = { label: 'Tell us about it', href: '/start/' } }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <Say className="d-2" id="cta-title">{title}</Say>
        {body ? <p className="lede">{body}</p> : null}
        <div className="btn-row"><Button href={path(cta.href)} size="lg">{cta.label}</Button></div>
      </div>
    </section>
  );
}
