import Link from 'next/link';
import { Search, Footprints, Scissors, Home as HomeIcon, X, RotateCcw } from 'lucide-react';
import { listProviders, TYPE_META, DAY_LABEL, PET_FILTERS, type ProviderType } from '@/lib/providers';
import { CITIES } from '@/lib/utils';
import { pageMeta } from '@/lib/seo';
import ProviderGrid, { type GridProvider } from '@/components/ProviderGrid';
import PinSearch from '@/components/PinSearch';
import AppointForm from '@/components/AppointForm';
import { MeetGreet } from '@/components/home';

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const filtered = Object.keys(sp).length > 0;
  const type = sp.type && sp.type in TYPE_META ? TYPE_META[sp.type as ProviderType].plural : 'Pet sitters, dog walkers and groomers';
  const city = sp.city && !sp.pin ? ` in ${sp.city.slice(0, 40)}` : ' across India';
  return pageMeta({
    title: `${type}${city}`,
    description: `Browse approved ${type.toLowerCase()}${city}. Every profile is reviewed by the Petixa team. Compare rates and availability, then send an inquiry.`,
    path: '/providers',
    noindex: filtered && !!(sp.area || sp.max || sp.day || sp.pet),
  });
}

const ICON: Record<ProviderType, typeof Footprints> = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors };
type Filters = { type?: string; city?: string; area?: string; max?: number; day?: string; pet?: string; pin?: string };

const href = (f: Filters) => {
  const q = new URLSearchParams();
  if (f.type) q.set('type', f.type);
  if (f.city) q.set('city', f.city);
  if (f.pin) q.set('pin', f.pin);
  if (f.day) q.set('day', f.day);
  if (f.pet) q.set('pet', f.pet);
  if (f.area) q.set('area', f.area);
  if (f.max) q.set('max', String(f.max));
  return q.size ? `/providers?${q}` : '/providers';
};
const chip = (on: boolean) => `press inline-flex items-center gap-2 rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`;

