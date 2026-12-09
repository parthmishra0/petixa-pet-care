'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Dog, Cat, Home as HomeIcon, Footprints, Scissors, ArrowRight, RotateCcw, MapPin, Check, UserPlus, PawPrint, Unlock } from 'lucide-react';

type Props = { waHref: string; eyebrow: string; title: string; subtitle: string };

const SERVICES = [
  { key: 'pet_sitter', label: 'Pet sitting', icon: HomeIcon },
  { key: 'dog_walker', label: 'Dog walking', icon: Footprints },
  { key: 'groomer', label: 'Grooming', icon: Scissors },
] as const;

/** Picks pet and service, then sends the visitor into the neighbourhood unlock flow. No provider data is loaded here. */
export default function Matcher({ eyebrow, title, subtitle }: Props) {
  const [pet, setPet] = useState<'dog' | 'cat' | ''>('');
  const [service, setService] = useState('');
  const step = !pet ? 1 : !service ? 2 : 3;
  const reset = () => { setPet(''); setService(''); };
  const pickPet = (p: 'dog' | 'cat') => { setPet(p); if (p === 'cat' && service === 'dog_walker') setService(''); };
  const qs = new URLSearchParams();
  if (pet) qs.set('pet', pet);
  if (service) qs.set('type', service);
  const directory = `/providers${qs.size ? `?${qs}` : ''}`;

  return (
    <section id="match" className="scroll-mt-20 border-b border-line bg-surface">
      <div className="container-page section grid gap-10 md:grid-cols-[1fr_1.8fr] md:gap-14">
        <div className="md:pt-2">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-slate-600">{subtitle}</p>}
        </div>

        <div className="card grid overflow-hidden md:grid-cols-5">
          <div className="p-6 md:col-span-3 md:p-8">
            <ol className="flex items-center gap-2 text-xs font-semibold" aria-label="Progress">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-center gap-2" aria-current={step === n ? 'step' : undefined}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full ${step > n ? 'bg-ink text-white' : step === n ? 'bg-brand text-white' : 'bg-gray-100 text-gray-500'}`}>{step > n ? <Check className="h-3.5 w-3.5" /> : n}</span>
                  <span className={step >= n ? 'text-ink' : 'text-gray-400'}>{['Pet', 'Service', 'Near you'][n - 1]}</span>
                  {n < 3 && <span className="mx-1 h-px w-6 bg-line" />}
                </li>
              ))}
            </ol>

            <fieldset className="mt-6">
              <legend className="font-semibold">1. Who is it for?</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {([['dog', 'Dog', Dog], ['cat', 'Cat', Cat]] as const).map(([k, l, I]) => (
                  <button key={k} type="button" onClick={() => pickPet(k)} aria-pressed={pet === k}
                    className={`press flex items-center gap-3 rounded-[var(--r-card)] border p-4 text-left font-semibold transition ${pet === k ? 'border-brand bg-surface text-ink' : 'border-line hover:border-ink'}`}>
                    <I className="h-7 w-7" aria-hidden />{l}
                  </button>
                ))}
              </div>
            </fieldset>

            {pet && (
              <fieldset className="panel-in mt-6">
                <legend className="font-semibold">2. What do you need?</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {SERVICES.map((s) => {
                    const off = pet === 'cat' && s.key === 'dog_walker';
                    return (
                      <button key={s.key} type="button" disabled={off} onClick={() => setService(s.key)} aria-pressed={service === s.key}
                        className={`press flex flex-col items-start gap-2 rounded-[var(--r-card)] border p-4 text-left text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${service === s.key ? 'border-brand bg-surface text-ink' : 'border-line hover:border-ink'}`}>
                        <s.icon className="h-6 w-6" aria-hidden />{s.label}{off && <span className="text-xs font-normal text-gray-500">Dogs only</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {service && (
              <div className="panel-in mt-6">
                <p className="font-semibold">3. See who is near your home</p>
                <Link href={directory} className="btn-primary btn-lg mt-3 w-full sm:w-auto"><MapPin className="h-4 w-4" />Find care providers near your home <ArrowRight className="h-4 w-4" /></Link>
              </div>
            )}

            {pet && <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 underline"><RotateCcw className="h-3.5 w-3.5" />Start again</button>}
          </div>

          <div className="border-t border-line bg-surface p-6 md:col-span-2 md:border-l md:border-t-0 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">How you unlock providers</p>
            <ol className="mt-4 space-y-4">
              {([[UserPlus, 'Sign up and share your neighbourhood location'], [PawPrint, 'Add your pet’s details'], [Unlock, 'See vetted providers near your home']] as const).map(([I, t], i) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gray-200 bg-white"><I className="h-3.5 w-3.5 text-brand" aria-hidden /></span>
                  <span className="pt-0.5"><span className="font-medium tabular-nums text-slate-400">{String(i + 1).padStart(2, '0')} </span>{t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-slate-500">Provider profiles are shown only to registered pet parents, nearest first.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
