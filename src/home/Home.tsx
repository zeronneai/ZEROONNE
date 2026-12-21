import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import BuilderDemo, { EXAMPLES } from './BuilderDemo';
import BuildHero from './BuildHero';
import PrimoHero from './PrimoHero';
import NadimVideos from './NadimVideos';
import useReveal from './useReveal';
import DataFlow from './DataFlow';
import Outbound from './Outbound';
import { SCREENS } from './StoryScreens';
import LeadForm from './LeadForm';
import './home.css';

const LOGO = '/media/replicame-ese-logo-sin-a-c3-b1adir-202605142001-xo3xpe.jpg';

const FAQS: [string, string][] = [
  ['What is a Super Website?', 'A website that works like an employee. It is designed to turn visitors into customers, it has an AI assistant that answers and books 24/7 in English and Spanish, it is built to show up on Google and on AI search like ChatGPT, and AI agents watch your numbers every week and keep improving it.'],
  ['How is it different from a regular website?', 'A regular website sits there and waits. A Super Website brings people in, talks to them, captures every lead, books the appointment and reports back. You stop guessing what works because you see it.'],
  ['Do I have to learn AI or manage anything?', 'No. We build it, run it and improve it for you. You get the leads, the bookings and a simple weekly report in plain language.'],
  ['What is a VSL and do I need one?', 'A VSL is a short sales video at the top of your site that explains why you, in your own words. We can film it with real cameras or create it with an AI avatar of you. It is optional, and it is the fastest way to build trust with people who do not know you yet.'],
  ['Is there a monthly fee?', 'Yes. Your Super Website includes monthly care: hosting, security, updates, the AI assistant and the agents that keep improving it. We go over the plan that fits you on a free strategy call.'],
  ['Do you work with businesses outside El Paso?', 'Yes. We are based in El Paso and work with businesses across Texas, the US and Mexico, in English and Spanish.'],
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://primostudio.us/#faq',
  isPartOf: { '@id': 'https://primostudio.us/#website' },
  mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const STEPS = [
  { n: '01', t: 'Designed to convert.', d: 'Premium design built around one thing: getting the visitor to take the next step. Fast, mobile first, bilingual and made for your business, not a template.', tags: ['Conversion design', 'Speed', 'Español / English'] },
  { n: '02', t: 'An AI assistant that never clocks out.', d: 'It answers questions, qualifies people and books the appointment at 11 PM on a Sunday. Every conversation becomes a lead in your inbox.', tags: ['24/7 chat', 'Booking', 'Lead capture'] },
  { n: '03', t: 'Found on Google and on ChatGPT.', d: 'People stopped searching, they ask. We build your site so search engines and AI assistants understand you and recommend you.', tags: ['SEO', 'AI search', 'Schema'] },
  { n: '04', t: 'AI agents that watch your numbers and act.', d: 'Every week your agents review visits, clicks and leads, fix what is leaking, test what could work better and tell you what they did in plain words.', tags: ['Weekly report', 'A/B tests', 'Always improving'] },
];

const UPGRADES = [
  { ico: '▶', bg: '#f26419', tag: 'Most popular', t: 'VSL video', d: 'A short sales video at the top of your site, filmed with real cinema cameras or created with an AI avatar of you.' },
  { ico: '★', bg: '#f5b800', tag: 'Trust', t: 'Video testimonials', d: 'Real customers on camera saying why they chose you. The fastest credibility there is.' },
  { ico: '↻', bg: '#8bbe6e', tag: 'Growth', t: 'Content flywheel', d: 'We turn one shoot into weeks of short videos that send people back to your Super Website.' },
  { ico: '⛨', bg: '#1a3a4a', tag: 'Monthly', t: 'AI security & care', d: 'Hosting, security, updates and monitoring, so your site is always fast, safe and online.' },
];

const WORK = [
  { slug: 'el-toro-law', ind: 'Law firm', t: 'El Toro Law', d: 'Cinematic bilingual landing built in 4 weeks, Lighthouse 90+ on mobile.' },
  { slug: 'torque-performance', ind: 'Sports academy', t: 'Torque Performance', d: 'From paper schedules to a self-serve member platform with zero manual payment reconciliation.' },
  { slug: 'brenda-jazmin-cake-pump', ind: 'Creator', t: 'Brenda Jazmín', d: 'A fully owned course platform with an AI companion app and no monthly SaaS fees.' },
];

/** Escribe y borra ejemplos en el placeholder de la barra. */
function useTypewriter(words: string[], active: boolean) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (!active) return;
    let w = 0, i = 0, del = false, t: number;
    const tick = () => {
      const word = words[w % words.length];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      if (!del && i === word.length) { del = true; t = window.setTimeout(tick, 1600); return; }
      if (del && i === 0) { del = false; w++; }
      t = window.setTimeout(tick, del ? 28 : 55);
    };
    t = window.setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [active, words]);
  return text;
}

