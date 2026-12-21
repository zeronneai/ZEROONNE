import React, { useEffect, useRef, useState } from 'react';

// Every channel sends its data (energy) into one central dashboard.
type Src = { id: string; name: string; color: string; icon: React.ReactNode };

const I = (d: React.ReactNode) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;

const SOURCES: Src[] = [
  { id: 'ig', name: 'Instagram', color: 'linear-gradient(135deg,#feda75,#d62976 55%,#4f5bd5)', icon: I(<><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" fill="#fff" /></>) },
  { id: 'tt', name: 'TikTok', color: '#111', icon: I(<path d="M14 4v9.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.4 2.2 4 4.5 4.2" />) },
  { id: 'fb', name: 'Facebook', color: '#1877f2', icon: I(<path d="M14.5 7.5H13a2 2 0 0 0-2 2V20M8.5 12.5h6" />) },
  { id: 'gm', name: 'Gmail', color: '#ea4335', icon: I(<><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="m4 7 8 6 8-6" /></>) },
  { id: 'ga', name: 'Google Analytics', color: '#f9ab00', icon: I(<path d="M6 19v-5M12 19V9M18 19V5" />) },
  { id: 'sa', name: 'Finances', color: '#2f9e5b', icon: I(<path d="M12 4v16M16 7.5c-.8-1-2.2-1.5-4-1.5-2.2 0-3.5 1-3.5 2.6 0 3.8 7.5 2 7.5 5.9 0 1.6-1.5 2.7-4 2.7-1.9 0-3.4-.6-4.3-1.7" />) },
  { id: 'wt', name: 'Web traffic', color: '#0e9aa7', icon: I(<><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16" /></>) },
  { id: 'ca', name: 'Calls & bookings', color: '#7a5af8', icon: I(<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>) },
];

// layout in a 1000 x 560 box (desktop) or 400 x 760 (phone)
function layout(mobile: boolean) {
  if (!mobile) {
    const W = 1000, H = 560, dash = { x: 300, y: 60, w: 400, h: 440 };
    const pts = SOURCES.map((_, i) => {
      const left = i < 4, k = i % 4;
      return { x: left ? 70 : 930, y: 95 + k * 123 };
    });
    const paths = pts.map((p, i) => {
      const left = i < 4;
      const ex = left ? dash.x : dash.x + dash.w, ey = dash.y + 120 + (i % 4) * 70;
      const c = left ? 120 : -120;
      return `M ${p.x + (left ? 32 : -32)} ${p.y} C ${p.x + c * 1.4} ${p.y}, ${ex - c} ${ey}, ${ex} ${ey}`;
    });
    return { W, H, dash, pts, paths };
  }
  const W = 400, H = 900, dash = { x: 18, y: 196, w: 364, h: 500 };
  const pts = SOURCES.map((_, i) => {
    const top = i < 4, k = i % 4;
    return { x: 56 + k * 96, y: top ? 62 : 836 };
  });
  const paths = pts.map((p, i) => {
    const top = i < 4;
    const ex = dash.x + 70 + (i % 4) * 70, ey = top ? dash.y : dash.y + dash.h;
    const c = top ? 70 : -70;
    return `M ${p.x} ${p.y + (top ? 34 : -34)} C ${p.x} ${p.y + c * 1.3}, ${ex} ${ey - c}, ${ex} ${ey}`;
  });
  return { W, H, dash, pts, paths };
}

const START = { leads: 128, revenue: 24860, visitors: 9412 };

export default function DataFlow({ onOpen }: { onOpen: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [mobile, setMobile] = useState(false);
  const [live, setLive] = useState(false);
  const [m, setM] = useState(START);
  const [hit, setHit] = useState(-1);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const f = () => setMobile(mq.matches);
    f(); mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const s = svg.current;
    if (s) { if (live) s.unpauseAnimations(); else s.pauseAnimations(); }
    if (!live) return;
    let i = 0;
    const t = window.setInterval(() => {
      const src = i++ % SOURCES.length;
      setHit(src);
      setM((v) => ({
        leads: v.leads + (Math.random() < 0.6 ? 1 : 0),
        revenue: v.revenue + Math.round(40 + Math.random() * 180),
        visitors: v.visitors + Math.round(6 + Math.random() * 30),
      }));
    }, 700);
    return () => window.clearInterval(t);
  }, [live]);

  const L = layout(mobile);
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;
  const conv = ((m.leads / m.visitors) * 100 * 3.5).toFixed(1);

  return (
    <section className="sw-sec sw-dark df" id="portal">
      <div className="sw-wrap">
        <div className="center">
          <div className="sw-eyebrow">The portal</div>
          <h2 className="sw-h2">Every channel. <span className="grad">One dashboard.</span></h2>
          <p className="sw-lede df-lede">What makes it Super is the portal behind it. Instagram, TikTok, Facebook, email, Google Analytics, finances and web traffic all flow into one place, and your AI agents read it every day.</p>
        </div>

        <div ref={box} className={`df-stage ${live ? 'live' : ''}`} style={{ aspectRatio: `${L.W} / ${L.H}` }}>
          <svg ref={svg} className="df-svg" viewBox={`0 0 ${L.W} ${L.H}`} preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="dfg" x1="0" x2="1"><stop offset="0" stopColor="#f5b800" /><stop offset="1" stopColor="#f26419" /></linearGradient>
              <filter id="dfglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
            </defs>
            {L.paths.map((d, i) => (
              <g key={i}>
                <path d={d} className="df-track" />
                <path d={d} className="df-energy" style={{ animationDelay: `${-i * 0.37}s` }} />
                {[0, 1, 2].map((k) => (
                  <circle key={k} r={k === 0 ? 4.5 : 3} className="df-dot" filter={k === 0 ? 'url(#dfglow)' : undefined}>
                    <animateMotion dur={`${2.1 + (i % 3) * 0.35}s`} begin={`${-(k * 0.7 + i * 0.29)}s`} repeatCount="indefinite" path={d} />
                  </circle>
                ))}
              </g>
            ))}
          </svg>

          {SOURCES.map((s, i) => (
            <div key={s.id} className={`df-src ${hit === i ? 'hit' : ''}`} style={{ left: pct(L.pts[i].x, L.W), top: pct(L.pts[i].y, L.H) }}>
              <span className="df-ico" style={{ background: s.color }}>{s.icon}</span>
              <span className="df-name">{s.name}</span>
            </div>
          ))}

          <div className="df-dash" style={{ left: pct(L.dash.x, L.W), top: pct(L.dash.y, L.H), width: pct(L.dash.w, L.W), height: pct(L.dash.h, L.H) }}>
            <div className="df-head"><b>Your Super Website portal</b><span className="df-live">● Live</span></div>
            <div className="df-kpis">
              <div><small>Leads</small><b>{m.leads.toLocaleString()}</b></div>
              <div><small>Revenue</small><b>${m.revenue.toLocaleString()}</b></div>
              <div><small>Visitors</small><b>{m.visitors.toLocaleString()}</b></div>
              <div><small>Conversion</small><b>{conv}%</b></div>
            </div>
            <div className="df-chart">
              <svg viewBox="0 0 300 80" preserveAspectRatio="none">
                <path d="M0 70 C 30 66, 50 58, 75 60 S 120 44, 150 46 S 200 30, 225 26 S 270 12, 300 8 L 300 80 L 0 80 Z" fill="rgba(242,100,25,.18)" />
                <path className="df-line" d="M0 70 C 30 66, 50 58, 75 60 S 120 44, 150 46 S 200 30, 225 26 S 270 12, 300 8" fill="none" stroke="url(#dfg2)" strokeWidth="3" />
                <defs><linearGradient id="dfg2" x1="0" x2="1"><stop offset="0" stopColor="#f5b800" /><stop offset="1" stopColor="#f26419" /></linearGradient></defs>
              </svg>
            </div>
            <div className="df-mix">
              {[['Instagram', 32], ['Google', 27], ['TikTok', 19], ['Facebook', 12]].map(([n, v]) => (
                <div key={n as string}><span>{n}</span><i><em style={{ width: `${v}%` }} /></i><b>{v}%</b></div>
              ))}
            </div>
            <div className="df-agent"><span>✦</span> AI agent: TikTok leads book 2x more. Moving more budget there this week.</div>
          </div>
        </div>
        <p className="df-note">Sample data. Your portal shows your real numbers.</p>
        <div className="center"><button className="btn btn-primary" onClick={onOpen}>I want my portal</button></div>
      </div>
    </section>
  );
}
