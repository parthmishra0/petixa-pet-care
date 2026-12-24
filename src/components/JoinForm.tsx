'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowLeft, Check, Dog, House, Loader2, Mail, Scissors, Stethoscope } from 'lucide-react';
import { joinPartner, type JoinState } from '@/app/actions/join';
import { usePinLookup } from '@/components/LocationFields';
import { phone as phoneRule } from '@/lib/schemas';
import { PIN_RE } from '@/lib/places';
import { FINISH } from '@/lib/join-paths';

const WORK = [
  ['dog_walker', 'Walk dogs', 'Dog walker', Dog],
  ['pet_sitter', 'Look after pets', 'Pet sitter', House],
  ['groomer', 'Bathe and groom', 'Groomer', Scissors],
  ['vet', 'Treat sick pets', 'Vet', Stethoscope],
] as const;

type Values = { provider_type: string; full_name: string; phone: string; pincode: string; city: string };
type Errors = Partial<Record<keyof Values | 'email' | 'password', string>>;

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Shows a spinner while the form is being sent. A second tap does nothing. */
function Send({ children, className, method }: { children: React.ReactNode; className: string; method?: 'google' | 'email' }) {
  const { pending, data } = useFormStatus();
  const mine = pending && (!method || data?.get('method') === method);
  return (
    <button name={method ? 'method' : undefined} value={method} aria-busy={mine} onClick={(e) => { if (pending) e.preventDefault(); }} className={`${className} w-full`}>
      {mine ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden />One moment…</> : children}
    </button>
  );
}

function Box({ id, label, error, hint, ...input }: { id: string; label: string; error?: string; hint?: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-lg font-bold">{label}</label>
      <input id={id} name={id} {...input} aria-invalid={error ? true : undefined} aria-describedby={`${id}-note`} className={`input !min-h-14 !text-lg ${error ? '!border-brand' : ''}`} />
      <p id={`${id}-note`} aria-live="polite" className={`mt-1.5 text-base empty:hidden ${error ? 'font-semibold text-brand-dark' : 'text-muted'}`}>{error ?? hint}</p>
    </div>
  );
}

function Rules() {
  return (
    <p className="rounded-[var(--r-input)] bg-sunken px-4 py-3 text-base leading-snug">
      By registering you confirm you are 18 or older and agree to an ID check, an interview and training before your first job. Dogs stay on a leash, and you send photo updates on every visit.
      {' '}<Link href="/terms" target="_blank" className="underline">Terms</Link> and <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link>.
    </p>
  );
}

