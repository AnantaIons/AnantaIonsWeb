import Layout from '../components/Layout.jsx';
import Case from '../components/Case.jsx';
import { PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { labProjects } from '../content/projects.js';

export default function Projects() {
  return (
    <Layout current="/projects/">
      <PageHero title="What is on our bench" lede="Six projects, each with its block diagram. The ring beside the name shows how far it has really got, and some of them run right here in your browser.">
        <p className="elsewhere">Videos of a board running are on Instagram, <a href={contact.instagram.value} target="_blank" rel="noopener noreferrer">{contact.instagram.handle}<span className="visually-hidden"> (opens in a new tab)</span></a>. LED boards are in <a href={path('/displays/#projects')}>Ananta Displays</a>, and websites are in <a href={path('/digital/#work')}>Ananta Digital</a>.</p>
      </PageHero>
      {labProjects.map((p) => <Case key={p.id} p={p} />)}
      <CtaStrip title="What should be the seventh?" />
    </Layout>
  );
}
