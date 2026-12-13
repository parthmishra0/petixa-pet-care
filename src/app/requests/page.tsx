import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Inbox, Clock, CheckCircle2, XCircle, MessageCircle } from 'lucide-react';
import { requireUser, fmtDateTime, type Row } from '@/lib/utils';
import { Flash } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';
import { decideRequest } from '@/app/actions/match';
import { SWIPE_SERVICES } from '@/lib/swipe';
import { getPartner, whenText, SERVICE_LABEL } from '@/lib/jobs';
import { BOOKINGS_OPEN } from '@/lib/launch';
import { REQUEST_LABEL, REQUEST_STATUS, answerLines, type Answers, type RequestService } from '@/lib/requests';

export const metadata = { title: 'My requests' };
export const dynamic = 'force-dynamic';

const SERVICE = SERVICE_LABEL;
const when = (r: Row) => whenText(r);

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
  const { supabase, user, profile } = await requireUser('/requests');
  // Partners have their own app with a jobs feed.
  if (profile.role !== 'admin' && (await getPartner(supabase, user.id))) redirect('/jobs');
  const [{ data: mine }, { data: asked }] = await Promise.all([
    supabase.rpc('my_match_requests'),
    supabase.from('service_requests').select('id, service, pet_name, answers, notes, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50),
  ]);
  const my = (mine ?? []) as Row[];
  const askedList = (asked ?? []) as Row[];

  return (
    <div className="container-page max-w-2xl py-8">
      <LiveRefresh userId={user.id} />
      <h1 className="text-3xl font-semibold tracking-tight">My requests</h1>
      <p className="mt-1 text-muted">{BOOKINGS_OPEN ? 'Partners get an alert when you swipe right. They confirm their charge, you chat, then you book.' : 'What you asked the Petixa team for. We reach out on WhatsApp or a call to arrange care.'}</p>
      <div className="mt-4"><Flash error={sp.error} message={sp.message} /></div>

      {(!BOOKINGS_OPEN || askedList.length > 0) && (
        <section className="mt-8">
          {askedList.length === 0 ? (
            <div className="rounded-[1.75rem] bg-white p-8 text-center shadow-sm">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand"><Inbox className="h-6 w-6" aria-hidden /></span>
              <p className="mt-4 font-semibold">No requests yet</p>
              <p className="mt-1 text-sm text-muted">Pick a service and tell us what your pet needs.</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {Object.values(SWIPE_SERVICES).map((t) => <Link key={t.key} href={`/find/${t.key}`} className={`press rounded-2xl px-3 py-3 text-sm font-semibold ${t.tile}`}>{t.title}</Link>)}
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {askedList.map((r) => {
                const st = REQUEST_STATUS[r.status] ?? REQUEST_STATUS.new!;
                return (
                  <li key={r.id} className="card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{REQUEST_LABEL[r.service as RequestService] ?? r.service} for {r.pet_name}</p>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${st.cls}`}>{st.text}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">Sent {fmtDateTime(r.created_at)}</p>
                    <dl className="mt-3 space-y-1 text-sm">
                      {answerLines(r.service, (r.answers ?? {}) as Answers).map(([q, a]) => (
                        <div key={q} className="flex gap-2"><dt className="shrink-0 text-muted">{q}</dt><dd className="font-medium">{a}</dd></div>
                      ))}
                    </dl>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {(BOOKINGS_OPEN || my.length > 0) && <section className="mt-8">
        {!BOOKINGS_OPEN && <h2 className="mb-3 text-lg font-semibold">Earlier partner requests</h2>}
        {my.length === 0 ? (
          <div className="mt-3 rounded-[1.75rem] bg-white p-8 text-center shadow-sm">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand"><Inbox className="h-6 w-6" aria-hidden /></span>
            <p className="mt-4 font-semibold">No requests yet</p>
            <p className="mt-1 text-sm text-muted">Pick a service and swipe right on a partner you like.</p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {Object.values(SWIPE_SERVICES).map((t) => <Link key={t.key} href={`/find/${t.key}`} className={`press rounded-2xl px-3 py-3 text-sm font-semibold ${t.tile}`}>{t.title}</Link>)}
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
                {(r.status === 'accepted' || r.status === 'sent' || r.status === 'booked') && (
                  <form action={decideRequest} className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                    <input type="hidden" name="id" value={r.id} />
                    {r.status === 'accepted' && <button name="decision" value="book" className="btn-primary flex-1">Book for ₹{r.quoted_price_inr}</button>}
                    <Link href={`/chat/${r.id}`} className="btn-outline"><MessageCircle className="h-4 w-4" aria-hidden />Chat</Link>
                    {r.status !== 'booked' && <button name="decision" value="cancel" className="btn-ghost">Cancel</button>}
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>}
    </div>
  );
}
