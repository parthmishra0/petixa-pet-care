'use client';
import { useEffect, useRef, useState } from 'react';
import Pagri from '@/components/pagri/Pagri';

/** Each vetting step ties one more band of the pagri. Follows the scroll, and each step can be pressed. */
export default function VettingWrap({ title, text, items }: { title: string; text: string; items: Array<{ title: string; text: string }> }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const els = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(els.indexOf(e.target)); }), { rootMargin: '-48% 0px -48% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div>
        <h2 className="max-w-[16ch] text-4xl leading-none sm:text-6xl">{title}</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{text}</p>
        <div className="sticky top-16 z-10 -mx-4 mt-6 flex justify-center bg-white/95 py-2 lg:hidden"><Pagri wraps={on + 1} className="w-32" still /></div>
        <ol ref={list} className="mt-4 lg:mt-10">
          {items.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink/10 first:border-0">
              <button type="button" onClick={() => setOn(i)} aria-pressed={on === i} className={`grid w-full grid-cols-[3.5rem_1fr] gap-3 rounded-xl py-7 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:grid-cols-[5.5rem_1fr] lg:py-9 ${on >= i ? 'text-ink' : 'text-ink/60'}`}>
                <span className={`font-display text-5xl font-extrabold leading-[.85] transition-colors duration-300 [font-stretch:120%] sm:text-7xl ${on >= i ? 'text-logo' : 'text-ink/20'}`} aria-hidden>{i + 1}</span>
                <span><span className="block text-2xl font-bold leading-tight">{s.title}</span><span className="mt-1.5 block max-w-lg text-lg leading-snug">{s.text}</span></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="hidden lg:block"><div className="sticky top-28"><Pagri wraps={on + 1} className="mx-auto w-full max-w-[27rem] cursor-pointer" /></div></div>
    </div>
  );
}
