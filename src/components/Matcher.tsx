'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Dog, Cat, Home as HomeIcon, Footprints, Scissors, ArrowRight, RotateCcw, MapPin, MessageCircle, Check } from 'lucide-react';
import { inr } from '@/lib/format';

export type MatchProvider = { slug: string; full_name: string; provider_type: string; city: string; area: string; starting_rate_inr: number; available_days?: string[] | null; pet_types?: string | null };
type Props = { providers: MatchProvider[]; cities: string[]; waHref: string; eyebrow: string; title: string; subtitle: string };

const SERVICES = [
  { key: 'pet_sitter', label: 'Pet sitting', icon: HomeIcon, plural: 'sitters' },
  { key: 'dog_walker', label: 'Dog walking', icon: Footprints, plural: 'walkers' },
  { key: 'groomer', label: 'Grooming', icon: Scissors, plural: 'groomers' },
] as const;
const DAYS: Array<[string, string]> = [['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat'], ['sun', 'Sun']];
const DAY_FULL: Record<string, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };

const chip = (on: boolean) => `press rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink'}`;

export default function Matcher({ providers, cities, waHref, eyebrow, title, subtitle }: Props) {
  const [pet, setPet] = useState<'dog' | 'cat' | ''>('');
  const [service, setService] = useState('');
  const [city, setCity] = useState('');
  const [day, setDay] = useState('');
  const step = !pet ? 1 : !service ? 2 : 3;

  const matches = useMemo(
    () => providers.filter((p) => (!service || p.provider_type === service) && (!pet || (p.pet_types ?? 'both') === 'both' || p.pet_types === (pet === 'dog' ? 'dogs' : 'cats')) && (!city || p.city === city) && (!day || (p.available_days ?? []).includes(day))),
    [providers, pet, service, city, day],
  );
  const svc = SERVICES.find((s) => s.key === service);
  const reset = () => { setPet(''); setService(''); setCity(''); setDay(''); };
  const pickPet = (p: 'dog' | 'cat') => { setPet(p); if (p === 'cat' && service === 'dog_walker') setService(''); };

  const qs = new URLSearchParams();
  if (pet) qs.set('pet', pet);
  if (service) qs.set('type', service);
  if (city) qs.set('city', city);
  if (day) qs.set('day', day);
  const directory = `/providers${qs.size ? `?${qs}` : ''}`;

  const need = `${svc?.label.toLowerCase() ?? 'pet care'} for my ${pet || 'pet'}${city ? ` in ${city}` : ''}${day ? ` on ${DAY_FULL[day]}s` : ''}`;
  const contactHref = `/contact?topic=provider&msg=${encodeURIComponent(`Hi Petixa, I am looking for ${need}. Can you help me find someone?`)}`;
  const waText = waHref ? `${waHref}?text=${encodeURIComponent(`Hi Petixa, I am looking for ${need}.`)}` : '';

  return (
    <section id="match" className="scroll-mt-20 border-b border-line bg-page">
      <div className="container-page py-12 md:py-16">
        <div className="max-w-2xl">
          {eyebrow && <p className="text-sm font-bold uppercase tracking-wide text-brand">{eyebrow}</p>}
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
        </div>

        <div className="card mt-8 grid overflow-hidden shadow-lg md:grid-cols-5">
          <div className="p-6 md:col-span-3 md:p-8">
            <ol className="flex items-center gap-2 text-xs font-bold" aria-label="Progress">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-center gap-2" aria-current={step === n ? 'step' : undefined}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full ${step > n ? 'bg-brand text-white' : step === n ? 'bg-brand text-white ring-4 ring-brand/20' : 'bg-gray-100 text-gray-500'}`}>{step > n ? <Check className="h-3.5 w-3.5" /> : n}</span>
                  <span className={step >= n ? 'text-ink' : 'text-gray-400'}>{['Pet', 'Service', 'Where and when'][n - 1]}</span>
                  {n < 3 && <span className="mx-1 h-px w-6 bg-line" />}
                </li>
              ))}
            </ol>

            <fieldset className="mt-6">
              <legend className="font-bold">1. Who is it for?</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {([['dog', 'Dog', Dog], ['cat', 'Cat', Cat]] as const).map(([k, l, I]) => (
                  <button key={k} type="button" onClick={() => pickPet(k)} aria-pressed={pet === k}
                    className={`press flex items-center gap-3 rounded-[var(--r-card)] border p-4 text-left font-semibold transition ${pet === k ? 'border-brand bg-brand-soft text-brand' : 'border-line hover:border-ink'}`}>
                    <I className="h-7 w-7" aria-hidden />{l}
                  </button>
                ))}
              </div>
            </fieldset>

            {pet && (
              <fieldset className="panel-in mt-6">
                <legend className="font-bold">2. What do you need?</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {SERVICES.map((s) => {
                    const off = pet === 'cat' && s.key === 'dog_walker';
                    return (
                      <button key={s.key} type="button" disabled={off} onClick={() => setService(s.key)} aria-pressed={service === s.key}
                        className={`press flex flex-col items-start gap-2 rounded-[var(--r-card)] border p-4 text-left text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${service === s.key ? 'border-brand bg-brand-soft text-brand' : 'border-line hover:border-ink'}`}>
                        <s.icon className="h-6 w-6" aria-hidden />{s.label}{off && <span className="text-xs font-normal text-gray-500">Dogs only</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {service && (
              <fieldset className="panel-in mt-6 space-y-4">
                <legend className="font-bold">3. Where and when?</legend>
                <div>
                  <p className="mb-2 text-sm font-medium">City</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={chip(!city)} onClick={() => setCity('')} aria-pressed={!city}>Anywhere</button>
                    {cities.map((c) => <button key={c} type="button" className={chip(city === c)} onClick={() => setCity(c)} aria-pressed={city === c}>{c}</button>)}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium">Preferred day <span className="font-normal text-gray-500">(optional)</span></p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={chip(!day)} onClick={() => setDay('')} aria-pressed={!day}>Any day</button>
                    {DAYS.map(([k, l]) => <button key={k} type="button" className={chip(day === k)} onClick={() => setDay(k)} aria-pressed={day === k}>{l}</button>)}
                  </div>
                </div>
              </fieldset>
            )}

            {pet && <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 underline"><RotateCcw className="h-3.5 w-3.5" />Start again</button>}
          </div>

          <div className="border-t border-line bg-gray-50 p-6 md:col-span-2 md:border-l md:border-t-0 md:p-8" aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Your matches</p>
            {!service ? (
              <p className="mt-3 text-sm text-gray-600">Choose a pet and a service. Approved providers that fit show up here straight away.</p>
            ) : matches.length > 0 ? (
              <div className="panel-in">
                <p className="mt-2 text-2xl font-extrabold">{matches.length} {matches.length === 1 ? 'provider matches' : 'providers match'}</p>
                <ul className="mt-4 space-y-2">
                  {matches.slice(0, 3).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/providers/${p.slug}`} className="lift flex items-center justify-between gap-3 rounded-[var(--r-card)] border border-line bg-white p-3">
                        <span className="min-w-0"><span className="block truncate font-bold">{p.full_name}</span><span className="flex items-center gap-1 text-xs text-gray-600"><MapPin className="h-3 w-3 text-brand" />{p.area}, {p.city}</span></span>
                        <span className="shrink-0 text-sm"><span className="text-gray-500">from </span><span className="font-extrabold">{inr(p.starting_rate_inr)}</span></span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={directory} className="btn-primary btn-lg mt-5 w-full">See {matches.length === 1 ? 'this provider' : `all ${matches.length}`} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ) : (
              <div className="panel-in">
                <p className="mt-2 text-xl font-extrabold">No one is listed for that yet</p>
                <p className="mt-2 text-sm text-gray-600">We are adding providers city by city. Tell us what you need and the Petixa team will find someone for you.</p>
                <Link href={contactHref} className="btn-primary btn-lg mt-5 w-full">Send a custom request <ArrowRight className="h-4 w-4" /></Link>
                {waText && <a href={waText} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3 w-full"><MessageCircle className="h-4 w-4" />Ask on WhatsApp</a>}
                <Link href={`/providers${service ? `?type=${service}` : ''}`} className="mt-3 block text-center text-sm font-medium text-gray-600 underline">Browse all {svc?.plural}</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
