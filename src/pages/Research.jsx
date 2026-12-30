import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import StageRing from '../components/StageRing.jsx';
import { Section, SectionHead, PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { programmes, interests } from '../content/research.js';

export default function Research() {
  const d = divisionById.research;
  return (
    <Layout current="/research/">
      <PageHero name={d.name} img="res" alt={d.alt} title="We start before the answer is known."
        lede="Four programmes, from recycling at the doorstep to a language for quantum computers. Most are early, and we say so.">
        <div className="btn-row"><Button href="#programmes" size="lg">See the programmes</Button></div>
      </PageHero>

      <Section labelledBy="prog-title" id="programmes">
        <SectionHead id="prog-title" title="Research programmes" />
        <div className="progs">
          {programmes.map((r) => (
            <article key={r.id} id={r.id} className={`prog${r.img ? ' prog--img' : ''}`} aria-labelledby={`${r.id}-t`}>
              <div className="prog__head">
                <StageRing level={r.level} status={r.status} />
                <h3 className="h-1" id={`${r.id}-t`}>{r.title}</h3>
                <p className="prog__field">{r.field}</p>
              </div>
              <div className="prog__body">
                <p className="prog__line">{r.line}</p>
                <p>{r.body}</p>
                <a className="link-more" href={path(r.link[1])}>{r.link[0]}</a>
              </div>
              {r.img ? <figure><img src={path(r.img)} alt={r.alt} width="1200" height="800" loading="lazy" /><figcaption>AI-generated concept image</figcaption></figure> : null}
            </article>
          ))}
        </div>
      </Section>

      <Section soft labelledBy="next-title">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="next-title">What we want to study next</h2>
            <p className="lede">These are interests, not running projects. If you work on one of them, we would like to hear from you.</p>
          </div>
          <ul className="big-list">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </Section>

      <CtaStrip title="Working on something similar?" cta={{ label: 'Talk to us about research', href: '/start/?service=research' }} />
    </Layout>
  );
}
