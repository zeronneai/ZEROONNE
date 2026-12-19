import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** Ejemplos que se escriben solos en la barra. */
export const EXAMPLES = ['a taco shop in El Paso', 'a personal injury law firm', 'a med spa', 'a boxing gym', 'a real estate team', 'a coffee shop'];

const HEADLINES: [RegExp, string, string][] = [
  [/taco|food|restaurant|burger|pizza|cafe|coffee|bakery|kitchen|grill|sushi/i, 'Your new favorite table is open tonight.', 'Order ahead, book a table, or let our assistant answer anything about the menu, day or night.'],
  [/law|attorney|lawyer|legal|injury/i, 'Hurt? Get answers today, not next week.', 'Tell us what happened. Our assistant gets your case to an attorney fast, in English or Spanish.'],
  [/spa|beauty|salon|botox|skin|aesthetic|barber/i, 'Look like yourself, just rested.', 'See real results, pick your treatment and book in seconds. Questions? Our assistant answers 24/7.'],
  [/gym|fitness|boxing|training|crossfit|yoga|pilates/i, 'Your first class is on us.', 'Pick a time that works, meet the coaches, and start this week. No pressure, just results.'],
  [/real estate|realtor|homes|property|realty/i, 'Find home in the Sun City.', 'Search homes, get instant answers about any listing and book a tour without the back and forth.'],
];

const titleCase = (s: string) =>
  s
    .replace(/^(a|an|the|my|our)\s+/i, '')
    .replace(/\s+in\s+.*$/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');

function copyFor(biz: string) {
  for (const [re, h, p] of HEADLINES) if (re.test(biz)) return { h, p };
  return { h: `The ${titleCase(biz) || 'business'} people talk about.`, p: 'See what we do, get answers in seconds and book your spot. Our assistant is here 24/7, in English or Spanish.' };
}

type Props = { business: string; runKey: number; onDone: () => void };

/**
 * El navegador que se arma solo: esqueleto, sitio, asistente que contesta,
 * y las tarjetas de lo que pasa detrás (leads, citas, ChatGPT, reporte).
 */
export default function BuilderDemo({ business, runKey, onDone }: Props) {
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);
  const name = titleCase(business) || 'Your Business';
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourbusiness';
  const { h, p } = copyFor(business);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    setStage(0);
    const plan = [400, 1300, 2300, 3200, 4100, 5000, 5900];
    timers.current = plan.map((ms, i) => window.setTimeout(() => setStage(i + 1), ms));
    timers.current.push(window.setTimeout(onDone, 6200));
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runKey]);

  const status = stage < 2 ? 'Designing…' : stage < 4 ? 'Writing copy…' : stage < 6 ? 'Training agent…' : 'Live ✓';
  const pop = { initial: { opacity: 0, y: 14, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring', stiffness: 260, damping: 22 } } as const;

  return (
    <div className="sw-stage">
      <motion.div className="sw-browser glass" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
        <div className="sw-bar">
          <div className="sw-dots"><i /><i /><i /></div>
          <div className="sw-url">{slug}.com</div>
          <div className="sw-status">{status}</div>
        </div>
        <div className="sw-canvas">
          <div className="sw-site">
            {/* nav */}
            {stage >= 1 ? (
              <motion.div className="sw-site-nav" {...pop}>
                <div className="logo" />
                <span>{name}</span>
                <div className="links"><span>Services</span><span>Reviews</span><span>FAQ</span></div>
                <span className="cta">Book now</span>
              </motion.div>
            ) : (
              <div className="sw-skel" style={{ height: 28, width: '100%' }} />
            )}
            <div className="sw-site-hero">
              <div>
                {stage >= 2 ? (
                  <motion.div {...pop}>
                    <div className="sw-site-h">{h}</div>
                    <div className="sw-site-p">{p}</div>
                  </motion.div>
                ) : (
                  <>
                    <div className="sw-skel" style={{ height: 34, width: '90%' }} />
                    <div className="sw-skel" style={{ height: 34, width: '70%', marginTop: 10 }} />
                    <div className="sw-skel" style={{ height: 14, width: '80%', marginTop: 18 }} />
                  </>
                )}
                {stage >= 3 && (
                  <motion.div {...pop}>
                    <div className="sw-site-btns"><span className="a">Book now</span><span className="b">Ask a question</span></div>
                    <div className="sw-site-stars"><b>★★★★★</b> Loved by locals</div>
                  </motion.div>
                )}
              </div>
              {stage >= 2 ? <motion.div className="sw-site-img" {...pop} /> : <div className="sw-skel" style={{ height: 270, borderRadius: 22 }} />}
            </div>
          </div>

          {/* asistente que contesta */}
          <AnimatePresence>
            {stage >= 4 && (
              <motion.div className="sw-chat glass" {...pop}>
                <div className="sw-chat-head"><i /> {name} assistant · online</div>
                <div className="sw-msg me">Hey, are you open tonight?</div>
                {stage >= 5 && <motion.div className="sw-msg bot" {...pop}>Yes! We have 7:30 PM open. Want me to book it for you?</motion.div>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* lo que pasa detrás */}
      <AnimatePresence>
        {stage >= 5 && (
          <motion.div key="f1" className="sw-float glass" style={{ right: -42, top: 176 }} {...pop}>
            <div className="sw-ico" style={{ background: '#8bbe6e' }}>✓</div>
            <div>New lead captured<small>while you were busy</small></div>
          </motion.div>
        )}
        {stage >= 6 && (
          <motion.div key="f2" className="sw-float glass" style={{ right: -42, top: 74 }} {...pop}>
            <div className="sw-ico" style={{ background: '#1a3a4a' }}>✦</div>
            <div>Recommended on ChatGPT<small>"best {name.toLowerCase()} near me"</small></div>
          </motion.div>
        )}
        {stage >= 7 && (
          <motion.div key="f3" className="sw-float glass" style={{ left: -26, bottom: 70 }} {...pop}>
            <div className="sw-ico" style={{ background: '#f26419' }}>↗</div>
            <div>Weekly report from your AI agent<small>"Moved the booking button up. More clicks."</small></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
