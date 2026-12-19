import React, { useEffect, useRef, useState } from 'react';

const VIDEOS = [
  { id: 'realtor', title: 'The realtor ChatGPT skipped', tag: 'Cinematic', wide: true },
  { id: 'street', title: 'Can AI find your business?', tag: 'Street interview', wide: false },
  { id: 'gym', title: 'The gym losing members at the door', tag: 'Cinematic', wide: true },
];

function Clip({ id, title, tag, wide }: (typeof VIDEOS)[number]) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else { v.pause(); if (!v.muted) { v.muted = true; setSound(false); } }
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    if (v.muted) {
      document.querySelectorAll<HTMLVideoElement>('.nv-clip video').forEach((o) => { if (o !== v) o.muted = true; });
      v.muted = false; v.currentTime = 0; v.play().catch(() => {});
      setSound(true);
    } else { v.muted = true; setSound(false); }
  };

  return (
    <figure className={`nv-clip glass ${wide ? 'is-wide' : 'is-tall'}`}>
      <div className="nv-frame" onClick={toggle} role="button" aria-label={sound ? `Mute ${title}` : `Play ${title} with sound`}>
        <video ref={ref} src={`/media/nadim/${id}.mp4`} poster={`/media/nadim/${id}.jpg`} muted loop playsInline preload="metadata" />
        <span className="nv-sound">{sound ? '🔊 Sound on' : '🔇 Tap for sound'}</span>
      </div>
      <figcaption><span className="nv-tag">{tag}</span>{title}</figcaption>
    </figure>
  );
}

export default function NadimVideos({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="sw-sec sw-wrap" id="videos">
      <div className="center">
        <div className="sw-eyebrow">Video that sells</div>
        <h2 className="sw-h2">Your story, told like a movie.</h2>
        <p className="sw-lede">Cinematic and UGC-style videos for your Super Website and your ads. Shot with real cameras or made with AI. These three star our co-founder Nadim, and every frame was made with AI.</p>
      </div>
      <div className="nv-grid">
        {VIDEOS.map((v) => <Clip key={v.id} {...v} />)}
      </div>
      <div className="center" style={{ marginTop: 28 }}>
        <button className="btn btn-primary" onClick={onOpen}>I want videos like these</button>
      </div>
    </section>
  );
}
