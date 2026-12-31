import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import StageRing from '../components/StageRing.jsx';
import { Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import Shot from '../components/Shot.jsx';
import { method, problems, programmes } from '../content/research.js';

const title = (id) => programmes.find((r) => r.id === id).title;

/* Research (owner, 31 Dec 2026): exploring the possibilities of the future.
   First the problems that are open for everybody, then where we have started,
   then how we work. No headline counts anything. */
export default function Research() {
  return (
    <Layout current="/research/" over="night">
      <PageHero big="res" alt="An artificial hand in black metal and gold, with soft green fingertips, holding a marigold" title="Exploring the possibilities of the future."
        lede="We look for the problems nobody has solved, and for the first step that can be tested.">
        <div className="btn-row">
          <Button href="#problems" size="lg">See the unsolved problems</Button>
          <Button href={path('/start/?service=research')} variant="line" size="lg">Work with us on one</Button>
        </div>
      </PageHero>

      <Section className="night asks-sec" labelledBy="ask-title" id="problems">
        <SectionHead id="ask-title" title="Unsolved problems" lede="Here are some of the problems the world has not solved yet. Each one is worth years of work." />
        <ul className="asks">
          {problems.map((p) => (
            <li key={p.id}>
              <p className="asks__field">{p.field}</p>
              <h3>{p.ask}</h3>
              <div>
                <p>{p.now}</p>
                <p className="asks__from">{p.from.map(([l, h], i) => <span key={h}>{i ? ', ' : ''}<a href={h} target="_blank" rel="noopener">{l}<span className="visually-hidden"> (opens in a new tab)</span></a></span>)}</p>
                {p.ours ? <a className="link-more" href={`#${p.ours}`}>Where we have started<span className="visually-hidden">: {title(p.ours)}</span></a> : null}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="prog-title" id="programmes">
        <SectionHead id="prog-title" title="Where we have started" />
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
      </Section>

      <Section soft labelledBy="how-title" id="how">
        <SectionHead id="how-title" title="How we work on a problem" />
        <Trace steps={method} />
      </Section>

      <CtaStrip title="Which problem keeps you awake?" cta={{ label: 'Talk to us about research', href: '/start/?service=research' }} />
    </Layout>
  );
}
