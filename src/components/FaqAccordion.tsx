'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ items }: { items: Array<{ q: string; a: string }> }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-6 divide-y-2 divide-line border-b-2 border-t-2 border-b-line border-t-ink">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={i}>
            <h3>
              <button type="button" id={`faq-q-${i}`} aria-expanded={on} aria-controls={`faq-a-${i}`} onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-bold transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                {f.q}
                <ChevronDown className={`h-6 w-6 shrink-0 text-brand transition-transform duration-300 ${on ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden"><p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
