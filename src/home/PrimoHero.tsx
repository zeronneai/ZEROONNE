import React, { useEffect, useRef, useState } from 'react';
import PrimoFace, { Mood } from '../components/primo/PrimoFace';

// Desktop hero: Primo, chest up and huge, follows the mouse with his whole head,
// asks a few questions and sends you to the right place or takes your info right there.

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwBcw13L-Yn96Yg-AeIpUCRgHKUxQFXgZ9f1dxZX5KgYQzylO_-g16TBcIoeVGLtPls/exec';

type Chip = { label: string; go?: string; to?: string };
type Step = { say: string; mood: Mood; chips: Chip[] };

const FLOW: Record<string, Step> = {
  start: { say: "Hey! I'm Primo, your AI agent. Quick question: does your website bring you customers while you sleep?", mood: 'happy', chips: [{ label: 'Not really', go: 'no' }, { label: 'Yes, it does', go: 'yes' }, { label: "I don't have one", go: 'none' }] },
  no: { say: "Most don't. They look nice and just wait. Want to see what yours is missing, or should we fix it?", mood: 'surprised', chips: [{ label: "Show me what's missing", to: '#inside' }, { label: 'Fix mine', go: 'lead' }] },
  yes: { say: 'Love that. Can you also see every lead, sale and click in one place, with an AI reading it every day?', mood: 'charts', chips: [{ label: 'Show me that', to: '#portal' }, { label: "Let's talk", go: 'lead' }] },
  none: { say: 'Perfect timing. I can be your first employee. Want to see one built in 6 seconds?', mood: 'wink', chips: [{ label: 'Show me', to: '#try' }, { label: 'Build mine', go: 'lead' }] },
  lead: { say: "Easy. Tell me who you are and the team will plan your Super Website with you. It's free.", mood: 'happy', chips: [] },
  done: { say: "You're in! The team will reach out very soon. In the meantime, take a look around.", mood: 'love', chips: [{ label: "What's inside", to: '#inside' }, { label: 'See the portal', to: '#portal' }] },
};

