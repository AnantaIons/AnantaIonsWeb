import { useEffect, useRef, useState } from 'react';
import LedBoard from './LedBoard.jsx';
import LedPicker from './LedPicker.jsx';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';
import { BOARDS, TIMES, SHOPS, CAMPUS, PLACES, lay, linesFor } from '../content/uses.js';
import { Ask } from './WhyDigital.jsx';
import RECT from '../content/scenes.json';

/* The pitch: what a digital board does through a working day.
   The pictures come from scripts/world-3d/days.py with empty boards; the
   messages are live LED drawings laid exactly over them (scenes.json says
   where). The scene runs by itself while it is on screen, stops as soon as the
   visitor picks something, and has a pause button. Shops, schools and colleges
   share the one place; a link to #campus opens it on the school. */

function useDay(count, ms) {
  const root = useRef(null);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlay(false); }, []);
  useEffect(() => {
    if (!play) return undefined;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setI((k) => (k + 1) % count), ms);
    }, { threshold: 0.35 });
    io.observe(root.current);
    return () => { clearInterval(id); io.disconnect(); };
  }, [play, count, ms]);
  return { root, i: i % count, play, setPlay, start: () => setI(0), pick: (k) => { setI(k); setPlay(false); } };
}

const Board = ({ id, kind, lines, led }) => <LedBoard id={id} panels={BOARDS[kind]} items={lay(lines, BOARDS[kind])} framed={false} full={led === 'full'} colour={led === 'full' ? 'amber' : led} />;
const at = (k) => ({ left: `${RECT[k][0]}%`, top: `${RECT[k][1]}%`, width: `${RECT[k][2]}%`, height: `${RECT[k][3]}%` });

const Clock = ({ list, i, pick, label }) => (
  <div className="day__times" role="group" aria-label={label}>
    {list.map((t, k) => (
      <button key={t.time + t.title} type="button" aria-pressed={k === i} className={`day__time${t.urgent ? ' is-urgent' : ''}`} onClick={() => pick(k)}><span>{t.time}</span>{t.title}</button>
    ))}
  </div>
);

const KINDS = [
  ...SHOPS.map((s) => ({ id: s.id, name: s.name, ask: 'shop', label: 'Time of day', shop: s,
    list: TIMES.map((t) => ({ time: t.time, title: t.label, id: t.id, say: s.why })) })),
  ...CAMPUS.map((c) => ({ id: c.id, name: c.name, ask: c.name.toLowerCase(), label: `Moments in a ${c.name.toLowerCase()} day`, list: c.moments })),
];
const SCHOOL = SHOPS.length;

export default function WorkDay() {
  const [who, setWho] = useState(0);
  const [led, setLed] = useState('full');
  const k = KINDS[who]; const s = k.shop;
  const d = useDay(k.list.length, s ? 3600 : 5200);
  const m = k.list[d.i];
  useEffect(() => {
    const to = () => { if (window.location.hash === '#campus') setWho(SCHOOL); };
    to(); window.addEventListener('hashchange', to);
    return () => window.removeEventListener('hashchange', to);
  }, []);
  const show = (id, place, kind) => <Board id={`cd-${id}`} kind={kind} lines={linesFor(m, place, kind)} led={led} />;
  const say = s ? `Hello Ananta Ions, I run a ${s.name.toLowerCase()} business and I want an LED board like the one on your website. My shop is in: `
    : `Hello Ananta Ions, I want LED boards for my ${k.ask}. Places: main gate, corridor, classrooms. Name and city: `;
  return (
    <div className="day" ref={d.root}>
      <div className="chips" role="group" aria-label="Your kind of place">
        {KINDS.map((x, i) => <button key={x.id} type="button" className="chip-btn" aria-pressed={i === who} onClick={() => { setWho(i); d.start(); }}>{x.name}</button>)}
      </div>
      <div className="day__in">
        <div>
          <div className="day__pic">
          <div className={`scene ${s ? 'scene--shop' : 'scene--hall'}`} aria-hidden="true">
            <div className="scene__in">
              {s ? TIMES.map((x) => <img key={x.id} className={x.id === m.id ? 'is-on' : ''} src={path(`/work/day/${x.id}.webp`)} alt="" width="1800" height="900" loading="lazy" />)
                : <img key="hall" className="is-on" src={path('/work/day/corridor.webp')} alt="" width="1800" height="900" loading="lazy" />}
              {s ? <div className="scene__board" style={at('shop')}><Board id="day-shop" kind="shop" lines={s.day[m.id]} led={led} /></div> : <>
                <div className="scene__board" style={at('notice')}>{show('notice', 'notice', 'notice')}</div>
                <div className="scene__board" style={at('a')}>{show('a', 'doorA', 'door')}</div>
                <div className="scene__board" style={at('b')}>{show('b', 'doorB', 'door')}</div>
              </>}
            </div>
          </div>
          <Drawn />
          <button type="button" className="day__play" onClick={() => d.setPlay(!d.play)}>{d.play ? 'Pause' : 'Play the day'}</button>
          </div>
          {s ? null : (
            <ul className="spots" aria-hidden="true">
              {PLACES.map(([p, name, kind]) => <li key={p} className={`spot spot--${kind}`}>{show(p, p, kind)}<span>{name}</span></li>)}
            </ul>
          )}
        </div>
        <div className="day__side">
          <Clock label={k.label} list={k.list} {...d} />
          <p className="day__say">{m.say}</p>
          <LedPicker full label="Boards" value={led} onPick={setLed} />
          <Ask label={`Get this for my ${k.ask}`} say={say} />
        </div>
      </div>
      <p className="visually-hidden">{s ? TIMES.map((x) => `${x.time}: ${s.day[x.id].map((l) => l[0]).join(', ')}`).join('. ')
        : m.urgent ? `Every board: ${m.all.join(', ')}` : [['notice', 'Notice board'], ...PLACES].map(([p, n]) => `${n}: ${m[p].map((l) => l[0].replace(/ +/g, ' ')).join(', ')}`).join('. ')}</p>
    </div>
  );
}
