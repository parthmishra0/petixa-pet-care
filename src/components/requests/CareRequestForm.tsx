'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, CalendarDays, UserRound, Loader2 } from 'lucide-react';
import { track } from '@/lib/track';
import { submitCareRequest } from '@/app/actions/care-request';

type Option = { slug: string; name: string; price: string | null; card: string };
type Props = { services: Option[]; initialService: string; initialPin: string; initialCity: string; initialArea: string; wa: string; signedIn: boolean; contact: { name: string; mobile: string; email: string } };
/** What a signed-out visitor typed, kept in this tab while they sign in. */
const DRAFT = 'petixa.care-draft';
const PIN = /^[1-9][0-9]{5}$/;
const indiaToday = () => new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata'}).format(new Date());

export default function CareRequestForm({ services, initialService, initialPin, initialCity, initialArea, wa, signedIn, contact }: Props) {
  const [service, setService] = useState(initialService);
  const [pin, setPin] = useState(initialPin);
  const [city, setCity] = useState(initialCity);
  const [localities, setLocalities] = useState<string[]>([]);
  const [lookup, setLookup] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [pending, start] = useTransition();
  const [date, setDate] = useState('');
  const [restored, setRestored] = useState(false);
  const signInHref = '/login?next=' + encodeURIComponent('/request-care?' + new URLSearchParams({ service, pin, city }));
  const chosen = services.find(s => s.slug === service);
  useEffect(() => {
    if (!PIN.test(pin)) { setLocalities([]); setLookup(''); return; }
    const abort = new AbortController();
    setLookup('Looking up your PIN code…');
    setLocalities([]);
    fetch('/api/pincode/' + pin, { signal: abort.signal }).then(r => r.json()).then(r => {
      if (abort.signal.aborted) return;
      if (r?.ok) {
        setLocalities(Array.isArray(r.localities) ? r.localities : []);
        const found = String(r.city ?? '').replace(/^Bangalore\b.*/i, 'Bengaluru');
        setCity(old => old.trim() ? old : found);
        setLookup(`Please confirm your neighbourhood in ${found || 'your area'} below. Availability depends on the service, area and dates. Send your request so we can check.`);
      } else setLookup('Could not look up this PIN automatically. Enter your location below.');
    }).catch(() => { if (!abort.signal.aborted) setLookup('Enter your city and neighbourhood manually.'); });
    return () => abort.abort();
  }, [pin]);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!signedIn || !form.current) return;
    try {
      const raw = sessionStorage.getItem(DRAFT);
      if (!raw) return;
      sessionStorage.removeItem(DRAFT);
      const d = JSON.parse(raw) as Record<string, string>;
      if (d.service) setService(d.service);
      if (d.pin) setPin(d.pin);
      if (d.city) setCity(d.city);
      if (d.start) setDate(d.start);
      for (const k of ['area', 'pet', 'end', 'notes', 'name', 'mobile', 'email', 'preference']) {
        const el = form.current.elements.namedItem(k) as HTMLInputElement | null;
        if (el && d[k]) el.value = d[k];
      }
      setRestored(true);
    } catch { /* no saved answers to bring back */ }
  }, [signedIn]);
  function goSignIn(values: Record<string, FormDataEntryValue>) {
    try { sessionStorage.setItem(DRAFT, JSON.stringify(values)); } catch { /* they can type it again */ }
    const q = new URLSearchParams({ service, pin, city, area: String(values.area ?? '') });
    window.location.assign('/login?next=' + encodeURIComponent('/request-care?' + q));
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (!signedIn) { goSignIn(values); return; }
    start(async () => {
      try {
        const result = await submitCareRequest(values);
        if (result.ok) { track('generate_lead', { form: 'care_request', service }); setSent(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
        else if (result.signIn) goSignIn(values);
        else setError(result.error);
      } catch { setError('Something went wrong. Please try again, or contact us on WhatsApp.'); }
    });
  }
  if (sent) return (
    <section className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-7 text-center sm:p-12" role="status">
      <CheckCircle2 className="mx-auto h-16 w-16 text-walk" aria-hidden />
      <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">Your care request is in!</h1>
      <p className="mt-3 text-lg text-muted">Petixa’s team will review availability and contact you to discuss a suitable partner, timings and pricing.</p>
      <p className="mt-3 font-bold">No booking or payment has been made yet.</p>
      <ol className="mx-auto mt-6 max-w-sm space-y-2 text-left text-muted">
        <li>1. We look for a vetted partner near your home.</li><li>2. We contact you with what is possible and the full price.</li><li>3. Your pet meets the partner before you pay anything.</li>
      </ol>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {wa && <a href={wa + '?text=' + encodeURIComponent('Hi Petixa, I just sent a care request on your website.')} target="_blank" rel="noopener noreferrer" className="btn-primary">Message us on WhatsApp</a>}<Link href="/" className="btn-outline">Back to home</Link>
      </div>
    </section>
  );
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
      <form ref={form} onSubmit={submit} className="space-y-6 rounded-3xl border border-line bg-white p-5 sm:p-8">
        <input type="text" name="website" aria-hidden tabIndex={-1} autoComplete="off" className="hidden" />
        {!signedIn && <p className="rounded-xl bg-brand-soft p-3 text-brand-dark">You need a Petixa account to send a request. Fill this in now and we will keep your answers while you <Link href={signInHref} className="font-semibold underline">sign in</Link> or <Link href={signInHref.replace('/login', '/signup')} className="font-semibold underline">create an account</Link>.</p>}
        {restored && <p role="status" className="rounded-xl bg-walk-soft p-3 font-semibold text-walk">You are signed in. Check your answers, then send your request.</p>}
        <fieldset className="space-y-4">
          <legend className="mb-3 flex items-center gap-2 text-2xl font-bold"><MapPin className="h-6 w-6 text-brand" aria-hidden /> Location and care</legend>
          <div><label htmlFor="care-service" className="label">Service</label><select id="care-service" name="service" value={service} onChange={e=>setService(e.target.value)} className="input" required>{services.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}<option value="not-sure">Help me choose</option></select></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="care-pin" className="label">PIN code</label><input id="care-pin" name="pin" value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" pattern="[1-9][0-9]{5}" required maxLength={6} className="input" autoComplete="postal-code" placeholder="560001"/></div>
            <div><label htmlFor="care-city" className="label">City</label><input id="care-city" name="city" value={city} onChange={e=>setCity(e.target.value)} required minLength={2} maxLength={60} className="input" autoComplete="address-level2" placeholder="Bengaluru"/></div>
          </div>
          {lookup && <p role="status" className="text-sm text-muted">{lookup}</p>}
          <div><label htmlFor="care-area" className="label">Neighbourhood or area</label><input id="care-area" name="area" list="care-localities" defaultValue={initialArea} required minLength={2} maxLength={120} className="input" placeholder="HSR Layout"/><datalist id="care-localities">{localities.map(x=><option key={x} value={x}/>)}</datalist></div>
          <div><label htmlFor="care-pet" className="label">Tell us about your pet</label><input id="care-pet" name="pet" required minLength={2} maxLength={300} placeholder="e.g. Bruno, dog, Labrador, 3 years" className="input"/></div>
          {service === 'home-vet-visit' && <p className="rounded-xl bg-brand-soft p-3 text-sm text-brand-dark">For an urgent medical emergency, contact your nearest emergency veterinary clinic now rather than waiting for a reply to this request.</p>}
        </fieldset>
        <fieldset className="space-y-4 border-t border-line pt-5">
          <legend className="mb-3 flex items-center gap-2 text-2xl font-bold"><CalendarDays className="h-6 w-6 text-brand" aria-hidden /> When do you need care?</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="care-from" className="label">Start date (optional)</label><input id="care-from" name="start" type="date" min={indiaToday()} value={date} onChange={e=>setDate(e.target.value)} className="input"/></div>
            <div><label htmlFor="care-until" className="label">End date (optional)</label><input id="care-until" name="end" type="date" min={date || indiaToday()} className="input"/></div>
          </div>
          <div><label htmlFor="care-notes" className="label">Timings or special requirements (optional)</label><textarea id="care-notes" name="notes" rows={3} maxLength={800} className="input" placeholder="Preferred walk time, number of visits, or anything else we should know"/></div>
        </fieldset>
        <fieldset className="space-y-4 border-t border-line pt-5">
          <legend className="mb-3 flex items-center gap-2 text-2xl font-bold"><UserRound className="h-6 w-6 text-brand" aria-hidden /> How can we reach you?</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="care-name" className="label">Your name</label><input id="care-name" name="name" defaultValue={contact.name} required minLength={2} maxLength={80} autoComplete="name" className="input"/></div>
            <div><label htmlFor="care-mobile" className="label">Mobile number</label><input id="care-mobile" name="mobile" defaultValue={contact.mobile} required type="tel" autoComplete="tel" maxLength={18} pattern="([+]?91[ \-]?|0)?[6-9]([ \-]?[0-9]){9}" title="A 10-digit Indian mobile number" placeholder="98765 43210" className="input"/></div>
          </div>
          <div><label htmlFor="care-email" className="label">Email (optional)</label><input id="care-email" name="email" defaultValue={contact.email} type="email" autoComplete="email" maxLength={120} className="input"/></div>
          <div><label htmlFor="care-pref" className="label">Preferred contact method</label><select id="care-pref" name="preference" defaultValue="WhatsApp" className="input"><option>WhatsApp</option><option>Phone call</option><option>Either</option></select></div>
          <label className="flex items-start gap-3 text-sm text-muted"><input name="consent" value="yes" required type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand"/> <span>I agree that Petixa may contact me about this request. See our <Link href="/privacy" className="font-semibold underline">privacy policy</Link>.</span></label>
        </fieldset>
        {error && <p role="alert" className="rounded-xl bg-brand-soft p-3 font-semibold text-brand-dark">{error}</p>}
        <button disabled={pending} className="btn-primary btn-lg w-full">{pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</> : <>{signedIn ? 'Send care request' : 'Sign in to send request'} <ArrowRight className="h-5 w-5" aria-hidden /></>}</button>
        <p className="text-center text-sm text-muted">No commitment or payment required.</p>
      </form>
      <aside className="rounded-3xl bg-white p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-2xl">{chosen?.name ?? 'Help choosing care'}</h2>
        <p className="mt-2 text-muted">{chosen?.card ?? 'We’ll work with you to find the best fit.'}</p>
        <p className="mt-5 text-3xl font-bold text-walk" aria-live="polite">{chosen?.price ?? 'Price on request'}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">Starting prices are indicative. The team confirms availability and full pricing for your area and dates.</p>
        <div className="mt-6 border-t border-line pt-6">
          <h3 className="flex items-center gap-2 text-xl"><ShieldCheck className="h-5 w-5 text-walk" aria-hidden /> What happens next?</h3>
          <ol className="mt-3 space-y-2 text-muted">
            <li>1. We check suitable vetted partners near your home.</li><li>2. We contact you with availability and pricing.</li><li>3. Your pet meets the partner before any paid booking.</li>
          </ol>
        </div>
        {wa && <a href={wa + '?text=' + encodeURIComponent('Hi Petixa, I have a question about requesting pet care.')} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full">Ask on WhatsApp instead</a>}
        {!signedIn && <Link href={signInHref} className="mt-4 block text-center text-sm font-semibold text-brand hover:underline">Already have an account? Sign in</Link>}
      </aside>
    </div>
  );
}
