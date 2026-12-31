import Mark from './Mark.jsx';
import Cycle from './Cycle.jsx';
import WhatsAppFab from './WhatsAppFab.jsx';
import { path } from '../lib/paths.js';
import { contact, site } from '../content/site.js';
import { owner } from '../content/owner.js';
import Where from './Where.jsx';

/* A clear map of the site: the four kinds of work we lead with, the company,
   and everything else under "More". Careers and Explore keep their pages but
   are not listed here (owner, 31 Dec 2026). */
const groups = [
  ['Engineering', [
    ['What we can take on', '/engineering/'],
    ['Projects', '/projects/'],
    ['Take a controller apart', '/engineering/#board'],
    ['From the notebook', '/engineering/#notebook'],
  ]],
  ['Research', [
    ['Artificial body parts', '/research/#body-parts'],
    ['Personal AI assistant', '/research/#assistant'],
    ['New medicine', '/research/#medicine'],
    ['Waste to resource', '/research/#chakra'],
  ]],
  ['Websites', [
    ['What we make', '/digital/'],
    ['Our website work', '/digital/#work'],
    ['Six demos to try', '/digital/#experience'],
  ]],
  ['LED Boards', [
    ['Boards and prices', '/displays/#boards'],
    ['Design your board', '/displays/#studio'],
    ['Shops and schools', '/displays/#uses'],
    ['Display solutions', '/displays/#solutions'],
    ['How to order', '/displays/#order'],
    ['Parts and kits', '/displays/#parts'],
  ]],
  ['Company', [
    ['Home', '/'],
    ['About us', '/about/'],
    ...(owner.team.length ? [['Who does the work', '/about/#people']] : []),
    ['Contact', '/start/'],
  ]],
  ['More', [
    ['Shop', '/shop/'],
    ['Learn', '/learn/'],
    ['Journal', '/journal/'],
    ['Design Studio', '/design-studio/'],
  ]],
];

/* The usual order of a footer (owner, 31 Dec 2026): who we are and how to
   reach us, the map of the site, then the legal line. */
export default function SiteFooter({ current }) {
  const year = new Date().getFullYear();
  const tel = contact.phone.value.replace(/\s/g, '');
  const away = <span className="visually-hidden"> (opens in a new tab)</span>;
  const legal = owner.policiesApproved ? [['Privacy', '/privacy/'], ['Warranty and returns', '/warranty/']] : [];
  return (
    <footer className="site-footer">
      <Cycle current={current} />
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="wordmark" href={path('/')} aria-label="Ananta Ions, home"><Mark size={38} /><span>Ananta Ions</span></a>
            <p>{site.kind} in India.</p>
          </div>
          <dl className="site-footer__reach">
            <div><dt>Phone</dt><dd><a href={`tel:${tel}`}>{contact.phone.value}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${contact.whatsapp.value}`} rel="noopener noreferrer" target="_blank">Send a message{away}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email.value}`}>{contact.email.value}</a></dd></div>
            {owner.address || owner.city || owner.gst ? <div><dt>Address</dt><dd><Where /></dd></div> : null}
          </dl>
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
            {legal.map(([l, h]) => <li key={h}><a href={path(h)}>{l}</a></li>)}
            <li><a href={contact.instagram.value} rel="noopener noreferrer me" target="_blank">Instagram{away}</a></li>
            <li><a href={contact.github.value} rel="noopener noreferrer me" target="_blank">GitHub{away}</a></li>
            <li><a href="#top">Back to top</a></li>
          </ul>
        </div>
      </div>
      <WhatsAppFab />
    </footer>
  );
}
