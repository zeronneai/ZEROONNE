import React from 'react';
import { motion } from 'framer-motion';

const fade = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -18 }, transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } } as const;
const card: React.CSSProperties = { background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 16, padding: 14 };
const label: React.CSSProperties = { fontSize: 11, fontWeight: 900, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(246,241,227,.55)' };

/** 01 Diseñada para convertir */
function Convert() {
  const [tried, setTried] = React.useState(false);
  const openForm = () => window.dispatchEvent(new CustomEvent('primo:open', { detail: 'Story: book button test' }));
  const tryIt = () => { setTried(true); window.setTimeout(openForm, 1600); };
  return (
    <motion.div {...fade} style={{ height: '100%', display: 'grid', gridTemplateRows: 'auto 1fr auto', gap: 14 }}>
      <div style={label}>Your homepage</div>
      <div style={{ ...card, background: 'linear-gradient(150deg,#fffaf0,#ffe2c7)', color: '#12293a', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1.05 }}>One page.<br />One clear next step.</div>
        <div style={{ marginTop: 12, fontSize: 14, color: 'rgba(18,41,58,.65)', fontWeight: 600 }}>Built around the action that makes you money.</div>
        {!tried ? (
          <motion.button type="button" onClick={tryIt} animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.8, repeat: Infinity }} style={{ marginTop: 20, alignSelf: 'flex-start', border: 0, cursor: 'pointer', background: '#f26419', color: '#fff', borderRadius: 999, padding: '13px 22px', fontWeight: 900, fontSize: 15, boxShadow: '0 14px 30px -10px rgba(242,100,25,.8)' }}>
            Book your appointment →
          </motion.button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 900, fontSize: 17 }}>
              <span style={{ width: 28, height: 28, borderRadius: '50%', background: '#8bbe6e', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 15 }}>✓</span>
              See? It worked.
            </div>
            <div style={{ marginTop: 8, fontSize: 14, color: 'rgba(18,41,58,.7)', fontWeight: 600 }}>That's how your customers will feel. Leave your info and we'll build it with your brand.</div>
            <button type="button" onClick={openForm} style={{ marginTop: 14, border: 0, cursor: 'pointer', background: '#12293a', color: '#fff', borderRadius: 999, padding: '12px 20px', fontWeight: 900, fontSize: 14 }}>Build mine →</button>
          </motion.div>
        )}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {[['Loads fast', '⚡'], ['Mobile first', '📱'], ['Bilingual', 'ES/EN']].map(([t, i]) => (
          <div key={t} style={{ ...card, textAlign: 'center', fontWeight: 800, fontSize: 13 }}><div style={{ fontSize: 18, marginBottom: 6 }}>{i}</div>{t}</div>
        ))}
      </div>
    </motion.div>
  );
}

/** 02 El agente que no descansa */
function Agent() {
  const msgs: [string, boolean][] = [
    ['Hola, ¿cuánto cuesta una limpieza?', false],
    ['Hi! A cleaning starts with a free consult. Want Thursday 4 PM or Friday 10 AM?', true],
    ['Friday works', false],
    ['Done ✓ You are booked for Friday 10 AM. I sent the details to your phone.', true],
  ];
  return (
    <motion.div {...fade} style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={label}>11:47 PM · while you sleep</div>
      {msgs.map(([t, bot], i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.55 }}
          style={{ alignSelf: bot ? 'flex-start' : 'flex-end', maxWidth: '82%', padding: '12px 15px', borderRadius: 18, fontSize: 14.5, fontWeight: 600, lineHeight: 1.45,
            background: bot ? 'rgba(255,255,255,.12)' : '#f26419', color: '#fff', borderBottomLeftRadius: bot ? 5 : 18, borderBottomRightRadius: bot ? 18 : 5 }}>
          {t}
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }} style={{ ...card, marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(139,190,110,.18)', borderColor: 'rgba(139,190,110,.35)' }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: '#8bbe6e', display: 'grid', placeItems: 'center', fontWeight: 900 }}>✓</div>
        <div style={{ fontWeight: 800, fontSize: 14 }}>Appointment added to your calendar<div style={{ fontSize: 12, opacity: .6, fontWeight: 700 }}>Lead saved with name, phone and need</div></div>
      </motion.div>
    </motion.div>
  );
}

/** 03 Que te encuentren en Google y en ChatGPT */
function Found() {
  return (
    <motion.div {...fade} style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={label}>Someone asks AI</div>
      <div style={{ ...card, background: 'rgba(255,255,255,.95)', color: '#12293a', fontWeight: 700, fontSize: 15 }}>
        "Who's the best place for this near me in El Paso?"
      </div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ ...card, fontSize: 14.5, lineHeight: 1.6, fontWeight: 600 }}>
        <div style={{ ...label, marginBottom: 8 }}>AI answer</div>
        A great option is <span style={{ background: 'rgba(245,184,0,.25)', color: '#ffd666', padding: '1px 6px', borderRadius: 6, fontWeight: 900 }}>your business</span>. They answer common questions clearly on their site, have strong reviews and let you book online…
      </motion.div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 'auto' }}>
        {['Google', 'ChatGPT', 'Gemini', 'Perplexity'].map((s, i) => (
          <motion.div key={s} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 + i * 0.15 }} style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, fontWeight: 800, fontSize: 13 }}>
            {s}<span style={{ color: '#8bbe6e', whiteSpace: 'nowrap', fontSize: 12 }}>● Found</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/** 04 Agentes que miran tus números y actúan */
function Agents() {
  const bars = [38, 46, 44, 58, 63, 71, 86];
  return (
    <motion.div {...fade} style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={label}>Your weekly report</div>
      <div style={{ ...card, display: 'flex', alignItems: 'flex-end', gap: 10, height: 170, padding: 18 }}>
        {bars.map((b, i) => (
          <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${b}%` }} transition={{ delay: 0.1 + i * 0.08, type: 'spring', stiffness: 120, damping: 18 }}
            style={{ flex: 1, borderRadius: 8, background: i === bars.length - 1 ? 'linear-gradient(180deg,#f5b800,#f26419)' : 'rgba(255,255,255,.18)' }} />
        ))}
      </div>
      {[
        ['Found a leak', 'Mobile visitors were dropping at the form. Shortened it to 3 fields.'],
        ['Tested a new headline', 'Version B gets more people to book. Switched it on.'],
        ['Next week', 'Adding answers to the 5 questions people ask the assistant most.'],
      ].map(([t, d], i) => (
        <motion.div key={t} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.3 }} style={{ ...card, fontSize: 13.5, lineHeight: 1.5 }}>
          <div style={{ fontWeight: 900, fontSize: 14 }}>{t}</div>
          <div style={{ opacity: .7, fontWeight: 600 }}>{d}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export const SCREENS = [Convert, Agent, Found, Agents];
