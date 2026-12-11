'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Check, MessageCircle, CalendarDays, MapPin, PawPrint, Tag, Clock, Briefcase } from 'lucide-react';
import { acceptJob, passJob } from '@/app/actions/match';
import { SampleScene, WagTail, PetPair } from '@/components/art';
import { SERVICE_LABEL, SERVICE_TONE, whenText, dayCount, petAge, type JobCard } from '@/lib/jobs';

type Dir = 'left' | 'right' | 'up';
const THRESHOLD = 110;
const UNDO_MS = 5000;

export default function JobsDeck({ jobs, demo, rate }: { jobs: JobCard[]; demo: boolean; rate: number | null }) {
  const router = useRouter();
  const [gone, setGone] = useState<string[]>([]);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [leaving, setLeaving] = useState<Dir | null>(null);
  const [details, setDetails] = useState<JobCard | null>(null);
  const [taking, setTaking] = useState<JobCard | null>(null);
  const [price, setPrice] = useState('');
  const [time, setTime] = useState('');
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const passTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const queue = jobs.filter((j) => !gone.includes(j.id));
  const top = queue[0];

  const say = useCallback((text: string, undo?: () => void, ms = 4200) => {
    setToast({ text, undo });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }, []);

  useEffect(() => () => { if (passTimer.current) clearTimeout(passTimer.current); }, []);

  const openTake = useCallback((job: JobCard) => {
    setErr('');
    setPrice(rate ? String(rate * (job.service === 'vet' ? 1 : dayCount(job))) : '');
    setTime('');
    setReply('');
    setTaking(job);
  }, [rate]);

  const pass = useCallback((job: JobCard) => {
    setGone((g) => [...g, job.id]);
    if (demo || job.sample) { say('Sample only: in the app this tells the pet parent you are not free. Nothing was sent.'); return; }
    // Give a few seconds to undo before the pet parent is told.
    if (passTimer.current) clearTimeout(passTimer.current);
    let undone = false;
    const undo = () => { undone = true; if (passTimer.current) clearTimeout(passTimer.current); setGone((g) => g.filter((id) => id !== job.id)); setToast(null); };
    say(`Passed on ${job.pet_name ?? 'this job'}.`, undo, UNDO_MS);
    passTimer.current = setTimeout(async () => {
      if (undone) return;
      const res = await passJob(job.id);
      if (!res.ok) { setGone((g) => g.filter((id) => id !== job.id)); say(res.error ?? 'That did not go through. Please try again.'); }
      else router.refresh();
    }, UNDO_MS);
  }, [demo, say, router]);

  const act = useCallback((dir: Dir, job: JobCard) => {
    if (dir === 'up') { setDetails(job); return; }
    if (dir === 'left') { pass(job); return; }
    openTake(job);
  }, [pass, openTake]);

  const fling = useCallback((dir: Dir) => {
    if (!top || leaving) return;
    if (dir !== 'left') { setDrag({ x: 0, y: 0, active: false }); act(dir, top); return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLeaving(dir);
    const job = top;
    setTimeout(() => { setLeaving(null); setDrag({ x: 0, y: 0, active: false }); act(dir, job); }, reduce ? 0 : 220);
  }, [top, leaving, act]);

  useEffect(() => {
    if (details || taking) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); fling('right'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); fling('left'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); fling('up'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [details, taking, fling]);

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
    const x = e.clientX - start.current.x, y = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(x) < 6 && Math.abs(y) < 6) { setDrag({ x: 0, y: 0, active: false }); if (top) setDetails(top); return; }
    if (y < -THRESHOLD && Math.abs(y) > Math.abs(x)) return fling('up');
    if (x > THRESHOLD) return fling('right');
    if (x < -THRESHOLD) return fling('left');
    setDrag({ x: 0, y: 0, active: false });
  };

  const submitTake = async (e: React.FormEvent) => {
    e.preventDefault();
    const job = taking;
    if (!job) return;
    const n = Number(price);
    if (!Number.isFinite(n) || n < 50) { setErr('Enter your charge in rupees, at least ₹50'); return; }
    if (demo || job.sample) {
      setTaking(null); setGone((g) => [...g, job.id]);
      say(`Sample only: in the app this sends ₹${Math.round(n)} to the pet parent and opens your chat. Nothing was sent.`);
      return;
    }
    setBusy(true);
    const res = await acceptJob({ id: job.id, price: n, time, reply });
    setBusy(false);
    if (!res.ok) { setErr(res.error ?? 'That did not go through. Please try again.'); return; }
    setTaking(null);
    setGone((g) => [...g, job.id]);
    router.push(`/chat/${job.id}`);
  };

  const out = leaving === 'left' ? 'translate(-140%, -4%) rotate(-18deg)' : '';
  const live = `translate(${drag.x}px, ${Math.min(drag.y, 40)}px) rotate(${drag.x / 18}deg)`;
  const hint = (v: number) => Math.max(0, Math.min(1, v / THRESHOLD));

  return (
    <div>
      <div className="relative mx-auto h-[min(66dvh,36rem)] max-w-sm select-none">
        <WagTail className="absolute -left-7 bottom-10 z-0 h-20 w-auto -scale-x-100" />
        {queue.length === 0 ? (
          <div className="relative z-10 grid h-full place-items-center rounded-[1.75rem] bg-white p-8 text-center shadow-[0_18px_40px_-20px_rgba(29,25,21,.4)] ring-1 ring-black/5">
            <div>
              <PetPair className="mx-auto" />
              <p className="mt-4 text-lg font-semibold">No new jobs right now</p>
              <p className="mt-1 text-sm text-muted">When a pet parent near you swipes right on you, the job shows up here and you get an alert.</p>
            </div>
          </div>
        ) : (
          queue.slice(0, 3).reverse().map((job) => {
            const isTop = job.id === top?.id;
            const tone = SERVICE_TONE[job.service] ?? SERVICE_TONE.dog_walker!;
            const behind = queue.indexOf(job);
            const style: React.CSSProperties = isTop
              ? { transform: leaving ? out : live, transition: drag.active ? 'none' : 'transform 220ms cubic-bezier(.2,.8,.2,1)', touchAction: 'none', zIndex: 3 }
              : { transform: `translateY(${behind * 10}px) scale(${1 - behind * 0.04})`, zIndex: 3 - behind };
            return (
              <article key={job.id} aria-hidden={!isTop} style={style}
                onPointerDown={isTop ? onDown : undefined} onPointerMove={isTop ? onMove : undefined} onPointerUp={isTop ? onUp : undefined} onPointerCancel={isTop ? () => { start.current = null; setDrag({ x: 0, y: 0, active: false }); } : undefined}
                className={`absolute inset-0 cursor-grab overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_22px_44px_-20px_rgba(29,25,21,.6)] active:cursor-grabbing ${isTop ? '' : 'pointer-events-none'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {job.pet_photo ? <img src={job.pet_photo} alt={`Photo of ${job.pet_name ?? 'the pet'}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                  : <SampleScene i={job.pet_species === 'cat' ? 1 : Number(job.id.slice(-1)) === 2 ? 2 : 0} />}
                <span className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${tone.chip}`}>{SERVICE_LABEL[job.service] ?? job.service}</span>
                {job.sample && <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-muted">Sample</span>}
                {isTop && (
                  <>
                    <span style={{ opacity: hint(drag.x) }} className="absolute left-5 top-16 z-20 inline-flex -rotate-[16deg] items-center gap-1.5 rounded-xl border-[5px] border-[#2BD07B] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#2BD07B]"><PawPrint className="h-7 w-7" strokeWidth={2.5} aria-hidden />Take</span>
                    <span style={{ opacity: hint(-drag.x) }} className="absolute right-5 top-16 z-20 rotate-[16deg] rounded-xl border-[5px] border-[#FF4F5E] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#FF4F5E]">Pass</span>
                    <span style={{ opacity: hint(-drag.y) }} className="absolute inset-x-0 bottom-52 z-20 mx-auto w-max -rotate-3 rounded-xl border-[5px] border-[#3BA4FF] px-3 py-1 font-display text-3xl font-extrabold uppercase tracking-wider text-[#3BA4FF]">Details</span>
                  </>
                )}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 z-10 space-y-2.5 p-5 text-white">
                  <div>
                    <h2 className="font-display text-[1.75rem] font-extrabold leading-tight first-letter:uppercase">{job.pet_name ?? 'A pet'}</h2>
                    <p className="text-sm text-white/85">{[job.pet_species ? job.pet_species[0]!.toUpperCase() + job.pet_species.slice(1) : '', petAge(job.pet_dob)].filter(Boolean).join(', ')}</p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                    <div>
                      <p className="font-semibold">{whenText(job) || 'Date to be agreed'}</p>
                      {job.service !== 'vet' && job.end_date && job.end_date !== job.preferred_date && <p className="text-sm text-white/80">{dayCount(job)} days</p>}
                    </div>
                  </div>
                  <ul className="space-y-1 text-sm text-white/90">
                    <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" aria-hidden />{job.parent_name}{job.parent_area ? `, ${job.parent_area}` : ''}</li>
                    {job.pet_marks && <li className="flex items-start gap-2"><Tag className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span className="line-clamp-1">{job.pet_marks}</span></li>}
                  </ul>
                  {job.note && <p className="line-clamp-2 text-sm italic text-white/90">“{job.note}”</p>}
                </div>
              </article>
            );
          })
        )}
      </div>

      {top && (
        <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-5">
          <button type="button" onClick={() => fling('left')} aria-label={`Pass on ${top.pet_name ?? 'this job'}`} title="Pass" style={{ transform: `scale(${1 + hint(-drag.x) * 0.18})` }} className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#FF4F5E] shadow-[0_8px_22px_-10px_rgba(29,25,21,.55)] ring-1 ring-black/5 transition-transform duration-150 hover:scale-110 active:scale-95"><X className="h-8 w-8" strokeWidth={3} aria-hidden /></button>
          <button type="button" onClick={() => fling('up')} aria-label="Job details and chat" title="Details" style={{ transform: `scale(${1 + hint(-drag.y) * 0.18})` }} className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#3BA4FF] shadow-[0_8px_22px_-10px_rgba(29,25,21,.55)] ring-1 ring-black/5 transition-transform duration-150 hover:scale-110 active:scale-95"><MessageCircle className="h-5 w-5" strokeWidth={2.5} aria-hidden /></button>
          <button type="button" onClick={() => fling('right')} aria-label={`Take the job for ${top.pet_name ?? 'this pet'}`} title="Take" style={{ transform: `scale(${1 + hint(drag.x) * 0.18})` }} className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#2BD07B] shadow-[0_8px_22px_-10px_rgba(29,25,21,.55)] ring-1 ring-black/5 transition-transform duration-150 hover:scale-110 active:scale-95"><Check className="h-8 w-8" strokeWidth={3} aria-hidden /></button>
        </div>
      )}
      {top && <p className="mt-3 text-center text-xs text-muted">Swipe right to take it, left to pass, up for details and chat.</p>}

      {/* Job details */}
      {details && (
        <Sheet label="Job details" onClose={() => setDetails(null)}>
          <p className={`text-sm font-semibold ${(SERVICE_TONE[details.service] ?? SERVICE_TONE.dog_walker!).ink}`}>{SERVICE_LABEL[details.service]}</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight first-letter:uppercase">{details.pet_name ?? 'A pet'}</h2>
          <dl className="mt-4 grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-muted">When</dt><dd className="font-medium">{whenText(details) || 'To be agreed'}</dd>
            <dt className="text-muted">Where</dt><dd>{details.parent_area ?? 'Shared after booking'}</dd>
            <dt className="text-muted">Pet</dt><dd>{[details.pet_species, petAge(details.pet_dob)].filter(Boolean).join(', ') || 'Not given'}</dd>
            {details.pet_marks && <><dt className="text-muted">Mark</dt><dd>{details.pet_marks}</dd></>}
            <dt className="text-muted">Parent</dt><dd>{details.parent_name}</dd>
          </dl>
          {details.note && <p className="mt-4 rounded-xl bg-sunken px-3 py-2 text-sm">“{details.note}”</p>}
          <p className="mt-4 text-xs text-muted">The parent’s phone number and address are shared once they book.</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {details.sample || demo
              ? <button type="button" onClick={() => { setDetails(null); say('Sample only: in the app this opens your chat with the pet parent.'); }} className="btn-outline"><MessageCircle className="h-4 w-4" aria-hidden />Chat</button>
              : <Link href={`/chat/${details.id}`} className="btn-outline"><MessageCircle className="h-4 w-4" aria-hidden />Chat</Link>}
            <button type="button" onClick={() => { const j = details; setDetails(null); openTake(j); }} className="btn-primary"><Check className="h-4 w-4" aria-hidden />Take job</button>
          </div>
        </Sheet>
      )}

      {/* Take the job: charge and time */}
      {taking && (
        <Sheet label="Take this job" onClose={() => setTaking(null)}>
          <form onSubmit={submitTake} className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-aasra">Take this job</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">{taking.pet_name ?? 'A pet'} · {whenText(taking) || 'date to agree'}</h2>
            </div>
            <div>
              <label htmlFor="price" className="label">Your total charge (₹)</label>
              <input id="price" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" className="input text-lg font-semibold" placeholder="500" autoFocus />
              {rate && taking.service !== 'vet' && dayCount(taking) > 1 && <p className="mt-1 text-xs text-muted">Filled in as your ₹{rate} rate × {dayCount(taking)} days. Change it if you like.</p>}
            </div>
            <div>
              <label htmlFor="time" className="label">Time you can come (optional)</label>
              <div className="relative">
                <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                <input id="time" value={time} onChange={(e) => setTime(e.target.value)} maxLength={80} className="input pl-9" placeholder="8 to 9 am each day" />
              </div>
            </div>
            <div>
              <label htmlFor="reply" className="label">First message (optional)</label>
              <input id="reply" value={reply} onChange={(e) => setReply(e.target.value)} maxLength={500} className="input" placeholder={`Happy to look after ${taking.pet_name ?? 'your pet'}!`} />
            </div>
            {err && <p className="text-sm font-medium text-brand" role="alert">{err}</p>}
            <button disabled={busy} className="btn-primary btn-lg w-full">{busy ? 'Sending…' : 'Send and open chat'}</button>
            <p className="text-center text-xs text-muted">The pet parent books only after they see your charge.</p>
          </form>
        </Sheet>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8">
        {toast && (
          <p className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-lg">
            <span>{toast.text}</span>
            {toast.undo && <button type="button" onClick={toast.undo} className="shrink-0 font-semibold text-walk-soft underline underline-offset-2">Undo</button>}
          </p>
        )}
      </div>
    </div>
  );
}

function Sheet({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-ink/40" style={{ animation: 'fade 200ms ease-out' }} onClick={onClose} />
      <div className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-[1.75rem] bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-[1.75rem]" style={{ animation: 'sheet 260ms cubic-bezier(.2,.8,.2,1)' }}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full hover:bg-sunken"><X className="h-5 w-5" aria-hidden /></button>
        {children}
      </div>
    </div>
  );
}
