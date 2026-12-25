import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Fireworks from '@/components/season/Fireworks';

const DOORS = [
  { href: '/request-care', title: 'I need care for my pet', text: 'Tell us what you need. Asking is free.', cta: 'Find care', tone: 'bg-brand', on: 'text-brand' },
  { href: '/join', title: 'Register as a dog walker', text: 'Or as a sitter, groomer, trainer or vet.', cta: 'Register', tone: 'bg-[#2C50B8]', on: 'text-[#2C50B8]' },
];

/** The front page during the New Year season: the year in lights, with a party dog in the middle of it. */
export default function NewYearHero() {
  return (
    <section className="night overflow-hidden pb-10 text-center sm:pb-14">
      <Fireworks set="home" />
      <div className="container-page pt-5 sm:pt-7">
        <p className="mx-auto flex w-fit items-end justify-center border-b-[.03em] border-white font-display text-[min(32vw,19rem)] leading-[.74]" role="img" aria-label="2027">
          <span aria-hidden className="pb-[.03em]">20</span>
          <Image src="/new-year-dog.webp" alt="" width={760} height={1020} priority sizes="(min-width: 950px) 280px, 30vw" className="relative z-10 -mx-[.06em] h-auto w-[.86em]" />
          <span aria-hidden className="pb-[.03em]">27</span>
        </p>
        <p className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] leading-none sm:mt-6">Happy New Year</p>
        <h1 className="mx-auto mt-3 max-w-[44rem] !font-sans !font-semibold text-[1.35rem] !leading-snug sm:text-2xl">Start 2027 with someone good to look after your pet. We check every walker, sitter and groomer first.</h1>
        <div className="mx-auto mt-6 grid max-w-[60rem] gap-3 text-left sm:mt-7 sm:grid-cols-2 sm:gap-5">
          {DOORS.map((d) => (
            <Link key={d.href} href={d.href} className={`plate group flex flex-col justify-between gap-5 p-7 sm:p-8 ${d.tone}`}>
              <span>
                <span className="block text-balance font-display text-[2rem] leading-none sm:text-[2.6rem]">{d.title}</span>
                <span className="mt-2 block text-lg leading-snug sm:mt-3 sm:text-xl">{d.text}</span>
              </span>
              <span className="relative z-10 flex min-h-12 items-center justify-between rounded bg-white px-4 text-lg font-bold">
                <span className={d.on}>{d.cta}</span><ArrowRight className={`h-5 w-5 transition-transform motion-safe:group-hover:translate-x-1 ${d.on}`} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-xl">Already registered? <Link href="/login" className="font-bold underline decoration-2 underline-offset-4">Log in</Link></p>
      </div>
    </section>
  );
}
