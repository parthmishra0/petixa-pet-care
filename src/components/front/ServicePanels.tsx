'use client';
import Link from 'next/link';
import { useState } from 'react';
import Photo from '@/components/Photo';

export type Panel = { slug: string; name: string; card: string; photo: string; photoAlt: string; href: string; solid: string; price: string | null };

/** All services side by side. The one you point at, tab to or tap opens up. On phones they sit two by two. */
export default function ServicePanels({ panels }: { panels: Panel[] }) {
  const [on, setOn] = useState(0);
  return (
    <ul className="grid grid-cols-2 gap-3 lg:flex lg:h-[30rem] lg:gap-2.5">
      {panels.map((p, i) => {
        const open = on === i;
        return (
          <li key={p.slug} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i); }} className={`min-w-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0 ${open ? 'lg:grow-[5.5]' : 'lg:grow'} ${i === 0 ? 'max-lg:col-span-2' : ''}`}>
            <Link href={p.href} onFocus={() => setOn(i)} style={{ backgroundColor: p.solid }} className="relative flex h-full flex-col overflow-hidden rounded-3xl text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand focus-visible:ring-offset-2 lg:block">
              <span className={`relative block h-24 w-full shrink-0 transition-opacity sm:h-40 duration-500 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[62%] ${open ? '' : 'lg:opacity-0'}`}><Photo src={p.photo} alt={p.photoAlt} sizes="(min-width: 1024px) 600px, 100vw" /></span>
              <span className={`flex min-w-0 flex-1 flex-col p-4 sm:p-5 transition-opacity duration-300 lg:absolute lg:bottom-0 lg:left-0 lg:h-[38%] lg:w-[34rem] lg:justify-center lg:p-7 ${open ? 'lg:delay-150' : 'lg:opacity-0'}`}>
                <span className="font-display text-xl font-extrabold leading-tight [font-stretch:108%] sm:text-2xl lg:text-4xl">{p.name}</span>
                <span className="mt-1.5 text-lg leading-snug max-sm:hidden lg:max-w-[26rem]">{p.card}</span>
                {p.price && <span className="mt-1 text-lg font-bold lg:mt-2 lg:text-2xl">{p.price}</span>}
              </span>
              <span aria-hidden className={`absolute bottom-7 left-1/2 hidden origin-left -rotate-90 whitespace-nowrap font-display text-2xl font-extrabold [font-stretch:112%] lg:block ${open ? 'opacity-0' : 'transition-opacity delay-200 duration-300'}`}>{p.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
