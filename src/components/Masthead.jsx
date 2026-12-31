import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Icon from './Icon.jsx';
import Mark from './Mark.jsx';
import Button from './Button.jsx';
import QuoteBasket from './QuoteBasket.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { nav, primaryCta } from '../content/site.js';
import { divisions } from '../content/divisions.js';

/* One menu for every width. On a wide screen the header also shows the main
   links; "Divisions" opens a picture menu of the six. The header stays at the
   top: it moves out of the way when the visitor scrolls down and comes back as
   soon as they scroll up, or reach it with the keyboard. */
export default function Masthead({ current = '' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const btn = useRef(null);
  const from = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    const check = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 12);
      if (y > 80 && Math.abs(y - last) < 6) return;   // a resting finger is not a scroll
      setAway(y > 80 && y > last);
      last = y;
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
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
  const shop = current.startsWith('/shop/') || current === '/displays/';

  return (
    <header className={`masthead${scrolled ? ' is-scrolled' : ''}${away ? ' is-away' : ''}${open ? ' is-open' : ''}`}>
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
          <ThemeToggle />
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
              <li key={d.id} data-tone={d.tone}>
                <a href={path(d.route)} aria-current={current.startsWith(d.route) ? 'page' : undefined}>
                  {open ? <img src={path(`/world/p_${d.id}.webp`)} alt="" width="360" height="360" /> : null}
                  <span>{d.short}</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="menu__more">
            {[...nav, { label: 'Careers', href: '/careers/' }, { label: 'Journal', href: '/journal/' }, { label: 'Contact', href: '/start/' }].map((n) => (
              <li key={n.href} className={nav.includes(n) ? 'menu__same' : undefined}><a href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
