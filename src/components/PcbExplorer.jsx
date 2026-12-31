import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';

/* A generic connected controller (not any client's or our own product),
   modelled in 3D by scripts/world-3d/props.py. The view glides from part to
   part by itself and stops as soon as someone chooses one. Every marker is a
   real button, so it works with a keyboard and a screen reader. */

const PARTS = [
  { id: 'mcu', x: 49.5, y: 44.5, title: 'Microcontroller', body: 'The brain. It runs the firmware we write: reading sensors, making decisions, driving outputs. Choosing the right one (pins, memory, power, price, availability) is the first engineering decision.', skill: 'Firmware in C / C++, RTOS where it helps' },
  { id: 'antenna', x: 79.1, y: 31.4, title: 'Wi-Fi / Bluetooth antenna', body: 'A printed antenna needs copper-free space around it. Put a ground plane or a metal box too close and the range drops sharply.', skill: 'RF-aware layout, connectivity firmware' },
  { id: 'regulator', x: 23.1, y: 26.4, title: 'Voltage regulator', body: 'Turns 12 V or 5 V input into the clean 3.3 V the chip needs. Under-sized regulators overheat; noisy ones cause random resets.', skill: 'Power design and thermal checks' },
  { id: 'crystal', x: 30.9, y: 56.3, title: 'Crystal', body: 'Sets the clock. Serial links, timers and radio all depend on it being accurate and laid out close to the chip.', skill: 'Clock and timing design' },
  { id: 'shifter', x: 60.5, y: 66.8, title: 'Level shifter', body: 'Lets a 3.3 V controller talk safely to 5 V parts such as relay boards and older sensors. Skipping it is a common cause of odd faults and damaged pins.', skill: 'Interface and signal-integrity design' },
  { id: 'gsm', x: 78.0, y: 50.4, title: 'GSM module', body: 'Sends and receives SMS and calls. It draws short bursts of high current, so its power supply needs its own capacitors.', skill: 'GSM / AT-command firmware' },
  { id: 'connector', x: 86.5, y: 72.3, title: 'Output connector', body: 'Where the board meets the outside world: motors, relays and sensors. Connectors get protection against wrong wiring and static.', skill: 'Robust I/O and protection' },
  { id: 'usb', x: 9.9, y: 51.1, title: 'USB / programming port', body: 'Used to load firmware and debug. Production boards also get a way to update firmware without opening the box.', skill: 'Bootloaders and over-the-air updates' },
];

const ZOOM = 1.75;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function PcbExplorer() {
  const [active, setActive] = useState('mcu');
  const [near, setNear] = useState(false);       // close view, or the whole board
  const [tour, setTour] = useState(false);
  const root = useRef(null);
  const part = PARTS.find((p) => p.id === active);
  const choose = (id) => { setTour(false); setActive(id); setNear(true); };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTour(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!tour) return undefined;
    const id = setTimeout(() => {
      if (!near) { setNear(true); return; }
      setActive((a) => PARTS[(PARTS.findIndex((p) => p.id === a) + 1) % PARTS.length].id);
    }, near ? 5200 : 1800);
    return () => clearTimeout(id);
  }, [tour, near, active]);

  /* Keep the edge of the picture outside the frame while it is close. */
  const lim = ((ZOOM - 1) / ZOOM) * 50;
  const move = near ? `scale(${ZOOM}) translate(${clamp(50 - part.x, -lim, lim)}%, ${clamp(50 - part.y, -lim, lim)}%)` : 'none';
  return (
    <div className="pcb" ref={root}>
      <div className="pcb__stage">
        <div className={`pcb__world${near ? ' is-near' : ''}`} style={{ transform: move }}>
          <img src={path('/work/controller.webp')} alt="A connected controller board: microcontroller, GSM module, antenna, regulator, crystal, level shifter, USB port and screw terminals" width="1800" height="1125" loading="lazy" />
          {PARTS.map((p) => (
            <button key={p.id} type="button" className={`pcb__spot${active === p.id ? ' is-active' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={active === p.id} onClick={() => choose(p.id)}>
              <span className="visually-hidden">{p.title}</span>
            </button>
          ))}
        </div>
        <Drawn />
        <div className="pcb__tools">
          <button type="button" className="demo__chip" onClick={() => { setTour(false); setNear(!near); }}>{near ? 'Whole board' : 'Look closer'}</button>
          <button type="button" className="demo__chip" aria-pressed={tour} onClick={() => setTour(!tour)}>{tour ? 'Pause tour' : 'Play tour'}</button>
        </div>
      </div>

      <div className="pcb__panel" aria-live={tour ? 'off' : 'polite'}>
        <h3 className="d-3">{part.title}</h3>
        <p>{part.body}</p>
        <p className="pcb__skill"><span>What we do here</span>{part.skill}</p>
        <div className="pcb__list" role="group" aria-label="Choose a component">
          {PARTS.map((p) => (
            <button key={p.id} type="button" className={`demo__chip${active === p.id ? ' is-active' : ''}`}
              aria-pressed={active === p.id} onClick={() => choose(p.id)}>{p.title}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
