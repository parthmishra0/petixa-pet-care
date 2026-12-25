import Link from 'next/link';
import Photo from '@/components/Photo';

export type Panel = { slug: string; name: string; card: string; photo: string; photoAlt: string; href: string; price: string | null };

/** Every service on one rate board: picture, name, price. The last row is for people who are not sure. */
export default function ServicePanels({ panels }: { panels: Panel[] }) {
  const row = 'group flex h-full items-center gap-4 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:gap-6 sm:py-5';
  return (
    <ul className="grid border-t-2 border-ink lg:grid-cols-2 lg:gap-x-12">
      {panels.map((p) => (
        <li key={p.slug} className="border-b-2 border-line">
          <Link href={p.href} className={row}>
            <span className="relative block h-20 w-24 shrink-0 overflow-hidden rounded bg-sunken sm:h-28 sm:w-36"><Photo src={p.photo} alt="" sizes="9rem" /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[1.6rem] leading-none group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 sm:text-3xl">{p.name}</span>
              <span className="mt-1.5 hidden leading-snug text-muted sm:block">{p.card}</span>
              <span className="mt-1.5 block text-lg font-bold text-brand">{p.price ?? 'Ask for price'}</span>
            </span>
          </Link>
        </li>
      ))}
      <li className="border-b-2 border-line">
        <Link href="/request-care" className={row}>
          <span className="flex-1">
            <span className="block font-display text-[1.6rem] leading-none sm:text-3xl">Not sure what you need?</span>
            <span className="mt-1.5 block text-lg font-bold text-brand underline underline-offset-4">Ask us and we will help</span>
          </span>
        </Link>
      </li>
    </ul>
  );
}
