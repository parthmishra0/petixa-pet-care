'use client';
import { useRef } from 'react';

/** Tilts its content a little toward the pointer, like a card in your hand. Only with a mouse, and never with reduced motion. */
export default function Tilt({ children, className = '', max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !ok()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(700px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-3px)`;
        el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(0)}%`);
        el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(0)}%`);
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ''; }}
    >
      {children}
    </div>
  );
}
