'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type TabPanel = { id: string; label: string; hint: string; node: React.ReactNode };

/** Compact quick-navigation: nothing below the hero is shown until a tab is tapped. */
export default function HomeTabs({ panels }: { panels: TabPanel[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.replace('#', ''));
      if (panels.some((p) => p.id === h)) setOpen(h);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [panels]);

  function pick(id: string) {
    const next = open === id ? null : id;
    setOpen(next);
    try { history.replaceState(null, '', next ? `#${next}` : window.location.pathname + window.location.search); } catch {}
    if (next) requestAnimationFrame(() => area.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
  }

  return (
    <section aria-label="Explore Petixa" className="container-page -mt-2 scroll-mt-20 pb-10">
      <div role="tablist" aria-label="Explore Petixa" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {panels.map((p) => {
          const on = open === p.id;
          return (
            <button
              key={p.id}
              id={`tab-${p.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`panel-${p.id}`}
              onClick={() => pick(p.id)}
              className={`press flex min-h-14 items-center justify-between gap-2 rounded-[var(--r-card)] border px-4 py-3 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${on ? 'border-brand bg-brand-soft text-ink' : 'border-line bg-white text-ink hover:border-gray-300'}`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{p.label}</span>
                <span className="block truncate text-xs text-gray-500">{p.hint}</span>
              </span>
              <ChevronDown aria-hidden className={`h-4 w-4 shrink-0 transition-transform duration-200 ${on ? 'rotate-180 text-brand' : 'text-gray-400'}`} />
            </button>
          );
        })}
      </div>
      <div ref={area} className="scroll-mt-20">
        {panels.map((p) => (
          <div key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} hidden={open !== p.id} className="mt-6 overflow-x-clip rounded-[var(--r-card)] border border-line bg-white">
            {p.node}
          </div>
        ))}
      </div>
    </section>
  );
}
