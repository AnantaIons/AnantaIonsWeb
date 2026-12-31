import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import PcbExplorer from '../components/PcbExplorer.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { labProjects } from '../content/projects.js';
import { APPROACH } from '../content/approach.js';
import { stories } from '../content/notebook.js';
import { Note, Story } from '../components/Hand.jsx';

export default function Engineering() {
  const d = divisionById.engineering;
  return (
    <Layout current="/engineering/">
      <PageHero img="eng" alt={d.alt} title="We write firmware and design circuits."
        lede="Mostly for things that stand alone somewhere: a pump in a field, a board on a wall, a sensor on a factory floor.">
        <div className="btn-row">
          <Button href={path('/start/?service=engineering')} size="lg">Discuss your product</Button>
          <Button href="#board" variant="line" size="lg">Explore a circuit board</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title" id="what">
        <SectionHead id="svc-title" title="What we can take on" />
        <Services items={d.sectors} />
      </Section>

      <Section soft labelledBy="board-title" id="board">
        <SectionHead id="board-title" title="Take a controller apart"
          lede="Tap a part. We tell you what it does and where people usually get it wrong." />
        <PcbExplorer />
      </Section>

      <section className="section notebook" id="notebook" aria-labelledby="nb-title">
        <div className="container">
          <div className="notebook__head"><h2 className="d-2" id="nb-title">From the notebook</h2><p className="lede">What went wrong, and what we did. If you want to know how somebody works, ask them this.</p></div>
          <div className="notebook__grid"><Story s={stories.clockwave} /><Story s={stories.ringing} /><Story s={stories.chip} /><Story s={stories.gate} /></div>
        </div>
      </section>

      <Section labelledBy="work-title" id="work" className="bench">
        <h2 className="d-2" id="work-title">On our bench now</h2>
        <Note className="bench__note">the ring shows how far each one <em>really</em> is</Note>
        <ul className="prows">{labProjects.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
        <p className="notebook__more"><a className="link-more" href={path('/projects/')}>All projects, with their block diagrams</a></p>
      </Section>

      <Section soft labelledBy="steps-title" id="how">
        <SectionHead id="steps-title" title="How it goes" />
        <Trace steps={APPROACH} />
      </Section>

      <CtaStrip title="What should yours do?" cta={{ label: 'Discuss your product', href: '/start/?service=engineering' }} />
    </Layout>
  );
}
