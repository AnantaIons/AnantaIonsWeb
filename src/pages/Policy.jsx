import Layout from '../components/Layout.jsx';
import { PageHero } from '../components/Ui.jsx';
import { policyById } from '../content/policies.js';

/* Warranty and returns, or Privacy. The words are in content/policies.js. */
export default function Policy({ id }) {
  const p = policyById[id];
  return (
    <Layout current={p.route}>
      <PageHero name={p.name} title={p.title} lede={p.lede} />
      <section className="section section--tight" aria-label={p.name}>
        <div className="container why__grid policy">
          <span />
          <dl>{p.sections.map(([t, lines]) => <div key={t}><dt>{t}</dt>{lines.map((l) => <dd key={l.suggest || l}>{l.suggest || l}</dd>)}</div>)}</dl>
        </div>
      </section>
    </Layout>
  );
}
