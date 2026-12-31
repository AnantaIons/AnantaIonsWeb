import { useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import BoardStudio from '../components/BoardStudio.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import Case from '../components/Case.jsx';
import Kit from '../components/Kit.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Advantages, Payback, Questions } from '../components/WhyDigital.jsx';
import WorkDay from '../components/UseCases.jsx';
import Solutions from '../components/Solutions.jsx';
import Terms from '../components/Terms.jsx';
import { Section, SectionHead, PageHero, CtaStrip } from '../components/Ui.jsx';
import { RealVideo } from '../components/Real.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { waLink } from '../lib/wa.js';
import { divisionById } from '../content/divisions.js';
import { displayProjects } from '../content/projects.js';
import { products, kits } from '../content/catalogue.js';
import { PRICE_NOTE, boardPrice, inr } from '../content/pricing.js';
import { stories } from '../content/notebook.js';
import { Note, Story } from '../components/Hand.jsx';

const FROM = inr(boardPrice([3, 1]).price);

/* Everything about LED boards, kept short: each fact is said once.
   Why, see it at work, boards and prices, solutions, what is in the box and
   demos, how to order with questions, parts, and the design studio last. */
const PARTS = products.filter((p) => p.cat === 'led');
const KITS = kits.filter((k) => k.display);

const ORDER_STEPS = [
  ['Tell us', 'Where the board goes and what it should show.'],
  ['Get a quote', 'We suggest a size and confirm the price in writing.'],
  ['We build it', 'We build the board and test it before it leaves.'],
  ['You use it', 'We show you how to change the message.'],
];

/* A link to a folded part (#parts, #layouts, a project) opens it first, also
   when the same link is pressed a second time. */
function useUnfold() {
  useEffect(() => {
    const open = () => {
      const el = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
      if (el && el.tagName === 'DETAILS' && !el.open) { el.open = true; el.scrollIntoView(); }
    };
    const again = (e) => { const a = e.target.closest?.('a[href^="#"]'); if (a && a.hash === window.location.hash) open(); };
    open(); window.addEventListener('hashchange', open); document.addEventListener('click', again);
    return () => { window.removeEventListener('hashchange', open); document.removeEventListener('click', again); };
  }, []);
}

export default function Displays() {
  const d = divisionById.displays;
  useUnfold();
  return (
    <Layout current="/displays/">
      <PageHero img="dis" alt={d.alt} title={`LED boards from ${FROM}.`}
        lede="Plus GST, for a 3 × 0.5 ft board, complete and ready to hang. You type the words on your phone and a minute later the street can read them."
        note={<Note arrow="left" className="phero__note">324 LEDs in this one. <br />yes, we counted.</Note>}>
        <div className="btn-row">
          <Button href={waLink('Hello Ananta Ions, I want an LED board. Where it will go: ')} size="lg">Ask for a price on WhatsApp</Button>
          <Button href="#uses" variant="line" size="lg">See a board at work</Button>
        </div>
      </PageHero>

      <RealVideo name="video-displays" label="A video of one of our LED boards" />

      <div className="tight">
        <Section labelledBy="photo-title" id="photo" className="photo">
          <img src={path('/work/board-clock.webp')} alt="Our red LED board in its frame. It shows the time, 04:35:55, and the date" width="708" height="576" loading="lazy" />
          <div>
            <h2 className="h-1" id="photo-title">This one is a photo.</h2>
            <p className="lede">One of our own boards, showing the time and the date. Pictures drawn in 3D say so in the corner.</p>
            <p><a className="link-more" href={contact.instagram.value} target="_blank" rel="noopener noreferrer">Videos on Instagram<span className="visually-hidden"> (opens in a new tab)</span></a></p>
          </div>
        </Section>

        <Section soft labelledBy="why-title" id="why">
          <SectionHead id="why-title" title="Why shops change over" />
          <Advantages />
        </Section>

        <Section labelledBy="uses-title" id="uses">
          <span id="campus" />
          <SectionHead id="uses-title" title="One board, a new message for every hour"
            lede="Pick a place close to yours and watch its day." />
          <WorkDay />
        </Section>

        <Section soft labelledBy="boards-title" id="boards">
          <SectionHead id="boards-title" title="Boards and prices"
            lede="Jyoti is single colour, for clear text. Rangoli is full colour, for logos and pictures. Every price includes the panels, controller, power supply, frame, testing and set-up, and a bigger board costs less per sq ft." />
          <BoardSeries />
          <Terms />
          <h3 className="d-3 payback__title">When does it pay for itself?</h3>
          <Payback />
        </Section>

        <Section className="section--showcase" labelledBy="sol-title" id="solutions">
          <SectionHead id="sol-title" title="Display solutions" />
          <Solutions />
        </Section>

        <Section soft labelledBy="inside-title" id="inside">
          <div className="demo-grid">
            <div>
              <h2 className="h-1" id="inside-title">What comes in the box</h2>
              <ol className="anat-list">{ANATOMY.map(([t]) => <li key={t}>{t}</li>)}</ol>
              <p className="price-note">{PRICE_NOTE}</p>
            </div>
            <BoardAnatomy />
          </div>
        </Section>

        <Section labelledBy="built-title" id="projects">
          <SectionHead id="built-title" title="Two of ours, running right here" />
          <div className="case-pair">{displayProjects.map((p) => <Case key={p.id} p={p} level={3} compact />)}</div>
          <div className="notebook__one notebook__one--in"><Story s={stories.powercut} /></div>
        </Section>

        <Section soft labelledBy="order-title" id="order">
          <div className="order">
            <div>
              <h2 className="h-1" id="order-title">How to order</h2>
              <ol className="order__steps">{ORDER_STEPS.map(([t, b]) => <li key={t}><strong>{t}</strong><span>{b}</span></li>)}</ol>
            </div>
            <div>
              <h2 className="h-1" id="questions">Before you decide</h2>
              <Questions />
            </div>
          </div>
          <details className="more more--big" id="parts">
            <summary>Building your own board? Parts and kits</summary>
            <p className="price-note">The pictures of parts are drawn in 3D. The part you get can look a little different.</p>
            <div className="product-grid">{PARTS.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            <div className="grid grid--2 kits-row">{KITS.map((k) => <Kit key={k.id} k={k} />)}</div>
          </details>
        </Section>

        <Section labelledBy="studio-title" id="studio">
          <SectionHead id="studio-title" title="Now make yours"
            lede="Choose the colour, the size and your words. The price changes while you do it." />
          <span id="pricing" /><span id="size" />
          <BoardStudio />
        </Section>
      </div>

      <CtaStrip title="Where will your board go?" cta={{ label: 'Get a quote', href: '/start/?service=display' }} />
    </Layout>
  );
}
