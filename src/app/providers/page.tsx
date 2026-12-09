import Link from 'next/link';
import { Search, Footprints, Scissors, Home as HomeIcon } from 'lucide-react';
import { listProviders, TYPE_META, DAY_LABEL, type ProviderType } from '@/lib/providers';
import { CITIES } from '@/lib/utils';
import ProviderCard from '@/components/ProviderCard';

export const metadata = {
  title: 'Find a pet sitter, dog walker or groomer',
  description: 'Browse approved pet sitters, dog walkers and groomers in Bengaluru, Bhilai and Raipur. Compare rates and availability, then send an inquiry.',
};

const ICON: Record<ProviderType, typeof Footprints> = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors };

export default async function Providers({ searchParams }: { searchParams: Promise<{ type?: string; city?: string; area?: string; max?: string; day?: string }> }) {
  const sp = await searchParams;
  const max = Number(sp.max);
  const filters = {
    type: sp.type && sp.type in TYPE_META ? sp.type : undefined,
    city: sp.city && (CITIES as readonly string[]).includes(sp.city) ? sp.city : undefined,
    area: sp.area?.trim().slice(0, 40) || undefined,
    max: Number.isFinite(max) && max > 0 ? Math.min(max, 100000) : undefined,
    day: sp.day && sp.day in DAY_LABEL ? sp.day : undefined,
  };
  const list = await listProviders(filters);
  const active = Object.values(filters).some(Boolean);
  const q = (type?: string) => (type ? `/providers?type=${type}` : '/providers');

  return (
    <div>
      <section className="border-b border-line bg-gradient-to-b from-brand-soft to-white">
        <div className="container-page py-12 md:py-16">
          <p className="text-sm font-bold uppercase tracking-wide text-brand">Provider directory</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Find someone your pet will love</h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">Every profile here has been reviewed by the Petixa team before it appears. Compare rates, check availability and send an inquiry.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[undefined, ...(Object.keys(TYPE_META) as ProviderType[])].map((t) => {
              const on = (filters.type ?? undefined) === t;
              const I = t ? ICON[t] : Search;
              return (
                <Link key={t ?? 'all'} href={q(t)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink'}`}>
                  <I className="h-4 w-4" />{t ? TYPE_META[t].plural : 'All providers'}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-4">
        <form method="get" className="card h-fit space-y-4 p-5 lg:sticky lg:top-24">
          <h2 className="font-bold">Filter</h2>
          <div>
            <label htmlFor="type" className="label">Service type</label>
            <select id="type" name="type" defaultValue={filters.type ?? ''} className="input">
              <option value="">Any</option>
              {(Object.keys(TYPE_META) as ProviderType[]).map((t) => <option key={t} value={t}>{TYPE_META[t].label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="city" className="label">City</label>
            <select id="city" name="city" defaultValue={filters.city ?? ''} className="input">
              <option value="">All cities</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="area" className="label">Area</label>
            <input id="area" name="area" defaultValue={filters.area ?? ''} placeholder="Indiranagar, Civic Center…" className="input" />
          </div>
          <div>
            <label htmlFor="max" className="label">Maximum starting rate (₹)</label>
            <input id="max" name="max" type="number" min={50} step={50} defaultValue={filters.max ?? ''} placeholder="e.g. 500" className="input" />
          </div>
          <div>
            <label htmlFor="day" className="label">Available on</label>
            <select id="day" name="day" defaultValue={filters.day ?? ''} className="input">
              <option value="">Any day</option>
              {Object.entries(DAY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <button className="btn-primary w-full">Show providers</button>
          {active && <Link href="/providers" className="block text-center text-sm font-medium text-gray-600 underline">Clear filters</Link>}
        </form>

        <div className="lg:col-span-3">
          <p className="mb-4 text-sm text-gray-600">{list.length} provider{list.length === 1 ? '' : 's'}{active ? ' match your filters' : ''}</p>
          {list.length === 0 ? (
            <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
              <p className="text-lg font-bold">{active ? 'No providers match those filters yet' : 'Our first providers are being approved'}</p>
              <p className="max-w-md text-sm text-gray-600">{active ? 'Try a different area, a higher rate or another day.' : 'Profiles appear here as soon as the Petixa team approves them. Are you a sitter, walker or groomer?'}</p>
              <div className="flex flex-wrap justify-center gap-3">
                {active && <Link href="/providers" className="btn-outline">Clear filters</Link>}
                <Link href="/providers/apply" className="btn-primary">List your profile</Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">{list.map((p) => <ProviderCard key={p.id} p={p} />)}</div>
          )}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink p-6 text-white">
            <div>
              <p className="text-lg font-bold">Offer pet care in your city?</p>
              <p className="text-sm text-gray-300">Apply to be listed. Approved profiles go live after a quick review.</p>
            </div>
            <Link href="/providers/apply" className="btn bg-white text-ink hover:bg-gray-100">Apply as a provider</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
