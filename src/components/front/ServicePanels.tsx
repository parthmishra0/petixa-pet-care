import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Photo from '@/components/Photo';

export type Panel = { slug: string; name: string; card: string; photo: string; photoAlt: string; href: string; solid: string; price: string | null };

/** All services are equally discoverable; no hover-only information or vertical text. */
export default function ServicePanels({ panels }: { panels: Panel[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:gap-6">
      {panels.map(p => (
        <li key={p.slug} className="min-w-0">
          <Link href={p.href} className="group flex h-full flex-row overflow-hidden min-[420px]:flex-col rounded-3xl border border-line bg-white transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
            <span className="relative block w-28 shrink-0 self-stretch overflow-hidden min-[420px]:aspect-[16/10] min-[420px]:w-full bg-sunken"><Photo src={p.photo} alt={p.photoAlt} sizes="(min-width: 1024px) 33vw, (min-width: 420px) 50vw, 112px" /></span>
            <span className="flex min-w-0 flex-1 flex-col gap-1 p-4 sm:gap-2 sm:p-5">
              <span className="flex items-start justify-between gap-2">
                <span className="font-display text-xl font-extrabold leading-tight sm:text-2xl">{p.name}</span>
                <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-brand transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden />
              </span>
              <span className="text-base leading-snug text-muted">{p.card}</span>
              <span className="mt-auto pt-2 text-base font-bold text-walk">{p.price ?? 'Price on request'}</span>
            </span>
          </Link>
        </li>
      ))}
      <li className="rounded-3xl bg-walk-soft p-6 text-walk sm:col-span-1 flex flex-col justify-center">
        <h3 className="text-2xl leading-tight">Not sure which service fits?</h3>
        <p className="mt-2 leading-snug">Tell us about your pet. We’ll help you choose the right care.</p>
        <Link href="/request-care" className="btn-primary mt-5 self-start">Ask our team <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
      </li>
    </ul>
  );
}
