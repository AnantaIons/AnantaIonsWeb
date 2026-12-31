import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import Reel from '../components/Reel.jsx';
import { path } from '../lib/paths.js';
import { websiteIncludes } from '../content/capabilities.js';
import { divisionById } from '../content/divisions.js';
import { stories } from '../content/notebook.js';
import { Story } from '../components/Hand.jsx';

const DEMOS = [
  { id: 'commerce', brand: 'Kesar & Clay', kind: 'Online shop', note: 'Filters, a working bag and pictures that do the selling.' },
  { id: 'coaching', brand: 'Lakshya Classes', kind: 'Coaching institute', note: 'A batch finder, today’s timetable and free-class booking.' },
  { id: 'restaurant', brand: 'Haveli Rasoi', kind: 'Restaurant', note: 'Tap the thali to meet each dish, then book a table.' },
  { id: 'business', brand: 'Suryansh Solar', kind: 'Local business', note: 'A saving estimate that moves with your bill.' },
  { id: 'portfolio', brand: 'Studio Ira', kind: 'Portfolio', note: 'Big pictures, a project index and a full-screen viewer.' },
  { id: 'clinic', brand: 'Arogya Dental', kind: 'Clinic', note: 'Straight answers, clear prices and an appointment picker.' },
];

/* Designs from our own website work, shown as templates: no names on the
   pictures or in the text. The people we built for are listed at the end. */
const TEMPLATES = [
  {
    id: 'learning', title: 'Learning website', img: '/work/web-learning.webp', alt: 'A learning website on a laptop and a phone: Think. Build. Explore.',
    lede: 'For schools, coaching classes and anyone who teaches.',
    facts: [
      ['English + हिन्दी', 'Every page has a Hindi version, one tap away.'],
      ['Courses and lessons', 'Chapters in order, with search across all of them.'],
      ['Tools inside', 'A practice lab that runs in the browser, and a chat button.'],
      ['Light and dark', 'The visitor picks, and the site remembers.'],
    ],
  },
  {
    id: 'saree', title: 'Saree and handloom shop', img: '/work/web-saree.webp', alt: 'An online saree shop on a laptop and a phone, with a Banarasi saree on its own page',
    lede: 'For boutiques, weavers and clothing brands who want to sell online.', note: 'Shown with sample sarees and prices.',
    facts: [
      ['Every fold, up close', 'Front, back and pallu of each saree, with a full-size view.'],
      ['Find it fast', 'Search by name or colour, filter by collection, sort by price.'],
      ['A bag that remembers', 'Quantities, stock checks and an order request to the shop.'],
      ['The owner runs it', 'Add a saree, change its price or stock and upload photos, without a developer.'],
    ],
  },
  {
    id: 'property', title: 'Property website', img: '/work/web-property.webp', alt: 'A property website on a laptop and a phone, with a search by city, type and budget',
    lede: 'For agents and builders who sell, rent and list property.', note: 'Shown with sample listings.',
    facts: [
      ['Search first', 'City, type and budget on the first screen, for buying or renting.'],
      ['For sellers too', 'Owners can send in the property they want to sell.'],
      ['Every kind of property', 'Homes, plots, farmland, shops, offices and hotels.'],
      ['Corporate land', 'A separate section for companies looking for large sites.'],
    ],
  },
];

const Template = ({ t, flip }) => (
  <article className={`work${flip ? ' work--flip' : ''}`}>
    <img className="work__shot" src={path(t.img)} alt={t.alt} width="1500" height="1000" loading="lazy" />
    <div className="work__info">
      <h3 className="h-1">{t.title}</h3>
      <p className="lede">{t.lede}</p>
      <dl className="work__facts">
        {t.facts.map(([k, b]) => <div key={k}><dt>{k}</dt><dd>{b}</dd></div>)}
      </dl>
      {t.note ? <p className="work__note">{t.note}</p> : null}
      <Button href={path(`/start/?service=website`)} variant="line">Start from this one</Button>
    </div>
  </article>
);

/* True at all times: a site still being built says so and gets its link when
   it is live, and our own site is called our own. */
