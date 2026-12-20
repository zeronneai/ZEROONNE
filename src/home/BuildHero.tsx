import React, { useEffect, useRef, useState } from 'react';

// The page starts empty with one question. As you scroll, the real hero of
// this page builds itself, one piece at a time, each with the reason it exists.
export const STEPS = [
  { k: 'nav', why: 'Your brand, up top, so they trust you' },
  { k: 'h', why: 'Says what you do in 5 seconds' },
  { k: 'btn', why: 'One clear next step' },
  { k: 'proof', why: 'Proof before they even ask' },
  { k: 'found', why: 'So Google and AI recommend you' },
  { k: 'chat', why: 'One tap to talk to you, English or Spanish' },
] as const;

const PROOF = ['El Toro Law', 'Torque Performance', 'Brenda Jazmín'];

export default function BuildHero({ onOpen, onStep }: { onOpen: () => void; onStep?: (n: number) => void }) {
  const wrap = useRef<HTMLElement>(null);
  // n = how many pieces are built. Driven by scroll, but short: one small
  // scroll per piece, about a screen and a half in total.
  const [p, setP] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const y = -el.getBoundingClientRect().top;
      const v = Math.min(1, Math.max(0, total > 0 ? y / total : 1));
      setP((old) => (Math.abs(old - v) > 0.004 ? v : old));
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', go, { passive: true });
    window.addEventListener('resize', go);
    return () => { window.removeEventListener('scroll', go); window.removeEventListener('resize', go); cancelAnimationFrame(raf); };
  }, []);

  const START = 0.06, END = 0.8;
  const n = p < START ? 0 : Math.min(STEPS.length, Math.floor(((p - START) / (END - START)) * STEPS.length) + 1);
  const done = p >= 0.9;

  useEffect(() => {
    onStep?.(n);
    if (n >= STEPS.length) document.body.dataset.chat = 'on';
    else delete document.body.dataset.chat;
    window.dispatchEvent(new Event('scroll'));
  }, [n, onStep]);
  useEffect(() => () => { document.body.dataset.chat = 'on'; }, []);

  const idx = (k: string) => STEPS.findIndex((s) => s.k === k);
  const cls = (k: string) => {
    const i = idx(k);
    return i < n ? (i === n - 1 && !done ? 'on now' : 'on') : '';
  };
  const note = (k: string) => {
    const i = idx(k);
    return <span className={`bh-note ${i === n - 1 && !done ? 'show' : ''}`}><b>{i + 1}</b>{STEPS[i].why}</span>;
  };

  return (
    <section ref={wrap} className={`bh ${n === 0 ? 'stage-ask' : ''} ${done ? 'is-done' : ''}`} aria-label="Primo Studio">
      <div className="bh-pin">
        <div className="bh-ask" aria-hidden={n > 0}>
          <h1 className="sw-h1 bh-h1">Your website looks great.<br />So why isn't it bringing you <span className="grad">customers?</span></h1>
          <p className="bh-sub">It's probably missing a few things.</p>
          <div className="bh-hint"><span /> Scroll. We'll add them.</div>
        </div>

        <div className="bh-hero">
          <div className="bh-navnote">{note('nav')}</div>

          <div className={`bh-piece bh-found ${cls('found')}`}>
            <span className="dot" /> Built to be found on Google, ChatGPT and Gemini
            {note('found')}
          </div>

          <div className={`bh-piece ${cls('h')}`}>
            <h2 className="sw-h1 bh-title">Not a website.<br />A <span className="grad">Super Website.</span></h2>
            <p className="bh-lede">An AI-powered website that brings you customers, answers them 24/7 and shows you every number. We build it, run it and keep making it better.</p>
            {note('h')}
          </div>

          <div className={`bh-piece bh-btns ${cls('btn')}`}>
            <button className="btn btn-primary" onClick={onOpen}>Get my Super Website</button>
            <a className="btn btn-ghost" href="#try">See one built in 6 seconds</a>
            {note('btn')}
          </div>

          <div className={`bh-piece bh-proof ${cls('proof')}`}>
            <span>Built by the team behind {PROOF.map((x, i) => <b key={x}>{x}{i < PROOF.length - 1 ? ', ' : ''}</b>)}</span>
            {note('proof')}
          </div>

          <div className="bh-chatnote">{note('chat')}</div>
        </div>
      </div>
    </section>
  );
}
