import { useEffect } from 'react';

// Subtle entrance for text, buttons and cards as they come into view.
const SEL = [
  '.sw-sec .sw-eyebrow', '.sw-sec .sw-h2', '.sw-sec .sw-lede', '.sw-sec .btn', '.sw-chips button', '.sw-prompt',
  '.sw-trust p', '.sw-trust a', '.sw-vs-card li', '.sw-step h3', '.sw-step p', '.sw-step ul', '.sw-step-shot',
  '.sw-card', '.sw-proc', '.sw-work > *', '.sw-faq details', '.nv-clip', '.sw-final-vid', '.sw-final form > *', '.sw-foot-in > *',
].join(',');
const SKIP = '.bh, .sw-modal, .sw-browser, .sw-screen, .sw-nav';

export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(SEL)].filter((e) => !e.closest(SKIP));
    els.forEach((e) => e.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      const shown = entries.filter((e) => e.isIntersecting);
      shown.forEach((e, i) => {
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
        el.classList.add('in');
        window.setTimeout(() => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1200 + i * 70);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
