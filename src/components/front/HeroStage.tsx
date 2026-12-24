import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Photo from '@/components/Photo';

const DOORS = [
  { href: '/request-care', title: 'I need care for my pet', text: 'Tell us what you need. Asking is free.' },
  { href: '/join', title: 'Register as a dog walker', text: 'Or as a sitter, groomer, trainer or vet.' },
];

/** The front page opens with one sentence and the two things people come here to do. */
export default function HeroStage({ photo, photoAlt }: { photo: string; photoAlt: string }) {
  return (
    <section className="bg-logo text-white">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="px-4 pb-8 pt-7 sm:px-6 sm:py-12 lg:py-20 lg:pl-[max(1.5rem,calc((min(100vw,90rem)-78rem)/2+1.5rem))] lg:pr-14">
          <h1 className="max-w-[15ch] text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.03]">Find someone good to look after your pet</h1>
          <p className="mt-4 max-w-[30rem] text-balance text-xl font-bold leading-snug sm:text-2xl sm:font-semibold">Dog walkers, sitters and groomers near your home. We check every one of them first.</p>
          <ul className="mt-7 grid max-w-[34rem] gap-3 sm:mt-9">
            {DOORS.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="group flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-ink sm:px-6 sm:py-5">
                  <span>
                    <span className="block text-xl font-bold leading-tight sm:text-2xl">{d.title}</span>
                    <span className="mt-1 block text-muted">{d.text}</span>
                  </span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors group-hover:bg-brand-dark"><ArrowRight className="h-5 w-5" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xl font-bold">Already registered? <Link href="/login" className="underline decoration-2 underline-offset-4">Log in</Link></p>
        </div>
        <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[36rem]">
          <Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </div>
      </div>
    </section>
  );
}
