'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Footprints, Home as HomeIcon, Scissors, MessageCircle, ArrowRight } from 'lucide-react';
import { inr } from '@/lib/format';

type P = { provider_type: string; city: string; starting_rate_inr: number };
const SVC = [
  { key: 'dog_walker', label: 'Dog walking', unit: 'walk', icon: Footprints },
  { key: 'pet_sitter', label: 'Pet sitting', unit: 'visit', icon: HomeIcon },
  { key: 'groomer', label: 'Grooming', unit: 'session', icon: Scissors },
] as const;
const STEPS = ['Pick a handler and send an inquiry', 'The handler confirms on WhatsApp', 'Petixa verifies the booking details', 'Photo and WhatsApp updates every visit'];

export default function Calculator({ providers, cities, waHref }: { providers: P[]; cities: string[]; waHref: string }) {
  const [svc, setSvc] = useState<(typeof SVC)[number]['key']>('dog_walker');
  const [city, setCity] = useState('');
  const [days, setDays] = useState(5);
  const cur = SVC.find((s) => s.key === svc)!;
  const rates = useMemo(() => providers.filter((p) => p.provider_type === svc && (!city || p.city === city)).map((p) => p.starting_rate_inr).filter((r) => r > 0), [providers, svc, city]);
  const lo = rates.length ? Math.min(...rates) : 0;
  const hi = rates.length ? Math.max(...rates) : 0;
  const qs = new URLSearchParams({ type: svc, ...(city ? { city } : {}) });
  const msg = encodeURIComponent(`Hi Petixa, I would like a quote for ${cur.label.toLowerCase()}, ${days} ${cur.unit}s${city ? ` in ${city}` : ''}.`);

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <div className="p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-semibold">Service</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {SVC.map((s) => (
              <button key={s.key} type="button" aria-pressed={svc === s.key} onClick={() => setSvc(s.key)}
                className={`press flex flex-col items-center gap-1.5 rounded-[var(--r-card)] border px-2 py-3 text-xs font-semibold transition-colors duration-150 sm:text-sm ${svc === s.key ? 'border-brand bg-surface text-ink' : 'border-gray-200 text-slate-600 hover:border-ink'}`}>
                <s.icon className={`h-5 w-5 ${svc === s.key ? 'text-brand' : ''}`} aria-hidden />{s.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6">
          <label htmlFor="calc-city" className="text-sm font-semibold">City</label>
          <select id="calc-city" value={city} onChange={(e) => setCity(e.target.value)} className="input mt-2">
            <option value="">Any city</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <label htmlFor="calc-days" className="text-sm font-semibold">How many {cur.unit}s</label>
            <span className="text-2xl font-semibold tabular-nums tracking-tight">{days}</span>
          </div>
          <input id="calc-days" type="range" min={1} max={30} value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-3 w-full accent-brand" />
          <div className="mt-1 flex justify-between text-xs text-slate-500"><span>1</span><span>30</span></div>
        </div>
      </div>

      <div className="border-t border-gray-100 bg-surface p-6 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
        <p className="eyebrow">Estimate</p>
        {rates.length ? (
          <>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.03em]">{lo === hi ? inr(lo * days) : `${inr(lo * days)} – ${inr(hi * days)}`}</p>
            <p className="mt-2 text-sm text-slate-600">For {days} {cur.unit}{days > 1 ? 's' : ''}, from {rates.length} approved {rates.length > 1 ? 'handlers' : 'handler'}{city ? ` in ${city}` : ''}. Based on starting rates; the handler confirms the final price before you book.</p>
            <Link href={`/providers?${qs}`} className="btn-primary btn-lg mt-5">See these handlers <ArrowRight className="h-4 w-4" /></Link>
          </>
        ) : (
          <div className="mt-3">
            <p className="text-lg font-semibold tracking-tight">No approved {cur.label.toLowerCase()} handlers{city ? ` in ${city}` : ''} yet</p>
            <p className="mt-2 text-sm text-slate-600">We only list handlers after an interview, so the first profiles are still being approved. Message us and we will tell you when someone is ready near you.</p>
            {waHref && <a href={`${waHref}?text=${msg}`} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg mt-5"><MessageCircle className="h-4 w-4" />Ask for a quote</a>}
          </div>
        )}
        <ol className="mt-7 space-y-3 border-t border-gray-200 pt-5">
          {STEPS.map((t, i) => (
            <li key={t} className="flex items-start gap-3 text-sm text-slate-700"><span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gray-300 bg-white text-[11px] font-semibold tabular-nums">{i + 1}</span>{t}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