/** Partner registration: the work, the person, then one tap with Google. Signed-in people finish at step 2. */
export default function JoinForm({ signedIn, google, initial, startAt, wa }: { signedIn: boolean; google: boolean; initial: Values; startAt: 1 | 2 | 3; wa: string }) {
  const [state, action] = useActionState<JoinState, FormData>(joinPartner, {});
  const [step, setStep] = useState<1 | 2 | 3>(startAt);
  const [v, setV] = useState(initial);
  const [login, setLogin] = useState({ email: '', password: '' });
  const [useEmail, setUseEmail] = useState(!google);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [showSent, setShowSent] = useState(true);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);
  const last = signedIn ? 2 : 3;

  const { status, data } = usePinLookup(v.pincode);
  const typeCity = status === 'notfound' || status === 'unavailable';
  const city = typeCity ? v.city : data?.city ?? '';

  useEffect(() => {
    setServerError(state.error ?? '');
    setShowSent(true);
    if (state.step) setStep(state.step);
    if (state.error || state.checkEmail || state.haveAccount) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [state]);
  useEffect(() => { if (moved.current) { heading.current?.focus(); window.scrollTo({ top: 0, behavior: 'instant' }); } }, [step]);

  const go = (n: 1 | 2 | 3) => { moved.current = true; setServerError(''); setStep(n); };
  const set = (k: keyof Values, value: string) => { setV((o) => ({ ...o, [k]: value })); setErrors((o) => ({ ...o, [k]: undefined })); };
  const setL = (k: 'email' | 'password', value: string) => { setLogin((o) => ({ ...o, [k]: value })); setErrors((o) => ({ ...o, [k]: undefined })); };

  const check = {
    full_name: () => (v.full_name.trim().length < 2 ? 'Write your name' : undefined),
    phone: () => (phoneRule.safeParse(v.phone).success ? undefined : 'Write your 10-digit mobile number'),
    pincode: () => (PIN_RE.test(v.pincode) ? undefined : 'Write your 6-digit PIN code'),
    city: () => (typeCity && v.city.trim().length < 2 ? 'Write your city or town' : undefined),
    email: () => (/^\S+@\S+\.\S+$/.test(login.email.trim()) ? undefined : 'Write your email, like name@gmail.com'),
    password: () => (login.password.length < 8 ? 'Use at least 8 letters or numbers' : undefined),
  };
  type Key = keyof typeof check;
  const blur = (k: Key, value: string) => { if (value) setErrors((o) => ({ ...o, [k]: check[k]() })); };
  /** Shows every problem at once and moves to the first box that needs fixing. */
  const valid = (keys: Key[]) => {
    const found: Errors = Object.fromEntries(keys.map((k) => [k, check[k]()]));
    setErrors(found);
    const first = keys.find((k) => found[k]);
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
    return !first;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const method = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (step === 1) { e.preventDefault(); return; }
    if (step === 2) {
      const ok = valid(['full_name', 'phone', 'pincode', 'city']);
      if (!ok || last === 3) e.preventDefault();
      if (ok && last === 3) go(3);
      return;
    }
    if (method !== 'google' && !valid(['email', 'password'])) e.preventDefault();
  };

  if (state.checkEmail && showSent) {
    return (
      <div role="status">
        <Mail className="h-12 w-12 text-brand" aria-hidden />
        <h1 className="mt-4 text-4xl leading-tight">One tap left. Open your email.</h1>
        <p className="mt-3 text-xl leading-snug">We sent a link to <strong className="break-all">{state.checkEmail}</strong>. Tap it and you are registered.</p>
        <p className="mt-3 text-lg text-muted">Can’t see it? Look in Spam.</p>
        <button type="button" onClick={() => { setShowSent(false); go(3); }} className="btn-outline btn-lg mt-6 w-full">{google ? 'Go back and use Google' : 'Use a different email'}</button>
      </div>
    );
  }

  const work = WORK.find(([k]) => k === v.provider_type);
  const h1 = 'text-4xl leading-[1.05] focus:outline-none';
  return (
    <>
      <div className="mb-7 flex min-h-11 items-center gap-3">
        {step > 1 && <button type="button" onClick={() => go((step - 1) as 1 | 2)} aria-label="Go back one step" className="-ml-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-sunken focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"><ArrowLeft className="h-6 w-6" aria-hidden /></button>}
        <p className="shrink-0 text-lg font-bold">Step {step} of {last}</p>
        <div className="flex flex-1 gap-1.5" aria-hidden>{Array.from({ length: last }).map((_, i) => <span key={i} className={`h-2 flex-1 rounded-full ${i < step ? 'bg-brand' : 'bg-line'}`} />)}</div>
      </div>

      <form ref={form} action={action} onSubmit={onSubmit} noValidate>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <input type="hidden" name="provider_type" value={v.provider_type} />
        {!typeCity && <input type="hidden" name="city" value={city} />}
        <input type="hidden" name="state" value={data?.state ?? ''} />
        <input type="hidden" name="area" value={data?.localities?.length === 1 ? data.localities[0] : ''} />

        {serverError && <p role="alert" className="mb-5 rounded-[var(--r-input)] border-2 border-brand bg-brand-soft px-4 py-3 text-lg font-semibold text-brand-dark">{serverError}</p>}

        <div hidden={step !== 1}>
          <h1 ref={step === 1 ? heading : undefined} tabIndex={-1} className={h1}>What work do you want to do?</h1>
          <p className="mt-2 text-xl text-muted">Tap one.</p>
          <div className="mt-6 grid gap-3">
            {WORK.map(([key, does, , Icon]) => (
              <button key={key} type="button" aria-pressed={v.provider_type === key} onClick={() => { set('provider_type', key); go(2); }}
                className={`flex min-h-[4.75rem] items-center gap-4 rounded-[1.25rem] border-2 px-4 text-left text-xl font-bold transition-colors duration-150 hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${v.provider_type === key ? 'border-brand bg-brand-soft' : 'border-line bg-white'}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon className="h-6 w-6" aria-hidden /></span>
                <span className="flex-1">{does}</span>
                {v.provider_type === key && <Check className="h-6 w-6 text-brand" aria-hidden />}
              </button>
            ))}
          </div>
        </div>

        <div hidden={step !== 2} className="space-y-5">
          <div>
            <h1 ref={step === 2 ? heading : undefined} tabIndex={-1} className={h1}>Tell us who you are</h1>
            {work && <p className="mt-2 text-xl text-muted">You are registering as a {work[2].toLowerCase()}.</p>}
          </div>
          <Box id="full_name" label="Your name" autoComplete="name" value={v.full_name} onChange={(e) => set('full_name', e.target.value)} onBlur={() => blur('full_name', v.full_name)} error={errors.full_name} />
          <Box id="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="98450 12345" value={v.phone} onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone', v.phone)} error={errors.phone} hint="We will call you on this number." />
          <Box id="pincode" label="PIN code of your home" inputMode="numeric" autoComplete="postal-code" placeholder="560001" value={v.pincode} onChange={(e) => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))} onBlur={() => blur('pincode', v.pincode)} error={errors.pincode}
            hint={status === 'loading' ? 'Finding your city…' : status === 'ok' && city ? <strong className="text-ink">{[city, data?.state].filter(Boolean).join(', ')}</strong> : 'So we can find pets near you.'} />
          {typeCity && <Box id="city" label="City or town" autoComplete="address-level2" value={v.city} onChange={(e) => set('city', e.target.value)} error={errors.city} />}
          {signedIn ? <><Rules /><Send className="btn-primary btn-lg">Register</Send></> : <button className="btn-primary btn-lg w-full">Next</button>}
        </div>

        {last === 3 && (
          <div hidden={step !== 3} className="space-y-5">
            <div>
              <h1 ref={step === 3 ? heading : undefined} tabIndex={-1} className={h1}>Last step: save it</h1>
              <p className="mt-2 text-xl text-muted">{google ? 'Tap the Google button and pick your account. You will use it to see your jobs.' : 'Choose an email and password. You will use them to see your jobs.'}</p>
            </div>
            <Rules />
            {state.haveAccount && !serverError && (
              <div role="alert" className="rounded-[var(--r-input)] border-2 border-brand bg-brand-soft p-4 text-lg">
                <p><strong className="break-all">{state.haveAccount}</strong> already has a Petixa account.</p>
                <Link href={`/login?next=${encodeURIComponent(FINISH)}`} className="btn-primary btn-lg mt-3 w-full">Sign in to finish</Link>
              </div>
            )}
            {google && <Send method="google" className="btn-primary btn-lg !min-h-[3.75rem]"><span className="grid h-9 w-9 place-items-center rounded-full bg-white"><GoogleMark /></span>Register with Google</Send>}
            {google && !useEmail && <button type="button" onClick={() => setUseEmail(true)} className="mx-auto block min-h-11 px-3 text-lg font-semibold underline underline-offset-4">I don’t use Google</button>}
            {useEmail && (
              <div className={`space-y-5 ${google ? 'border-t border-line pt-5' : ''}`}>
                <Box id="email" label="Email" type="email" inputMode="email" autoComplete="email" value={login.email} onChange={(e) => setL('email', e.target.value)} onBlur={() => blur('email', login.email)} error={errors.email} />
                <Box id="password" label="Make a password" type="password" autoComplete="new-password" value={login.password} onChange={(e) => setL('password', e.target.value)} onBlur={() => blur('password', login.password)} error={errors.password} hint="At least 8 letters or numbers." />
                <Send method="email" className={google ? 'btn-outline btn-lg' : 'btn-primary btn-lg'}>Register with email</Send>
              </div>
            )}
          </div>
        )}
      </form>

      {wa && <p className="mt-8 border-t border-line pt-5 text-center text-lg">Stuck? <a href={`${wa}?text=${encodeURIComponent('Hi Petixa, I want to register to work with pets. Please help me.')}`} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline underline-offset-4">Message us on WhatsApp</a></p>}
    </>
  );
}
