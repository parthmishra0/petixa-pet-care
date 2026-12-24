'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';

type City = { slug: string; name: string; state: string; region: string; areas: string[] };
export default function CityDirectory({ cities, regions }: { cities: City[]; regions: readonly string[] }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const visible = cities.filter(c => [c.name, c.state, ...c.areas].join(' ').toLowerCase().includes(q) || (c.slug === 'bengaluru' && 'bangalore'.includes(q)));
  return (
    <>
      <div className="mt-7 max-w-lg">
        <label htmlFor="city-search" className="label">Find a city or neighbourhood</label>
        <div className="relative"><Search className="absolute left-4 top-3 h-5 w-5 text-muted" aria-hidden /><input id="city-search" className="input !pl-12" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search Bengaluru, Bhilai, Pune…"/></div>
        <p className="mt-2 text-sm text-muted" aria-live="polite">{visible.length} of {cities.length} cities</p>
      </div>
      {regions.map(r=>{
        const group = visible.filter(c=>c.region===r);
        if (!group.length) return null;
        const title = r === 'Central' ? 'Central India' : r === 'East and North-East' ? 'East and North-East India' : r + ' India';
        return <section key={r} className="mt-10">
          <h2 className="text-2xl font-bold">{title}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.map(c=><li key={c.slug}><Link href={'/'+c.slug} className="flex h-full items-start justify-between gap-3 rounded-2xl border-2 border-line bg-white p-5 transition-colors hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
              <span><span className="block text-xl font-bold leading-tight">{c.name}</span><span className="mt-1 block leading-snug text-muted">{c.areas.join(', ')} and more</span></span>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden/>
            </Link></li>)}
          </ul>
        </section>;
      })}
      {!visible.length && <p className="mt-6 rounded-2xl bg-sunken p-5 text-muted">No matching city found. You can still send us a request and we’ll tell you what is possible.</p>}
    </>
  );
}
