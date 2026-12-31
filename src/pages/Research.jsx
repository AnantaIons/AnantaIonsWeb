import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import StageRing from '../components/StageRing.jsx';
import { Section, SectionHead, PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import Shot from '../components/Shot.jsx';
import { divisionById } from '../content/divisions.js';
import { programmes, interests } from '../content/research.js';

export default function Research() {
  const d = divisionById.research;
  return (
    <Layout current="/research/">
      <PageHero img="res" alt={d.alt} title="Four things we do not know yet."
        lede="Can a hand feel? Can an assistant keep a secret? Can a computer find a medicine, or a bin sort waste? These are the hardest questions we have. All four are still ideas on paper.">
        <div className="btn-row"><Button href="#programmes" size="lg">See the programmes</Button></div>
      </PageHero>

      <Section labelledBy="prog-title" id="programmes">
        <SectionHead id="prog-title" title="The four questions" />
        <div className="progs">
          {programmes.map((r) => (
            <article key={r.id} id={r.id} className="prog" aria-labelledby={`${r.id}-t`}>
              {r.shot ? <Shot dir="/work" name={r.shot} alt={r.alt} w={1500} h={1000} /> : <img src={path(r.img)} alt={r.alt} width="1500" height="1000" loading="lazy" />}
              <div className="prog__head">
                <div><h3 className="h-1" id={`${r.id}-t`}>{r.title}</h3><p className="prog__field">{r.field}</p></div>
                <StageRing level={r.level} status={r.status} size={56} />
              </div>
              <p className="prog__line">{r.line}</p>
              <p>{r.body}</p>
              <p><strong>To be proven:</strong> {r.prove[0].toLowerCase() + r.prove.slice(1)}</p>
              {r.link ? <a className="link-more" href={path(r.link[1])}>{r.link[0]}</a> : null}
            </article>
          ))}
        </div>
        <p className="price-note prog__note">All pictures are 3D concept images. None of these programmes is running yet.</p>
      </Section>

      <Section soft labelledBy="next-title" id="next">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="next-title">What we want to study next</h2>
            <p className="lede">These are interests, not running projects. If you work on one of them, we would like to hear from you.</p>
          </div>
          <ul className="big-list">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </Section>

      <CtaStrip title="Know something about this?" cta={{ label: 'Talk to us about research', href: '/start/?service=research' }} />
    </Layout>
  );
}
