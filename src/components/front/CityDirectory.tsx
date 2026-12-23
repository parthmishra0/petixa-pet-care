'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';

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
          <h2 className="text-3xl font-bold">{title}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.map(c=><li key={c.slug} className="rounded-3xl border border-line bg-white p-5 hover:border-brand">
              <div className="flex items-start justify-between gap-3"><MapPin className="h-5 w-5 shrink-0 text-brand" aria-hidden/><span className="inline-flex items-center gap-1.5 rounded-full bg-walk-soft px-2.5 py-1 text-xs font-bold text-walk"><CheckCircle2 className="h-4 w-4" aria-hidden/>Taking requests</span></div>
              <h3 className="mt-3 text-2xl font-bold leading-tight">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">{c.areas.join(', ')} and more</p>
              <p className="mt-3 text-sm text-muted">We check for a partner near you, then tell you honestly.</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link href={'/request-care?city='+encodeURIComponent(c.name)} className="btn-primary btn-sm">Request care</Link>
                <Link href={'/'+c.slug} className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline">City details <ArrowUpRight className="h-4 w-4" aria-hidden/></Link>
              </div>
            </li>)}
          </ul>
        </section>;
      })}
      {!visible.length && <p className="mt-6 rounded-2xl bg-sunken p-5 text-muted">No matching city found. You can still send us a request and we’ll tell you what is possible.</p>}
    </>
  );
}
