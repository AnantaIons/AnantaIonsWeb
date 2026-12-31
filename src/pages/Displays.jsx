import { useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import Say from '../components/Say.jsx';
import BoardHero from '../components/BoardHero.jsx';
import BoardDay from '../components/BoardDay.jsx';
import BoardStudio from '../components/BoardStudio.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import Case from '../components/Case.jsx';
import Kit from '../components/Kit.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Advantages, Payback, Questions } from '../components/WhyDigital.jsx';
import Solutions from '../components/Solutions.jsx';
import Terms from '../components/Terms.jsx';
import { Melt, Section, SectionHead } from '../components/Ui.jsx';
import { RealVideo } from '../components/Real.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { displayProjects } from '../content/projects.js';
import { products, kits } from '../content/catalogue.js';
import { PRICE_NOTE, boardPrice, inr } from '../content/pricing.js';

const FROM = inr(boardPrice([3, 1]).price);

/* Everything about LED boards (owner, 31 Dec 2026: "more tight and
   impactful", "short", "no need of redundant"). The product opens the page,
   the price comes second, and each board and each fact appears once: your name
   on a board, boards and prices, a day in four messages, four products no ready
   board can be, what comes and how to order. The demos and the designer stay
   folded until somebody asks for them. */
const PARTS = products.filter((p) => p.cat === 'led');
const KITS = kits.filter((k) => k.display);

const ORDER_STEPS = [
  ['Tell us', 'Where the board goes and what it should show.'],
  ['Get the price in writing', 'We suggest a size and confirm it.'],
  ['We build and test it', 'Before it leaves our workshop.'],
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
  useUnfold();
  return (
    <Layout current="/displays/" over="night">
      <BoardHero title={`LED boards from ${FROM}`} lede="Plus GST. Complete, tested and ready to hang." />
      <RealVideo name="video-displays" label="A video of one of our LED boards" />

      <Melt />
      <div className="tight">
        <Section labelledBy="boards-title" id="boards">
          <SectionHead id="boards-title" title="Boards and prices"
            lede="Jyoti is single colour, for clear text. Rangoli is full colour, for logos and pictures." />
          <BoardSeries />
          <Terms />
        </Section>

        <Section className="night" labelledBy="uses-title" id="uses">
          <span id="campus" />
          <SectionHead id="uses-title" title="One board, a new message for every hour" />
          <BoardDay />
          <Advantages />
        </Section>

        <Section labelledBy="sol-title" id="solutions">
          <SectionHead id="sol-title" title="When a board has to do more" />
          <Solutions />
          <div className="case-pair" id="projects">{displayProjects.map((p) => <Case key={p.id} p={p} level={3} compact />)}</div>
        </Section>

        <Section soft labelledBy="order-title" id="order">
          <div className="kitbox" id="inside">
            <figure><BoardAnatomy /></figure>
            <div>
              <Say className="h-1">What comes in the box</Say>
              <ol className="anat-list">{ANATOMY.map(([t]) => <li key={t}>{t}</li>)}</ol>
            </div>
            <figure className="kitbox__photo">
              <img src={path('/work/board-clock.webp')} alt="Our red LED board in its frame. It shows the time, 04:35:55, and the date" width="708" height="576" loading="lazy" />
              <figcaption>One of our boards, running. <a href={contact.instagram.value} target="_blank" rel="noopener noreferrer">Videos on Instagram<span className="visually-hidden"> (opens in a new tab)</span></a></figcaption>
            </figure>
          </div>
          <div className="order">
            <div>
              <Say className="h-1" id="order-title">How to order</Say>
              <ol className="order__steps">{ORDER_STEPS.map(([t, b]) => <li key={t}><strong>{t}</strong><span>{b}</span></li>)}</ol>
              <p className="price-note">{PRICE_NOTE}</p>
            </div>
            <div>
              <Say className="h-1" id="questions">Before you decide</Say>
              <Questions first={['When does it pay for itself?', <Payback />]} />
            </div>
          </div>
          <details className="more more--big" id="parts">
            <summary>Building your own board? Parts and kits</summary>
            <p className="price-note">Ask us for a photo of the exact part before you order.</p>
            <div className="product-grid">{PARTS.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            <div className="grid grid--2 kits-row">{KITS.map((k) => <Kit key={k.id} k={k} />)}</div>
          </details>
        </Section>

        <Section labelledBy="studio-title" className="designer">
          <span id="pricing" /><span id="size" />
          <details id="studio">
            <summary><span><Say className="d-2" id="studio-title">Design your board</Say><span className="lede">Any size, any colour, your words. The price changes while you do it.</span></span></summary>
            <BoardStudio />
          </details>
        </Section>
      </div>
    </Layout>
  );
}
