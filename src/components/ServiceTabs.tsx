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
      <div role="tablist" aria-label="Service categories" onKeyDown={onKey} className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map((t, n) => {
          const I = ICON[t.type];
          return (
            <button key={t.type} ref={(el) => { refs.current[n] = el; }} role="tab" id={`tab-${t.type}`} aria-selected={i === n} aria-controls={`panel-${t.type}`} tabIndex={i === n ? 0 : -1} onClick={() => setI(n)}
              className={`press inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition ${i === n ? 'border-brand bg-brand text-white shadow' : 'border-line bg-white hover:border-ink'}`}>
              <I className="h-4 w-4" aria-hidden />{t.title}
            </button>
          );
        })}
      </div>
      {tabs.map((t, n) => (
        <div key={t.type} role="tabpanel" id={`panel-${t.type}`} aria-labelledby={`tab-${t.type}`} hidden={i !== n} className={`card mt-5 gap-8 p-6 md:grid-cols-5 md:p-8 ${i === n ? 'panel-in grid' : 'hidden'}`}>
          <div className="md:col-span-3">
            <h3 className="text-2xl font-extrabold tracking-tight">{t.title}</h3>
            <p className="mt-2 text-gray-600">{t.blurb}</p>
            <p className="mt-5 text-sm font-bold uppercase tracking-wide text-gray-500">What is included</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.inclusions.map((x) => <li key={x} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[var(--r-card)] bg-brand-soft p-5 md:col-span-2">
            <p className="flex items-center gap-2 text-sm font-bold text-brand"><ShieldCheck className="h-4 w-4" aria-hidden />How we vet them</p>
            <ul className="mt-3 space-y-2 text-sm text-gray-800">{t.vetting.map((x) => <li key={x} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{x}</li>)}</ul>
            <div className="mt-5 border-t border-brand/20 pt-4">
              {t.rate ? <p className="text-sm"><span className="text-gray-600">Starting from</span> <span className="text-2xl font-extrabold">{t.rate}</span></p> : <p className="text-sm text-gray-600">Rates appear here as providers are approved.</p>}
              <Link href={`/providers?type=${t.type}`} className="btn-primary mt-3 w-full">See {t.title.toLowerCase()} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
