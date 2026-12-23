'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search } from 'lucide-react';

type Item = { slug: string; title: string; excerpt: string; topic: string };

/** Finds a guide as you type. The full list of links is on the page as well, so nothing depends on this. */
export default function BlogSearch({ items }: { items: Item[] }) {
  const [q, setQ] = useState('');
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length ? items.filter((i) => { const t = `${i.title} ${i.excerpt} ${i.topic}`.toLowerCase(); return words.every((w) => t.includes(w)); }) : [];
  return (
    <div role="search" className="max-w-xl">
      <label htmlFor="blog-search" className="label !text-white">Search the guides</label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
        <input id="blog-search" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. vaccination, kitten, ticks" className="input !py-3 !pl-12 !text-base" />
      </div>
      <div aria-live="polite">
        {words.length > 0 && (found.length ? (
          <ul className="card mt-3 divide-y divide-line overflow-hidden">
            {found.slice(0, 8).map((i) => (
              <li key={i.slug}><Link href={`/blog/${i.slug}`} className="block px-5 py-3 hover:bg-sunken"><span className="block font-semibold">{i.title}</span><span className="text-sm text-muted">{i.topic}</span></Link></li>
            ))}
          </ul>
        ) : <p className="mt-3 text-sm text-muted">No guide matches “{q}”. Try one word, like “puppy” or “sitter”.</p>)}
      </div>
    </div>
  );
}
