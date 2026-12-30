import Layout from '../components/Layout.jsx';
import StageRing from '../components/StageRing.jsx';
import ProjectDemo from '../components/ProjectDemo.jsx';
import { PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { projects, digitalProjects } from '../content/projects.js';

function Case({ p, children }) {
  return (
    <article className="case" id={p.id} aria-labelledby={`${p.id}-t`}>
      <div className="container">
        <header className="case__head">
          <h2 className="d-2" id={`${p.id}-t`}>{p.title}</h2>
          <StageRing level={p.level} status={p.status} size={84} />
        </header>
        <p className="case__sum">{p.summary}</p>
        <div className="case__demo">{children}</div>
        <dl className="case__facts">
          <div><dt>Problem</dt><dd>{p.problem}</dd></div>
          <div><dt>What we did</dt><dd>{p.approach}</dd></div>
          <div><dt>Technology</dt><dd><ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
        </dl>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Layout current="/projects/">
      <PageHero title="Inside Ananta Labs" lede="Real projects, with working demonstrations you can try here. The ring beside each name shows its true stage: concept, in development, prototype or complete." />
      {projects.map((p) => <Case key={p.id} p={p}><ProjectDemo id={p.demo} /></Case>)}
      {digitalProjects.map((p) => (
        <Case key={p.id} p={p}>
          <figure className="case__shot">
            <img src={path(p.img)} alt={p.alt} width="1500" height="1000" loading="lazy" />
            <figcaption>{p.href ? <a className="link-more" href={p.href} target="_blank" rel="noopener">Visit the website<span className="visually-hidden"> (opens in a new tab)</span></a> : p.note}</figcaption>
          </figure>
        </Case>
      ))}
      <CtaStrip title="Yours could be the next one." />
    </Layout>
  );
}
