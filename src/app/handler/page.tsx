import Link from 'next/link';
import { BadgeCheck, Wallet, CalendarClock, CheckCheck, AlertCircle } from 'lucide-react';
import { requireRole, inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { assignHandler } from '@/app/actions/handler';
import { Empty, Flash, PageHeader, Stat, StatusBadge } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';

export const metadata = { title: 'Handler workspace' };

export default async function HandlerHome({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireRole(['handler', 'city_host', 'admin'], '/handler');
  const isHost = profile.role === 'city_host' || profile.role === 'admin';

  const [{ data: mine }, { data: payouts }] = await Promise.all([
    supabase.from('bookings').select('*, services(title, category), pets(name, breed)').eq('handler_id', user.id).order('scheduled_at'),
    supabase.from('handler_payouts').select('*, bookings(booking_code, scheduled_at, services(title))').eq('handler_id', user.id).order('created_at', { ascending: false }),
  ]);

  const active = (mine ?? []).filter((b: Row) => ['handler_assigned', 'in_progress'].includes(b.status));
  const done = (mine ?? []).filter((b: Row) => b.status === 'completed').reverse();
  const pendingPay = (payouts ?? []).filter((p: Row) => p.status === 'pending').reduce((s: number, p: Row) => s + p.amount_inr, 0);
  const paidPay = (payouts ?? []).filter((p: Row) => p.status === 'paid').reduce((s: number, p: Row) => s + p.amount_inr, 0);

  let cityQueue: Row[] = [];
  let handlers: Row[] = [];
  if (isHost) {
    let q = supabase.from('bookings').select('*, services(title), pets(name)').in('status', ['pending', 'confirmed', 'handler_assigned']).order('scheduled_at').limit(50);
    let h = supabase.from('profiles').select('id, full_name, city').eq('role', 'handler').eq('is_verified', true);
    if (profile.role === 'city_host') {
      q = q.eq('city', profile.city);
      h = h.eq('city', profile.city);
    }
    const [{ data: qd }, { data: hd }] = await Promise.all([q, h]);
    cityQueue = qd ?? [];
    handlers = hd ?? [];
  }

  return (
    <div className="container-page py-10">
      <LiveRefresh userId={user.id} />
      <PageHeader
        title={profile.role === 'city_host' ? `City host · ${profile.city}` : 'Handler workspace'}
        subtitle={`Welcome, ${(profile.full_name || '').split(' ')[0]}. Your sessions, notes and earnings.`}
      />
      <Flash error={sp.error} message={sp.message} />

      {!profile.is_verified && profile.role === 'handler' && (
        <div className="mb-6 flex items-start gap-3 rounded-[var(--r-input)] border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>Your profile is waiting for verification by the Petixa team. You will start receiving bookings once it is approved.</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Active and upcoming" value={active.length} />
        <Stat title="Sessions completed" value={done.length} />
        <Stat title="Payout pending" value={inr(pendingPay)} />
        <Stat title="Paid out so far" value={inr(paidPay)} />
      </div>

      <h2 className="mb-3 mt-10 flex items-center gap-2 text-lg font-semibold"><CalendarClock className="h-5 w-5 text-brand" />My sessions</h2>
      {!active.length ? (
        <Empty title="No sessions assigned" hint="New bookings from your city show up here as soon as they are assigned to you." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {active.map((b: Row) => (
            <Link key={b.id} href={`/handler/${b.id}`} className="card p-5 transition hover:border-brand">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-gray-500">{b.booking_code}</p>
                  <p className="text-lg font-semibold">{b.services?.title}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
              <p className="mt-2 text-sm text-gray-700">{b.pets?.name} {b.pets?.breed ? `(${b.pets.breed})` : ''}</p>
              <p className="text-sm text-gray-600">{fmtDateTime(b.scheduled_at)}</p>
              <p className="mt-1 line-clamp-1 text-sm text-gray-500">{b.address}</p>
            </Link>
          ))}
        </div>
      )}

      {isHost && (
        <>
          <h2 className="mb-3 mt-10 flex items-center gap-2 text-lg font-semibold"><BadgeCheck className="h-5 w-5 text-brand" />City operations: bookings to assign</h2>
          {!cityQueue.length ? (
            <Empty title="Nothing waiting" hint="Every open booking in your city has a handler." />
          ) : (
            <div className="card overflow-x-auto">
              <table className="w-full min-w-[720px]">
                <thead className="border-b border-line bg-surface"><tr><th className="th">Booking</th><th className="th">Service</th><th className="th">When</th><th className="th">Status</th><th className="th">Assign handler</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {cityQueue.map((b: Row) => (
                    <tr key={b.id}>
                      <td className="td font-mono text-xs">{b.booking_code}<br /><span className="font-sans text-gray-500">{b.city}</span></td>
                      <td className="td">{b.services?.title}<br /><span className="text-gray-500">{b.pets?.name}</span></td>
                      <td className="td whitespace-nowrap">{fmtDateTime(b.scheduled_at)}</td>
                      <td className="td"><StatusBadge status={b.status} /></td>
                      <td className="td">
                        <form action={assignHandler} className="flex gap-2">
                          <input type="hidden" name="booking_id" value={b.id} />
                          <input type="hidden" name="back" value="/handler" />
                          <select name="handler_id" required defaultValue={b.handler_id ?? ''} className="input py-1.5">
                            <option value="" disabled>Choose…</option>
                            {handlers.filter((h: Row) => h.city === b.city).map((h: Row) => <option key={h.id} value={h.id}>{h.full_name}</option>)}
                          </select>
                          <button className="btn-primary btn-sm">Assign</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <h2 className="mb-3 mt-10 flex items-center gap-2 text-lg font-semibold"><Wallet className="h-5 w-5 text-brand" />Payouts</h2>
      {!payouts?.length ? (
        <Empty title="No payouts yet" hint="A payout is created automatically when you complete a session." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[520px]">
            <thead className="border-b border-line bg-surface"><tr><th className="th">Booking</th><th className="th">Service</th><th className="th">Amount</th><th className="th">Status</th></tr></thead>
            <tbody className="divide-y divide-line">
              {payouts.map((p: Row) => (
                <tr key={p.id}>
                  <td className="td font-mono text-xs">{p.bookings?.booking_code}</td>
                  <td className="td">{p.bookings?.services?.title}</td>
                  <td className="td font-semibold">{inr(p.amount_inr)}</td>
                  <td className="td"><span className={`badge ${p.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{label(p.status)}{p.paid_at ? ` · ${fmtDateTime(p.paid_at)}` : ''}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!!done.length && (
        <>
          <h2 className="mb-3 mt-10 flex items-center gap-2 text-lg font-semibold"><CheckCheck className="h-5 w-5 text-brand" />Completed sessions</h2>
          <div className="card divide-y divide-line">
            {done.slice(0, 10).map((b: Row) => (
              <Link key={b.id} href={`/handler/${b.id}`} className="flex items-center justify-between p-4 hover:bg-surface">
                <span><span className="font-semibold">{b.services?.title}</span> <span className="text-sm text-gray-500">· {b.pets?.name} · {fmtDateTime(b.scheduled_at)}</span></span>
                <StatusBadge status="completed" />
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
