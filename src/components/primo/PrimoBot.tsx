import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PrimoFace, { Mood } from './PrimoFace';
import './primo.css';

type Msg = { role: 'user' | 'assistant'; content: string };

const WHATSAPP = 'https://wa.me/19152343655?text=Hi%20Primo%2C%20I%27d%20like%20a%20Super%20Website';
const QUICK = ["What's a Super Website?", 'What do your agents do?', '¿Hablas español?', 'I want one'];
const HELLO: Msg = { role: 'assistant', content: "Hey! I'm Primo, the AI agent inside every Super Website. Ask me anything, in English or Spanish." };

// Lines Primo says the first time each section shows up.
const REACT: { sel: string; mood: Mood; say: string }[] = [
  { sel: '#portal', mood: 'charts', say: 'I read all of this for you, every morning.' },
  { sel: '#outbound', mood: 'wink', say: 'Train me on your best customers and I go find more.' },
  { sel: '#videos', mood: 'love', say: 'These were made with AI. Fun, right?' },
  { sel: '#start', mood: 'happy', say: 'Want to do this with me instead? Tap me.' },
];

export default function PrimoBot() {
  const { pathname } = useLocation();
  const home = pathname === '/';
  const [ready, setReady] = useState(!home);
  const [big, setBig] = useState(home);
  const [mood, setMood] = useState<Mood>('happy');
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [bubble, setBubble] = useState('');
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [wx, setWx] = useState(0);
  const [walk, setWalk] = useState<null | { dur: number }>(null);
  const [dir, setDir] = useState(1);
  const base = useRef<Mood>('idle');
  const hold = useRef(0);
  const idle = useRef(0);
  const body = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // show a mood for a while, then go back to the resting face
  const feel = useCallback((m: Mood, ms = 2600) => {
    setMood(m);
    window.clearTimeout(hold.current);
    hold.current = window.setTimeout(() => setMood(base.current), ms);
  }, []);
  const say = useCallback((t: string, ms = 5200) => {
    setBubble(t);
    window.setTimeout(() => setBubble((b) => (b === t ? '' : b)), ms);
  }, []);

  // on the home page Primo arrives as the last piece of the hero
  useEffect(() => {
    if (!home) { setReady(true); return; }
    const check = () => setReady(document.body.dataset.chat === 'on');
    check();
    const mo = new MutationObserver(check);
    mo.observe(document.body, { attributes: true, attributeFilter: ['data-chat'] });
    return () => mo.disconnect();
  }, [home]);

  useEffect(() => {
    if (!ready) return;
    feel('happy', 2400);
    const t = window.setTimeout(() => say(home ? "Hi, I'm Primo. Tap me if you have questions." : "Hi! I'm Primo. Need help?"), 600);
    return () => window.clearTimeout(t);
  }, [ready, home, feel, say]);

  // stay out of the way while the big Primo of the desktop hero is visible
  useEffect(() => {
    const f = () => setHidden(document.body.dataset.primoHero === 'in');
    f();
    const mo = new MutationObserver(f);
    mo.observe(document.body, { attributes: true, attributeFilter: ['data-primo-hero'] });
    return () => mo.disconnect();
  }, []);

  // big in the hero, small in the corner once you scroll
  useEffect(() => {
    const f = () => setBig(home && window.scrollY < window.innerHeight * 0.45);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [home]);

  // eyes follow the pointer, blink, get sleepy when nothing happens
  useEffect(() => {
    let blinkT = 0;
    const wake = () => {
      window.clearTimeout(idle.current);
      if (base.current === 'sleepy') { base.current = 'idle'; feel('surprised', 900); }
      idle.current = window.setTimeout(() => { base.current = 'sleepy'; setMood('sleepy'); }, 35000);
    };
    const move = (e: PointerEvent) => {
      const el = body.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.3);
        const d = Math.hypot(dx, dy) || 1;
        setLook({ x: (dx / d) * Math.min(14, d / 30), y: (dy / d) * Math.min(9, d / 40) });
      }
      wake();
    };
    const blink = () => {
      blinkT = window.setTimeout(() => {
        setMood((m) => (m === 'idle' ? 'blink' : m));
        window.setTimeout(() => setMood((m) => (m === 'blink' ? 'idle' : m)), 140);
        blink();
      }, 2600 + Math.random() * 3200);
    };
    blink(); wake();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    return () => { window.clearTimeout(blinkT); window.clearTimeout(idle.current); window.removeEventListener('pointermove', move); window.removeEventListener('scroll', wake); };
  }, [feel]);

  // react to sections of the page
  useEffect(() => {
    if (!ready) return;
    const seen = new Set<string>();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const r = REACT.find((x) => e.target.matches(x.sel));
      if (!r || !e.isIntersecting || seen.has(r.sel)) return;
      seen.add(r.sel); feel(r.mood, 3200); say(r.say);
    }), { threshold: 0.35 });
    REACT.forEach((r) => { const el = document.querySelector(r.sel); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ready, pathname, feel, say]);

  // every now and then he takes a walk along the bottom edge of the screen
  const busyRef = useRef(false);
  busyRef.current = open || hidden || big || !!bubble || !ready;
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let t = 0;
    const next = () => {
      t = window.setTimeout(() => {
        if (!busyRef.current) {
          const phone = window.innerWidth < 700;
          const max = Math.max(0, window.innerWidth * (phone ? 0.55 : 0.75) - 120);
          setWx((cur) => {
            const to = cur > max * 0.3 ? 0 : Math.round(max * (0.45 + Math.random() * 0.55));
            const dur = Math.max(1.6, Math.abs(to - cur) / 95);
            setDir(to > cur ? -1 : 1);
            setWalk({ dur });
            base.current = 'idle';
            window.setTimeout(() => { setWalk(null); feel('happy', 1400); }, dur * 1000);
            return to;
          });
        }
        next();
      }, 14000 + Math.random() * 14000);
    };
    next();
    return () => window.clearTimeout(t);
  }, [feel]);

  // the big hero Primo can pass a question to this chat
  const sendRef = useRef<(t: string) => void>(() => {});
  useEffect(() => {
    const h = (e: Event) => { setOpen(true); setBubble(''); setWx(0); sendRef.current(String((e as CustomEvent).detail || '')); };
    window.addEventListener('primo:ask', h);
    return () => window.removeEventListener('primo:ask', h);
  }, []);

  useEffect(() => { list.current?.scrollTo({ top: 1e6, behavior: 'smooth' }); }, [msgs, busy]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content: t }];
    setMsgs(next); setInput(''); setBusy(true);
    base.current = 'thinking'; setMood('thinking');
    try {
      const r = await fetch('/api/primo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.filter((m) => m !== HELLO) }) });
      if (!r.ok) throw new Error(String(r.status));
      const d = await r.json();
      setMsgs((m) => [...m, { role: 'assistant', content: d.reply || '...' }]);
      base.current = 'idle';
      feel(d.lead ? 'love' : 'happy', d.lead ? 4000 : 1800);
    } catch {
      setOffline(true);
      setMsgs((m) => [...m, { role: 'assistant', content: "My brain is taking a quick nap. Send us a WhatsApp or leave your info and the team will reach out today." }]);
      base.current = 'idle'; feel('surprised', 1600);
    } finally { setBusy(false); }
  };

  sendRef.current = send;

  const toggle = () => {
    setWx(0); setWalk(null);
    setOpen((o) => !o);
    setBubble('');
    feel(open ? 'wink' : 'happy', 1500);
  };

  if (!ready) return null;
  return (
    <div className={`primo ${big && !open ? 'is-big' : ''} ${open ? 'is-open' : ''} ${hidden && !open ? 'is-hidden' : ''} ${walk ? 'is-walking' : ''}`} style={{ ['--wx' as string]: `${wx}px`, ['--wdur' as string]: walk ? `${walk.dur}s` : '.5s' }}>
      {open && (
        <div className="primo-chat" role="dialog" aria-label="Chat with Primo">
          <div className="primo-head">
            <div className="primo-mini"><PrimoFace id="pm" mood={busy ? 'thinking' : 'happy'} /></div>
            <div><b>Primo</b><small><i /> AI agent · English / Español</small></div>
            <button className="primo-x" onClick={toggle} aria-label="Close chat">×</button>
          </div>
          <div className="primo-list" ref={list}>
            {msgs.map((m, i) => <div key={i} className={`primo-msg ${m.role}`}>{m.content}</div>)}
            {busy && <div className="primo-msg assistant typing"><span /><span /><span /></div>}
            {msgs.length === 1 && (
              <div className="primo-quick">{QUICK.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
            )}
            {offline && (
              <div className="primo-quick">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                {home && <button onClick={() => { window.dispatchEvent(new CustomEvent('primo:open', { detail: 'Primo chat fallback' })); setOpen(false); }}>Leave my info</button>}
              </div>
            )}
          </div>
          <form className="primo-in" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Primo anything…" maxLength={600} aria-label="Message" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">↑</button>
          </form>
          <a className="primo-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Prefer a human? WhatsApp us</a>
        </div>
      )}

      {bubble && !open && <div className="primo-bubble" onClick={toggle}>{bubble}</div>}

      <button ref={body} className="primo-body" onClick={toggle} aria-label={open ? 'Close Primo chat' : 'Chat with Primo, our AI agent'}>
        <img src="/media/primo/primo.webp" alt="" width="420" height="627" draggable={false} />
        <span className="primo-screen"><PrimoFace id="pf" mood={walk ? 'idle' : mood} look={walk ? { x: -dir * 14, y: 2 } : look} /></span>
      </button>
    </div>
  );
}
