import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Icon from './Icon.jsx';
import Mark from './Mark.jsx';
import Button from './Button.jsx';
import QuoteBasket from './QuoteBasket.jsx';
import { nav, primaryCta } from '../content/site.js';
import { divisions } from '../content/divisions.js';

/* One menu for every width. On a wide screen the header also shows the main
   links; "Divisions" opens a picture menu of the six. */
export default function Masthead({ current = '' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef(null);
  const from = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('has-menu');
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); from.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => { document.documentElement.classList.remove('has-menu'); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const toggle = (e) => { from.current = e.currentTarget; setOpen((v) => !v); };
  const inDivision = divisions.some((d) => current.startsWith(d.route) && !nav.some((n) => n.href === d.route));
  const shop = current.startsWith('/shop/');

  return (
    <header className={`masthead${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="masthead__inner">
        <a className="wordmark" href={path('/')} aria-label="Ananta Ions, home">
          <Mark size={34} />
          <span>Ananta Ions</span>
        </a>
        <nav className="masthead__nav" aria-label="Main">
          <button type="button" className={`masthead__link${inDivision ? ' is-active' : ''}`} aria-expanded={open} aria-controls="site-menu" onClick={toggle}>
            Divisions
          </button>
          {nav.map((n) => (
            <a key={n.href} className={`masthead__link${current.startsWith(n.href) ? ' is-active' : ''}`} href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>
          ))}
        </nav>
        <div className="masthead__tools">
          {shop ? <QuoteBasket /> : null}
          <Button href={path(primaryCta.href)} size="sm" className="masthead__cta">{primaryCta.label}</Button>
          <button type="button" ref={btn} className="masthead__toggle" aria-expanded={open} aria-controls="site-menu" onClick={toggle}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      <div className="menu" id="site-menu" hidden={!open}>
        <div className="menu__inner">
          <ul className="menu__divisions">
            {divisions.map((d) => (
              <li key={d.id}>
                <a href={path(d.route)} aria-current={current.startsWith(d.route) ? 'page' : undefined}>
                  {open ? <img src={path(`/world/p_${d.id}.webp`)} alt="" width="360" height="360" /> : null}
                  <span>{d.short}</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="menu__more">
            {[...nav, { label: 'College projects', href: '/college-projects/' }, { label: 'Journal', href: '/journal/' }, { label: 'Contact', href: '/start/' }].map((n) => (
              <li key={n.href}><a href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
