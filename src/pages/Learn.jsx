import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import { Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { library, LEVELS, ideas, mentor, steps, more } from '../content/learn.js';

const NAME = {
  'p10-led-module': 'P10 LED panels', 'smps-5v': 'a 5 V supply', 'panel-cables': 'panel cables', 'esp32-devkit': 'an ESP32', 'arduino-uno': 'an Arduino Uno',
  'arduino-mega': 'an Arduino Mega', attiny85: 'an ATtiny85', 'sim800-gsm': 'a GSM module', 'relay-module': 'a relay module',
};
const ext = (h) => /^https?:/.test(h);
const Go = ({ href, className, children }) => (ext(href)
  ? <a className={className} href={href} target="_blank" rel="noopener">{children}<span className="visually-hidden"> (opens in a new tab)</span></a>
  : <a className={className} href={path(href)}>{children}</a>);

export default function Learn() {
  const [level, setLevel] = useState(-1);
  const shown = library.filter((p) => level < 0 || p.level === level);
  return (
    <Layout current="/learn/">
      <PageHero name="Ananta Learning" img="learn" alt="An ESP32 board wired to an LED panel that spells LEARN, beside a copper screwdriver"
        title="Learn by building the real thing."
        lede="Every project from our bench, small and large, open to study. Build your own version, with an engineer to guide you.">
        <div className="btn-row">
          <Button href="#projects" size="lg">See the projects</Button>
          <Button href={path('/start/?service=college')} variant="line" size="lg">Ask for a mentor</Button>
        </div>
      </PageHero>

      <Section labelledBy="mentor-title" id="mentorship">
        <div className="why__grid">
          <div>
            <h2 className="d-2" id="mentor-title">You build. We mentor.</h2>
            <p className="lede learn__promise">We do not hand over finished projects. We help you finish your own, so the work, the code and the credit are yours.</p>
          </div>
          <dl>{mentor.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </Section>

      <Section soft labelledBy="lib-title" id="projects">
        <SectionHead id="lib-title" title="The project library"
          lede="Start where you are comfortable and move up. Each one shows its real stage, including the ones we are still working out." />
        <div className="lib__filter" role="group" aria-label="Filter by level">
          {['All projects', ...LEVELS].map((l, i) => (
            <button key={l} type="button" className={`demo__chip${level === i - 1 ? ' is-active' : ''}`} aria-pressed={level === i - 1} onClick={() => setLevel(i - 1)}>{l}</button>
          ))}
        </div>
        <ul className="lib">
          {shown.map((p) => (
            <li key={p.id} id={p.id} className="lib__card">
              <img src={path(p.img)} alt="" width="900" height="562" loading="lazy" />
              <div className="lib__body">
                <p className="lib__meta"><span>{LEVELS[p.level]}</span><span>{p.stage}</span></p>
                <h3 className="h-2">{p.title}</h3>
                <p>{p.text}</p>
                <p className="lib__label">You will learn</p>
                <ul className="lib__learn">{p.learn.map((x) => <li key={x}>{x}</li>)}</ul>
                {p.parts ? <p className="lib__parts">Uses {p.parts.map((id, i) => <span key={id}>{i ? (i === p.parts.length - 1 ? ' and ' : ', ') : ''}<a href={path(`/shop/${id}/`)}>{NAME[id]}</a></span>)}.</p> : null}
                {p.href ? <Go href={p.href} className="link-more">{p.cta}</Go> : null}
              </div>
            </li>
          ))}
          {level < 0 ? (
            <li className="lib__card lib__card--yours">
              <img src={path('/world/p_next.webp')} alt="" width="360" height="360" loading="lazy" />
              <div className="lib__body">
                <h3 className="h-2">Your project</h3>
                <p>The next one here could be yours. Bring an idea that is not on this page.</p>
                <a className="link-more" href={path('/start/?service=college')}>Tell us your idea</a>
              </div>
            </li>
          ) : null}
        </ul>
      </Section>

      <Section labelledBy="steps-title">
        <SectionHead id="steps-title" title="How we work through a project" />
        <Trace steps={steps} />
        <p className="learn__safe">Learn on low voltage first. Anything connected to mains power needs an experienced person beside you.</p>
      </Section>

      <Section soft labelledBy="ideas-title" id="ideas">
        <SectionHead id="ideas-title" title="Ideas waiting for a builder" lede="We have not built these. Take one and make it yours." />
        <dl className="svc-list">{ideas.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
      </Section>

      <Section labelledBy="more-title" id="more">
        <h2 className="d-2" id="more-title">Keep learning</h2>
        <ul className="index-list">
          {more.map(([t, b, h]) => <li key={t}><Go href={h}><span>{t}</span><span>{b}</span></Go></li>)}
        </ul>
      </Section>

      <CtaStrip title="What do you want to build first?" cta={{ label: 'Ask for a mentor', href: '/start/?service=college' }} />
    </Layout>
  );
}
