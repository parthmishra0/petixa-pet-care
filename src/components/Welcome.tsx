import Link from 'next/link';
import { PawPrint, Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, Briefcase, MessageSquareText, PhoneCall, Camera, ShieldCheck, ArrowRight, ArrowUpRight, Smartphone } from 'lucide-react';
import { login } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import { SoftDecor, Sparkle, DogSilhouette, CatSilhouette } from '@/components/art';
import GoogleButton from '@/components/GoogleButton';
import GameBanner from '@/components/GameBanner';

const SERVICES = [
  { label: 'Pet sitting', note: 'At your home', href: '/bengaluru/pet-sitting', Icon: HomeIcon, tone: 'bg-sit-soft text-sit' },
  { label: 'Dog walking', note: 'Daily walks', href: '/bengaluru/dog-walking', Icon: Footprints, tone: 'bg-walk-soft text-walk' },
  { label: 'On-call vet', note: 'Visits at home', href: '/bengaluru/home-vet-visit', Icon: Stethoscope, tone: 'bg-groom-soft text-groom' },
  { label: 'Aasra Ghar', note: 'Foster a rescue', href: '/aasra-ghar', Icon: HeartHandshake, tone: 'bg-brand-soft text-brand' },
] as const;

const STEPS = [
  { Icon: MessageSquareText, title: 'Tell us what your pet needs', text: 'Pick a service and share a few details about your pet and your home.', tone: 'bg-sit-soft text-sit' },
  { Icon: PhoneCall, title: 'We appoint a vetted partner', text: 'The Petixa team calls you and appoints a trained partner near you.', tone: 'bg-walk-soft text-walk' },
  { Icon: Camera, title: 'Meet first, then relax', text: 'Your pet meets the partner first. During care you get photo updates.', tone: 'bg-brand-soft text-brand' },
] as const;

/** What visitors see before they sign in, like Facebook's front page: who we are, and a sign-in box. */
export default function Welcome({ error, message }: { error?: string; message?: string }) {
  return (
    <section id="welcome" className="relative isolate overflow-x-clip">
      <SoftDecor dense />
      <div className="container-page relative grid min-h-[calc(100dvh-4rem)] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand shadow-[0_8px_20px_-14px_rgb(120,40,30,0.45)]"><PawPrint className="h-4 w-4" aria-hidden />Petixa Pet Care</p>
          <h1 className="mt-4 max-w-lg font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-[3.4rem]">
            Trusted pet care in your{' '}
            <span className="relative inline-block text-brand">neighbourhood.<Sparkle className="absolute -right-5 -top-3 h-5 w-5 text-brand/60" /></span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">Sign in to ask for a vetted sitter, walker or on-call vet near your home, or to foster a rescued pet. The Petixa team then reaches out to arrange care.</p>
          <ul className="mt-7 grid max-w-md grid-cols-2 gap-3">
            {SERVICES.map(({ label, note, href, Icon, tone }) => (
              <li key={label}>
                <Link href={href} className="lift group relative flex flex-col gap-3 rounded-[1.5rem] border border-[#F6E6E2] bg-white p-3.5 shadow-[0_18px_40px_-26px_rgb(120,40,30,0.45)]">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                  <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-page text-ink/50 transition-colors group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="h-3.5 w-3.5" aria-hidden /></span>
                  <span>
                    <span className="block text-sm font-bold">{label}</span>
                    <span className="block text-xs text-ink/55">{note}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="col-span-2"><GameBanner compact /></li>
          </ul>
        </div>

        <div className="w-full max-w-md justify-self-center lg:justify-self-end">
          <div className="card relative rounded-[2rem] p-6 sm:p-7">
            <div aria-hidden className="pointer-events-none absolute -top-12 right-6 flex items-end gap-0.5">
              <CatSilhouette className="h-12 w-auto text-[#F4B3AA]" eyes />
              <DogSilhouette className="h-14 w-auto text-brand" eyes />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Log in to Petixa</h2>
            <div className="mt-4"><Flash error={error} message={message} /></div>
            <GoogleButton from="/" />
            <form action={login} className="space-y-4">
              <input type="hidden" name="next" value="" />
              <Field name="email" label="Email" type="email" required autoComplete="email" />
              <Field name="password" label="Password" type="password" required autoComplete="current-password" />
              <button className="btn-primary btn-lg w-full">Log in</button>
            </form>
            <div className="mt-3 text-center text-sm">
              <Link href="/forgot-password" className="font-medium text-brand hover:underline">Forgot password?</Link>
              <span className="mx-2 text-gray-300">·</span>
              <Link href="/login" className="font-medium text-brand hover:underline">Email me a sign-in link</Link>
            </div>
            <div className="my-5 h-px bg-line" />
            <Link href="/signup" className="btn-outline btn-lg w-full">Create new account</Link>
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-sm text-gray-600">
            <Briefcase className="h-4 w-4" aria-hidden />Pet care professional?
            <Link href="/become-a-partner" className="font-semibold text-brand hover:underline">Join as a partner</Link>
          </p>
          <p className="hide-in-app mt-2 flex items-center justify-center gap-1.5 text-center text-sm text-gray-600">
            <Smartphone className="h-4 w-4" aria-hidden />On Android?
            <Link href="/app" className="font-semibold text-brand hover:underline">Get the Petixa app</Link>
          </p>
        </div>
      </div>

      <div className="container-page relative pb-14">
        <div className="soft-band p-6 sm:p-9">
          <Sparkle className="absolute right-8 top-7 h-5 w-5 text-brand/30" />
          <p className="eyebrow !bg-white">3 simple steps</p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">How Petixa works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {STEPS.map(({ Icon, title, text, tone }, n) => (
              <li key={title} className="relative rounded-[1.5rem] bg-white p-5 shadow-[0_18px_40px_-28px_rgb(120,40,30,0.45)]">
                <span className="absolute right-4 top-4 font-display text-3xl font-extrabold text-brand/15">0{n + 1}</span>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                <p className="mt-4 font-bold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 rounded-[1.25rem] bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm text-ink/75"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />Every partner passes a written application, ID verification and a 1-on-1 interview with our team.</p>
            <Link href="/how-it-works" className="btn-primary btn-sm shrink-0">See how it works <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
