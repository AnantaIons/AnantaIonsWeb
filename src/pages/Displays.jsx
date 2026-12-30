import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import BoardStudio from '../components/BoardStudio.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import Case from '../components/Case.jsx';
import Kit from '../components/Kit.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Solutions from '../components/Solutions.jsx';
import { Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { displayProjects } from '../content/projects.js';
import { products, kits } from '../content/catalogue.js';
import { FEATURES, PRICE_NOTE } from '../content/pricing.js';

const PARTS = products.filter((p) => p.cat === 'led');
const KITS = kits.filter((k) => k.display);
const JUMP = [['Display solutions', '#solutions'], ['Boards', '#boards'], ['What you get', '#inside'], ['Demos', '#projects'], ['Parts and kits', '#parts'], ['How to order', '#order'], ['Design your board', '#studio']];

const ORDER_STEPS = [
  ['Tell us', 'Where the board goes, roughly how big, and what it should show.'],
  ['Get a quote', 'We suggest a size and send you a price.'],
  ['We build it', 'We build the board and test it before it leaves.'],
  ['You use it', 'We show you how to change the message, and stay available for help.'],
];

export default function Displays() {
  const d = divisionById.displays;
  return (
    <Layout current="/displays/">
      <PageHero name={d.name} img="dis" alt={d.alt} title="Displays that say the right thing, right now."
        lede="LED boards in steps of 1 × 0.5 ft, so they fit your shop front. Change the message from your phone or by SMS.">
        <div className="btn-row">
          <Button href="#studio" size="lg">Design your board</Button>
          <Button href="#solutions" variant="line" size="lg">See display solutions</Button>
        </div>
      </PageHero>

      <nav className="jump" aria-label="In Displays"><div className="container">{JUMP.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div></nav>

      <Section labelledBy="sol-title" id="solutions">
        <SectionHead id="sol-title" title="Display solutions"
          lede="Complete products built around a board: the screen, its controller, the frame and the software to change what it says." />
        <Solutions />
      </Section>

      <Section soft labelledBy="boards-title" id="boards">
        <SectionHead id="boards-title" title="Two series, three sizes"
          lede="Jyoti is single colour, made for clear text. Rangoli is full colour, made for logos and pictures." />
        <BoardSeries />
      </Section>

      <Section labelledBy="inside-title" id="inside">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="inside-title">What comes in the box</h2>
            <ol className="anat-list">{ANATOMY.map(([t]) => <li key={t}>{t}</li>)}</ol>
          </div>
          <BoardAnatomy />
        </div>
        <dl className="with-board">{FEATURES.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        <p className="pick__fine">{PRICE_NOTE}</p>
      </Section>

      <section id="projects" className="cases" aria-labelledby="built-title">
        <div className="container cases__head"><h2 className="d-2" id="built-title">Two of them, running here</h2></div>
        {displayProjects.map((p) => <Case key={p.id} p={p} level={3} />)}
      </section>

      <Section labelledBy="parts-title" id="parts">
        <SectionHead id="parts-title" title="Parts and kits"
          lede="Building your own board? These are the parts we use, and two complete lists that work together." />
        <div className="product-grid">{PARTS.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        <div className="grid grid--2 kits-row">{KITS.map((k) => <Kit key={k.id} k={k} />)}</div>
      </Section>

      <Section soft labelledBy="order-title" id="order">
        <SectionHead id="order-title" title="From message to working board" />
        <Trace steps={ORDER_STEPS} />
      </Section>

      <Section labelledBy="studio-title" id="studio">
        <SectionHead id="studio-title" title="Now design yours"
          lede="The board design studio: choose single or full colour, set width and height, and type your text. The price changes as you go." />
        <span id="pricing" /><span id="size" />
        <BoardStudio />
      </Section>

      <CtaStrip title="Where will your board go?" cta={{ label: 'Get a quote', href: '/start/?service=display' }} />
    </Layout>
  );
}
