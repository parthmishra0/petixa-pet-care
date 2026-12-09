'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Home as HomeIcon, Footprints, Scissors, ShieldCheck, Check, ArrowRight } from 'lucide-react';

export type Tab = { type: 'pet_sitter' | 'dog_walker' | 'groomer'; title: string; blurb: string; inclusions: string[]; vetting: string[]; rate: string | null };
const ICON = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors };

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
      <div role="tablist" aria-label="Service categories" onKeyDown={onKey} className="flex gap-6 overflow-x-auto border-b border-line no-scrollbar">
        {tabs.map((t, n) => {
          const I = ICON[t.type];
          return (
            <button key={t.type} ref={(el) => { refs.current[n] = el; }} role="tab" id={`tab-${t.type}`} aria-selected={i === n} aria-controls={`panel-${t.type}`} tabIndex={i === n ? 0 : -1} onClick={() => setI(n)}
              className={`-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 px-1 pb-3 pt-1 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${i === n ? 'border-brand text-ink' : 'border-transparent text-slate-500 hover:text-ink'}`}>
              <I className="h-4 w-4" aria-hidden />{t.title}
            </button>
          );
        })}
      </div>
      {tabs.map((t, n) => (
        <div key={t.type} role="tabpanel" id={`panel-${t.type}`} aria-labelledby={`tab-${t.type}`} hidden={i !== n} className={`mt-8 gap-10 md:grid-cols-5 md:gap-14 ${i === n ? 'panel-in grid' : 'hidden'}`}>
          <div className="md:col-span-3">
            <h3 className="text-2xl font-semibold tracking-tight">{t.title}</h3>
            <p className="mt-2 text-gray-600">{t.blurb}</p>
            <p className="eyebrow mt-6">What is included</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.inclusions.map((x) => <li key={x} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[var(--r-card)] border border-line bg-surface p-5 md:col-span-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink"><ShieldCheck className="h-4 w-4 text-brand" aria-hidden />How we vet them</p>
            <ul className="mt-3 space-y-2 text-sm text-gray-800">{t.vetting.map((x) => <li key={x} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{x}</li>)}</ul>
            <div className="mt-5 border-t border-line pt-4">
              {t.rate ? <p className="text-sm"><span className="text-gray-600">Starting from</span> <span className="text-2xl font-semibold">{t.rate}</span></p> : <p className="text-sm text-gray-600">Rates appear here as providers are approved.</p>}
              <Link href={`/providers?type=${t.type}`} className="btn-primary mt-3 w-full">See {t.title.toLowerCase()} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
