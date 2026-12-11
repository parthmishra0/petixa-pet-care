import Link from 'next/link';
import { PawPrint, Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, Briefcase } from 'lucide-react';
import { login } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import GoogleButton from '@/components/GoogleButton';

const SERVICES = [
  { label: 'Pet sitting', Icon: HomeIcon, tone: 'bg-brand text-white' },
  { label: 'Dog walking', Icon: Footprints, tone: 'bg-brand-soft text-brand' },
  { label: 'On-call vet', Icon: Stethoscope, tone: 'bg-brand-soft text-brand' },
  { label: 'Aasra Ghar', Icon: HeartHandshake, tone: 'bg-brand-soft text-brand' },
] as const;

/** What visitors see before they sign in, like Facebook's front page: who we are, and a sign-in box. */
export default function Welcome({ error, message }: { error?: string; message?: string }) {
  return (
    <section className="relative">
      <div className="container-page relative grid min-h-[calc(100dvh-4rem)] items-center gap-8 py-8 lg:grid-cols-2 lg:gap-16 lg:py-10">
        <div>
          <p className="eyebrow flex items-center gap-1.5"><PawPrint className="h-3.5 w-3.5" aria-hidden />Petixa Pet Care</p>
          <h1 className="mt-2 max-w-lg font-display text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-5xl">
            Trusted pet care in your <span className="text-brand">neighbourhood.</span>
          </h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600 sm:text-base">Sign in to find vetted sitters, walkers and on-call vets near your home, and to foster a rescued pet.</p>
          <ul className="mt-6 grid max-w-md grid-cols-2 gap-2.5">
            {SERVICES.map(({ label, Icon, tone }) => (
              <li key={label} className="flex min-h-14 items-center gap-2.5 rounded-2xl border border-line bg-white p-2.5 text-sm font-semibold shadow-card">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="h-[18px] w-[18px]" aria-hidden /></span>{label}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-md justify-self-center lg:justify-self-end">
          <div className="card p-5 shadow-lift sm:p-7">
            <h2 className="font-display text-xl font-bold tracking-[-0.02em]">Log in to Petixa</h2>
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
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-sm text-slate-500">
            <Briefcase className="h-4 w-4" aria-hidden />Pet care professional?
            <Link href="/signup?next=%2Fproviders%2Fapply" className="font-semibold text-brand hover:underline">Join as a partner</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
