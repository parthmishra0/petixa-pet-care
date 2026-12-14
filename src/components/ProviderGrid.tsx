'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MapPin, Briefcase, Star, X, Eye, CalendarDays, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { inr } from '@/lib/format';

export type GridProvider = {
  id: string; slug: string; pet_types?: string | null; full_name: string; provider_type: string; city: string; area: string; headline?: string | null; bio?: string | null;
  experience_years: number; starting_rate_inr: number; available_days?: string[] | null; is_featured?: boolean | null;
  provider_services?: Array<{ title: string; price_inr: number; unit: string }> | null;
  distance_km?: number | null; pet_match?: boolean | null; match_scope?: string | null;
};
const PET_LABEL: Record<string, string> = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' };
const TYPE_LABEL: Record<string, string> = { pet_sitter: 'Pet sitter', dog_walker: 'Dog walker', groomer: 'Groomer', vet: 'Vet' };
const DAYS: Array<[string, string]> = [['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat'], ['sun', 'Sun']];

export default function ProviderGrid({ providers }: { providers: GridProvider[] }) {
  const [open, setOpen] = useState<GridProvider | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = (p: GridProvider, el: HTMLElement) => { opener.current = el; setOpen(p); };
  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const nodes = document.querySelectorAll<HTMLElement>('#qv-panel a[href], #qv-panel button');
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open, close]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {providers.map((p) => (
          <article key={p.id} className="card lift group relative flex flex-col p-5">
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[var(--r-card)] bg-brand text-xl font-semibold text-white" aria-hidden>{p.full_name.trim().charAt(0).toUpperCase()}</span>
              <div className="min-w-0">
                <h3 className="truncate text-lg font-semibold group-hover:text-brand">
                  <Link href={`/providers/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">{p.full_name}</Link>
                </h3>
                <p className="text-sm text-gray-600">{TYPE_LABEL[p.provider_type]} · {PET_LABEL[p.pet_types ?? 'both'] ?? PET_LABEL.both}</p>
                {p.is_featured && <span className="badge mt-1 mr-1 bg-surface text-ink"><Star className="mr-1 h-3 w-3" aria-hidden />Featured</span>}
                {p.pet_match && <span className="badge mt-1 border border-sage/30 bg-sage-soft text-sage"><Check className="mr-1 h-3 w-3" aria-hidden />Fits your pet</span>}
              </div>
            </div>
            {p.headline && <p className="mt-3 line-clamp-2 text-sm text-gray-700">{p.headline}</p>}
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-gray-600">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-brand" aria-hidden />{p.area}, {p.city}{p.distance_km != null ? ` · ${p.distance_km} km away` : ''}</span>
              <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-brand" aria-hidden />{p.experience_years} yr{p.experience_years === 1 ? '' : 's'}</span>
            </div>
            {p.available_days && p.available_days.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">{DAYS.filter(([k]) => p.available_days!.includes(k)).map(([k, l]) => <span key={k} className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">{l}</span>)}</div>
            )}
            <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
              <p className="text-sm"><span className="text-gray-500">from</span> <span className="text-xl font-semibold">{inr(p.starting_rate_inr)}</span></p>
              <button type="button" onClick={(e) => show(p, e.currentTarget)} className="btn-outline btn-sm relative z-10"><Eye className="h-3.5 w-3.5" aria-hidden />Quick view<span className="sr-only"> of {p.full_name}</span></button>
            </div>
          </article>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50" role="presentation">
          <div className="fade-in absolute inset-0 bg-black/50" onClick={close} aria-hidden />
          <aside id="qv-panel" role="dialog" aria-modal="true" aria-labelledby="qv-title" className="drawer-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white">
            <div className="flex items-start justify-between gap-4 border-b border-line p-5">
              <div className="min-w-0">
                <span className="badge bg-surface text-ink">{TYPE_LABEL[open.provider_type]}</span>
                <h2 id="qv-title" className="mt-2 text-2xl font-semibold tracking-tight">{open.full_name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600"><MapPin className="h-4 w-4 text-brand" aria-hidden />{open.area}, {open.city} · {open.experience_years} yr{open.experience_years === 1 ? '' : 's'} experience</p>
              </div>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close quick view" className="btn-ghost btn-sm !px-2"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {open.headline && <p className="font-medium text-gray-800">{open.headline}</p>}
              {open.bio && <p className="line-clamp-6 whitespace-pre-line text-sm leading-relaxed text-gray-700">{open.bio}</p>}
              <div>
                <h3 className="font-semibold">Services and rates</h3>
                {open.provider_services && open.provider_services.length > 0 ? (
                  <ul className="mt-2 divide-y divide-line">
                    {[...open.provider_services].sort((a, b) => a.price_inr - b.price_inr).map((s, i) => (
                      <li key={i} className="flex items-center justify-between gap-3 py-2.5 text-sm"><span className="font-medium">{s.title}</span><span><span className="text-lg font-semibold">{inr(s.price_inr)}</span> <span className="text-xs text-gray-500">{s.unit}</span></span></li>
                    ))}
                  </ul>
                ) : <p className="mt-2 text-sm text-gray-600">Starting from <strong>{inr(open.starting_rate_inr)}</strong>. Send an inquiry for a detailed quote.</p>}
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-semibold"><CalendarDays className="h-4 w-4 text-brand" aria-hidden />Availability</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DAYS.map(([k, l]) => { const on = (open.available_days ?? []).includes(k); return <span key={k} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${on ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600 line-through'}`}>{l}<span className="sr-only">{on ? ', available' : ', not available'}</span></span>; })}
                </div>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-gray-600"><ShieldCheck className="h-4 w-4 text-brand" aria-hidden />Reviewed by the Petixa team</p>
            </div>
            <div className="grid gap-2 border-t border-line p-5 sm:grid-cols-2">
              <Link href={`/providers/${open.slug}#inquiry`} className="btn-primary">Send inquiry</Link>
              <Link href={`/providers/${open.slug}`} className="btn-outline">Full profile <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
