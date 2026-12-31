import Layout from '../components/Layout.jsx';
import Say from '../components/Say.jsx';
import Button from '../components/Button.jsx';
import Mark from '../components/Mark.jsx';
import Team from '../components/Team.jsx';
import Icon from '../components/Icon.jsx';
import { Melt, Section, PageHero } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';
import { site } from '../content/site.js';

/* The vision is the owner's sentence from the brief. The mission is what he
   asked us to stand for on 31 Dec 2026; it replaces the brief's line about LED
   boards and small machines, because we are not an LED company. */
const IDEAS = [
  ['Vision', 'Machines designed in India that people anywhere trust.'],
  ['Mission', 'To take on the hardest challenges in technology and research, and to serve people with excellence.'],
];

/* What everybody gets, whichever of our companies does the work, and four ways
   to check us. What we believe is on the home page. */
const GET = [
  'The price, in writing, before we start.',
  'The design, before we build it.',
  'The code, the files and the passwords when we finish. Your domain is in your name, not ours.',
  'An honest no, if it is something we cannot do well.',
];
const CHECK = [
  ['Open a website we built.', '50 lessons in English and Hindi, and a quantum computer you can play with.', 'Kota Quantum Valley', 'https://kotaquantumvalley.in'],
  ['Work out the price of any board.', 'Pick a size and a colour. The price is right there, no call needed.', 'Design a board', '/displays/#studio'],
  ['Send an SMS to a board.', 'The demo follows the same rules as the one we built.', 'Try the notice board', '/displays/#gsm-sms-notice-board'],
  ['Read our code.', 'This whole website is public, with its notes and tests.', 'On GitHub', 'https://github.com/AnantaIons/AnantaIonsWeb'],
];
const out = (h) => /^https/.test(h);

export default function About() {
  return (
    <Layout current="/about/" over="night">
      <PageHero big="abt" alt="Our copper ring with a gold ball in its gap. The name Ananta Ions is set into it in silver." title="Hard problems are our work."
        lede="We do the research, design the electronics and write the software. When a problem has no ready answer, we look for one and build it." />

      <Melt />
      <Team />

      <Section tight className="about-ideas" labelledBy="vm-title">
        <h2 className="visually-hidden" id="vm-title">Vision and mission</h2>
        {IDEAS.map(([t, b]) => <div key={t} className="idea"><h3 className="h-3">{t}</h3><p className="d-3">{b}</p></div>)}
      </Section>

      <section className="section deal" data-tone="neem" aria-labelledby="deal-title">
        <div className="container deal__grid">
          <div className="deal__get">
            <Say className="d-2" id="deal-title">What you get from us</Say>
            <ul>{GET.map((t) => <li key={t}><Icon name="check" size={24} />{t}</li>)}</ul>
          </div>
          <div className="deal__check">
            <h3 className="d-3">Do not take our word for it.</h3>
            <ul>
              {CHECK.map(([t, b, l, h]) => (
                <li key={t}><strong>{t}</strong> {b} <a className="link-more" href={out(h) ? h : path(h)} {...(out(h) ? { target: '_blank', rel: 'noopener' } : {})}>{l}{out(h) ? <span className="visually-hidden"> (opens in a new tab)</span> : null}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section soft labelledBy="name-title" id="name">
        <div className="namesake">
          <p className="namesake__sign" lang="sa">अन् + अन्त</p>
          <div>
            <Say className="d-2" id="name-title">Ananta: limitless</Say>
            <p className="lede">A Sanskrit word made of two. <i lang="sa-Latn">An</i> means without, and <i lang="sa-Latn">anta</i> means limit. For us it means there is no limit to what we can work on.</p>
            <p className="namesake__logo"><Mark size={44} />Our logo is a copper ring, completed by a gold ion.</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="div-title">
        <Say className="d-2" id="div-title">What we do</Say>
        <ul className="index-list">
          {divisions.map((d) => <li key={d.id} data-tone={d.tone}><a href={path(d.route)}><span>{d.name}</span><span>{d.line}</span></a></li>)}
        </ul>
        <div className="btn-row"><Button href={path('/projects/')} variant="line">See our projects</Button></div>
      </Section>

      <Melt into />
      <section className="join night" id="careers" aria-labelledby="join-title">
        <picture><source media="(max-width: 899px)" srcSet={path('/world/work-join-tall.webp')} /><img src={path('/world/work-join.webp')} alt="An empty chair. Its back is our copper ring, with a gold ball in the gap." width="1920" height="1080" loading="lazy" /></picture>
        <div className="container">
          <Say className="d-2" id="join-title">We are looking for people</Say>
          <p className="lede">Interns in software and electronics, and subject matter experts.</p>
          <div className="btn-row"><Button href={path('/careers/')} size="lg">See careers</Button></div>
        </div>
      </section>
      <Melt />
    </Layout>
  );
}
