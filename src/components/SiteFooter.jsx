import Mark from './Mark.jsx';
import Cycle from './Cycle.jsx';
import WhatsAppFab from './WhatsAppFab.jsx';
import { path } from '../lib/paths.js';
import { contact, nav } from '../content/site.js';
import { divisions } from '../content/divisions.js';

/* Kept short on purpose: how to reach us, and the few pages the header does
   not already show. The header stays with the visitor all the way down, so its
   links are not repeated here. */
export default function SiteFooter({ current }) {
  const year = new Date().getFullYear();
  const tel = contact.phone.value.replace(/\s/g, '');
  return (
    <footer className="site-footer">
      <Cycle current={current} />
      <div className="container">
        <div className="site-footer__top">
          <Mark size={56} />
          <p className="site-footer__line">Engineering beyond the ordinary.</p>
          <ul className="site-footer__reach">
            <li><a href={`https://wa.me/${contact.whatsapp.value}`} rel="noopener noreferrer" target="_blank">WhatsApp<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a href={`tel:${tel}`}>{contact.phone.value}</a></li>
            <li><a href={`mailto:${contact.email.value}`}>{contact.email.value}</a></li>
          </ul>
        </div>
        {/* Only shown when scripts are off, where the header menu cannot open. */}
        <ul className="site-footer__pages">
          {[...divisions.map((d) => [d.name, d.route]), ...nav.map((n) => [n.label, n.href])].map(([l, h]) => <li key={h}><a href={path(h)}>{l}</a></li>)}
        </ul>
        <div className="site-footer__end">
          <p>© {year} Ananta Ions. Made in India.</p>
          <ul>
            <li><a href={path('/careers/')}>Careers</a></li>
            <li><a href={path('/journal/')}>Journal</a></li>
            <li><a href={contact.github.value} rel="noopener noreferrer me" target="_blank">GitHub<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a href={path('/llms.txt')}>For AI agents</a></li>
          </ul>
        </div>
      </div>
      <WhatsAppFab />
    </footer>
  );
}
