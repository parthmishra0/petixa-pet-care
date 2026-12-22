'use client';
import { useEffect, useRef, useState } from 'react';

type Step = { title: string; text: string };

/**
 * The five vetting steps on the dark panel. Tap or click a step to read it. Until someone does, the steps play
 * through on their own while the panel is on screen, so the order is easy to follow. No autoplay with reduced motion.
 */
export default function VettingSteps({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting) timer = window.setInterval(() => setActive((n) => (n + 1) % steps.length), 2600);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [touched, steps.length]);

  const pick = (i: number) => { setTouched(true); setActive(i); };
  const last = steps.length - 1;
  const current = steps[active]!;

  return (
    <div ref={ref} className="mt-10 lg:mt-12">
      <div role="tablist" aria-label="Vetting steps" className="relative grid grid-cols-5 gap-2 sm:gap-4">
        <span aria-hidden className="absolute left-[10%] right-[10%] top-[1.05rem] h-[3px] rounded-full bg-white/15" />
        <span aria-hidden className="absolute left-[10%] top-[1.05rem] h-[3px] rounded-full bg-brand transition-[width] duration-500 ease-out" style={{ width: `${(active / last) * 80}%` }} />
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="vetting-detail"
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
              className="group relative flex flex-col items-center gap-3 rounded-xl pb-1 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className={`relative grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition-[background-color,color,transform,box-shadow] duration-300 ${on ? 'scale-125 bg-brand text-white shadow-[0_0_0_6px_rgb(var(--brand)/0.25)]' : done ? 'bg-white text-graphite' : 'bg-white/15 text-white group-hover:bg-white/30'}`}>{i + 1}</span>
              <span className={`display-sm hidden text-base transition-colors sm:block lg:text-lg ${on ? 'text-white' : 'text-white/55 group-hover:text-white/85'}`}>{s.title}</span>
            </button>
          );
        })}
      </div>
      <div id="vetting-detail" role="tabpanel" aria-live="polite" className="mt-8 rounded-[1.25rem] bg-white/[0.06] p-6 sm:p-8">
        <div key={active} className="vet-swap flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
          <p className="display shrink-0 text-5xl text-brand">{active + 1}</p>
          <div>
            <p className="display-sm text-2xl sm:text-3xl">{current.title}</p>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-white/70">{current.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
