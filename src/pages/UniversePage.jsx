import Layout from '../components/Layout.jsx';
import Universe from '../components/Universe.jsx';
import { CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { Ink } from '../components/Hand.jsx';
import { divisions } from '../content/divisions.js';

export default function UniversePage() {
  return (
    <Layout current="/explore/">
      <section className="uni-page" aria-label="Six kinds of work"><Universe heading="h1" /></section>
      <section className="section" aria-labelledby="sect-title">
        <div className="container">
          <h2 className="d-2" id="sect-title">All of it, planet by planet</h2>
          <div className="worlds">
            {divisions.map((d) => (
              <article key={d.id} className="world" data-tone={d.tone} aria-labelledby={`w-${d.id}`}>
                <img src={path(`/world/p_${d.id}.webp`)} alt="" width="360" height="360" loading="lazy" />
                <div>
                  <h3 className="h-1" id={`w-${d.id}`}><a href={path(d.route)}>{d.name}</a></h3>
                  <dl>{d.sectors.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
                </div>
              </article>
            ))}
            <article className="world" aria-labelledby="w-next">
              <Ink name="next" />
              <div>
                <h3 className="h-1" id="w-next"><a href={path('/start/?service=new')}>What comes next?</a></h3>
                <p className="lede">These six are where we work today. When somebody brings us a problem that needs a seventh, we will learn it and add a planet.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <CtaStrip title="Bring us a seventh." />
    </Layout>
  );
}
