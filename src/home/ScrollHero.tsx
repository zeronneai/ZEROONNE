import React, { useEffect, useRef, useState } from 'react';

const FRAMES = 150;
const src = (i: number) => `/media/hero/f${String(i + 1).padStart(3, '0')}.webp`;

// Scroll windows (0..1) for each caption.
const BEATS: { from: number; to: number; tone: 'dark' | 'light'; node: (open: () => void) => React.ReactNode }[] = [
  {
    from: -1, to: 0.16, tone: 'dark',
    node: (open) => (
      <div className="shx-intro">
        <div className="chip shx-chip"><span className="chip-dot" /> Super Websites · Built in El Paso</div>
        <h1 className="sw-h1 shx-h1">Not a website.<br />A <span className="grad">Super Website.</span></h1>
        <p className="shx-sub">An AI-powered website that brings you customers, answers them 24/7 and shows you every number.</p>
        <div className="shx-btns">
          <button className="btn btn-primary" onClick={open}>Get my Super Website</button>
        </div>
        <div className="shx-hint"><span /> Scroll to build it</div>
      </div>
    ),
  },
  {
    from: 0.2, to: 0.42, tone: 'dark',
    node: () => (
      <div className="shx-cap shx-left">
        <div className="shx-k">01 · Every piece</div>
        <h2>Design, copy, chat, booking, reviews, analytics.</h2>
        <p>Built for your business, not pulled from a template.</p>
      </div>
    ),
  },
  {
    from: 0.46, to: 0.64, tone: 'dark',
    node: () => (
      <div className="shx-cap shx-right">
        <div className="shx-k">02 · One machine</div>
        <h2>Locked together into one system that sells.</h2>
        <p>Every visit becomes a lead, a booking or a call.</p>
      </div>
    ),
  },
  {
    from: 0.74, to: 2, tone: 'light',
    node: (open) => (
      <div className="shx-cap shx-final">
        <div className="shx-k">03 · Live</div>
        <h2>Bringing you customers. <span className="grad">Every day.</span></h2>
        <div className="shx-btns">
          <button className="btn btn-primary" onClick={open}>Get my Super Website</button>
          <a className="btn btn-ghost" href="#try">Try the live demo ↓</a>
        </div>
      </div>
    ),
  },
];

export default function ScrollHero({ onOpen }: { onOpen: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const [p, setP] = useState(0);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const list: HTMLImageElement[] = [];
    let target = 0, current = 0, raf = 0, drawn = -1;

    const draw = (i: number) => {
      // nearest frame already loaded
      let k = i;
      while (k > 0 && !(list[k]?.complete && list[k].naturalWidth)) k--;
      const im = list[k];
      const key = k * 1000 + Math.round(current * 400);
      if (!im || !im.naturalWidth || key === drawn) return;
      drawn = key;
      const w = cv.width, h = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
      // full bleed while it builds, then pull back so the whole site fits above the text
      const z = Math.min(1, Math.max(0, (current - 0.6) / 0.22));
      const e = z * z * (3 - 2 * z);
      const cover = Math.max(w / iw, h / ih);
      const portrait = h > w;
      const fit = portrait ? (w / iw) * 1.7 : Math.min(w / iw, h / ih) * 0.94;
      const s = cover + (fit - cover) * e;
      const dw = iw * s, dh = ih * s;
      const cy = h * (0.5 - (portrait ? 0.17 : 0.09) * e);
      ctx.fillStyle = '#e9e4d6';
      ctx.fillRect(0, 0, w, h);
      const x0 = (w - dw) / 2, y0 = cy - dh / 2;
      ctx.drawImage(im, x0, y0, dw, dh);
      if (e > 0) {
        // soften the picture's edges into the page color
        const f = Math.min(dw, dh) * 0.16;
        const bg = (a: number) => `rgba(233,228,214,${a})`;
        const edge = (gx0: number, gy0: number, gx1: number, gy1: number, rx: number, ry: number, rw: number, rh: number) => {
          const g = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
          g.addColorStop(0, bg(e)); g.addColorStop(1, bg(0));
          ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
        };
        edge(x0, 0, x0 + f, 0, x0, y0, f, dh);
        edge(x0 + dw, 0, x0 + dw - f, 0, x0 + dw - f, y0, f, dh);
        edge(0, y0, 0, y0 + f, x0, y0, dw, f);
        edge(0, y0 + dh, 0, y0 + dh - f, x0, y0 + dh - f, dw, f);
      }
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * d);
      cv.height = Math.round(r.height * d);
      drawn = -1;
      draw(Math.round(current * (FRAMES - 1)));
    };

    const read = () => {
      const el = wrap.current!;
      const total = el.offsetHeight - window.innerHeight;
      const y = -el.getBoundingClientRect().top;
      target = Math.min(1, Math.max(0, total > 0 ? y / total : 0));
    };

    const loop = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      draw(Math.round(current * (FRAMES - 1)));
      setP((old) => (Math.abs(old - current) > 0.002 || current === target ? current : old));
      raf = requestAnimationFrame(loop);
    };

    // first frame first, then the rest in order
    for (let i = 0; i < FRAMES; i++) list.push(new Image());
    imgs.current = list;
    list[0].onload = () => { drawn = -1; draw(0); };
    list[0].src = src(0);
    let next = 1;
    const pump = () => {
      if (next >= FRAMES) return;
      const i = next++;
      list[i].onload = list[i].onerror = () => { drawn = -1; pump(); };
      list[i].src = src(i);
    };
    for (let n = 0; n < 6; n++) pump();

    size(); read();
    window.addEventListener('resize', size);
    window.addEventListener('scroll', read, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('scroll', read);
    };
  }, []);

  const light = p > 0.62;
  return (
    <section ref={wrap} className={`shx ${light ? 'is-light' : ''}`} aria-label="Super Website builds itself">
      <div className="shx-pin">
        <canvas ref={canvas} className="shx-canvas" aria-hidden />
        <div className="shx-shade" style={{ opacity: Math.max(0, 1 - p * 5) * 0.55 }} aria-hidden />
        {BEATS.map((b, i) => {
          const fadeIn = b.from < 0 ? 1 : Math.min(1, (p - b.from) / 0.05);
          const fadeOut = Math.min(1, (b.to - p) / 0.05);
          const o = Math.max(0, Math.min(fadeIn, fadeOut));
          const y = (1 - o) * 18;
          return (
            <div key={i} className={`shx-beat tone-${b.tone}`} style={{ opacity: o, transform: `translateY(${y}px)`, pointerEvents: o > 0.6 ? 'auto' : 'none' }} aria-hidden={o < 0.1}>
              {b.node(onOpen)}
            </div>
          );
        })}
        <div className="shx-bar" aria-hidden><span style={{ transform: `scaleX(${p})` }} /></div>
      </div>
    </section>
  );
}
