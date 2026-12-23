'use client';
import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { SOLID } from '@/lib/tones';

export type Tab = { type: 'pet_sitter' | 'dog_walker' | 'vet'; title: string; blurb: string; inclusions: string[]; vetting: string[]; rate: string | null };
const COLOR = { pet_sitter: SOLID['pet-sitting'], dog_walker: SOLID['dog-walking'], vet: SOLID['cat-sitting'] };

export default function ServiceTabs({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    setI(n); refs.current[n]?.focus();
  };
  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Service categories" onKeyDown={onKey} className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0">
        {tabs.map((t, n) => (
          <button key={t.type} ref={(el) => { refs.current[n] = el; }} role="tab" id={`tab-${t.type}`} aria-selected={i === n} aria-controls={`panel-${t.type}`} tabIndex={i === n ? 0 : -1} onClick={() => setI(n)}
            style={i === n ? { backgroundColor: COLOR[t.type], borderColor: COLOR[t.type] } : undefined}
            className={`min-h-12 shrink-0 rounded-full border-2 px-5 text-lg font-bold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${i === n ? 'text-white' : 'border-ink/20 bg-white text-ink hover:border-ink'}`}>{t.title}</button>
        ))}
      </div>
      {tabs.map((t, n) => (
        <div key={t.type} role="tabpanel" id={`panel-${t.type}`} aria-labelledby={`tab-${t.type}`} hidden={i !== n} style={{ backgroundColor: COLOR[t.type] }}
          className={`mt-5 gap-x-14 gap-y-9 rounded-[1.75rem] p-6 text-white sm:p-10 lg:grid-cols-[1.2fr_1fr] ${i === n ? 'panel-in grid' : 'hidden'}`}>
          <div>
            <h3 className="text-4xl leading-none">{t.title}</h3>
            <p className="mt-4 max-w-xl text-xl leading-snug">{t.blurb}</p>
            {t.rate && <p className="mt-6 text-2xl font-bold">From {t.rate}</p>}
            <p className={`max-w-md text-lg leading-snug ${t.rate ? 'mt-1' : 'mt-6'}`}>We confirm the full price with you before you book.</p>
            <Link href={BOOKINGS_OPEN ? `/providers?type=${t.type}` : FIND_HREF} className="btn btn-lg mt-6 bg-white text-ink hover:bg-white/90 focus-visible:ring-white">{BOOKINGS_OPEN ? `See ${t.title.toLowerCase()}` : FIND_LABEL}</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {[['What is included', t.inclusions] as const, ['How we vet them', t.vetting] as const].map(([h, list]) => (
              <div key={h}>
                <h4 className="text-2xl">{h}</h4>
                <ul className="mt-3 space-y-2 text-lg leading-snug">{list.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
