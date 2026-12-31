import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Icon from './Icon.jsx';
import Mark from './Mark.jsx';
import Button from './Button.jsx';
import QuoteBasket from './QuoteBasket.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { nav, primaryCta } from '../content/site.js';

/* Five links, the same on every width: LED Boards, Websites, Engineering, About
   and Contact. Projects sits under Engineering: it opens below that link on a
   wide screen, on hover or with the keyboard, and is listed under it in the
   phone menu. The header stays at the top: it moves out of the way when the
   visitor scrolls down and comes back as soon as they scroll up, or reach it
   with the keyboard. */
export default function Masthead({ current = '' }) {
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState(false);         // Escape puts the small menu away
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const btn = useRef(null);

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
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const wide = window.matchMedia('(min-width: 900px)'); const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey); wide.addEventListener('change', onWide);
    return () => { document.documentElement.classList.remove('has-menu'); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);

  const shop = current.startsWith('/shop/') || current === '/displays/';
  const here = (n) => current.startsWith(n.href) || !!n.under?.some((u) => current.startsWith(u.href));
  const link = (n, cls) => <a className={cls} href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>;

  return (
    <header className={`masthead${scrolled ? ' is-scrolled' : ''}${away ? ' is-away' : ''}${open ? ' is-open' : ''}`}>
      <div className="masthead__inner">
        <a className="wordmark" href={path('/')} aria-label="Ananta Ions, home">
          <Mark size={34} />
          <span>Ananta Ions</span>
        </a>
        <nav className="masthead__nav" aria-label="Main">
          <ul className={shut ? 'is-shut' : undefined}>
            {nav.map((n) => (
              <li key={n.href} onMouseLeave={() => setShut(false)}
                onKeyDown={(e) => { if (e.key === 'Escape' && n.under) { e.currentTarget.querySelector('a').focus(); setShut(true); } }}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setShut(false); }}>
                {link(n, `masthead__link${here(n) ? ' is-active' : ''}`)}
                {n.under ? <ul className="masthead__under">{n.under.map((u) => <li key={u.href}>{link(u, 'masthead__link')}</li>)}</ul> : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className="masthead__tools">
          <ThemeToggle />
          {shop ? <QuoteBasket /> : null}
          <Button href={path(primaryCta.href)} size="sm" className="masthead__cta" aria-current={current === primaryCta.href ? 'page' : undefined}>{primaryCta.label}</Button>
          <button type="button" ref={btn} className="masthead__toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      <nav className="menu" id="site-menu" aria-label="Menu" hidden={!open}>
        <ul>
          {[...nav, primaryCta].map((n) => (
            <li key={n.href}>
              {link(n)}
              {n.under ? <ul>{n.under.map((u) => <li key={u.href}>{link(u)}</li>)}</ul> : null}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
