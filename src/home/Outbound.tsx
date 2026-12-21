import React, { useEffect, useRef, useState } from 'react';

// Outbound on autopilot: the more it learns your ideal customer, the more it goes out and finds them.
const STEPS = [
  { n: '01', t: 'Train', d: 'We feed it your best customers: who they are, what they buy, why they say yes.' },
  { n: '02', t: 'Hunt', d: 'It goes out and finds new people and businesses that look just like them.' },
  { n: '03', t: 'Reach out', d: 'Cold emails, AI calls and Instagram DMs, written in your voice.' },
  { n: '04', t: 'Book', d: 'Replies and bookings land in your calendar and in your portal.' },
];

const FEED = [
  { ch: 'Email', c: '#ea4335', ico: '✉', t: 'Cold email sent', s: 'Owner of a dental clinic, El Paso' },
  { ch: 'AI call', c: '#2f9e5b', ico: '☎', t: 'AI call: demo booked', s: 'Thursday, 10:30 AM' },
  { ch: 'IG DM', c: '#d62976', ico: '◎', t: 'Instagram DM reply', s: '"Yes, send me more info"' },
  { ch: 'Lead', c: '#f26419', ico: '✦', t: 'New lookalike lead found', s: 'Med spa, 4.8 on Google' },
  { ch: 'Email', c: '#ea4335', ico: '✉', t: 'Follow-up sent', s: 'Gym owner, opened twice' },
  { ch: 'AI call', c: '#2f9e5b', ico: '☎', t: 'AI call: call back requested', s: 'Tomorrow after 4 PM' },
];

const TIERS = [
  { t: 'Starter', d: 'Steady outreach to get you going' },
  { t: 'Growth', d: 'More leads, more channels' },
  { t: 'Scale', d: 'Full volume, every channel' },
];

export default function Outbound({ onOpen }: { onOpen: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [head, setHead] = useState(0);
  const [tier, setTier] = useState(1);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.25 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // the feed moves faster as the volume goes up
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => setHead((h) => h + 1), [2200, 1500, 900][tier]);
    return () => window.clearInterval(t);
  }, [live, tier]);

  const rows = [0, 1, 2, 3].map((k) => ({ ...FEED[(head + k) % FEED.length], key: head + k }));

  return (
    <section className="sw-sec sw-wrap ob" id="outbound">
      <div className="ob-grid">
        <div>
          <div className="sw-eyebrow">Outbound on autopilot</div>
          <h2 className="sw-h2">The more it learns, the more it <span className="grad">hunts.</span></h2>
          <p className="sw-lede">Train your Super Website on your ideal customer and it stops waiting for visitors. It goes out, finds them and starts the conversation for you.</p>
          <div className="ob-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="ob-step"><b>{s.n}</b><div><h3>{s.t}</h3><p>{s.d}</p></div></div>
            ))}
          </div>
        </div>

        <div ref={box} className="ob-panel glass">
          <div className="ob-head"><b>Outbound activity</b><span className="ob-live">● Running</span></div>
          <div className="ob-feed">
            {rows.map((r, i) => (
              <div key={r.key} className="ob-row" style={{ opacity: 1 - i * 0.18 }}>
                <span className="ob-ico" style={{ background: r.c }}>{r.ico}</span>
                <div><b>{r.t}</b><small>{r.s}</small></div>
                <span className="ob-ch">{r.ch}</span>
              </div>
            ))}
          </div>
          <div className="ob-vol">
            <div className="ob-vol-l"><b>Outbound volume</b><small>More volume, more conversations. Upgrade anytime.</small></div>
            <div className="ob-tiers" role="radiogroup" aria-label="Outbound volume">
              {TIERS.map((t, i) => (
                <button key={t.t} role="radio" aria-checked={tier === i} className={tier === i ? 'on' : ''} onClick={() => setTier(i)}>
                  <b>{t.t}</b><small>{t.d}</small>
                </button>
              ))}
            </div>
            <div className="ob-meter"><span style={{ width: `${[34, 66, 100][tier]}%` }} /></div>
          </div>
          <p className="ob-note">Example activity. Your feed shows your real outreach.</p>
        </div>
      </div>
      <div className="center" style={{ marginTop: 34 }}><button className="btn btn-primary" onClick={onOpen}>Put my outbound on autopilot</button></div>
    </section>
  );
}