const BUILT_FOR = [
  { name: 'The Vilasta', what: 'Property website, being built now' },
  { name: 'Laxmi Handlooms and Sarees', what: 'Online saree shop, on trial now' },
  { name: 'Kota Quantum Valley', what: 'Our own free learning website', href: 'https://kotaquantumvalley.in' },
];

/* The demo websites as moving tiles. Each tile is a real screenshot of the
   site it opens (scripts/demo-shots.mjs). */
function Showcase() {
  return (
    <Reel label="Demo websites" items={DEMOS} speed={42} render={(d, copy) => (
      <a key={d.id} className="tile" href={path(`/demos/${d.id}/`)} tabIndex={copy ? -1 : undefined} draggable={false}>
        <span className="tile__pic">
          <img className="tile__wide" src={path(`/demos/shots/${d.id}.webp`)} alt="" width="1200" height="750" loading="lazy" draggable={false} />
          <img className="tile__phone" src={path(`/demos/shots/${d.id}-phone.webp`)} alt="" width="360" height="720" loading="lazy" draggable={false} />
        </span>
        <span className="tile__text">
          <span className="tile__kind">{d.kind}</span>
          <span className="tile__name">{d.brand}</span>
          <span className="tile__note">{d.note}</span>
          <span className="tile__open">Open the website</span>
        </span>
      </a>
    )} />
  );
}

const STEPS = [
  ['You tell us', 'What you sell, who comes, and what they should do on the page.'],
  ['You see it first', 'The pages, before we build them. Say what you do not like.'],
  ['We build it', 'With your words and photos, tried out on real phones.'],
  ['It goes live', 'On your own domain, in your name. We show you how to change it.'],
];

export default function Digital() {
  const d = divisionById.digital;
  return (
    <Layout current="/digital/">
      <PageHero name={d.name} img="dig" alt={d.alt} title="Eight websites you can open right now."
        lede="Ours, our free learning site, and six demos for made-up businesses. Use them the way your customers would, then tell us which is closest to yours." note={['a web page, taken apart', 'left']}>
        <div className="btn-row">
          <Button href={path('/start/?service=website')} size="lg">Get a quote</Button>
          <Button href="#work" variant="line" size="lg">See our work</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title">
        <SectionHead id="svc-title" title="What we make" />
        <Services items={d.sectors} />
        <p className="elsewhere">Need a logo, a product body or 3D pictures? <a href={path('/design-studio/')}>Ananta Design Studio</a> does that.</p>
      </Section>

      <Section soft labelledBy="work-title" id="work">
        <SectionHead id="work-title" title="Three that are not demos"
          lede="Shown without their names. Yours gets your own name, colours and words." />
        <div className="tpls">{TEMPLATES.map((t, i) => <Template key={t.id} t={t} flip={i % 2 === 1} />)}</div>
      </Section>

      <Section labelledBy="exp-title" id="experience" className="section--showcase">
        <SectionHead id="exp-title" title="Six to walk around in"
          lede="The businesses are made up. The websites are real: open one, fill its bag, book its table, try to break it." />
        <Showcase />
      </Section>

      <section className="section notebook" id="notebook" aria-label="From the notebook">
        <div className="container notebook__one"><Story s={stories.frames} level={2} /></div>
      </section>

      <Section soft labelledBy="inc-title">
        <SectionHead id="inc-title" title="What comes with every website" />
        <ul className="checks checks--cols">{websiteIncludes.map((w) => <li key={w}>{w}</li>)}</ul>
      </Section>

      <Section labelledBy="steps-title">
        <SectionHead id="steps-title" title="How it goes" />
        <Trace steps={STEPS} />
      </Section>

      <Section soft labelledBy="for-title" id="clients">
        <SectionHead id="for-title" title="Who we build for" />
        <ul className="built-for">
          {BUILT_FOR.map((c) => (
            <li key={c.name}>
              {c.href ? <a href={c.href} target="_blank" rel="noopener">{c.name}<span className="visually-hidden"> (opens in a new tab)</span></a> : <strong>{c.name}</strong>}
              <span>{c.what}</span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaStrip title="What should your website do?" cta={{ label: 'Get a quote', href: '/start/?service=website' }} />
    </Layout>
  );
}
