'use client';
import { ChevronDown } from 'lucide-react';

export type AccItem = { id: string; title: string; node: React.ReactNode; open?: boolean };

/** Native disclosure elements: keyboard and screen-reader friendly, no JS state needed. */
export default function Accordion({ items, className = '' }: { items: AccItem[]; className?: string }) {
  return (
    <div className={`divide-y divide-line rounded-[var(--r-card)] border border-line bg-white ${className}`}>
      {items.map((i) => (
        <details key={i.id} id={i.id} open={i.open} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 text-base font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
            {i.title}
            <ChevronDown aria-hidden className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="overflow-x-clip border-t border-line">{i.node}</div>
        </details>
      ))}
    </div>
  );
}