export default async function Providers({ searchParams }: { searchParams: Promise<{ type?: string; city?: string; area?: string; max?: string; day?: string; pet?: string; pin?: string; error?: string; message?: string }> }) {
  const sp = await searchParams;
  const max = Number(sp.max);
  const f: Filters = {
    type: sp.type && sp.type in TYPE_META ? sp.type : undefined,
    city: sp.city?.trim().slice(0, 60) || undefined,
    pin: sp.pin && /^[1-9][0-9]{5}$/.test(sp.pin) ? sp.pin : undefined,
    area: sp.area?.trim().slice(0, 40) || undefined,
    max: Number.isFinite(max) && max > 0 ? Math.min(max, 100000) : undefined,
    day: sp.day && sp.day in DAY_LABEL ? sp.day : undefined,
    pet: sp.pet && sp.pet in PET_FILTERS ? sp.pet : undefined,
  };
  const list = (await listProviders(f)) as unknown as GridProvider[];
  const activeChips: Array<[string, Filters]> = [];
  if (f.type) activeChips.push([TYPE_META[f.type as ProviderType].plural, { ...f, type: undefined }]);
  if (f.pet) activeChips.push([f.pet === 'dog' ? 'Dogs' : 'Cats', { ...f, pet: undefined }]);
  if (f.pin) activeChips.push([`Near PIN ${f.pin}`, { ...f, pin: undefined, city: undefined }]);
  else if (f.city) activeChips.push([f.city, { ...f, city: undefined }]);
  if (f.day) activeChips.push([`Available ${DAY_LABEL[f.day]}`, { ...f, day: undefined }]);
  if (f.area) activeChips.push([`Area: ${f.area}`, { ...f, area: undefined }]);
  if (f.max) activeChips.push([`Up to ₹${f.max}`, { ...f, max: undefined }]);
  const count = activeChips.length;
  const ranked = list as unknown as Array<{ match_rank?: number }>;
  const exact = ranked.filter((r) => r.match_rank === 0).length;
  const nearby = ranked.filter((r) => r.match_rank === 1).length + ranked.filter((r) => r.match_rank === 2).length;
  const searched = !!(f.pin || f.city);
  const noExact = searched && exact === 0;
  const toggle = (k: 'type' | 'city' | 'day' | 'pet', v: string): Filters => ({ ...f, [k]: f[k] === v ? undefined : v });

  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="container-page py-12 md:py-16">
          <p className="eyebrow">Provider directory</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Find someone your pet will love</h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">Every profile here has been reviewed by the Petixa team before it appears. Compare rates, check availability and send an inquiry.</p>
          <PinSearch pin={f.pin ?? ''} city={f.city ?? ''} hidden={Object.fromEntries(Object.entries({ type: f.type, pet: f.pet, day: f.day, area: f.area, max: f.max ? String(f.max) : undefined }).filter(([, v]) => v) as Array<[string, string]>)} />
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Service type">
            <Link href={href({ ...f, type: undefined })} className={chip(!f.type)} aria-pressed={!f.type}><Search className="h-4 w-4" aria-hidden />All providers</Link>
            {(Object.keys(TYPE_META) as ProviderType[]).map((t) => { const I = ICON[t]; return <Link key={t} href={href(toggle('type', t))} className={chip(f.type === t)} aria-pressed={f.type === t}><I className="h-4 w-4" aria-hidden />{TYPE_META[t].plural}</Link>; })}
          </div>
        </div>
      </section>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-4">
        <aside className="card h-fit space-y-5 p-5 lg:sticky lg:top-24" aria-label="Filters">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Filters {count > 0 && <span className="badge ml-1 bg-brand text-white">{count}</span>}</h2>
            {count > 0 && <Link href="/providers" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><RotateCcw className="h-3.5 w-3.5" aria-hidden />Reset</Link>}
          </div>
          <div>
            <p className="label">Pet</p>
            <div className="flex flex-wrap gap-2">{(['dog', 'cat'] as const).map((k) => <Link key={k} href={href(toggle('pet', k))} className={chip(f.pet === k)} aria-pressed={f.pet === k}>{k === 'dog' ? 'Dogs' : 'Cats'}</Link>)}</div>
          </div>
          <div>
            <p className="label">City</p>
            <div className="flex flex-wrap gap-2">{CITIES.map((c) => <Link key={c} href={href(toggle('city', c))} className={chip(f.city === c)} aria-pressed={f.city === c}>{c}</Link>)}</div>
          </div>
          <div>
            <p className="label">Available on</p>
            <div className="flex flex-wrap gap-1.5">{Object.entries(DAY_LABEL).map(([k, v]) => <Link key={k} href={href(toggle('day', k))} className={`${chip(f.day === k)} !px-3 !py-1.5`} aria-pressed={f.day === k}>{v}</Link>)}</div>
          </div>
          <form method="get" className="space-y-4 border-t border-line pt-4">
            {f.type && <input type="hidden" name="type" value={f.type} />}
            {f.city && <input type="hidden" name="city" value={f.city} />}
            {f.day && <input type="hidden" name="day" value={f.day} />}
            {f.pet && <input type="hidden" name="pet" value={f.pet} />}
            <div>
              <label htmlFor="area" className="label">Area</label>
              <input id="area" name="area" defaultValue={f.area ?? ''} placeholder="Indiranagar, Civic Center…" className="input" />
            </div>
            <div>
              <label htmlFor="max" className="label">Maximum starting rate (₹)</label>
              <input id="max" name="max" type="number" min={50} step={50} defaultValue={f.max ?? ''} placeholder="e.g. 500" className="input" />
            </div>
            <button className="btn-primary w-full">Apply</button>
          </form>
        </aside>

        <div className="lg:col-span-3">
          {count > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
              <span className="text-sm font-semibold">{count} filter{count === 1 ? '' : 's'} active:</span>
              {activeChips.map(([l, next]) => (
                <Link key={l} href={href(next)} className="inline-flex items-center gap-1.5 rounded-[var(--r-btn)] border border-line bg-white px-3 py-1 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink" aria-label={`Remove filter ${l}`}>{l}<X className="h-3.5 w-3.5" aria-hidden /></Link>
              ))}
              <Link href="/providers" className="text-sm font-medium text-gray-600 underline">Clear all</Link>
            </div>
          )}
          <div className="mb-6"><MeetGreet variant="compact" /></div>
          <p className="mb-4 text-sm text-gray-600" aria-live="polite">
            {list.length} provider{list.length === 1 ? '' : 's'}{count ? ' match your filters' : ''}
            {(f.pin || f.city) && list.length > 0 && <> · {exact} in your PIN code, {nearby} nearby</>}
          </p>
          {list.length === 0 ? (
            <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
              <p className="text-lg font-semibold">{count ? 'No providers match those filters yet' : 'Our first providers are being approved'}</p>
              <p className="max-w-md text-sm text-gray-600">{count ? 'Try fewer filters, or tell us what you need and the Petixa team will help you find someone.' : 'Profiles appear here as soon as the Petixa team approves them. Are you a sitter, walker or groomer?'}</p>
              <div className="flex flex-wrap justify-center gap-3">
                {count > 0 && <Link href="/providers" className="btn-outline">Clear filters</Link>}
                <a href="#appoint" className="btn-primary">Request a Petixa-appointed handler</a>
                <Link href="/providers/apply" className="btn-outline">List your profile</Link>
              </div>
            </div>
          ) : <ProviderGrid providers={list} />}
          <div className="mt-8"><AppointForm back={href(f)} pin={f.pin} city={f.city} service={f.type} open={noExact || list.length === 0} error={sp.error} message={sp.message} /></div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--r-card)] bg-accent p-6 text-white">
            <div>
              <h2 className="text-lg font-semibold">Offer pet care in your city?</h2>
              <p className="text-sm text-gray-300">Apply to be listed. Approved profiles go live after a quick review.</p>
            </div>
            <Link href="/providers/apply" className="btn bg-white text-ink hover:bg-gray-100">Apply as a provider</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
