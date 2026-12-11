import Link from 'next/link';
import { Inbox, Clock, CheckCircle2, XCircle, PawPrint, Send } from 'lucide-react';
import { requireUser, type Row } from '@/lib/utils';
import { Flash } from '@/components/ui';
import { decideRequest, respondToRequest } from '@/app/actions/match';
import { TILES } from '@/lib/swipe';

export const metadata = { title: 'My requests' };
export const dynamic = 'force-dynamic';

const SERVICE: Record<string, string> = { pet_sitter: 'Pet sitting', dog_walker: 'Dog walking', vet: 'On-call vet' };
const SLOT: Record<string, string> = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', asap: 'Right now' };
const when = (r: Row) => [r.preferred_date ? new Date(`${r.preferred_date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : '', SLOT[r.time_slot] ?? ''].filter(Boolean).join(' · ');

const STATE: Record<string, { text: string; cls: string; Icon: typeof Clock }> = {
  sent: { text: 'Waiting for the partner', cls: 'bg-sunken text-muted', Icon: Clock },
  accepted: { text: 'Partner confirmed: ready to book', cls: 'bg-aasra-soft text-aasra', Icon: CheckCircle2 },
  declined: { text: 'Partner is not available', cls: 'bg-brand-soft text-brand-dark', Icon: XCircle },
  booked: { text: 'Booked', cls: 'bg-sit-soft text-sit', Icon: CheckCircle2 },
  cancelled: { text: 'Cancelled', cls: 'bg-sunken text-muted', Icon: XCircle },
};

function Pill({ status }: { status: string }) {
  const s = STATE[status] ?? STATE.sent!;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.cls}`}><s.Icon className="h-3.5 w-3.5" aria-hidden />{s.text}</span>;
}

export default async function RequestsPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await requireUser('/requests');
  const [{ data: mine }, { data: incoming }, { data: provider }] = await Promise.all([
    supabase.rpc('my_match_requests'),
    supabase.rpc('incoming_match_requests'),
    supabase.from('providers').select('id').eq('user_id', user.id).maybeSingle(),
  ]);
  const my = (mine ?? []) as Row[];
  const inc = (incoming ?? []) as Row[];

  return (
    <div className="container-page max-w-2xl py-8">
      <h1 className="text-3xl font-semibold tracking-tight">My requests</h1>
      <p className="mt-1 text-muted">Partners confirm their time and charges first. You book only after that.</p>
      <div className="mt-4"><Flash error={sp.error} message={sp.message} /></div>

      {provider && (
        <section id="incoming" className="mt-8">
          <h2 className="text-lg font-semibold">Requests for you</h2>
          {inc.length === 0 && <p className="mt-2 text-sm text-muted">No requests yet. Pet parents who select you will show up here.</p>}
          <ul className="mt-3 space-y-3">
            {inc.map((r) => (
              <li key={r.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-sunken">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {r.pet_photo ? <img src={r.pet_photo} alt={`Photo of ${r.pet_name}`} className="h-full w-full object-cover" /> : <PawPrint className="h-6 w-6 text-muted" aria-hidden />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{r.pet_name ?? 'A pet'} · {SERVICE[r.service] ?? r.service}</p>
                      <Pill status={r.status} />
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{r.parent_name}{r.parent_area ? `, ${r.parent_area}` : ''}{when(r) ? ` · ${when(r)}` : ''}</p>
                    {r.pet_marks && <p className="mt-1 text-sm"><span className="text-muted">Mark:</span> {r.pet_marks}</p>}
                    {r.note && <p className="mt-2 rounded-xl bg-sunken px-3 py-2 text-sm">{r.kind === 'message' && <Send className="mr-1.5 inline h-3.5 w-3.5 text-sit" aria-hidden />}{r.note}</p>}
                    {r.status === 'booked' && r.parent_phone && <p className="mt-2 text-sm font-medium">Booked at ₹{r.quoted_price_inr}. Call {r.parent_name} on {r.parent_phone}.</p>}
                  </div>
                </div>
                {r.status === 'sent' && (
                  <form action={respondToRequest} className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                    <input type="hidden" name="id" value={r.id} />
                    <div>
                      <label htmlFor={`price-${r.id}`} className="label">Your charge (₹)</label>
                      <input id={`price-${r.id}`} name="price" type="number" min={50} max={100000} inputMode="numeric" className="input" placeholder="500" />
                    </div>
                    <div>
                      <label htmlFor={`time-${r.id}`} className="label">Time you can come</label>
                      <input id={`time-${r.id}`} name="time" maxLength={80} className="input" placeholder="Sat 9 to 10 am" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`reply-${r.id}`} className="label">Note (optional)</label>
                      <input id={`reply-${r.id}`} name="reply" maxLength={500} className="input" placeholder="Happy to meet Bruno first" />
                    </div>
                    <div className="flex gap-2 sm:col-span-2">
                      <button name="decision" value="accept" className="btn-primary flex-1">Confirm time and charge</button>
                      <button name="decision" value="decline" formNoValidate className="btn-outline">I can’t</button>
                    </div>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-8">
        {provider && <h2 className="text-lg font-semibold">Your requests</h2>}
        {my.length === 0 ? (
          <div className="mt-3 rounded-[1.75rem] bg-white p-8 text-center shadow-sm">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand"><Inbox className="h-6 w-6" aria-hidden /></span>
            <p className="mt-4 font-semibold">No requests yet</p>
            <p className="mt-1 text-sm text-muted">Pick a service and swipe right on a partner you like.</p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {TILES.filter((t) => t.key !== 'aasra-ghar').map((t) => <Link key={t.key} href={t.href} className={`press rounded-2xl px-3 py-3 text-sm font-semibold ${t.tile}`}>{t.title}</Link>)}
            </div>
          </div>
        ) : (
          <ul className="mt-3 space-y-3">
            {my.map((r) => (
              <li key={r.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-sunken font-semibold">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {r.provider_photo ? <img src={r.provider_photo} alt="" className="h-full w-full object-cover" /> : String(r.provider_name ?? '?').slice(0, 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{r.provider_name}</p>
                      <Pill status={r.status} />
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{SERVICE[r.service] ?? r.service}{r.pet_name ? ` for ${r.pet_name}` : ''}{when(r) ? ` · ${when(r)}` : ''}</p>
                    {r.kind === 'message' && r.note && <p className="mt-2 text-sm"><span className="text-muted">You wrote:</span> {r.note}</p>}
                    {r.provider_reply && <p className="mt-2 rounded-xl bg-sunken px-3 py-2 text-sm"><span className="font-medium">{r.provider_name}:</span> {r.provider_reply}</p>}
                    {(r.status === 'accepted' || r.status === 'booked') && (
                      <p className="mt-2 text-sm"><span className="text-lg font-semibold">₹{r.quoted_price_inr}</span>{r.confirmed_time ? <span className="text-muted"> · {r.confirmed_time}</span> : null}</p>
                    )}
                  </div>
                </div>
                {(r.status === 'accepted' || r.status === 'sent') && (
                  <form action={decideRequest} className="mt-4 flex gap-2 border-t border-line pt-4">
                    <input type="hidden" name="id" value={r.id} />
                    {r.status === 'accepted' && <button name="decision" value="book" className="btn-primary flex-1">Book for ₹{r.quoted_price_inr}</button>}
                    <button name="decision" value="cancel" className="btn-outline">Cancel request</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
