import React, { useState } from 'react';

// Mismo Apps Script que ya recibe los leads del sitio (no se cambia, solo se le manda un registro más).
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwBcw13L-Yn96Yg-AeIpUCRgHKUxQFXgZ9f1dxZX5KgYQzylO_-g16TBcIoeVGLtPls/exec';

const OFFERS = [
  'Super Website',
  'Super Website + VSL video',
  'Super Website + video testimonials',
  'Not sure yet, help me choose',
];

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function LeadForm({ entryPoint, defaultBusiness = '', compact = false }: { entryPoint: string; defaultBusiness?: string; compact?: boolean }) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState(defaultBusiness);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [offer, setOffer] = useState(OFFERS[0]);
  const [site, setSite] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !business.trim()) return setError('Add your name and your business.');
    if (!isEmail(email)) return setError('That email does not look right.');
    setError('');
    setSending(true);
    const payload = {
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      business,
      entryPoint,
      services: offer,
      q1: site ? `Current website: ${site}` : 'No website yet',
      q2: '', q3: '', q4: '', q5: '', q6: '', q7: '', q8_revenue: '',
      source: 'primostudio.us · Super Websites',
    };
    try {
      const params = new URLSearchParams();
      params.append('data', JSON.stringify(payload));
      await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: params });
    } catch {
      /* no-cors: no hay respuesta que leer */
    }
    setSending(false);
    setDone(true);
  };

  if (done)
    return (
      <div className="sw-form">
        <div className="ok">
          You're in, {name.split(' ')[0]}. 🚀<br />
          We'll reach out soon to plan your Super Website.
        </div>
      </div>
    );

  return (
    <form className="sw-form" onSubmit={submit} noValidate>
      <div className="row">
        <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <input placeholder="Business name" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" />
      </div>
      <div className="row">
        <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <input placeholder="Phone (optional)" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
      </div>
      {!compact && <input placeholder="Current website (if you have one)" value={site} onChange={(e) => setSite(e.target.value)} />}
      <select value={offer} onChange={(e) => setOffer(e.target.value)} aria-label="What do you want">
        {OFFERS.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {error && <div className="err">{error}</div>}
      <button className="btn btn-primary" type="submit" disabled={sending} style={{ width: '100%', padding: '17px 22px', fontSize: 16 }}>
        {sending ? 'Sending…' : 'Get my free Super Website plan →'}
      </button>
      <div className="sw-note">Free strategy call. English or Español.</div>
    </form>
  );
}
