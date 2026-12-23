'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { DirectoryItem } from '@/lib/ngo-directory';

type Recognised = { name: string; city: string; state: string };
const SIZES = { big: 'Big', medium: 'Medium', small: 'Small' } as const;
const POPULAR = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow'];
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;

/** A group with a separate line for each city shows the line for the chosen city, never another city's. */
function phonesFor(d: DirectoryItem, city: string) {
  if (d.cities.length < 4) return d.phones.slice(0, 3);
  return city ? d.phones.filter((p) => p.label?.toLowerCase().includes(city.toLowerCase())) : [];
}

/** Every group is in the page from the start, so it can be read and indexed without the filters. */
export default function NgoFinder({ items, recognised, cities }: { items: DirectoryItem[]; recognised: Recognised[]; cities: string[] }) {
  const [city, setCity] = useState('');
  const [size, setSize] = useState('');
  const [text, setText] = useState('');

  // Lets a link such as /animal-ngos?city=Pune open with the city chosen.
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get('city')?.toLowerCase();
    const hit = want && cities.find((c) => c.toLowerCase() === want);
    if (hit) setCity(hit);
  }, [cities]);

  function pick(c: string) {
    setCity(c);
    const u = new URL(window.location.href);
    if (c) u.searchParams.set('city', c); else u.searchParams.delete('city');
    window.history.replaceState(window.history.state, '', u);
  }

  const q = text.trim().toLowerCase();
  const shown = useMemo(() => items
    .filter((d) => (!city || d.cities.includes(city) || d.cities.includes('All India')) && (!size || d.size === size) && (!q || `${d.name} ${d.cities.join(' ')} ${d.note}`.toLowerCase().includes(q)))
    .sort((a, b) => Number(a.cities.includes('All India')) - Number(b.cities.includes('All India')) || Number(!!b.page) - Number(!!a.page) || Number(b.phones.length > 0) - Number(a.phones.length > 0) || a.cities[0].localeCompare(b.cities[0]) || a.name.localeCompare(b.name)), [items, city, size, q]);
  const listed = useMemo(() => size ? [] : recognised.filter((r) => (!city || r.city === city) && (!q || `${r.name} ${r.city} ${r.state}`.toLowerCase().includes(q))), [recognised, city, size, q]);
  const states = [...new Set(listed.map((r) => r.state))];
  const field = 'mt-1.5 h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand';
  const clear = () => { pick(''); setSize(''); setText(''); };

  return (
    <div>
      <div className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-semibold">City or district
            <select className={field} value={city} onChange={(e) => pick(e.target.value)}><option value="">All cities</option>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Size
            <select className={field} value={size} onChange={(e) => setSize(e.target.value)}><option value="">Any size</option>{Object.entries(SIZES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Search by name or need
            <input type="search" className={field} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Popular cities">
          {POPULAR.map((c) => <button key={c} type="button" aria-pressed={city === c} onClick={() => pick(city === c ? '' : c)} className={`rounded-full border px-3.5 py-2 text-sm font-semibold ${city === c ? 'border-brand bg-brand text-white' : 'border-line hover:border-brand'}`}>{c}</button>)}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-semibold">{shown.length} {shown.length === 1 ? 'group' : 'groups'} you can contact{city ? ` in ${city} or across India` : ''}{listed.length > 0 ? `, plus ${listed.length} more on the government list` : ''}</p>
        {(city || size || text) && <button type="button" onClick={clear} className="py-1 font-semibold text-brand hover:underline">Clear filters</button>}
      </div>

      {shown.length > 0 && (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <li key={d.cities[0] + d.name} className="flex flex-col rounded-3xl border border-line bg-white p-5">
              <p className="flex flex-wrap gap-2"><span className="badge bg-aasra-soft text-aasra">{d.cities.length > 3 ? `${d.cities.length} cities` : d.cities.join(', ')}</span>{d.size && <span className="badge bg-sunken text-ink">{SIZES[d.size]}</span>}</p>
              <h3 className="mt-3 text-lg font-bold leading-snug">{d.page ? <Link href={d.page} className="hover:text-brand">{d.name}</Link> : d.name}</h3>
              <p className="mb-4 mt-1 leading-relaxed text-gray-600">{d.note}</p>
              <div className="mt-auto space-y-1">
                {phonesFor(d, city).map((p) => <a key={p.number + p.label} href={tel(p.number)} className="block py-0.5 font-semibold hover:underline">{p.number}{p.label && <span className="block text-sm font-normal text-muted">{p.label}</span>}</a>)}
                {d.cities.length > 3 && phonesFor(d, city).length === 0 && <p className="text-sm text-muted">Each city has its own number. Read more to see them all.</p>}
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {d.page && <Link href={d.page} className="py-1 font-semibold text-brand hover:underline">Read more</Link>}
                  {d.href && <a href={d.href} target="_blank" rel="noopener noreferrer" className="py-1 font-semibold text-brand hover:underline">{/facebook\.com/.test(d.href) ? 'Facebook page' : /instagram\.com/.test(d.href) ? 'Instagram page' : 'Website'}</a>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {shown.length === 0 && listed.length === 0 && <div className="mt-4 rounded-3xl border border-line bg-white p-8 text-center"><p className="font-semibold">No group matches these filters</p><p className="mt-1 text-gray-600">Try a nearby city, or clear the filters to see every group.</p><button type="button" onClick={clear} className="btn-primary mt-5">Clear filters</button></div>}

      {listed.length > 0 && (
        <section className="mt-12" aria-labelledby="recognised">
          <h2 id="recognised" className="text-3xl font-bold tracking-tight">More groups on the government list</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-gray-600">These names are on the Animal Welfare Board of India list. We do not have a checked phone number for them, and some may no longer be active. Ask your local government vet hospital, or search the name with your city.</p>
          <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {states.map((s) => <div key={s}><h3 className="font-bold">{s}</h3><ul className="mt-1.5 space-y-1 text-gray-600">{listed.filter((r) => r.state === s).map((r) => <li key={r.name + r.city}>{r.name}, {r.city}</li>)}</ul></div>)}
          </div>
        </section>
      )}
    </div>
  );
}
