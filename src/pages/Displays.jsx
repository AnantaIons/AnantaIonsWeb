import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import BoardStudio from '../components/BoardStudio.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import Case from '../components/Case.jsx';
import Kit from '../components/Kit.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Advantages, Payback, Questions } from '../components/WhyDigital.jsx';
import { ShopDay, CampusDay, Compare } from '../components/UseCases.jsx';
import Solutions from '../components/Solutions.jsx';
import { Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { divisionById } from '../content/divisions.js';
import { displayProjects } from '../content/projects.js';
import { products, kits } from '../content/catalogue.js';
import { FEATURES, PRICE_NOTE } from '../content/pricing.js';

const PARTS = products.filter((p) => p.cat === 'led');
const KITS = kits.filter((k) => k.display);
const JUMP = [['Why digital', '#why'], ['For shops', '#uses'], ['For schools and colleges', '#campus'], ['Display solutions', '#solutions'], ['Boards', '#boards'], ['What you get', '#inside'], ['Parts and kits', '#parts'], ['How to order', '#order'], ['Design your board', '#studio']];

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
      <PageHero name={d.name} img="dis" alt={d.alt} title="The sign that brings people in."
        lede="LED boards for shops, schools, colleges and roads. Seen after dark, and changed from your phone in a minute.">
        <div className="btn-row">
          <Button href={waLink('Hello Ananta Ions, I want an LED board. Where it will go: ')} size="lg">Ask for a price on WhatsApp</Button>
          <Button href="#why" variant="line" size="lg">See what a board does</Button>
        </div>
      </PageHero>

      <nav className="jump" aria-label="In Displays"><div className="container">{JUMP.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div></nav>

      <Section soft labelledBy="why-title" id="why">
        <SectionHead id="why-title" title="Why go digital"
          lede="A sign has one job: to make somebody stop, read and walk in. Here is what a digital board does that a painted one cannot." />
        <Advantages />
      </Section>

      <Section labelledBy="uses-title" id="uses">
        <SectionHead id="uses-title" title="One board, a new message for every hour"
          lede="A painted sign says the same thing for years. This is one shop front through a single day. Pick a business close to yours." />
        <ShopDay />
      </Section>

      <Section soft labelledBy="campus-title" id="campus">
        <SectionHead id="campus-title" title="A school day, run from the boards"
          lede="Which class is where, which period is on, what changed, and who must know. Pick a moment, or let the day run." />
        <CampusDay />
        <p className="pick__fine">Sample messages. Single boards are made to order today. The network that updates a whole campus from one place is <a href="#p10-display-controller">in development, and you can try it here</a>.</p>
      </Section>

      <Section labelledBy="versus-title" id="compare">
        <SectionHead id="versus-title" title="Painted sign or digital board?" />
        <Compare />
        <h3 className="d-3 payback__title">When does it pay for itself?</h3>
        <Payback />
      </Section>

      <Section soft labelledBy="sol-title" id="solutions">
        <SectionHead id="sol-title" title="Display solutions"
          lede="Complete products built around a board: the screen, its controller, the frame and the software to change what it says." />
        <Solutions />
      </Section>

      <Section labelledBy="boards-title" id="boards">
        <SectionHead id="boards-title" title="Two series, three sizes"
          lede="Jyoti is single colour, made for clear text. Rangoli is full colour, made for logos and pictures." />
        <BoardSeries />
      </Section>

      <Section soft labelledBy="inside-title" id="inside">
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

      <Section labelledBy="q-title" id="questions">
        <SectionHead id="q-title" title="Before you decide" />
        <Questions />
      </Section>

      <Section soft labelledBy="studio-title" id="studio">
        <SectionHead id="studio-title" title="Now design yours"
          lede="The board design studio: choose single or full colour, set width and height, and type your text. The price changes as you go." />
        <span id="pricing" /><span id="size" />
        <BoardStudio />
      </Section>

      <CtaStrip title="Where will your board go?" cta={{ label: 'Get a quote', href: '/start/?service=display' }} />
    </Layout>
  );
}
