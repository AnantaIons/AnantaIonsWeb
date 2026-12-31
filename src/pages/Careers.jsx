import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Mark from '../components/Mark.jsx';
import { Section, SectionHead, PageHero } from '../components/Ui.jsx';
import Button from '../components/Button.jsx';
import { path } from '../lib/paths.js';
import { Ink } from '../components/Hand.jsx';
import { contact } from '../content/site.js';
import { waLink } from '../lib/wa.js';
import { FIELDS, LOOK_FOR } from '../content/careers.js';

/* Work with us. The visitor picks a place and writes a short note, and the page
   turns it into a WhatsApp message or an email that they send themselves.
   Nothing is stored or sent from here. */
const GROUPS = [['Open now', FIELDS.filter((x) => x.open)], ['Or write to us about', FIELDS.filter((x) => !x.open)]];

export default function Careers() {
  const [id, setId] = useState(FIELDS[0].id);
  const [f, setF] = useState({ name: '', link: '', note: '', when: '', subject: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.currentTarget.value });
  const x = FIELDS.find((o) => o.id === id);
  const intern = x.open === 'Intern';
  const title = intern ? `${x.name} intern` : x.name;
  const text = [`Hello Ananta Ions, I would like to ${x.as ? `join you as ${x.as}` : 'work with you'}.`, !x.as && `Field: ${x.name}`, x.expert && f.subject && `Subject: ${f.subject}`,
    f.name && `Name: ${f.name}`, intern && f.when && `Free: ${f.when}`, f.link && `My work: ${f.link}`, f.note && `${x.expert ? 'A problem I solved' : 'Something I made'}: ${f.note}`].filter(Boolean).join('\n');
  const mail = `mailto:${contact.email.value}?subject=${encodeURIComponent(`Careers: ${title}`)}&body=${encodeURIComponent(text)}`;
  return (
    <Layout current="/careers/">
      <PageHero work="careers" name="Careers" title="Interns, and two experts."
        lede="Interns in software and electronics. And two people who know one subject so well that they can argue with us about it."
        alt="People working around a copper bench shaped like our ring. In the gap a gold ion glows above an empty place.">
        <div className="btn-row"><Button href="#apply" size="lg">See the open places</Button></div>
      </PageHero>

      <div className="tight">
        <Section labelledBy="field-title" id="fields">
          <SectionHead id="field-title" title="Where would you fit?" lede="Do not send a list of skills. Show us one thing you made, and tell us what was hard about it. A college project counts." />
          <div className="apply" id="apply">
            <div className="apply__fields" role="radiogroup" aria-label="Where you would fit">
              {GROUPS.map(([g, list]) => (
                <div key={g} role="group" aria-label={g}>
                  <p className="apply__group" aria-hidden="true">{g}</p>
                  {list.map((o) => (
                    <label key={o.id} className="apply__field">
                      <input type="radio" name="field" checked={o.id === id} onChange={() => setId(o.id)} />
                      {o.expert ? <Mark size={58} /> : o.id === 'next' ? <Ink name="next" /> : <img src={path(`/world/p_${o.id}.webp`)} alt="" width="64" height="64" loading="lazy" />}
                      <span>{o.open ? <em>{o.open}</em> : null}<strong>{o.name}</strong><span>{o.text}</span></span>
                    </label>
                  ))}
                </div>
              ))}
            </div>
            <form className="apply__form" onSubmit={(e) => e.preventDefault()} aria-labelledby="apply-title">
              <h3 className="d-3" id="apply-title">{title}</h3>
              <p className="apply__show">Show us: {x.show[0].toLowerCase() + x.show.slice(1)}</p>
              {x.expert ? <div className="field"><label htmlFor="ap-subject">Your subject</label><input id="ap-subject" value={f.subject} onInput={set('subject')} /></div> : null}
              <div className="field"><label htmlFor="ap-name">Your name</label><input id="ap-name" autoComplete="name" value={f.name} onInput={set('name')} /></div>
              <div className="field"><label htmlFor="ap-link">A link to your work <span className="field__hint">(optional)</span></label><input id="ap-link" inputMode="url" placeholder="Website, GitHub, LinkedIn or Drive" value={f.link} onInput={set('link')} /></div>
              {intern ? <div className="field"><label htmlFor="ap-when">When are you free, and for how long?</label><input id="ap-when" value={f.when} onInput={set('when')} /></div> : null}
              <div className="field"><label htmlFor="ap-note">{x.expert ? 'A hard problem you solved, and how' : 'One thing you made, and what was hard about it'}</label><textarea id="ap-note" value={f.note} onInput={set('note')} /></div>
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
