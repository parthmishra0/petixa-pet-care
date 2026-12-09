'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ items }: { items: Array<{ q: string; a: string }> }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-8 divide-y divide-line overflow-hidden rounded-[var(--r-card)] border border-line bg-white">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={i}>
            <h3>
              <button type="button" id={`faq-q-${i}`} aria-expanded={on} aria-controls={`faq-a-${i}`} onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold transition hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand">
                {f.q}
                <ChevronDown className={`h-4 w-4 shrink-0 text-brand transition-transform duration-300 ${on ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-gray-600">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
