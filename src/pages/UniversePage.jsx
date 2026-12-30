import Layout from '../components/Layout.jsx';
import Universe from '../components/Universe.jsx';
import { CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';

export default function UniversePage() {
  return (
    <Layout current="/explore/">
      <section className="uni-page" aria-label="Six worlds, and growing"><Universe heading="h1" /></section>
      <section className="section" aria-labelledby="sect-title">
        <div className="container">
          <h2 className="d-2" id="sect-title">Every sector, planet by planet</h2>
          <div className="worlds">
            {divisions.map((d) => (
              <article key={d.id} className="world" aria-labelledby={`w-${d.id}`}>
                <img src={path(`/world/p_${d.id}.webp`)} alt="" width="360" height="360" loading="lazy" />
                <div>
                  <h3 className="h-1" id={`w-${d.id}`}><a href={path(d.route)}>{d.name}</a></h3>
                  <dl>{d.sectors.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
                </div>
              </article>
            ))}
            <article className="world" aria-labelledby="w-next">
              <img src={path('/world/p_next.webp')} alt="" width="360" height="360" loading="lazy" />
              <div>
                <h3 className="h-1" id="w-next"><a href={path('/start/?service=new')}>What comes next?</a></h3>
                <p className="lede">These six are where we work today. They are not a boundary. When a problem needs a field we have not entered yet, we learn it, test it and add it here.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <CtaStrip title="Bring us something new." />
    </Layout>
  );
}
