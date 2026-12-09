import Link from 'next/link';
import { MapPin, Briefcase, Star } from 'lucide-react';
import { TYPE_META, DAY_LABEL, type ProviderType } from '@/lib/providers';
import { inr } from '@/lib/utils';

type P = {
  slug: string; full_name: string; provider_type: string; city: string; area: string; headline?: string | null;
  experience_years: number; starting_rate_inr: number; available_days?: string[]; is_featured?: boolean;
};

export default function ProviderCard({ p }: { p: P }) {
  const meta = TYPE_META[p.provider_type as ProviderType];
  return (
    <Link href={`/providers/${p.slug}`} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-xl font-extrabold text-white" aria-hidden>
          {p.full_name.trim().charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="truncate text-lg font-bold group-hover:text-brand">{p.full_name}</p>
          <p className="text-sm text-gray-600">{meta?.label}</p>
          {p.is_featured && <span className="badge mt-1 bg-brand-soft text-brand"><Star className="mr-1 h-3 w-3" />Featured</span>}
        </div>
      </div>
      {p.headline && <p className="mt-3 line-clamp-2 text-sm text-gray-700">{p.headline}</p>}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-gray-600">
        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-brand" />{p.area}, {p.city}</span>
        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-brand" />{p.experience_years} yr{p.experience_years === 1 ? '' : 's'}</span>
      </div>
      {p.available_days && p.available_days.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {p.available_days.map((d) => <span key={d} className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">{DAY_LABEL[d]}</span>)}
        </div>
      )}
      <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
        <p className="text-sm"><span className="text-gray-500">from</span> <span className="text-xl font-extrabold">{inr(p.starting_rate_inr)}</span></p>
        <span className="text-sm font-semibold text-brand">View profile →</span>
      </div>
    </Link>
  );
}
