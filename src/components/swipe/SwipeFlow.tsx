'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  X, Heart, Send, HelpCircle, ArrowLeft, MapPin, PawPrint, RotateCcw, Inbox, CalendarDays, Hand, Sparkles, ChevronUp, Undo2, Briefcase,
} from 'lucide-react';
import { WagTail, CatTail, WalkingPaws, SampleScene, PetPair, Paw } from '@/components/art';
import { sendMatchRequest } from '@/app/actions/match';
import { SLOTS, type DeckCard, type SwipeService } from '@/lib/swipe';

type Pet = { id: string; name: string; photo_url: string | null };
type Props = { service: SwipeService; cards: DeckCard[]; pets: Pet[]; demo: boolean; signedIn: boolean; help?: { wa: string; tel: string } };
type Dir = 'left' | 'right' | 'up';

const INTRO_KEY = 'px-swipe-intro-v1';
const skipKey = (k: string) => `px-skip-${k}`;
const DAY: Record<string, string> = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };
const PETS: Record<string, string> = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' };
const THRESHOLD = 110;

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const niceDate = (iso: string) => (iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : '');
const pics = (c: DeckCard): string[] => (c.sample ? ['1', '2', '3', '4'] : c.photos?.length ? c.photos : c.photo_url ? [c.photo_url] : []);
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

