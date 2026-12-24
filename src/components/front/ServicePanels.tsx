import Link from 'next/link';
import Photo from '@/components/Photo';

export type Panel = { slug: string; name: string; card: string; photo: string; photoAlt: string; href: string; price: string | null };

/** Every service as one photo with its name and price. The last tile is for people who are not sure. */
export default function ServicePanels({ panels }: { panels: Panel[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
      {panels.map((p) => (
        <li key={p.slug}>
          <Link href={p.href} className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sunken"><Photo src={p.photo} alt={p.photoAlt} sizes="(min-width: 1024px) 25vw, 50vw" /></span>
            <span className="mt-3 block text-lg font-bold leading-tight group-hover:underline sm:text-xl">{p.name}</span>
            <span className="mt-1 hidden leading-snug text-muted sm:block">{p.card}</span>
            <span className="mt-1 block font-semibold text-brand">{p.price ?? 'Ask for price'}</span>
          </Link>
        </li>
      ))}
      <li>
        <Link href="/request-care" className="flex h-full min-h-40 flex-col justify-between gap-4 rounded-2xl bg-sunken p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:p-6">
          <span className="text-lg font-bold leading-tight sm:text-xl">Not sure what you need?</span>
          <span className="font-bold text-brand underline underline-offset-4">Ask us</span>
        </Link>
      </li>
    </ul>
  );
}
