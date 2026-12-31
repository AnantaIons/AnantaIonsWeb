import Mark from './Mark.jsx';
import Cycle from './Cycle.jsx';
import WhatsAppFab from './WhatsAppFab.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { divisions } from '../content/divisions.js';
import { owner } from '../content/owner.js';

/* A clear map of the site: from the end of any page a visitor can go anywhere. */
const groups = [
  ['Divisions', divisions.map((d) => [d.short, d.route])],
  ['LED displays', [
    ['Boards and prices', '/displays/#boards'],
    ['Design your board', '/displays/#studio'],
    ['Shops and schools', '/displays/#uses'],
    ['Display solutions', '/displays/#solutions'],
    ['How to order', '/displays/#order'],
    ['Parts and kits', '/displays/#parts'],
  ]],
  ['Our work', [
    ['Projects', '/projects/'],
    ['Websites we design', '/digital/#work'],
    ['Learning', '/learn/'],
    ['Mentorship', '/learn/#mentorship'],
    ['Journal', '/journal/'],
    ['Explore', '/explore/'],
  ]],
  ['Company', [
    ['Home', '/'],
    ['About us', '/about/'],
    ...(owner.team.length ? [['Who does the work', '/about/#people']] : []),
    ['Careers', '/careers/'],
    ['Start a project', '/start/'],
    ['Contact', '/start/#contact'],
  ]],
];

export default function SiteFooter({ current }) {
  const year = new Date().getFullYear();
  const tel = contact.phone.value.replace(/\s/g, '');
  return (
    <footer className="site-footer">
      <Cycle current={current} />
      <div className="container">
        <div className="site-footer__top">
          <Mark size={40} />
          <p className="site-footer__line">Still reading? <span className="hand">say hello!</span></p>
          <ul className="site-footer__reach">
            <li><a href={`https://wa.me/${contact.whatsapp.value}`} rel="noopener noreferrer" target="_blank">WhatsApp<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a href={contact.instagram.value} rel="noopener noreferrer me" target="_blank">Instagram {contact.instagram.handle}<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a href={`tel:${tel}`}>{contact.phone.value}</a></li>
            <li><a href={`mailto:${contact.email.value}`}>{contact.email.value}</a></li>
          </ul>
        </div>
        <nav className="site-footer__map" aria-label="All sections">
          {groups.map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([l, h]) => <li key={h}><a href={path(h)} aria-current={current === h ? 'page' : undefined}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
        <div className="site-footer__end">
          <p>© {year} Ananta Ions. Made in India.</p>
          <ul>
            <li><a href={contact.github.value} rel="noopener noreferrer me" target="_blank">GitHub<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a href={path('/llms.txt')}>For AI agents</a></li>
          </ul>
        </div>
      </div>
      <WhatsAppFab />
    </footer>
  );
}
