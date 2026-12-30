import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import { Section, SectionHead, PageHero } from '../components/Ui.jsx';
import Button from '../components/Button.jsx';
import { path } from '../lib/paths.js';
import { contact } from '../content/site.js';
import { waLink } from '../lib/wa.js';
import { FIELDS, LOOK_FOR, OPENINGS } from '../content/careers.js';

/* Work with us. The visitor picks a kind of work and writes a short note, and
   the page turns it into a WhatsApp message or an email that they send
   themselves. Nothing is stored or sent from here. */
const INTERNS = FIELDS.some((x) => x.intern);

export default function Careers() {
  const [pick, setPick] = useState(0);
  const [f, setF] = useState({ name: '', link: '', note: '', when: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.currentTarget.value });
  const field = FIELDS[pick]; const { intern } = field;
  const text = [intern ? `Hello Ananta Ions, I would like to join you as an intern in ${field.name.toLowerCase()}.` : `Hello Ananta Ions, I would like to work with you. Field: ${field.name}`, f.name && `Name: ${f.name}`, intern && f.when && `Free: ${f.when}`, f.link && `My work: ${f.link}`, f.note && `Something I made: ${f.note}`].filter(Boolean).join('\n');
  const mail = `mailto:${contact.email.value}?subject=${encodeURIComponent(`${intern ? 'Internship' : 'Work with you'}: ${field.name}`)}&body=${encodeURIComponent(text)}`;
  return (
    <Layout current="/careers/">
      <PageHero src="/work/careers.webp" small="/work/careers-small.webp" name="Careers" title="There is a place in the ring."
        lede={INTERNS ? 'We are looking for interns in software and electronics. The gap in our mark is for the next person who wants to build with us.' : 'Our mark is a ring that never closes. The gap is for the next person who wants to build with us.'}
        alt="People working around a copper bench shaped like our ring. In the gap a gold ion glows above an empty place.">
        <div className="btn-row"><Button href="#apply" size="lg">{INTERNS ? 'Apply as an intern' : 'Show us your work'}</Button></div>
      </PageHero>

      <div className="tight">
        <Section labelledBy="field-title" id="fields">
          <SectionHead id="field-title" title={INTERNS ? 'We are looking for interns' : OPENINGS.length ? 'Open posts' : 'What would you work on?'}
            lede={INTERNS ? 'Software and electronics. Show us something you made. A college project counts.' : 'Pick the work you like and write to us.'} />
          {OPENINGS.length ? (
            <ul className="posts">
              {OPENINGS.map((o) => <li key={o.title}><h3 className="d-3">{o.title}</h3><p className="posts__where">{[o.place, o.type].filter(Boolean).join(', ')}</p><p>{o.text}</p><ul className="checks">{o.needs.map((n) => <li key={n}>{n}</li>)}</ul></li>)}
            </ul>
          ) : null}
          <div className="apply" id="apply">
            <div className="apply__fields" role="radiogroup" aria-label="Kind of work">
              {FIELDS.map((x, i) => (
                <label key={x.id} className="apply__field">
                  <input type="radio" name="field" checked={i === pick} onChange={() => setPick(i)} />
                  <img src={path(`/world/p_${x.id}.webp`)} alt="" width="64" height="64" loading="lazy" />
                  <span>{x.intern ? <em>Intern wanted</em> : null}<strong>{x.name}</strong><span>{x.text}</span></span>
                </label>
              ))}
            </div>
            <form className="apply__form" onSubmit={(e) => e.preventDefault()} aria-labelledby="apply-title">
              <h3 className="d-3" id="apply-title">{intern ? `${field.name} intern` : field.name}</h3>
              <p className="apply__show">Show us: {field.show[0].toLowerCase() + field.show.slice(1)}</p>
              <div className="field"><label htmlFor="ap-name">Your name</label><input id="ap-name" autoComplete="name" value={f.name} onInput={set('name')} /></div>
              <div className="field"><label htmlFor="ap-link">A link to your work <span className="field__hint">(optional)</span></label><input id="ap-link" inputMode="url" placeholder="Website, GitHub, Instagram or Drive" value={f.link} onInput={set('link')} /></div>
              {intern ? <div className="field"><label htmlFor="ap-when">When are you free, and for how long?</label><input id="ap-when" value={f.when} onInput={set('when')} /></div> : null}
              <div className="field"><label htmlFor="ap-note">One thing you made, and what was hard about it</label><textarea id="ap-note" value={f.note} onInput={set('note')} /></div>
              <div className="btn-row">
                <Button href={waLink(text)} size="lg">Send on WhatsApp</Button>
                <Button href={mail} variant="line" size="lg">Send by email</Button>
              </div>
              <p className="price-note">Your note opens in your own app, and you press send. This page does not keep it.</p>
            </form>
          </div>
        </Section>

        <Section soft labelledBy="look-title">
          <div className="why__grid">
            <h2 className="d-2" id="look-title">Who fits in</h2>
            <div>
              <dl>{LOOK_FOR.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
              <p className="apply__learn">Want to practise first? <a href={path('/learn/')}>Build a real project with a mentor</a>.</p>
            </div>
          </div>
        </Section>
      </div>
    </Layout>
  );
}
