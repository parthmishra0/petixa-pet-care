import Link from 'next/link';
import { PawPrint, Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, Briefcase, MessageSquareText, PhoneCall, Camera, ShieldCheck, ArrowRight } from 'lucide-react';
import { login } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import { TrailLayer } from '@/components/art';
import GoogleButton from '@/components/GoogleButton';

const SERVICES = [
  { label: 'Pet sitting', href: '/find/pet-sitting', Icon: HomeIcon, tone: 'bg-sit-soft text-sit' },
  { label: 'Dog walking', href: '/find/dog-walking', Icon: Footprints, tone: 'bg-walk-soft text-walk' },
  { label: 'On-call vet', href: '/find/on-call-vet', Icon: Stethoscope, tone: 'bg-groom-soft text-groom' },
  { label: 'Aasra Ghar', href: '/aasra-ghar', Icon: HeartHandshake, tone: 'bg-brand-soft text-brand' },
] as const;

const STEPS = [
  { Icon: MessageSquareText, title: 'Tell us what your pet needs', text: 'Pick a service and share a few details about your pet and your home.' },
  { Icon: PhoneCall, title: 'We appoint a vetted partner', text: 'The Petixa team calls you and appoints a trained partner near you.' },
  { Icon: Camera, title: 'Meet first, then relax', text: 'Your pet meets the partner first. During care you get photo updates.' },
] as const;

/** What visitors see before they sign in, like Facebook's front page: who we are, and a sign-in box. */
export default function Welcome({ error, message }: { error?: string; message?: string }) {
  return (
    <section id="welcome" className="relative overflow-x-clip bg-gradient-to-b from-brand-soft/70 to-transparent">
      <TrailLayer className="-right-16 top-6 w-[22rem] sm:right-4 sm:w-[30rem]" n={7} amp={16} height={70} width={420} tone="text-brand/15" />
      <div className="container-page relative grid min-h-[calc(100dvh-4rem)] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-brand"><PawPrint className="h-4 w-4" aria-hidden />Petixa Pet Care</p>
          <h1 className="mt-2 max-w-lg font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Trusted pet care in your <span className="text-brand">neighbourhood.</span>
          </h1>
          <p className="mt-3 max-w-md text-base text-ink/70">Sign in to ask for a vetted sitter, walker or on-call vet near your home, or to foster a rescued pet. The Petixa team then reaches out to arrange care.</p>
          <ul className="mt-6 grid max-w-md grid-cols-2 gap-2">
            {SERVICES.map(({ label, href, Icon, tone }) => (
              <li key={label}>
                <Link href={href} className="press flex items-center gap-2 rounded-2xl bg-white/80 p-2.5 text-sm font-semibold shadow-sm">
                  <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" aria-hidden /></span>{label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-md justify-self-center lg:justify-self-end">
          <div className="card p-6 shadow-[0_18px_40px_-24px_rgba(29,25,21,.45)]">
            <h2 className="text-xl font-semibold tracking-tight">Log in to Petixa</h2>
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
            <Link href="/signup?next=%2Fproviders%2Fapply" className="font-semibold text-brand hover:underline">Join as a partner</Link>
          </p>
        </div>
      </div>

      <div className="container-page relative pb-14">
        <div className="rounded-[var(--r-card)] border border-line bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">How Petixa works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {STEPS.map(({ Icon, title, text }, n) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="font-semibold"><span className="text-brand">{n + 1}.</span> {title}</p>
                  <p className="mt-1 text-sm text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm text-gray-700"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />Every partner passes a written application, ID verification and a 1-on-1 interview with our team.</p>
            <Link href="/how-it-works" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline">See how it works <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
