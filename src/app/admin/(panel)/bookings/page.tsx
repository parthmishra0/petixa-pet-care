import Link from 'next/link';
import { requireRole, inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { assignHandler } from '@/app/actions/handler';
import { setBookingStatus, setPaymentStatus } from '@/app/actions/admin';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';

export const metadata = { title: 'Bookings and payments' };

const STATUSES = ['pending', 'confirmed', 'handler_assigned', 'in_progress', 'completed', 'cancelled'];

export default async function AdminBookings({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/bookings');
  let q = supabase
    .from('bookings')
    .select('*, services(title), pets(name), parent:profiles!bookings_parent_id_fkey(full_name, phone), partner:profiles!bookings_handler_id_fkey(full_name), payments(id, method, status, transaction_ref, amount_inr)')
    .order('scheduled_at', { ascending: false })
    .limit(150);
  if (sp.status && STATUSES.includes(sp.status)) q = q.eq('status', sp.status);
  const [{ data: bookings }, { data: partners }] = await Promise.all([
    q,
    supabase.from('profiles').select('id, full_name, city').eq('role', 'handler').eq('is_verified', true).order('full_name'),
  ]);
  const back = `/admin/bookings${sp.status ? `?status=${sp.status}` : ''}`;

  return (
    <div className="container-page py-10">
      <PageHeader title="Bookings and payments" subtitle="Assign partners, move bookings along, and confirm UPI and cash payments." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-5 flex flex-wrap gap-2">
        <Link href="/admin/bookings" className={`btn-sm ${!sp.status ? 'btn-primary' : 'btn-outline'}`}>All</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin/bookings?status=${s}`} className={`btn-sm ${sp.status === s ? 'btn-primary' : 'btn-outline'}`}>{label(s)}</Link>
        ))}
      </div>
      <div className="space-y-4">
        {!bookings?.length && <div className="card p-8 text-center text-gray-600">No bookings in this view.</div>}
        {(bookings ?? []).map((b: Row) => {
          const pending = (b.payments ?? []).filter((p: Row) => p.status === 'pending');
          const paid = (b.payments ?? []).some((p: Row) => p.status === 'paid');
          return (
            <article key={b.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link href={`/bookings/${b.id}`} className="font-mono text-sm font-semibold text-brand hover:underline">{b.booking_code}</Link>
                  <p className="text-lg font-semibold">{b.services?.title} <span className="text-base font-normal text-gray-500">· {b.pets?.name}</span></p>
                  <p className="text-sm text-gray-600">{fmtDateTime(b.scheduled_at)} · {b.city} · {inr(b.total_amount_inr)}</p>
                  <p className="text-sm text-gray-600">Parent: {b.parent?.full_name} {b.parent?.phone && `· ${b.parent.phone}`}</p>
                </div>
                <div className="flex items-center gap-2"><StatusBadge status={paid ? 'paid' : 'pending'} /><StatusBadge status={b.status} /></div>
              </div>

              <div className="mt-4 grid gap-4 border-t border-line pt-4 md:grid-cols-3">
                <form action={assignHandler} className="space-y-2">
                  <input type="hidden" name="booking_id" value={b.id} />
                  <input type="hidden" name="back" value={back} />
                  <label className="label" htmlFor={`h-${b.id}`}>Partner {b.partner?.full_name && <span className="font-normal text-gray-500">(now: {b.partner.full_name})</span>}</label>
                  <div className="flex gap-2">
                    <select id={`h-${b.id}`} name="handler_id" defaultValue={b.handler_id ?? ''} required className="input py-2">
                      <option value="" disabled>Choose…</option>
                      {(partners ?? []).filter((h: Row) => h.city === b.city).map((h: Row) => <option key={h.id} value={h.id}>{h.full_name}</option>)}
                    </select>
                    <button className="btn-primary btn-sm">Assign</button>
                  </div>
                </form>
                <form action={setBookingStatus} className="space-y-2">
                  <input type="hidden" name="booking_id" value={b.id} />
                  <input type="hidden" name="back" value={back} />
                  <label className="label" htmlFor={`s-${b.id}`}>Status</label>
                  <div className="flex gap-2">
                    <select id={`s-${b.id}`} name="status" defaultValue={b.status} className="input py-2">
                      {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                    </select>
                    <button className="btn-outline btn-sm">Save</button>
                  </div>
                </form>
                <div className="space-y-2">
                  <p className="label">Payments</p>
                  {!(b.payments ?? []).length && <p className="text-sm text-gray-500">No payment started.</p>}
                  {(b.payments ?? []).map((p: Row) => (
                    <div key={p.id} className="flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-sm">
                      <span>{label(p.method)} · {inr(p.amount_inr)}{p.transaction_ref ? <span className="block font-mono text-xs text-gray-500">{p.transaction_ref}</span> : null}</span>
                      {p.status === 'pending' ? (
                        <form action={setPaymentStatus}>
                          <input type="hidden" name="payment_id" value={p.id} />
                          <input type="hidden" name="status" value="paid" />
                          <input type="hidden" name="back" value={back} />
                          <button className="btn-primary btn-sm">Confirm paid</button>
                        </form>
                      ) : p.status === 'paid' ? (
                        <form action={setPaymentStatus} className="flex items-center gap-2">
                          <StatusBadge status="paid" />
                          <input type="hidden" name="payment_id" value={p.id} />
                          <input type="hidden" name="status" value="refunded" />
                          <input type="hidden" name="back" value={back} />
                          <button className="text-xs font-semibold text-gray-500 underline">Refund</button>
                        </form>
                      ) : (
                        <StatusBadge status={p.status} />
                      )}
                    </div>
                  ))}
                  {pending.length === 0 && paid && <span className="sr-only">Paid</span>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
