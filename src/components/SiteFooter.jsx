import Mark from './Mark.jsx';
import Kolam from './Kolam.jsx';
import WhatsAppFab from './WhatsAppFab.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { divisions } from '../content/divisions.js';

const COMPANY = [['Explore', '/explore/'], ['About', '/about/'], ['Projects', '/projects/'], ['Research', '/research/'], ['College projects', '/college-projects/'], ['Journal', '/journal/'], ['Contact', '/start/']];
const DIRECT = [['LED board prices', '/displays/#pricing'], ['Design your own board', '/displays/templates/'], ['Website templates', '/digital/#experience'], ['Component list', '/shop/#catalogue'], ['For AI agents', '/llms.txt']];

const Col = ({ title, links }) => (
  <div>
    <h2>{title}</h2>
    <ul>{links.map(([l, h]) => <li key={h}><a href={path(h)}>{l}</a></li>)}</ul>
  </div>
);

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const tel = contact.phone.value.replace(/\s/g, '');
  return (
    <footer className="site-footer">
      <Kolam />
      <div className="container">
        <div className="site-footer__top">
          <Mark size={76} />
          <p className="site-footer__line">Engineering beyond the ordinary.</p>
          <p className="site-footer__place">Made in India. Building for the world.</p>
        </div>
        <div className="site-footer__grid">
          <Col title="Divisions" links={divisions.map((d) => [d.name, d.route])} />
          <Col title="Company" links={COMPANY} />
          <Col title="Go straight to" links={DIRECT} />
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`tel:${tel}`}>{contact.phone.value}</a></li>
              <li><a href={`https://wa.me/${contact.whatsapp.value}`} rel="noopener noreferrer" target="_blank">WhatsApp<span className="visually-hidden"> (opens in a new tab)</span></a></li>
              <li><a href={`mailto:${contact.email.value}`}>{contact.email.value}</a></li>
              <li><a href={contact.github.value} rel="noopener noreferrer me" target="_blank">GitHub<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
        </div>
        <p className="site-footer__legal"><span>© {year} Ananta Ions</span><span>Technology. Engineering. Innovation.</span></p>
      </div>
      <WhatsAppFab />
    </footer>
  );
}
