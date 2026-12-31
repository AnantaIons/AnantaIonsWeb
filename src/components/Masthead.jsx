import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Icon from './Icon.jsx';
import Mark from './Mark.jsx';
import Button from './Button.jsx';
import QuoteBasket from './QuoteBasket.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { nav, primaryCta } from '../content/site.js';
import { companyOf } from '../content/divisions.js';

/* The four kinds of work we lead with, About and Contact, the same on every
   width (content/divisions.js, `main`). Projects sits under Engineering: it opens below that link on a
   wide screen, on hover or with the keyboard, and is listed under it in the
   phone menu. The header stays at the top: it moves out of the way when the
   visitor scrolls down and comes back as soon as they scroll up, or reach it
   with the keyboard.

   A page that belongs to one of our companies gets a second row: that
   company's name and its own menu, in its own colour.

   The usual rules of a header hold (owner, 31 Dec 2026): logo on the left and
   it leads home, plain words in the menu, the current page marked, one button
   on the right, a menu button on phones, everything reachable by keyboard. */
export default function Masthead({ current = '', opens = '', own }) {
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState(false);         // Escape puts the small menu away
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [over, setOver] = useState(opens);         // how light the picture under the header is: 'night', 'daylight' or the page's own
  const btn = useRef(null);

  useEffect(() => {
    const onOver = (e) => setOver(e.detail); window.addEventListener('ai-over', onOver);   // the story on Home tells it part by part
    const first = opens && !document.querySelector('.tale') && document.querySelector('main > section');
    const io = first ? new IntersectionObserver(([e]) => setOver(e.isIntersecting ? opens : ''), { rootMargin: '0px 0px -94% 0px' }) : null; io?.observe(first);
    return () => { window.removeEventListener('ai-over', onOver); io?.disconnect(); };
  }, []);

  useEffect(() => {
    let last = window.scrollY; let jump = 0;
    const check = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 12);
      if (performance.now() < jump) { last = y; setAway(false); return; }
      if (y > 80 && Math.abs(y - last) < 6) return;   // a resting finger is not a scroll
      setAway(y > 80 && y > last);
      last = y;
    };
    /* A link to a place on this page leaves room for the header above that
       place, so the header stays for the length of the jump. */
    const onJump = (e) => { const a = e.target.closest?.('a[href*="#"]'); if (a && a.pathname === window.location.pathname && a.hash.length > 1) jump = performance.now() + 1500; };
    check();
    window.addEventListener('scroll', check, { passive: true }); document.addEventListener('click', onJump);
    return () => { window.removeEventListener('scroll', check); document.removeEventListener('click', onJump); };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('has-menu');
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const wide = window.matchMedia('(min-width: 900px)'); const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey); wide.addEventListener('change', onWide);
    return () => { document.documentElement.classList.remove('has-menu'); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);

  const co = companyOf(current);
  const shop = current.startsWith('/shop/') || current === '/displays/';
  const here = (n) => current.startsWith(n.href) || !!n.under?.some((u) => current.startsWith(u.href));
  const link = (n, cls) => <a className={cls} href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>;

  return (
    <header {...own} className={`masthead${over && !open ? ` ${over}` : ''}${scrolled ? ' is-scrolled' : ''}${away ? ' is-away' : ''}${open ? ' is-open' : ''}`}>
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
      {co ? (
        <nav className="co" aria-label={co.name} data-tone={co.tone}>
          <a className="co__name" href={path(co.route)} aria-current={current === co.route ? 'page' : undefined}>{co.name}</a>
          <ul>{co.links.map(([l, h]) => <li key={h}><a href={path(h)} aria-current={current === h ? 'page' : undefined}>{l}</a></li>)}</ul>
        </nav>
      ) : null}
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
