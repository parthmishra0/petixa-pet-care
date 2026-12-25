import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Photo from '@/components/Photo';

const DOORS = [
  { href: '/request-care', title: 'I need care for my pet', text: 'Tell us what you need. Asking is free.', cta: 'Find care', tone: 'bg-brand', on: 'text-brand' },
  { href: '/join', title: 'Register as a dog walker', text: 'Or as a sitter, groomer, trainer or vet.', cta: 'Register', tone: 'bg-accent', on: 'text-accent' },
];

/** The front page opens with one sentence and the two things people come here to do, printed like three matchbox labels. */
export default function HeroStage({ photo, photoAlt }: { photo: string; photoAlt: string }) {
  return (
    <section className="container-page pb-12 pt-6 sm:pb-16 sm:pt-10">
      <h1 className="text-[clamp(2.75rem,7.4vw,6.25rem)] leading-[.98]">Find someone good to look after your pet</h1>
      <p className="mt-3 max-w-[60rem] text-pretty text-xl leading-snug sm:mt-5 sm:text-2xl">Dog walkers, sitters and groomers near your home. We check every one of them first.</p>
      <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-4">
        {DOORS.map((d) => (
          <Link key={d.href} href={d.href} className={`plate group flex flex-col justify-between gap-5 p-7 text-white sm:min-h-72 sm:p-8 lg:min-h-[23rem] ${d.tone}`}>
            <span>
              <span className="block text-balance font-display text-[2rem] leading-none sm:text-[2.6rem]">{d.title}</span>
              <span className="mt-2 block text-lg leading-snug sm:mt-4 sm:text-xl">{d.text}</span>
            </span>
            <span className={`relative z-10 flex min-h-12 items-center justify-between rounded bg-white px-4 text-lg font-bold ${d.on}`}>
              {d.cta}<ArrowRight className="h-5 w-5 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ))}
        <div className="plate aspect-[4/3] bg-sunken sm:col-span-2 sm:aspect-[2/1] lg:order-first lg:col-span-1 lg:aspect-auto">
          <Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 38rem, 100vw" priority />
        </div>
      </div>
      <p className="mt-5 text-xl">Already registered? <Link href="/login" className="font-bold text-brand underline decoration-2 underline-offset-4">Log in</Link></p>
    </section>
  );
}