export default function SwipeFlow({ service, cards, pets, demo, signedIn, help }: Props) {
  const isVet = service.type === 'vet';
  const [step, setStep] = useState<'ask' | 'deck'>('ask');
  const [petId, setPetId] = useState(pets[0]?.id ?? '');
  const [date, setDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [slot, setSlot] = useState<string>(isVet ? 'asap' : 'morning');
  const [problem, setProblem] = useState('');
  const [formError, setFormError] = useState('');
  const [intro, setIntro] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [leaving, setLeaving] = useState<Dir | null>(null);
  const [profile, setProfile] = useState<DeckCard | null>(null);
  const [messageFor, setMessageFor] = useState<DeckCard | null>(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [lastSkip, setLastSkip] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDate(todayIso());
    try { setSkipped(JSON.parse(localStorage.getItem(skipKey(service.key)) ?? '[]')); } catch { /* ignore */ }
  }, [service.key]);

  const queue = useMemo(() => cards.filter((c) => !skipped.includes(c.id) && !gone.includes(c.id)), [cards, skipped, gone]);
  const top = queue[0];
  const pet = pets.find((p) => p.id === petId);
  useEffect(() => { setPhotoIdx(0); }, [top?.id]);

  const say = useCallback((t: string) => {
    setToast(t);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 4200);
  }, []);

  const openDeck = (e: React.FormEvent) => {
    e.preventDefault();
    if (isVet && problem.trim().length < 3) { setFormError('Tell the vet in a few words what is happening'); return; }
    if (slot !== 'asap' && !date) { setFormError(isVet ? 'Pick a day' : 'Pick the day you need help from'); return; }
    if (!isVet && endDate && endDate < date) { setFormError('The end date has to be on or after the start date'); return; }
    setFormError('');
    setStep('deck');
    try { if (!localStorage.getItem(INTRO_KEY)) { setIntroStep(0); setIntro(true); } } catch { setIntro(true); }
  };

  const closeIntro = () => {
    setIntro(false);
    try { localStorage.setItem(INTRO_KEY, '1'); } catch { /* ignore */ }
  };

  const act = useCallback(async (dir: Dir, card: DeckCard) => {
    if (dir === 'up') { setMessage(''); setMessageFor(card); return; }
    if (dir === 'left') {
      const next = [...skipped, card.id];
      setSkipped(next);
      setLastSkip(card.id);
      try { localStorage.setItem(skipKey(service.key), JSON.stringify(next)); } catch { /* ignore */ }
      return;
    }
    setGone((g) => [...g, card.id]);
    setLastSkip(null);
    setBurst((b) => b + 1);
    if (demo || card.sample) { say(`Sample only: in the app this sends a request to ${card.full_name}. Nothing was sent.`); return; }
    const res = await sendMatchRequest({
      providerId: card.id, petId, service: service.key, kind: 'request',
      date: slot === 'asap' ? todayIso() : date, endDate: isVet ? undefined : (endDate || date), slot, note: isVet ? problem : undefined,
    });
    if (res.ok) say(`Request sent to ${card.full_name}. They get an alert now, and you can book once they confirm the charges.`);
    else { setGone((g) => g.filter((id) => id !== card.id)); say(res.error ?? 'That did not go through. Please try again.'); }
  }, [skipped, service.key, demo, say, petId, slot, date, endDate, isVet, problem]);

  const fling = useCallback((dir: Dir) => {
    if (!top || leaving) return;
    if (dir === 'up') { setDrag({ x: 0, y: 0, active: false }); act('up', top); return; }
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLeaving(dir);
    const card = top;
    setTimeout(() => { setLeaving(null); setDrag({ x: 0, y: 0, active: false }); act(dir, card); }, reduce ? 0 : 220);
  }, [top, leaving, act]);

  // Keyboard: arrows swipe, Enter opens the profile.
  useEffect(() => {
    if (step !== 'deck' || intro || profile || messageFor) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); fling('right'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); fling('left'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); fling('up'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, intro, profile, messageFor, fling]);

  const onDown = (e: React.PointerEvent) => {
    if (leaving) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    setDrag({ x: 0, y: 0, active: true });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current || start.current.id !== e.pointerId) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y, active: true });
  };
  const onUp = (e: React.PointerEvent) => {
    if (!start.current || start.current.id !== e.pointerId) return;
    const { x, y } = { x: e.clientX - start.current.x, y: e.clientY - start.current.y };
    start.current = null;
    if (Math.abs(x) < 6 && Math.abs(y) < 6) {
      setDrag({ x: 0, y: 0, active: false });
      if (!top) return;
      // Like Tinder: tap the left or right edge to flip photos, tap the middle to open the profile.
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width;
      const n = pics(top).length;
      if (n > 1 && fx < 0.33) { setPhotoIdx((i) => Math.max(0, i - 1)); return; }
      if (n > 1 && fx > 0.67) { setPhotoIdx((i) => Math.min(n - 1, i + 1)); return; }
      setProfile(top);
      return;
    }
    if (y < -THRESHOLD && Math.abs(y) > Math.abs(x)) return fling('up');
    if (x > THRESHOLD) return fling('right');
    if (x < -THRESHOLD) return fling('left');
    setDrag({ x: 0, y: 0, active: false });
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const card = messageFor;
    if (!card || message.trim().length < 2) return;
    if (demo || card.sample) { setMessageFor(null); say('Sample only: in the app your message goes straight to the partner. Nothing was sent.'); return; }
    setBusy(true);
    const res = await sendMatchRequest({ providerId: card.id, petId, service: service.key, kind: 'message', date: slot === 'asap' ? todayIso() : date, endDate: isVet ? undefined : (endDate || date), slot, note: message });
    setBusy(false);
    if (res.ok) { setMessageFor(null); say(`Message sent to ${card.full_name}. Their reply shows in Requests.`); }
    else say(res.error ?? 'That did not go through. Please try again.');
  };

  const rewind = () => {
    if (!lastSkip) return;
    const next = skipped.filter((id) => id !== lastSkip);
    setSkipped(next);
    setLastSkip(null);
    try { localStorage.setItem(skipKey(service.key), JSON.stringify(next)); } catch { /* ignore */ }
  };

  const resetSkipped = () => {
    setSkipped([]);
    setGone([]);
    try { localStorage.removeItem(skipKey(service.key)); } catch { /* ignore */ }
  };

  // Card movement while dragging or leaving.
  const out = leaving === 'right' ? 'translate(140%, -4%) rotate(18deg)' : leaving === 'left' ? 'translate(-140%, -4%) rotate(-18deg)' : '';
  const live = `translate(${drag.x}px, ${Math.min(drag.y, 40)}px) rotate(${drag.x / 18}deg)`;
  const hint = (v: number) => Math.max(0, Math.min(1, v / THRESHOLD));
  const range = !isVet && endDate && endDate !== date ? `${niceDate(date)} to ${niceDate(endDate)}` : niceDate(date);
  const whenText = slot === 'asap' ? 'Right now' : `${range} · ${SLOTS.find((s) => s.value === slot)?.label ?? ''}`;

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip bg-page pb-28 lg:pb-12">
      {/* Soft colour wash and paw trails behind everything */}
      <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-72 ${service.soft} opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]`} />
      <WalkingPaws className="pointer-events-none absolute -left-6 top-40 hidden w-80 rotate-[24deg] sm:block" tone="text-ink/[0.06]" />
      <WalkingPaws className="pointer-events-none absolute -right-10 bottom-24 hidden w-80 -rotate-[156deg] sm:block" tone="text-brand/[0.08]" />

      {/* Top bar */}
      <div className="container-page relative flex items-center justify-between gap-3 pt-4">
        <Link href="/" className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5" aria-label="Back to all services"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
        <h1 className="flex items-center gap-1.5 font-display text-xl font-extrabold tracking-tight">
          <PawPrint className="h-5 w-5 text-brand" aria-hidden />
          <span className="bg-gradient-to-r from-[#FF6F5E] to-brand bg-clip-text text-transparent">{service.title}</span>
        </h1>
        <button type="button" onClick={() => { setIntroStep(0); setIntro(true); }} className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5" aria-label="How swiping works"><HelpCircle className="h-5 w-5" aria-hidden /></button>
      </div>

      {demo && (
        <div className="container-page relative mt-3">
          <p className="mx-auto flex max-w-md items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-muted shadow-sm ring-1 ring-black/5">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
            Sample profiles to show how it works. Nothing is sent.
            {!signedIn && <Link href={`/signup?next=/find/${service.key}`} className="ml-auto shrink-0 font-semibold text-brand">Sign up</Link>}
          </p>
        </div>
      )}

      {step === 'deck' && (
        <div className="container-page relative mt-3 flex justify-center">
          <button type="button" onClick={() => setStep('ask')} className="press inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-black/5">
            <PawPrint className={`h-4 w-4 ${service.ink}`} aria-hidden />
            <span className="inline-block font-semibold first-letter:uppercase">{pet?.name ?? 'Your pet'}</span>
            <span className="text-muted">· {whenText}</span>
            <span className="font-semibold text-brand">Change</span>
          </button>
        </div>
      )}

      {/* Deck */}
      {step === 'deck' && (
        <div className="container-page relative mt-5">
          <div className="relative mx-auto h-[min(66dvh,36rem)] max-w-sm select-none">
            {/* A dog behind the cards, wagging */}
            <WagTail className="absolute -left-7 bottom-10 z-0 h-20 w-auto -scale-x-100" />
            <CatTail className="absolute -right-7 top-16 z-0 h-24 w-auto" tone="text-ink/80" />
            {queue.length === 0 ? (
              <div className="relative z-10 grid h-full place-items-center rounded-[1.75rem] bg-white p-8 text-center shadow-[0_18px_40px_-20px_rgba(29,25,21,.4)] ring-1 ring-black/5">
                <div>
                  {cards.length === 0 && isVet ? (
                    <>
                      <PetPair className="mx-auto" />
                      <h2 className="mt-4 text-xl font-semibold">No on-call vets near you on Petixa yet</h2>
                      <p className="mt-2 text-sm text-muted">If your pet needs help now, message or call Petixa and we will find a vet for you. In an emergency, go to your nearest animal hospital.</p>
                      <div className="mt-5 flex flex-col gap-2">
                        {help?.wa && <a href={`${help.wa}?text=${encodeURIComponent(`Hi Petixa, I need a vet for my pet. ${problem}`.trim())}`} target="_blank" rel="noopener noreferrer" className="btn-primary">Message Petixa on WhatsApp</a>}
                        {help?.tel && <a href={help.tel} className="btn-outline">Call Petixa</a>}
                        <Link href="/providers#appoint" className="text-sm font-semibold text-brand">Ask Petixa to find a vet</Link>
                      </div>
                    </>
                  ) : cards.length === 0 ? (
                    <>
                      <PetPair className="mx-auto" />
                      <h2 className="mt-4 text-xl font-semibold">No {service.title.toLowerCase()} partners near you yet</h2>
                      <p className="mt-2 text-sm text-muted">Petixa can find and vet someone in your area for you.</p>
                      <div className="mt-5 flex flex-col gap-2">
                        <Link href="/providers#appoint" className="btn-primary">Ask Petixa to find someone</Link>
                        <Link href={`/find/${service.key}?demo=1`} className="btn-outline">See how it works with samples</Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${service.tile}`}><Inbox className="h-6 w-6" aria-hidden /></span>
                      <h2 className="mt-4 text-xl font-semibold">You have seen everyone near you</h2>
                      <p className="mt-2 text-sm text-muted">Partners you selected will confirm the time and charges before anything is booked.</p>
                      <div className="mt-5 flex flex-col gap-2">
                        <Link href="/requests" className="btn-primary">See my requests</Link>
                        <button type="button" onClick={resetSkipped} className="btn-outline"><RotateCcw className="h-4 w-4" aria-hidden />Show skipped partners again</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              queue.slice(0, 3).reverse().map((c) => {
                const i = queue.indexOf(c);
                const isTop = i === 0;
                const list = pics(c);
                const at = isTop ? Math.min(photoIdx, Math.max(0, list.length - 1)) : 0;
                const style: React.CSSProperties = isTop
                  ? { transform: leaving ? out : live, transition: drag.active ? 'none' : 'transform 220ms cubic-bezier(.2,.8,.2,1)', touchAction: 'none', zIndex: 3 }
                  : { transform: `translateY(${i * 10}px) scale(${1 - i * 0.04})`, transition: 'transform 220ms ease', zIndex: 3 - i };
                return (
                  <article
                    key={c.id}
                    style={style}
                    className={`absolute inset-0 overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_22px_44px_-20px_rgba(29,25,21,.6)] ${isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
                    aria-hidden={!isTop}
                    aria-label={isTop ? `${c.full_name}, ${c.area}. Swipe right to select, left to skip, up to message. Tap the edges to see more photos.` : undefined}
                    onPointerDown={isTop ? onDown : undefined}
                    onPointerMove={isTop ? onMove : undefined}
                    onPointerUp={isTop ? onUp : undefined}
                    onPointerCancel={isTop ? () => { start.current = null; setDrag({ x: 0, y: 0, active: false }); } : undefined}
                  >
                    {/* Photo */}
                    {c.sample ? (
                      <SampleScene i={at + (Number(c.id.slice(-1)) || 0)} />
                    ) : list.length ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={list[at]} alt={`${c.full_name}, photo ${at + 1} of ${list.length}`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                    ) : (
                      <span className={`absolute inset-0 grid place-items-center font-display text-7xl font-semibold ${service.tile}`}>{initials(c.full_name)}</span>
                    )}

                    {/* Photo progress, like Tinder */}
                    {list.length > 1 && (
                      <div aria-hidden className="absolute inset-x-3 top-2.5 z-10 flex gap-1">
                        {list.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full ${k === at ? 'bg-white' : 'bg-white/40'}`} />)}
                      </div>
                    )}
                    {c.sample && <span className="absolute left-3 top-6 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">Sample profile</span>}

                    {/* Stamps while dragging */}
                    {isTop && (
                      <>
                        <span style={{ opacity: hint(drag.x) }} className="absolute left-5 top-12 z-20 inline-flex -rotate-[16deg] items-center gap-1.5 rounded-xl border-[5px] border-[#2BD07B] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#2BD07B]"><PawPrint className="h-7 w-7" strokeWidth={2.5} aria-hidden />Select</span>
                        <span style={{ opacity: hint(-drag.x) }} className="absolute right-5 top-12 z-20 rotate-[16deg] rounded-xl border-[5px] border-[#FF4F5E] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#FF4F5E]">Skip</span>
                        <span style={{ opacity: hint(-drag.y) }} className="absolute inset-x-0 bottom-44 z-20 mx-auto w-max -rotate-3 rounded-xl border-[5px] border-[#3BA4FF] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#3BA4FF]">Message</span>
                      </>
                    )}

                    {/* Name and details over the photo */}
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="flex items-baseline gap-2 font-display text-[1.75rem] font-extrabold leading-tight">
                            <span className="truncate">{c.full_name}</span>
                          </h2>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/90"><MapPin className="h-4 w-4 shrink-0" aria-hidden />{c.area}{c.distance_km != null ? ` · ${c.distance_km} km away` : ''}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-white/90"><Briefcase className="h-4 w-4 shrink-0" aria-hidden />{c.experience_years} {c.experience_years === 1 ? 'year' : 'years'} experience{c.pet_types ? ` · ${PETS[c.pet_types] ?? c.pet_types}` : ''}</p>
                        </div>
                        {isTop && (
                          <button type="button" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={() => setProfile(c)} aria-label={`Open ${c.full_name}'s profile`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink shadow"><ChevronUp className="h-5 w-5" strokeWidth={2.5} aria-hidden /></button>
                        )}
                      </div>
                      {c.headline && <p className="mt-2 line-clamp-2 text-[15px] leading-snug">{c.headline}</p>}
                      <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold backdrop-blur-sm">From ₹{c.starting_rate_inr}</p>
                    </div>
                  </article>
                );
              })
            )}

            {/* Paws pop out when you select someone */}
            {burst > 0 && (
              <div key={burst} aria-hidden className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
                <svg viewBox="0 0 24 24" className="paw-pop h-28 w-28 text-[#2BD07B] drop-shadow-lg" fill="currentColor"><Paw kind="dog" x={12} y={12} size={24} /></svg>
                {[[-110, -140, -30], [120, -120, 25], [-140, 40, -60], [140, 60, 50], [0, -180, 0], [-40, 150, -20], [60, 160, 30]].map(([dx, dy, r], k) => (
                  <svg key={k} viewBox="0 0 24 24" className="paw-fly absolute h-8 w-8 text-brand" style={{ ['--dx' as string]: `${dx}px`, ['--dy' as string]: `${dy}px`, ['--r' as string]: `${r}deg`, animationDelay: `${k * 40}ms` }} fill="currentColor"><Paw kind={k % 2 ? 'cat' : 'dog'} x={12} y={12} size={24} /></svg>
                ))}
              </div>
            )}
          </div>

          {queue.length > 0 && (
            <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-4">
              <RoundButton label="Undo skip" onClick={rewind} disabled={!lastSkip} size="h-12 w-12" tone="text-sage"><Undo2 className="h-5 w-5" strokeWidth={2.5} aria-hidden /></RoundButton>
              <RoundButton label="Skip" onClick={() => fling('left')} size="h-16 w-16" tone="text-[#FF4F5E]" grow={hint(-drag.x)}><X className="h-8 w-8" strokeWidth={3} aria-hidden /></RoundButton>
              <RoundButton label="Message" onClick={() => fling('up')} size="h-12 w-12" tone="text-[#3BA4FF]" grow={hint(-drag.y)}><Send className="h-5 w-5" strokeWidth={2.5} aria-hidden /></RoundButton>
              <RoundButton label="Select" onClick={() => fling('right')} size="h-16 w-16" tone="text-[#2BD07B]" grow={hint(drag.x)}><Heart className="h-8 w-8 fill-current" aria-hidden /></RoundButton>
            </div>
          )}
          {queue.length > 0 && <p className="mt-3 text-center text-xs text-muted">Tap the photo edges to see more photos</p>}
        </div>
      )}
      {/* Step 1: the short form */}
      {step === 'ask' && (
        <Sheet label={isVet ? 'Tell the vet what is happening' : 'When do you need help?'} onClose={undefined}>
          <form onSubmit={openDeck} className="space-y-5">
            <div>
              <p className={`text-sm font-semibold ${service.ink}`}>{service.title}</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">{isVet ? 'What is happening?' : 'When do you need help?'}</h2>
            </div>
            {pets.length > 1 && (
              <fieldset>
                <legend className="label">For</legend>
                <div className="flex flex-wrap gap-2">
                  {pets.map((p) => (
                    <label key={p.id} className={`press cursor-pointer rounded-full border px-4 py-2 text-sm font-medium ${petId === p.id ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>
                      <input type="radio" name="pet" value={p.id} checked={petId === p.id} onChange={() => setPetId(p.id)} className="sr-only" />{p.name}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {isVet && (
              <div>
                <label htmlFor="problem" className="label">In a few words</label>
                <input id="problem" value={problem} onChange={(e) => setProblem(e.target.value)} maxLength={200} className="input" placeholder="Vomiting since morning, not eating" />
              </div>
            )}
            <fieldset>
              <legend className="label">{isVet ? 'When' : 'Time of day'}</legend>
              <div className="flex flex-wrap gap-2">
                {(isVet ? [{ value: 'asap', label: 'Right now' }, ...SLOTS] : SLOTS).map((s) => (
                  <label key={s.value} className={`press cursor-pointer rounded-full border px-4 py-2 text-sm font-medium ${slot === s.value ? `border-transparent ${service.solid} text-white` : 'border-line bg-white'}`}>
                    <input type="radio" name="slot" value={s.value} checked={slot === s.value} onChange={() => setSlot(s.value)} className="sr-only" />{s.label}
                  </label>
                ))}
              </div>
            </fieldset>
            {slot !== 'asap' && (isVet ? (
              <div>
                <label htmlFor="date" className="label">Day</label>
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                  <input id="date" type="date" value={date} min={todayIso()} onChange={(e) => setDate(e.target.value)} className="input pl-9" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="date" className="label">From</label>
                  <input id="date" type="date" value={date} min={todayIso()} onChange={(e) => { setDate(e.target.value); if (endDate && e.target.value > endDate) setEndDate(e.target.value); }} className="input" />
                </div>
                <div>
                  <label htmlFor="end" className="label">To</label>
                  <input id="end" type="date" value={endDate || date} min={date || todayIso()} onChange={(e) => setEndDate(e.target.value)} className="input" />
                </div>
                <p className="col-span-2 -mt-1 text-xs text-muted">{service.type === 'dog_walker' ? 'For one walk, keep both dates the same.' : 'For one day, keep both dates the same.'}</p>
              </div>
            ))}
            {formError && <p className="text-sm font-medium text-brand" role="alert">{formError}</p>}
            <button className="btn-primary btn-lg w-full">Show partners near me</button>
          </form>
        </Sheet>
      )}

      {/* First-time guide */}
      {intro && <Intro step={introStep} setStep={setIntroStep} onDone={closeIntro} service={service} />}

      {/* Full profile */}
      {profile && (
        <Sheet label={`${profile.full_name} profile`} onClose={() => setProfile(null)}>
          <div className="-mx-6 flex snap-x gap-2 overflow-x-auto px-6 pb-1 no-scrollbar">
            {pics(profile).map((u, k) => (
              <div key={u + k} className={`relative aspect-[3/4] w-32 shrink-0 snap-start overflow-hidden rounded-2xl ${service.tile}`}>
                {profile.sample
                  ? <SampleScene i={k + (Number(profile.id.slice(-1)) || 0)} />
                  : /* eslint-disable-next-line @next/next/no-img-element */ <img src={u} alt={`${profile.full_name}, photo ${k + 1}`} className="h-full w-full object-cover" />}
              </div>
            ))}
          </div>
          <div className="mt-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight">{profile.full_name}</h2>
            <p className="text-sm text-muted">{profile.area}{profile.distance_km != null ? ` · ${profile.distance_km} km away` : ''}</p>
          </div>
          {profile.headline && <p className="mt-4 font-medium">{profile.headline}</p>}
          {profile.bio && <p className="mt-2 text-sm leading-relaxed text-muted">{profile.bio}</p>}
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Starts from</dt><dd className="font-semibold">₹{profile.starting_rate_inr}</dd></div>
            <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Experience</dt><dd className="font-semibold">{profile.experience_years} {profile.experience_years === 1 ? 'year' : 'years'}</dd></div>
            {profile.pet_types && <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Looks after</dt><dd className="font-semibold">{PETS[profile.pet_types] ?? profile.pet_types}</dd></div>}
            {!!profile.available_days?.length && <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Available</dt><dd className="font-semibold">{profile.available_days.map((d) => DAY[d] ?? d).join(', ')}</dd></div>}
          </dl>
          <p className="mt-4 text-xs text-muted">The final charge is confirmed by the partner before you book.</p>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <button type="button" onClick={() => { setProfile(null); fling('left'); }} className="btn-outline">Skip</button>
            <button type="button" onClick={() => { setProfile(null); fling('up'); }} className="btn-outline">Message</button>
            <button type="button" onClick={() => { setProfile(null); fling('right'); }} className="btn-primary">Select</button>
          </div>
        </Sheet>
      )}

      {/* Swipe up: message now */}
      {messageFor && (
        <Sheet label={`Message ${messageFor.full_name}`} onClose={() => setMessageFor(null)}>
          <form onSubmit={sendMessage} className="space-y-4">
            <h2 className="text-xl font-semibold">Message {messageFor.full_name}</h2>
            <div>
              <label htmlFor="msg" className="label">Your message</label>
              <textarea id="msg" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={4} className="input" placeholder={`Hi, are you free for ${pet?.name ?? 'my pet'} ${slot === 'asap' ? 'right now' : `on ${niceDate(date)}`}?`} autoFocus />
            </div>
            <button disabled={busy || message.trim().length < 2} className="btn-primary w-full disabled:opacity-50"><Send className="h-4 w-4" aria-hidden />{busy ? 'Sending…' : 'Send message'}</button>
          </form>
        </Sheet>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8">
        {toast && <p className="pointer-events-auto max-w-sm rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-lg">{toast}</p>}
      </div>
    </div>
  );
}

function RoundButton({ label, onClick, size, tone, grow = 0, disabled = false, children }: { label: string; onClick: () => void; size: string; tone: string; grow?: number; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button" onClick={onClick} aria-label={label} title={label} disabled={disabled}
      style={{ transform: `scale(${1 + grow * 0.18})` }}
      className={`grid place-items-center rounded-full bg-white shadow-[0_8px_22px_-10px_rgba(29,25,21,.55)] ring-1 ring-black/5 transition-[transform,opacity] duration-150 hover:scale-110 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 ${size} ${tone}`}
    >
      {children}
    </button>
  );
}

function Sheet({ label, onClose, children }: { label: string; onClose?: () => void; children: React.ReactNode }) {
  useEffect(() => {
    if (!onClose) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-ink/40 motion-safe:animate-[fade_.2s_ease]" onClick={onClose} />
      <div className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-[1.75rem] bg-white p-6 pb-8 shadow-xl motion-safe:animate-[sheet_.25s_cubic-bezier(.2,.8,.2,1)] sm:rounded-[1.75rem]">
        <span className="mx-auto mb-4 block h-1.5 w-10 rounded-full bg-line sm:hidden" aria-hidden />
        <WalkingPaws className="pointer-events-none absolute right-14 top-4 w-28" tone="text-brand/15" n={4} />
        {onClose && <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-sunken" aria-label="Close"><X className="h-4 w-4" aria-hidden /></button>}
        {children}
      </div>
    </div>
  );
}

const STEPS: Array<{ title: string; text: string; anim: string; icon: typeof Heart; tone: string }> = [
  { title: 'Swipe right to select', text: 'This sends your request. Nothing is booked until the partner confirms they are free and tells you the charges.', anim: 'demo-right', icon: Heart, tone: 'text-aasra' },
  { title: 'Swipe left to skip', text: 'The partner is hidden for now. You can bring skipped partners back at the end.', anim: 'demo-left', icon: X, tone: 'text-brand' },
  { title: 'Swipe up to message', text: 'Ask a question right away, before you decide.', anim: 'demo-up', icon: Send, tone: 'text-sit' },
  { title: 'Tap to see more', text: 'Tap the left or right edge of a card to flip through their photos, or the middle to see their full profile. The buttons under the cards do the same as swiping.', anim: 'demo-tap', icon: Hand, tone: 'text-ink' },
];

function Intro({ step, setStep, onDone, service }: { step: number; setStep: (n: number) => void; onDone: () => void; service: SwipeService }) {
  const s = STEPS[step]!;
  const last = step === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 sm:items-center" role="dialog" aria-modal="true" aria-label="How swiping works">
      <div className="w-full max-w-md rounded-t-[1.75rem] bg-white p-6 pb-8 sm:rounded-[1.75rem]">
        <p className="text-sm font-semibold text-brand">How it works · {step + 1} of {STEPS.length}</p>
        <div className={`relative mx-auto mt-4 grid h-44 place-items-center overflow-hidden rounded-2xl ${service.soft}`}>
          <div key={s.anim} className="demo-card grid h-32 w-24 place-items-center rounded-2xl bg-white shadow-md" style={{ animation: `${s.anim} 1.8s ease-in-out infinite` }}>
            <s.icon className={`h-8 w-8 ${s.tone}`} aria-hidden />
          </div>
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">{s.title}</h2>
        <p className="mt-2 text-muted">{s.text}</p>
        <div className="mt-5 flex items-center gap-1.5" aria-hidden>
          {STEPS.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-brand' : 'w-1.5 bg-line'}`} />)}
        </div>
        <div className="mt-6 flex gap-2">
          {!last && <button type="button" onClick={onDone} className="btn-outline flex-1">Skip guide</button>}
          <button type="button" onClick={() => (last ? onDone() : setStep(step + 1))} className="btn-primary flex-1">{last ? 'Show me partners' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
