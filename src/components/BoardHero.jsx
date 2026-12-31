import { useState } from 'react';
import LedBoard, { LED_COLOURS } from './LedBoard.jsx';
import Say from './Say.jsx';
import LedPicker, { useLed } from './LedPicker.jsx';
import BoardPrice from './BoardPrice.jsx';
import { lay } from '../content/uses.js';
import { boardPrice, inr, sizeText } from '../content/pricing.js';
import { waLink } from '../lib/wa.js';

/* The product opens its own page: a board as wide as the screen. Type a name
   and it is on the board; the price beside it is the price of that very board.
   Phones get a board they can read at arm's length, with its own price. */
const START = 'GUPTA SWEETS';
const WIDE = [6, 2]; const PHONE = [4, 3];
const clean = (t) => t.toUpperCase().replace(/[^A-Z0-9 .,!?:'/&+()#@%₹·-]/g, '').replace(/ +/g, ' ').slice(0, 44);

/* The largest letters that fit; what does not fit runs across, as it does on a
   real board. */
const wide = (t) => lay(t.length <= 10 ? [[t, 3, 'a']] : t.length <= 16 ? [[t, 2, 'a']] : [[`${t} · `, 3, 'a', { run: true }]], WIDE);
const phone = (t) => {
  const w = t.split(' ');
  const two = w.slice(1).map((_, i) => [w.slice(0, i + 1).join(' '), w.slice(i + 1).join(' ')]).sort((p, q) => Math.max(...p.map((l) => l.length)) - Math.max(...q.map((l) => l.length)))[0];
  if (t.length <= 7) return lay([[t, 3, 'a']], PHONE);
  if (two && two.every((l) => l.length <= 10)) return lay(two.map((l) => [l, 2, 'a']), PHONE);
  return lay(t.length <= 10 ? [[t, 2, 'a']] : [[`${t} · `, 3, 'a', { run: true }]], PHONE);
};

export default function BoardHero({ title, lede }) {
  const [text, setText] = useState('');
  const [led, setLed] = useLed();
  const colour = led || 'amber';
  const words = clean(text).trim() || START;
  const hindi = /[\u0900-\u097F]/.test(text);
  const offer = (panels, cls) => {
    const size = sizeText(panels);
    return (
      <div className={`bhero__offer ${cls}`}>
        <p><span>This board, {size}</span> <BoardPrice as="strong" className="" note={false} panels={panels} /> <span>+ GST</span></p>
        <a className="btn btn--primary btn--lg" target="_blank" rel="noopener noreferrer"
          href={waLink(`Hello Ananta Ions, I want the ${size} single colour LED board (${inr(boardPrice(panels, 'single').price)} + GST), ${colour}.${text.trim() ? ` It should say: ${hindi ? text : words}` : ''}`)}>
          Order this board<span className="visually-hidden"> on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    );
  };
  return (
    <section className="bhero night" aria-labelledby="page-title" style={{ '--g': LED_COLOURS[colour].glow }}>
      <div className="bhero__board">
        <LedBoard id="bh-w" panels={WIDE} items={wide(words)} colour={colour} framed={false} />
        <LedBoard id="bh-p" panels={PHONE} items={phone(words)} colour={colour} framed={false} />
      </div>
      <div className="container bhero__in">
        <div>
          <Say as="h1" className="d-1" id="page-title">{title}</Say>
          <p className="lede">{lede}</p>
        </div>
        <div className="bhero__try">
          <label htmlFor="bh-name">See your words lit up</label>
          <input id="bh-name" type="text" value={text} placeholder="Enter your tagline" maxLength={44} autoComplete="off" onInput={(e) => setText(e.currentTarget.value)} />
          {hindi ? <p className="bhero__hint" role="status">Hindi works on the real board. See it in the <a href="#studio">designer below</a>.</p> : null}
          <LedPicker value={colour} onPick={setLed} />
          {offer(WIDE, 'is-wide')}{offer(PHONE, 'is-phone')}
        </div>
      </div>
    </section>
  );
}
