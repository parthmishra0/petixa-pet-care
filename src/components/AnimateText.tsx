'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const SELECTOR = 'main h2, main h3, main p, main li, main blockquote, main figure, main table, footer p, footer li';

/**
 * Text further down the page fades and rises into place as it scrolls into view.
 * Only text that starts off screen is touched, so nothing on the first screen flickers.
 * Visitors who ask for reduced motion see everything at once (the CSS only animates when motion is allowed).
 */
export default function AnimateText() {
  const path = usePathname();
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('anim-ready');
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${Math.min(n++, 6) * 55}ms`;
        el.classList.add('anim-in');
        io.unobserve(el);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    const tag = () => {
      const fold = window.innerHeight;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.anim || el.closest('[data-no-anim], form, [role="dialog"], [role="tabpanel"] [role="tabpanel"]')) return;
        // Skip text inside something already animating, so a list item and its paragraph don't both move.
        if (el.parentElement?.closest('[data-anim]')) return;
        const top = el.getBoundingClientRect().top;
        el.dataset.anim = '1';
        if (top < fold) { el.classList.add('anim-in'); return; }
        io.observe(el);
      });
    };
    const t = window.setTimeout(tag, 50);
    // Pages that load more content later (tabs, lists) get it tagged too.
    let pending = 0;
    const mo = new MutationObserver(() => { window.clearTimeout(pending); pending = window.setTimeout(tag, 150); });
    const main = document.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { window.clearTimeout(t); window.clearTimeout(pending); io.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}
