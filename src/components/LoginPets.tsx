'use client';
import { useEffect, useRef, useState } from 'react';

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

/**
 * The cat and dog above the log-in box. Their eyes follow the pointer (or look down at the box you are typing in),
 * and the cat covers its eyes while you type your password. Decorative: hidden from screen readers.
 */
export default function LoginPets() {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let typing = false;
    const onMove = (e: PointerEvent) => {
      if (typing || still) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setLook({ x: clamp((e.clientX - (r.left + r.width / 2)) / 260), y: clamp((e.clientY - (r.top + r.height / 2)) / 260) });
      });
    };
    const form = el.closest('[data-login]') ?? document;
    const onFocus = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (t.tagName !== 'INPUT') return;
      typing = true;
      setHide(t.type === 'password');
      setLook({ x: -0.35, y: 1 });
    };
    const onBlur = () => { typing = false; setHide(false); };
    window.addEventListener('pointermove', onMove, { passive: true });
    form.addEventListener('focusin', onFocus);
    form.addEventListener('focusout', onBlur);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      form.removeEventListener('focusin', onFocus);
      form.removeEventListener('focusout', onBlur);
    };
  }, []);

  const px = look.x * 1.5, py = look.y * 1.7;
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute -top-[3.4rem] right-7 flex items-end gap-0.5">
      <svg viewBox="0 0 84 86" className="art h-12 w-auto" fill="#F1B2A9">
        <path d="M14 86C10 66 16 48 27 41c-5-6-5-14-1-21L24 4c-.2-1.4 1.4-2.2 2.5-1.3L38 12c3-.8 7-.8 10 0L59.5 2.7c1.1-.9 2.7-.1 2.5 1.3l-2 16c4 7 4 15-1 21 11 7 17 25 13 45z" />
        <path d="M58 82c18 2 24-14 14-26" fill="none" stroke="#F1B2A9" strokeWidth="5" strokeLinecap="round" />
        {[36, 50].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy="27" rx="3.6" ry="4.4" fill="#fff" />
            <circle cx={cx + px} cy={27 + py} r="1.9" fill="#1B1D21" className="pet-eye" />
          </g>
        ))}
        {/* Paws that come up over the eyes during the password. */}
        <g className="pet-paws" style={{ transform: hide ? 'translateY(0)' : 'translateY(40px)', opacity: hide ? 1 : 0 }}>
          <ellipse cx="35" cy="28" rx="6.5" ry="5" fill="#E58F84" />
          <ellipse cx="51" cy="28" rx="6.5" ry="5" fill="#E58F84" />
        </g>
      </svg>
      <svg viewBox="0 0 110 92" className="art h-[3.75rem] w-auto text-brand" fill="currentColor">
        <path className="wag" style={{ ['--wag-x' as string]: '20px', ['--wag-y' as string]: '82px' }} d="M20 82C6 82 0 68 5 54" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <path d="M18 92C12 74 18 58 32 52c4-8 6-18 12-24 0-8 2-16 8-20 6-4 14-3 18 2l6 5c6 2 14 6 20 12 3 3 2 8-2 9l-14 3c-1 6-3 12-4 18 4 14 3 26 5 35z" />
        <path d="M52 14c-7-2-13 3-12 12 1 9 4 16 9 17 6 0 8-9 7-17-.4-6-1.7-10-4-12z" fill="#fff" opacity=".16" />
        {hide ? (
          <path d="M72.5 26.5q3.5 2.6 7 0" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        ) : (
          <>
            <circle cx="76" cy="26" r="3.3" fill="#fff" />
            <circle cx={76 + px * 0.9} cy={26 + py} r="1.7" fill="#1B1D21" className="pet-eye" />
          </>
        )}
      </svg>
    </div>
  );
}