export default function PrimoHero({ onStep }: { onStep?: (n: number) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLImageElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [step, setStep] = useState('start');
  const [typed, setTyped] = useState('');
  const [mood, setMood] = useState<Mood>('happy');
  const [path, setPath] = useState<string[]>([]);
  const [form, setForm] = useState({ name: '', contact: '', business: '' });
  const [err, setErr] = useState('');
  const [ask, setAsk] = useState('');

  useEffect(() => {
    onStep?.(6);
    document.body.dataset.chat = 'on';
  }, [onStep]);

  // tell the small Primo to stay hidden while the big one is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) document.body.dataset.primoHero = 'in';
      else delete document.body.dataset.primoHero;
    }, { threshold: 0.25 });
    if (stage.current) io.observe(stage.current);
    return () => { io.disconnect(); delete document.body.dataset.primoHero; };
  }, []);

  // follow the mouse: eyes, head and body, smoothed every frame
  useEffect(() => {
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let raf = 0, last = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      const h = head.current;
      if (!h) return;
      const r = h.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.6;
      target.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      target.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.55)));
    };
    const leave = () => { target.x = 0; target.y = 0; };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      const { x, y } = cur;
      if (head.current) head.current.style.transform = `translate(${x * 26}px, ${y * 16}px) rotate(${x * 7}deg) rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
      if (body.current) body.current.style.transform = `translate(${x * 9}px, ${Math.abs(x) * 3 + y * 4}px) rotate(${x * 2.2}deg)`;
      if (Math.abs(x - last.x) > 0.01 || Math.abs(y - last.y) > 0.01) { last = { x, y }; setLook({ x: x * 26, y: y * 18 }); }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);

  // blink now and then while resting
  useEffect(() => {
    let t = 0;
    const loop = () => { t = window.setTimeout(() => { setMood((m) => (m === 'idle' ? 'blink' : m)); window.setTimeout(() => setMood((m) => (m === 'blink' ? 'idle' : m)), 150); loop(); }, 2400 + Math.random() * 3000); };
    loop();
    return () => window.clearTimeout(t);
  }, []);

  // type each line out like he is talking
  useEffect(() => {
    const s = FLOW[step];
    setMood(s.mood);
    setTyped('');
    let i = 0;
    const t = window.setInterval(() => {
      i += 2;
      setTyped(s.say.slice(0, i));
      if (i >= s.say.length) { window.clearInterval(t); window.setTimeout(() => setMood((m) => (m === s.mood && s.mood === 'happy' ? 'idle' : m)), 1600); }
    }, 22);
    return () => window.clearInterval(t);
  }, [step]);

  const pick = (c: Chip) => {
    setPath((p) => [...p, c.label]);
    if (c.go) setStep(c.go);
    if (c.to) {
      setMood('wink');
      document.querySelector(c.to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim(), contact = form.contact.trim();
    if (!name || contact.length < 6) { setErr('Your name and a phone or email, please.'); setMood('surprised'); return; }
    const email = contact.includes('@') ? contact : '';
    const phone = email ? '' : contact;
    const payload = {
      timestamp: new Date().toISOString(), name, email, phone, business: form.business.trim(),
      entryPoint: 'Primo hero', services: 'Super Website', q1: path.join(' > '), source: 'primostudio.us · Primo hero',
    };
    fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ data: JSON.stringify(payload) }) }).catch(() => {});
    setErr('');
    setStep('done');
  };

  const sendAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const t = ask.trim();
    if (!t) return;
    window.dispatchEvent(new CustomEvent('primo:ask', { detail: t }));
    setAsk('');
    setMood('thinking');
    window.setTimeout(() => setMood('idle'), 2500);
  };

  const s = FLOW[step];
  const doneTyping = typed.length >= s.say.length;

  return (
    <section className="ph" aria-label="Meet Primo">
      <div className="ph-wrap">
        <div className="ph-copy">
          <div className="ph-found"><span className="dot" /> Built to be found on Google, ChatGPT and Gemini</div>
          <h1 className="sw-h1 ph-h1">Not a website.<br />A <span className="grad">Super Website.</span></h1>
          <p className="ph-lede">An AI-powered website that brings you customers, answers them 24/7 and shows you every number. And it comes with an agent like me.</p>
          <div className="ph-btns">
            <button className="btn btn-primary" onClick={() => pick({ label: 'Hero button', go: 'lead' })}>Get my Super Website</button>
            <a className="btn btn-ghost" href="#try">See one built in 6 seconds</a>
          </div>
          <p className="ph-proof">Built by the team behind <b>El Toro Law</b>, <b>Torque Performance</b>, <b>Brenda Jazmín</b></p>
        </div>

        <div className="ph-stage" ref={stage}>
          <div className="ph-bubble glass">
            <p className="ph-say">{typed}<span className={`ph-caret ${doneTyping ? 'off' : ''}`} /></p>
            {doneTyping && s.chips.length > 0 && (
              <div className="ph-chips">{s.chips.map((c) => <button key={c.label} onClick={() => pick(c)}>{c.label}{c.to ? ' ↓' : ''}</button>)}</div>
            )}
            {doneTyping && step === 'lead' && (
              <form className="ph-form" onSubmit={submit}>
                <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Your name" />
                <input placeholder="Phone or email" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} aria-label="Phone or email" />
                <input placeholder="Business (optional)" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} aria-label="Business" />
                {err && <small className="ph-err">{err}</small>}
                <button className="btn btn-primary" type="submit">Plan my Super Website →</button>
              </form>
            )}
            <form className="ph-ask" onSubmit={sendAsk}>
              <input value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Or ask me anything…" aria-label="Ask Primo" maxLength={600} />
              <button type="submit" aria-label="Send">↑</button>
            </form>
          </div>

          <div className="ph-bot" onClick={() => { setMood('love'); window.setTimeout(() => setMood('idle'), 1400); }}>
            <img ref={body} className="ph-body" src="/media/primo/body.webp" alt="" draggable={false} />
            <div ref={head} className="ph-head">
              <img src="/media/primo/head.webp" alt="Primo, the AI agent of Primo Studio" draggable={false} />
              <span className="ph-screen"><PrimoFace id="phf" mood={mood} look={look} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
