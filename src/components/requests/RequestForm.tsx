'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, PawPrint, Phone, MessageCircle, AlertTriangle, Loader2, BookOpen } from 'lucide-react';
import { visibleSteps, optionsFor, toSpecies, type Answers, type RequestService, type Species, type Step } from '@/lib/requests';
import { submitServiceRequest } from '@/app/actions/requests';

type Pet = { id: string; name: string; species: string; photo_url: string | null };
type Tone = { ink: string; soft: string; solid: string };
type Defaults = { name: string; phone: string; pincode: string; locality: string; city: string };
type Help = { wa: string; tel: string; phone: string };

const PIN = /^[1-9][0-9]{5}$/;
const MOBILE = /^(\+91)?[\s-]?[6-9]\d{9}$/;
const BLOG_DELAY = 8;

const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

export default function RequestForm({ service, title, tone, pets, defaults, help }: { service: RequestService; title: string; tone: Tone; pets: Pet[]; defaults: Defaults; help: Help }) {
  const router = useRouter();
  const today = useMemo(todayIST, []);
  const [answers, setAnswers] = useState<Answers>({});
  const [idx, setIdx] = useState(0);
  const [petChoice, setPetChoice] = useState<string>(pets.length === 1 ? pets[0]!.id : pets.length ? '' : 'new');
  const [petName, setPetName] = useState('');
  const [petSpecies, setPetSpecies] = useState<'dog' | 'cat' | 'other'>('dog');
  const [notes, setNotes] = useState('');
  const [where, setWhere] = useState({ pincode: defaults.pincode, locality: defaults.locality, city: defaults.city });
  const [localities, setLocalities] = useState<string[]>([]);
  const [contact, setContact] = useState({ name: defaults.name, phone: defaults.phone, pref: 'whatsapp' as 'whatsapp' | 'call' | 'either' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [left, setLeft] = useState(BLOG_DELAY);
  const [pending, start] = useTransition();
  // People whose area is already on file skip the "Where are you?" question; it shows as one line they can change.
  const savedWhere = PIN.test(defaults.pincode) && defaults.locality.trim().length >= 2 && defaults.city.trim().length >= 2;
  const [editWhere, setEditWhere] = useState(!savedWhere);

  const species: Species = petChoice && petChoice !== 'new' ? toSpecies(pets.find((p) => p.id === petChoice)?.species) : petSpecies;
  const steps = visibleSteps(service, answers).filter((s) => s.kind !== 'where' || editWhere);
  const i = Math.min(idx, steps.length - 1);
  const step = steps[i]!;
  const last = i === steps.length - 1;

  // Look up the city and areas for a PIN code, so people type less.
  useEffect(() => {
    if (!PIN.test(where.pincode)) { setLocalities([]); return; }
    let live = true;
    fetch(`/api/pincode/${where.pincode}`).then((r) => r.json()).then((r) => {
      if (!live || !r?.ok) return;
      setLocalities(Array.isArray(r.localities) ? r.localities : []);
      setWhere((w) => (w.city.trim() ? w : { ...w, city: r.city ?? '' }));
    }).catch(() => {});
    return () => { live = false; };
  }, [where.pincode]);

  // After the thank-you message, carry on to the blog.
  useEffect(() => {
    if (!sent) return;
    if (left <= 0) { router.push('/blog'); return; }
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [sent, left, router]);

  const set = (k: string, v: string | string[]) => setAnswers((a) => ({ ...a, [k]: v }));
  const str = (k: string) => (typeof answers[k] === 'string' ? (answers[k] as string) : '');
  const list = (k: string) => (Array.isArray(answers[k]) ? (answers[k] as string[]) : []);

  function ready(s: Step): boolean {
    switch (s.kind) {
      case 'pet': return petChoice === 'new' ? petName.trim().length > 0 : !!petChoice;
      case 'choice': return !!s.optional || (s.multi ? list(s.id).length > 0 : !!str(s.id));
      case 'date': return s.fields.every((f) => {
        const v = str(f.key);
        if (!v) return !!f.optional;
        if (v < today) return false;
        return !f.after || !str(f.after) || v >= str(f.after);
      });
      case 'text': return s.id === 'notes' ? true : !!s.optional || str(s.id).trim().length > 1;
      case 'where': return PIN.test(where.pincode) && where.locality.trim().length >= 2 && where.city.trim().length >= 2;
      case 'contact': return contact.name.trim().length >= 2 && MOBILE.test(contact.phone.trim());
    }
  }

  const next = () => { setError(''); setIdx(Math.min(i + 1, steps.length - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const back = () => { setError(''); setIdx(Math.max(i - 1, 0)); };

  function send() {
    setError('');
    start(async () => {
      const res = await submitServiceRequest({
        service,
        petId: petChoice && petChoice !== 'new' ? petChoice : null,
        petName: petChoice === 'new' ? petName.trim() : '',
        petSpecies,
        answers,
        notes,
        contactName: contact.name,
        contactPhone: contact.phone,
        contactPref: contact.pref,
        pincode: where.pincode,
        locality: where.locality,
        city: where.city,
      });
      if (res.ok) { setSent(true); window.scrollTo({ top: 0 }); }
      else setError(res.error);
    });
  }

  if (sent) {
    const first = contact.name.trim().split(/\s+/)[0];
    const how = contact.pref === 'call' ? 'a call' : contact.pref === 'whatsapp' ? 'WhatsApp' : 'WhatsApp or a call';
    return (
      <div className="mx-auto max-w-md rounded-[1.75rem] bg-white p-7 text-center shadow-sm fade-in">
        <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${tone.soft} ${tone.ink}`}><Check className="h-8 w-8" strokeWidth={2.5} aria-hidden /></span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Thank you{first ? `, ${first}` : ''}!</h1>
        <p className="mt-2 text-lg">The Petixa Pet Care team will reach out to you soon.</p>
        <p className="mt-2 text-sm text-muted">We will get in touch on {how} at {contact.phone.trim()} to talk through what your pet needs.</p>
        <div className="mt-7 flex flex-col gap-2">
          <Link href="/blog" className="btn-primary btn-lg"><BookOpen className="h-4 w-4" aria-hidden />Read the Petixa blog</Link>
          <Link href="/" className="btn-outline">Back to home</Link>
        </div>
        <p className="mt-4 text-xs text-muted" aria-live="polite">Taking you to the blog in {left} second{left === 1 ? '' : 's'}.</p>
      </div>
    );
  }

  const choiceBtn = (selected: boolean) =>
    `press flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left ${selected ? `border-current ${tone.ink} ${tone.soft}` : 'border-line bg-white text-ink hover:border-line-strong'}`;

  return (
    <div className="mx-auto max-w-md">
      <div className="flex items-center gap-3">
        {i > 0
          ? <button type="button" onClick={back} className="press grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-sm" aria-label="Previous question"><ArrowLeft className="h-5 w-5" aria-hidden /></button>
          : <Link href="/" className="press grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-sm" aria-label="Back to all services"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>}
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className={tone.ink}>{title}</span>
            <span className="text-muted">Step {i + 1} of {steps.length}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1}>
            <div className={`h-full rounded-full ${tone.solid} transition-all duration-300`} style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
          </div>
        </div>
      </div>

      <div key={step.id} className="mt-5 rounded-[1.75rem] bg-white p-6 shadow-sm panel-in">
        <h1 className="text-2xl font-semibold tracking-tight">{step.title}</h1>
        {step.help && <p className="mt-1 text-sm text-muted">{step.help}</p>}

        <div className="mt-5 space-y-2.5">
          {step.kind === 'pet' && (
            <>
              {pets.map((p) => (
                <button key={p.id} type="button" onClick={() => { setPetChoice(p.id); if (!last) setTimeout(() => setIdx((n) => n + 1), 220); }} className={choiceBtn(petChoice === p.id)} aria-pressed={petChoice === p.id}>
                  <span className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-sunken text-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.photo_url ? <img src={p.photo_url} alt="" className="h-full w-full object-cover" /> : <PawPrint className="h-5 w-5" aria-hidden />}
                    </span>
                    <span><span className="block font-semibold">{p.name}</span><span className="block text-xs capitalize text-muted">{p.species}</span></span>
                  </span>
                  {petChoice === p.id && <Check className="h-5 w-5 shrink-0" aria-hidden />}
                </button>
              ))}
              {pets.length > 0 && (
                <button type="button" onClick={() => setPetChoice('new')} className={choiceBtn(petChoice === 'new')} aria-pressed={petChoice === 'new'}>
                  <span className="font-semibold">A different pet</span>
                  {petChoice === 'new' && <Check className="h-5 w-5 shrink-0" aria-hidden />}
                </button>
              )}
              {petChoice === 'new' && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor="rq-pet" className="label">Pet name</label>
                    <input id="rq-pet" value={petName} onChange={(e) => setPetName(e.target.value)} maxLength={80} className="input" placeholder="Bruno" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor="rq-species" className="label">Pet type</label>
                    <select id="rq-species" value={petSpecies} onChange={(e) => setPetSpecies(e.target.value as 'dog' | 'cat' | 'other')} className="input">
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              )}
            </>
          )}

          {step.kind === 'choice' && (() => { const opts = optionsFor(step, species); return (
            <div className={opts.length > 5 && opts.every((o) => o.label.length <= 4) ? 'grid grid-cols-4 gap-2' : 'space-y-2.5'}>
              {opts.map((o) => {
                const on = step.multi ? list(step.id).includes(o.value) : str(step.id) === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    aria-pressed={on}
                    className={opts.length > 5 && o.label.length <= 4 ? `${choiceBtn(on)} justify-center px-2` : choiceBtn(on)}
                    onClick={() => {
                      if (step.multi) {
                        const cur = list(step.id);
                        set(step.id, on ? cur.filter((x) => x !== o.value) : [...cur, o.value]);
                      } else {
                        set(step.id, o.value);
                        // A single pick moves on by itself, except an emergency, which shows advice first.
                        if (o.value !== 'emergency' && !last) setTimeout(() => setIdx((n) => n + 1), 220);
                      }
                    }}
                  >
                    <span>
                      <span className="block font-semibold">{o.label}</span>
                      {o.hint && <span className="mt-0.5 block text-xs font-normal text-muted">{o.hint}</span>}
                    </span>
                    {on && !(opts.length > 5 && o.label.length <= 4) && <Check className="h-5 w-5 shrink-0" aria-hidden />}
                  </button>
                );
              })}
            </div>
          ); })()}

          {step.kind === 'choice' && step.id === 'urgency' && str('urgency') === 'emergency' && (
            <div className="flex gap-3 rounded-2xl bg-brand-soft p-4 text-sm text-brand-dark" role="alert">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <p className="font-semibold">Please take your pet to the nearest open vet clinic now.</p>
                <p className="mt-1">Do not wait for us to call back. You can still send this request, and you can call the Petixa team{help.phone ? ` on ${help.phone}` : ''}.</p>
                {help.tel && <a href={help.tel} className="btn-primary btn-sm mt-3"><Phone className="h-4 w-4" aria-hidden />Call Petixa</a>}
              </div>
            </div>
          )}

          {step.kind === 'date' && step.fields.map((f) => (
            <div key={f.key}>
              <label htmlFor={`rq-${f.key}`} className="label">{f.label}</label>
              <input
                id={`rq-${f.key}`}
                type="date"
                className="input"
                min={f.after && str(f.after) ? str(f.after) : today}
                value={str(f.key)}
                onChange={(e) => set(f.key, e.target.value)}
              />
            </div>
          ))}

          {step.kind === 'text' && (
            <textarea
              aria-label={step.title}
              rows={4}
              maxLength={step.id === 'notes' ? 2000 : 1000}
              className="input"
              placeholder={step.placeholder}
              value={step.id === 'notes' ? notes : str(step.id)}
              onChange={(e) => (step.id === 'notes' ? setNotes(e.target.value) : set(step.id, e.target.value))}
            />
          )}

          {step.kind === 'where' && (
            <div className="space-y-3">
              <div>
                <label htmlFor="rq-pin" className="label">PIN code</label>
                <input id="rq-pin" inputMode="numeric" maxLength={6} className="input" placeholder="560102" value={where.pincode} onChange={(e) => setWhere({ ...where, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} />
              </div>
              <div>
                <label htmlFor="rq-area" className="label">Area or neighbourhood</label>
                <input id="rq-area" list="rq-areas" maxLength={120} className="input" placeholder="HSR Layout, Sector 2" value={where.locality} onChange={(e) => setWhere({ ...where, locality: e.target.value })} />
                <datalist id="rq-areas">{localities.map((l) => <option key={l} value={l} />)}</datalist>
              </div>
              <div>
                <label htmlFor="rq-city" className="label">City or town</label>
                <input id="rq-city" maxLength={60} className="input" placeholder="Bengaluru" value={where.city} onChange={(e) => setWhere({ ...where, city: e.target.value })} />
              </div>
              <p className="text-xs text-muted">We share your exact address only with the person who cares for your pet, once you agree.</p>
            </div>
          )}

          {step.kind === 'contact' && (
            <div className="space-y-3">
              {!editWhere && (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-sunken px-4 py-3 text-sm">
                  <span><span className="block text-xs text-muted">Care at</span><span className="font-semibold">{where.locality}, {where.city} {where.pincode}</span></span>
                  <button type="button" className="press shrink-0 rounded-lg px-2 py-1 font-semibold text-brand hover:bg-white" onClick={() => { setEditWhere(true); }}>Change</button>
                </div>
              )}
              <div>
                <label htmlFor="rq-name" className="label">Your name</label>
                <input id="rq-name" maxLength={80} className="input" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
              </div>
              <div>
                <label htmlFor="rq-phone" className="label">Mobile number</label>
                <input id="rq-phone" type="tel" inputMode="tel" maxLength={16} className="input" placeholder="98765 43210" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
              </div>
              <div>
                <p className="label">Best way to reach you</p>
                <div className="grid grid-cols-3 gap-2">
                  {([['whatsapp', 'WhatsApp', MessageCircle], ['call', 'Call', Phone], ['either', 'Either', null]] as const).map(([v, l, Icon]) => (
                    <button key={v} type="button" aria-pressed={contact.pref === v} onClick={() => setContact({ ...contact, pref: v })} className={`${choiceBtn(contact.pref === v)} justify-center px-2 py-3`}>
                      <span className="flex items-center gap-1.5 font-semibold">{Icon && <Icon className="h-4 w-4" aria-hidden />}{l}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {error && <p className="mt-4 rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-dark" role="alert">{error}</p>}

        <div className="mt-6">
          {last ? (
            <button type="button" onClick={send} disabled={!ready(step) || pending} className="btn-primary btn-lg w-full">
              {pending ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Sending</> : <>Send my request<ArrowRight className="h-4 w-4" aria-hidden /></>}
            </button>
          ) : (
            <button type="button" onClick={next} disabled={!ready(step)} className="btn-primary btn-lg w-full">
              {(step.kind === 'choice' && step.optional && !(step.multi ? list(step.id).length : str(step.id))) || (step.kind === 'text' && step.id === 'notes' && !notes.trim()) ? 'Skip' : 'Next'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <PawPrint className="h-3.5 w-3.5 shrink-0" aria-hidden />No payment now. Your request goes straight to the Petixa team, who will contact you about it.
      </p>
    </div>
  );
}
