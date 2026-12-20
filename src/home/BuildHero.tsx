import React, { useEffect, useRef, useState } from 'react';

// Each piece of the site appears in order, with the reason it is there.
const STEPS = [
  { k: 'nav', why: 'Your brand, clean and trusted', side: 'l' },
  { k: 'h', why: 'Says what you do in 5 seconds', side: 'l' },
  { k: 'btn', why: 'One clear next step: book or call', side: 'l' },
  { k: 'stars', why: 'Proof before they even ask', side: 'l' },
  { k: 'img', why: 'Shows the experience, not stock photos', side: 'r' },
  { k: 'chat', why: 'Answers at 9 PM, in English or Spanish', side: 'r' },
  { k: 'lead', why: 'Every visitor becomes a lead', side: 'r' },
  { k: 'ai', why: 'Recommended when people ask ChatGPT', side: 'r' },
] as const;

const START = 0.16; // question fades out, building starts
const END = 0.8; // everything is built, the offer shows

export default function BuildHero({ onOpen }: { onOpen: () => void }) {
  const wrap = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const y = -el.getBoundingClientRect().top;
      setP(Math.min(1, Math.max(0, total > 0 ? y / total : 0)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const n = p < START ? 0 : Math.min(STEPS.length, Math.floor(((p - START) / (END - START)) * STEPS.length) + 1);
  const idx = (k: string) => STEPS.findIndex((s) => s.k === k);
  const on = (k: string) => (idx(k) < n ? (idx(k) === n - 1 && n < STEPS.length ? 'on now' : 'on') : '');
  const stage = p < START ? 'ask' : p < END + 0.04 ? 'build' : 'offer';
  const current = n > 0 ? STEPS[Math.min(n, STEPS.length) - 1] : null;

  const col = (side: 'l' | 'r') => (
    <div className={`bh-why side-${side}`}>
      {STEPS.map((st, i) => st.side === side && (
        <div key={st.k} className={`bh-tag ${i < n ? 'on' : ''}`}><b>{i + 1}</b>{st.why}</div>
      ))}
    </div>
  );

  return (
    <section ref={wrap} className={`bh stage-${stage}`} aria-label="A Super Website builds itself">
      <div className="bh-pin">
        {/* the question */}
        <div className="bh-ask">
          <div className="chip glass"><span className="chip-dot" /> Super Websites · Built in El Paso</div>
          <h1 className="sw-h1 bh-h1">Your website gets visits.<br />Why doesn't it get <span className="grad">customers?</span></h1>
          <div className="bh-hint"><span /> Scroll. We'll build you the answer.</div>
        </div>

        {/* the site that builds itself */}
        <div className="bh-stage">
          <div className="bh-top">
            <div className="bh-offer-k">{stage === 'offer' ? 'Super Website' : 'Building it live'}</div>
            <h2 className="bh-offer-h">Want your website <span className="grad">to look like this?</span></h2>
          </div>

          <div className="bh-row">
          {col('l')}
          <div className="bh-browser glass">
            <div className="bh-bar"><i /><i /><i /><span className="bh-url">yourbusiness.com</span><span className={`bh-live ${n >= STEPS.length ? 'on' : ''}`}>● Live</span></div>
            <div className="bh-site">
              <div className={`bh-p bh-nav ${on('nav')}`}>
                <span className="bh-logo" /> <b>Your Business</b>
                <span className="bh-links"><i>Services</i><i>Reviews</i><i>Contact</i></span>
              </div>
              <div className="bh-cols">
                <div className="bh-left">
                  <div className={`bh-p bh-h ${on('h')}`}>
                    The best in El Paso.<br />Booked in 30 seconds.
                  </div>
                  <div className={`bh-p bh-btns ${on('btn')}`}>
                    <span className="b1">Book now</span><span className="b2">Call us</span>
                  </div>
                  <div className={`bh-p bh-stars ${on('stars')}`}>
                    <span>★★★★★</span> Loved by locals
                  </div>
                </div>
                <div className={`bh-p bh-img ${on('img')}`}>
                  <div className="bh-sun" /><div className="bh-dune d1" /><div className="bh-dune d2" />
                </div>
              </div>
              {/* ghost outlines while empty */}
              <div className={`bh-ghosts ${n > 0 ? 'off' : ''}`} aria-hidden><i /><i /><i /><i /></div>
            </div>

            <div className={`bh-p bh-chat ${on('chat')}`}>
              <div className="q">Are you open tonight?</div>
              <div className="a">Yes! 7:30 PM is open. Want me to book it?</div>
            </div>
            <div className={`bh-p bh-lead ${on('lead')}`}>
              <span className="ic">✓</span><div><b>New lead captured</b><small>Maria · wants a quote</small></div>
            </div>
            <div className={`bh-p bh-ai ${on('ai')}`}>
              <span className="ic">✦</span><div><b>Recommended on ChatGPT</b><small>"best in El Paso"</small></div>
            </div>
          </div>

          {col('r')}
          </div>

          <div className="bh-caption" aria-live="polite">
            {current && stage === 'build' && <span key={current.k}><b>{n}/{STEPS.length}</b> {current.why}</span>}
          </div>

          <div className="bh-cta">
            <button className="btn btn-primary" onClick={onOpen}>Yes, build mine</button>
            <a className="btn btn-ghost" href="#try">Try it with my business ↓</a>
          </div>
        </div>

        <div className="bh-dots" aria-hidden>
          {STEPS.map((s, i) => <i key={s.k} className={i < n ? 'on' : ''} />)}
        </div>
      </div>
    </section>
  );
}
