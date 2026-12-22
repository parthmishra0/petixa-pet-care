'use client';
import { useEffect } from 'react';

const SKIP = 'a, button, input, select, textarea, label, summary, [role="button"], [role="tab"], [data-no-paw], .wa-float';
const PAW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="12" cy="16.4" rx="5.2" ry="4.2"/><ellipse cx="5.2" cy="11" rx="1.9" ry="2.5" transform="rotate(-18 5.2 11)"/><ellipse cx="9.2" cy="6.6" rx="2" ry="2.8" transform="rotate(-6 9.2 6.6)"/><ellipse cx="14.8" cy="6.6" rx="2" ry="2.8" transform="rotate(6 14.8 6.6)"/><ellipse cx="18.8" cy="11" rx="1.9" ry="2.5" transform="rotate(18 18.8 11)"/></svg>';

/** Tap or click any empty spot on a page and a paw print stamps there, then fades. Off with reduced motion. */
export default function ClickPaws() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || t.closest(SKIP) || !t.closest('main')) return;
      const n = document.createElement('span');
      n.className = 'paw-stamp';
      n.innerHTML = PAW;
      n.style.left = `${e.clientX}px`;
      n.style.top = `${e.clientY}px`;
      n.style.setProperty('--r', `${Math.round(Math.random() * 50 - 25)}deg`);
      document.body.appendChild(n);
      window.setTimeout(() => n.remove(), 1100);
    };
    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
  return null;
}
