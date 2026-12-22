import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, Briefcase, ArrowUpRight, ArrowRight, Smartphone } from 'lucide-react';
import { login } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import { DogSilhouette, CatSilhouette, TrailLayer } from '@/components/art';
import GoogleButton from '@/components/GoogleButton';
import GameBanner from '@/components/GameBanner';
import GoogleReviews from '@/components/GoogleReviews';
import Words from '@/components/Words';

const SERVICES = [
  { label: 'Pet sitting', note: 'A trained sitter at your home', href: '/find/pet-sitting', Icon: HomeIcon, tone: 'bg-sit-soft text-sit' },
  { label: 'Dog walking', note: 'Daily walks with someone nearby', href: '/find/dog-walking', Icon: Footprints, tone: 'bg-walk-soft text-walk' },
  { label: 'On-call vet', note: 'A vet visit at your home', href: '/find/on-call-vet', Icon: Stethoscope, tone: 'bg-groom-soft text-groom' },
  { label: 'Aasra Ghar', note: 'Foster a rescued pet', href: '/aasra-ghar', Icon: HeartHandshake, tone: 'bg-aasra-soft text-aasra' },
] as const;

/* Petixa's own vetting process, in order. It is what people most want to know before trusting someone at home. */
const VETTING = [
  { title: 'Screening application', text: 'Scenario questions on leash safety and emergencies, plus written safety commitments.' },
  { title: 'Team review and ID check', text: 'Our team reads every form and verifies government ID.' },
  { title: '1-on-1 interview', text: 'Every shortlisted partner is interviewed by a Petixa coordinator.' },
  { title: 'Petixa training', text: 'Safe handling, leash control, pet behaviour and emergency response.' },
  { title: 'Approved', text: 'Only then can they look after pets near you.' },
] as const;

const STEPS = [
  { title: 'Tell us what your pet needs', text: 'Pick a service and share a few details about your pet and your home.' },
  { title: 'We appoint a vetted partner', text: 'The Petixa team calls you and appoints a trained partner near you.' },
  { title: 'Meet first, then relax', text: 'Your pet meets the partner first. During care you get photo updates.' },
] as const;

/** What visitors see before they sign in, like Facebook's front page: who we are, and a sign-in box. */
export default function Welcome({ error, message }: { error?: string; message?: string }) {
  return (
    <section id="welcome" className="relative isolate overflow-x-clip">
      <div className="container-page relative grid gap-x-16 gap-y-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.2fr_0.8fr] lg:pb-20 lg:pt-20">
        {/* Headline */}
        <div className="lg:col-start-1 lg:row-start-1">
          <h1 className="display max-w-[11ch] text-[3.25rem] text-ink sm:text-7xl lg:text-[5.75rem]">
            <Words text="Trusted pet care in your neighbourhood." />
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink/70">
            Ask for a vetted sitter, walker or on-call vet near your home, or foster a rescued pet. The Petixa team then reaches out to arrange care.
          </p>
        </div>

        {/* Log in. On phones it comes straight after the headline, so nobody has to scroll to sign in. */}
        <div className="w-full max-w-md justify-self-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:justify-self-end">
          <div className="card-raised relative p-6 sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -top-[3.1rem] right-7 flex items-end gap-0.5">
              <CatSilhouette className="h-11 w-auto text-[#F1B2A9]" eyes />
              <DogSilhouette className="h-14 w-auto text-brand" eyes />
            </div>
            <h2 className="display-sm text-3xl">Log in to Petixa</h2>
            <p className="mt-1.5 text-sm text-muted">New here? Making an account takes a minute.</p>
            <div className="mt-5"><Flash error={error} message={message} /></div>
            <GoogleButton from="/" />
            <form action={login} className="space-y-4">
              <input type="hidden" name="next" value="" />
              <Field name="email" label="Email" type="email" required autoComplete="email" />
              <Field name="password" label="Password" type="password" required autoComplete="current-password" />
              <button className="btn-primary btn-lg w-full">Log in</button>
            </form>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
              <Link href="/forgot-password" className="font-medium text-ink/70 underline-offset-4 hover:text-brand hover:underline">Forgot password?</Link>
              <Link href="/login" className="font-medium text-ink/70 underline-offset-4 hover:text-brand hover:underline">Email me a sign-in link</Link>
            </div>
            <div className="my-6 h-px bg-line" />
            <Link href="/signup" className="btn-outline btn-lg w-full">Create new account</Link>
          </div>
          <div className="mt-5 space-y-2 text-center text-sm text-muted">
            <p className="flex items-center justify-center gap-1.5">
              <Briefcase className="h-4 w-4" aria-hidden />Pet care professional?
              <Link href="/signup?next=%2Fproviders%2Fapply" className="font-semibold text-brand hover:underline">Join as a partner</Link>
            </p>
            <p className="hide-in-app flex items-center justify-center gap-1.5">
              <Smartphone className="h-4 w-4" aria-hidden />On Android?
              <Link href="/app" className="font-semibold text-brand hover:underline">Get the Petixa app</Link>
            </p>
          </div>
        </div>

        {/* Services, as a list you can scan */}
        <div className="lg:col-start-1 lg:row-start-2">
          <ul className="max-w-xl border-t border-line">
            {SERVICES.map(({ label, note, href, Icon, tone }) => (
              <li key={label} className="border-b border-line">
                <Link href={href} className="group flex items-center gap-4 rounded-lg py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                  <span className="min-w-0 flex-1">
                    <span className="display-sm block text-2xl">{label}</span>
                    <span className="block text-sm text-muted">{note}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/35 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-xl"><GameBanner compact /></div>
        </div>
      </div>

      {/* Vetting: the one dark, bold block on the page. */}
      <div className="container-page relative">
        <TrailLayer className="-top-16 left-[4%] w-[20rem] sm:w-[28rem]" n={7} amp={14} height={64} width={420} tone="text-brand/25" kinds="dog" />
        <div className="relative overflow-hidden rounded-[2rem] bg-graphite px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="display max-w-[14ch] text-4xl sm:text-6xl">Every partner is checked by us, in person.</h2>
            <p className="max-w-md text-base leading-relaxed text-white/70 lg:justify-self-end">
              Before anyone looks after your pet, they go through these five steps with the Petixa team. We say yes only when every step is done.
            </p>
          </div>
          <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-12 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-[1.1rem] hidden h-px bg-white/15 lg:block" />
            {VETTING.map(({ title, text }, n) => (
              <li key={title} className="relative flex gap-4 lg:block">
                <span className={`step-dot relative grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${n === VETTING.length - 1 ? 'bg-brand text-white' : 'bg-white text-graphite'}`}>{n + 1}</span>
                <span className="block lg:mt-4">
                  <span className="display-sm block text-xl">{title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-white/60">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <GoogleReviews />

      {/* How it works: a short sequence, so it is numbered. */}
      <div className="container-page relative pb-6 pt-16 sm:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display text-4xl sm:text-5xl">How Petixa works</h2>
          <Link href="/how-it-works" className="btn-outline w-fit">See how it works<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <ol className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
          {STEPS.map(({ title, text }, n) => (
            <li key={title} className="flex gap-5 sm:block">
              <span className="display block w-8 shrink-0 text-6xl text-brand">{n + 1}</span>
              <span className="block pt-1 sm:pt-0">
                <span className="block text-lg font-bold sm:mt-3">{title}</span>
                <span className="mt-1.5 block max-w-xs text-[15px] leading-relaxed text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
