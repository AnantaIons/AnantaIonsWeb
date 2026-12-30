import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import BoardStudio from '../components/BoardStudio.jsx';
import NightUses from '../components/NightUses.jsx';
import SizeCalculator from '../components/SizeCalculator.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import Case from '../components/Case.jsx';
import Kit from '../components/Kit.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { PriceCards } from '../components/DisplayPricing.jsx';
import { Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { displayProjects } from '../content/projects.js';
import { products, kits } from '../content/catalogue.js';

const PARTS = products.filter((p) => p.cat === 'led');
const KITS = kits.filter((k) => k.display);
const JUMP = [['Design your board', '#studio'], ['Boards', '#boards'], ['Prices', '#pricing'], ['Size calculator', '#size'], ['Projects', '#projects'], ['Parts and kits', '#parts']];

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
        lede="LED boards made to the size you need. Change the message from your phone or by SMS.">
        <div className="btn-row">
          <Button href="#studio" size="lg">Design your board</Button>
          <Button href="#boards" variant="line" size="lg">See boards and prices</Button>
        </div>
      </PageHero>

      <nav className="jump" aria-label="In Displays"><div className="container">{JUMP.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div></nav>

      <Section labelledBy="studio-title" id="studio">
        <SectionHead id="studio-title" title="Board design studio"
          lede="Pick your business, set the size and type your text. The price changes as you go. Your text stays on this device." />
        <BoardStudio />
      </Section>

      <Section soft labelledBy="boards-title" id="boards">
        <SectionHead id="boards-title" title="Two series, three sizes"
          lede="Jyoti is single colour, made for clear text. Rangoli is full colour, made for logos and pictures." />
        <BoardSeries />
      </Section>

      <Section labelledBy="price-title" id="pricing">
        <SectionHead id="price-title" title="Made to your size"
          lede="Starting prices per square foot. The final price is confirmed in writing before we build." />
        <PriceCards calcHref="#size" />
      </Section>

      <Section soft labelledBy="calc-title" id="size">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="calc-title">How big a board do you need?</h2>
            <p className="lede">Enter the space you have. We work out how many panels fit, and you can send us the size for a quote.</p>
            <p><a className="link-more" href={path('/journal/led-board-size-guide/')}>Read the board size guide</a></p>
          </div>
          <SizeCalculator />
        </div>
      </Section>

      <Section labelledBy="inside-title" id="inside">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="inside-title">What comes in the box</h2>
            <ol className="anat-list">{ANATOMY.map(([t]) => <li key={t}>{t}</li>)}</ol>
          </div>
          <BoardAnatomy />
        </div>
      </Section>

      <Section soft labelledBy="uses-title">
        <SectionHead id="uses-title" title="Made for after dark"
          lede="LED boards do most of their work in the evening, when printed signs disappear." />
        <NightUses pre="dn-" />
      </Section>

      <section id="projects" className="cases" aria-labelledby="built-title">
        <div className="container cases__head"><h2 className="d-2" id="built-title">Display systems from our lab</h2></div>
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

      <CtaStrip title="Where will your board go?" cta={{ label: 'Get a quote', href: '/start/?service=display' }} />
    </Layout>
  );
}