/** Sección oscura: el texto avanza y la pantalla de la derecha cambia sola. */
function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  const Screen = SCREENS[active];
  return (
    <section className="sw-sec sw-dark" id="inside">
      <div className="sw-wrap">
        <div className="sw-eyebrow">Inside every Super Website</div>
        <h2 className="sw-h2" style={{ maxWidth: 760 }}>Four layers working for you, every hour of the day.</h2>
        <div className="sw-story">
          <div className="sw-steps">
            {STEPS.map((s, i) => {
              const S = SCREENS[i];
              return (
                <div key={s.n} data-i={i} ref={(el) => { refs.current[i] = el; }} className={`sw-step ${active === i ? 'on' : ''}`}>
                  <div className="n">{s.n}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="sw-step-shot glass-dark" style={{ display: 'none', padding: 20 }}><S /></div>
                </div>
              );
            })}
          </div>
          <div className="sw-pin">
            <div className="sw-screen glass-dark">
              <AnimatePresence mode="wait">
                <motion.div key={active} style={{ height: '100%' }}>
                  <Screen />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } } as const;

export default function Home() {
  const [input, setInput] = useState('');
  const [business, setBusiness] = useState(EXAMPLES[0]);
  const [runKey, setRunKey] = useState(0);
  const [built, setBuilt] = useState(false);
  const [modal, setModal] = useState<null | { entry: string; biz: string }>(null);
  const [heroStep, setHeroStep] = useState(0);
  const [bigScreen] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches);
  useReveal();
  const placeholder = useTypewriter(EXAMPLES, input === '');

  const build = (value?: string) => {
    const v = (value ?? input).trim() || placeholder || EXAMPLES[0];
    setBusiness(v);
    setBuilt(false);
    setRunKey((k) => k + 1);
  };

  useEffect(() => {
    document.body.style.overflow = modal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modal]);

  const open = (entry: string, biz = '') => setModal({ entry, biz });

  useEffect(() => {
    const h = (e: Event) => setModal({ entry: String((e as CustomEvent).detail || 'Button'), biz: '' });
    window.addEventListener('primo:open', h);
    return () => window.removeEventListener('primo:open', h);
  }, []);

  return (
    <div className="sw">
      <Helmet>
        <title>Super Websites | AI-powered websites that get you customers | Primo Studio El Paso</title>
        <meta name="description" content="Primo Studio builds Super Websites: AI-powered websites that bring you customers, answer and book 24/7 in English and Spanish, show up on Google and ChatGPT, and keep improving every week. El Paso, TX." />
        <link rel="canonical" href="https://primostudio.us/" />
        <script type="application/ld+json">{JSON.stringify(FAQ_SCHEMA)}</script>
      </Helmet>

      <div className="sw-mesh" aria-hidden>
        <div className="sw-blob b1" /><div className="sw-blob b2" /><div className="sw-blob b3" /><div className="sw-blob b4" />
      </div>
      <div className="sw-grain" aria-hidden />

      {/* nav */}
      <div className={`sw-nav ${heroStep === 0 ? 'is-hidden' : ''} ${heroStep === 1 ? 'is-new' : ''}`}>
        <div className="sw-nav-in glass">
          <a href="/" className="sw-brand"><img src={LOGO} alt="Primo Studio" />Primo Studio</a>
          <nav className="sw-links">
            <a href="#inside">What's inside</a>
            <a href="#portal">Portal</a>
            <a href="#outbound">Outbound</a>
            <a href="#videos">Videos</a>
            <a href="#upgrades">Upgrades</a>
            <a href="#work">Work</a>
            <a href="#faq">FAQ</a>
            <a href="/blog">Blog</a>
          </nav>
          <button className="btn btn-primary btn-sm" onClick={() => open('Nav button')}><span className="cta-long">Get my Super Website</span><span className="cta-short">Get started</span></button>
        </div>
      </div>

      {/* hero que se arma con el scroll */}
      {bigScreen ? <PrimoHero onStep={setHeroStep} /> : <BuildHero onOpen={() => open('Hero button')} onStep={setHeroStep} />}

      {/* demo interactivo */}
      <section className="sw-hero sw-try sw-wrap" id="try">
        <motion.div className="center" {...reveal}>
          <div className="sw-eyebrow">Try it live</div>
          <h2 className="sw-h2">Type your business. Watch it build.</h2>
          <p className="sw-lede">A taste of what we make for you, in about six seconds.</p>
        </motion.div>

        <motion.form className="sw-prompt glass" onSubmit={(e) => { e.preventDefault(); build(); }} {...reveal}>
          <span className="sw-prompt-lead">I run</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={placeholder || 'your business'} aria-label="Describe your business" />
          <button className="btn btn-primary" type="submit">See my Super Website ✦</button>
        </motion.form>
        <div className="sw-chips">
          {['taco shop', 'law firm', 'med spa', 'gym', 'real estate'].map((c) => (
            <button key={c} type="button" onClick={() => { setInput(c); build(c); }}>{c}</button>
          ))}
        </div>

        <BuilderDemo business={business} runKey={runKey} onDone={() => setBuilt(true)} />

        <AnimatePresence>
          {built && (
            <motion.div className="sw-made" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <button className="btn btn-primary" onClick={() => open('Hero demo: make it real', business)}>Make it real for my business →</button>
              <a className="btn btn-ghost" href="#inside">What's inside</a>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* problema vs solución */}
      <section className="sw-sec sw-wrap">
        <motion.div className="center" {...reveal}>
          <div className="sw-eyebrow">The problem</div>
          <h2 className="sw-h2">Most websites are digital business cards.</h2>
          <p className="sw-lede">They look fine, they sit there, and they lose the customer who visited at 9 PM. A Super Website works the whole day.</p>
        </motion.div>
        <div className="sw-vs">
          <motion.div className="sw-vs-card glass sw-vs-old" {...reveal}>
            <h3>A regular website</h3>
            <ul>
              {['Waits for people to find it', 'Nobody answers after business hours', 'Invisible when people ask ChatGPT', 'You guess what is working', 'Same as the day it launched'].map((t) => <li key={t}><span>✕</span>{t}</li>)}
            </ul>
          </motion.div>
          <motion.div className="sw-vs-card glass sw-vs-new" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
            <h3>A Super Website <span className="chip" style={{ background: '#f26419', color: '#fff', padding: '4px 10px', fontSize: 11 }}>Primo</span></h3>
            <ul>
              {['Brings customers to you, from Google and AI search', 'Answers and books 24/7, in English and Spanish', 'Captures every lead with name, phone and need', 'Shows you every number in a weekly report', 'AI agents keep improving it, every week'].map((t) => <li key={t}><span>✓</span>{t}</li>)}
            </ul>
          </motion.div>
        </div>
      </section>

      <Story />

      <DataFlow onOpen={() => open('Portal section button')} />

      <Outbound onOpen={() => open('Outbound section button')} />

      <NadimVideos onOpen={() => open('Videos section button')} />

      {/* upgrades */}
      <section className="sw-sec sw-wrap" id="upgrades">
        <motion.div {...reveal}>
          <div className="sw-eyebrow">Upgrades</div>
          <h2 className="sw-h2">Make it unstoppable.</h2>
          <p className="sw-lede">Your Super Website gets people in. These turn more of them into customers.</p>
        </motion.div>
        <div className="sw-grid4">
          {UPGRADES.map((u, i) => (
            <motion.div key={u.t} className="sw-card glass" {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
              <div className="sw-badge" style={{ background: u.bg }}>{u.ico}</div>
              <span className="tag">{u.tag}</span>
              <h3>{u.t}</h3>
              <p>{u.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* proceso */}
      <section className="sw-sec sw-wrap" style={{ paddingTop: 0 }}>
        <motion.div className="center" {...reveal}>
          <div className="sw-eyebrow">How it works</div>
          <h2 className="sw-h2">You talk to us once. We handle the rest.</h2>
        </motion.div>
        <div className="sw-process">
          {[
            ['01', 'Free strategy call', 'We learn your business, your customers and what one new customer is worth to you.'],
            ['02', 'We build your Super Website', 'Design, copy, AI assistant, booking and search setup. You review it before it goes live.'],
            ['03', 'Launch and keep improving', 'Your agents start working. Every week you get a report of what happened and what we improved.'],
          ].map(([n, t, d], i) => (
            <motion.div key={n} className="sw-proc glass" {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
              <div className="num">{n}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* trabajo */}
      <section className="sw-sec sw-wrap" id="work" style={{ paddingTop: 0 }}>
        <motion.div {...reveal}>
          <div className="sw-eyebrow">Our work</div>
          <h2 className="sw-h2">Built here. Working everywhere.</h2>
        </motion.div>
        <div className="sw-work">
          {WORK.map((w, i) => (
            <motion.a key={w.slug} href={`/case-studies/${w.slug}`} className="glass" {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
              <span className="ind">{w.ind}</span>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
              <span className="go">Read the case study →</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* faq */}
      <section className="sw-sec sw-wrap" id="faq" style={{ paddingTop: 0 }}>
        <motion.div className="center" {...reveal}>
          <div className="sw-eyebrow">FAQ</div>
          <h2 className="sw-h2">Questions, answered.</h2>
        </motion.div>
        <div className="sw-faq">
          {FAQS.map(([q, a]) => (
            <details key={q} className="glass">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* cierre */}
      <section className="sw-sec sw-wrap" id="start" style={{ paddingTop: 0 }}>
        <motion.div className="sw-final glass" {...reveal}>
          <div>
            <div className="sw-eyebrow">Get started</div>
            <h2 className="sw-h2">Let's build your Super Website.</h2>
            <p className="sw-lede">Tell us about your business. We'll come back with a plan for your Super Website on a free strategy call.</p>
            <div className="sw-final-vid">
              <video src="/media/super-website.mp4" poster="/media/super-website.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="A Super Website assembling itself" />
            </div>
          </div>
          <LeadForm entryPoint="Final section form" />
        </motion.div>
      </section>

      <footer className="sw-foot sw-wrap">
        <div className="sw-foot-in">
          <div>
            <div className="sw-brand" style={{ color: '#12293a' }}><img src={LOGO} alt="" />Primo Studio</div>
            <div style={{ marginTop: 10 }}>601 N Mesa St Suite 1440, El Paso, TX 79901</div>
            <div style={{ marginTop: 4 }}><a href="mailto:primostudio.us@gmail.com">primostudio.us@gmail.com</a></div>
          </div>
          <nav>
            <a href="/case-studies">Case studies</a>
            <a href="/blog">Blog</a>
            <a href="/faq">FAQ</a>
            <a href="/ai-web-development-el-paso">AI web development</a>
            <a href="/bilingual-ai-chatbots-el-paso">Bilingual chatbots</a>
          </nav>
        </div>
        <div style={{ marginTop: 20 }}>© {new Date().getFullYear()} Primo Studio. Same blood, same border.</div>
      </footer>

      <AnimatePresence>
        {modal && (
          <motion.div className="sw-modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(null)}>
            <motion.div className="sw-modal glass" initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="sw-x" onClick={() => setModal(null)} aria-label="Close">×</button>
              <h3>{modal.entry.includes('test') ? 'It worked. Now let\'s make it yours.' : 'Your Super Website starts here.'}</h3>
              <p className="sw-note" style={{ fontSize: 15, margin: '0 0 18px' }}>{modal.entry.includes('test') ? 'Leave your info and we\'ll build that same button, with your brand, for your business.' : 'Tell us a little about your business and we\'ll reach out with a plan.'}</p>
              <LeadForm entryPoint={modal.entry} defaultBusiness={modal.biz} compact />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
