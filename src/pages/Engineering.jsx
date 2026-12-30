import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import PcbExplorer from '../components/PcbExplorer.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { labProjects } from '../content/projects.js';
import { APPROACH } from '../content/approach.js';

export default function Engineering() {
  const d = divisionById.engineering;
  return (
    <Layout current="/engineering/">
      <PageHero name={d.name} img="eng" alt={d.alt} title="Electronics and firmware that keep working."
        lede="We design the board, write the firmware and test the two together until the product can be left alone in the field.">
        <div className="btn-row">
          <Button href={path('/start/?service=engineering')} size="lg">Discuss your product</Button>
          <Button href="#board" variant="line" size="lg">Explore a circuit board</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title">
        <SectionHead id="svc-title" title="What we engineer" />
        <Services items={d.sectors} />
      </Section>

      <Section soft labelledBy="board-title" id="board">
        <SectionHead id="board-title" title="Take a connected controller apart"
          lede="Tap any part of the board to see what it does, and which decisions separate a demo from a product." />
        <PcbExplorer />
      </Section>

      <Section labelledBy="work-title" id="work">
        <SectionHead id="work-title" title="Systems from our lab" />
        <ul className="prows">{labProjects.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
      </Section>

      <Section soft labelledBy="steps-title">
        <SectionHead id="steps-title" title="How a project runs" />
        <Trace steps={APPROACH} />
      </Section>

      <CtaStrip title="Have a product idea that needs to work?" cta={{ label: 'Discuss your product', href: '/start/?service=engineering' }} />
    </Layout>
  );
}
