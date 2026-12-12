import Link from 'next/link';
import { Download } from 'lucide-react';
import { requireRole, inr, type Row } from '@/lib/utils';
import { PageHeader, Stat } from '@/components/ui';
import Charts from '@/components/Charts';

export const metadata = { title: 'Admin overview' };

const EXPORTS = ['bookings', 'payments', 'profiles', 'handler_payouts', 'foster_applications', 'aasra_ghar_rescues', 'b2b_campaigns', 'pets', 'services'];

export default async function AdminHome() {
  const { supabase } = await requireRole(['admin'], '/admin');
  const [{ data: bookings }, { data: payments }, { data: people }, { data: apps }, { data: rescues }, { data: b2b }, { data: services }, { count: newRequests }] = await Promise.all([
    supabase.from('bookings').select('id, status, city, created_at, total_amount_inr, service_id'),
    supabase.from('payments').select('id, booking_id, amount_inr, status, paid_at, created_at'),
    supabase.from('profiles').select('id, role, is_verified, wants_handler'),
    supabase.from('foster_applications').select('id, status'),
    supabase.from('aasra_ghar_rescues').select('id, foster_status'),
    supabase.from('b2b_campaigns').select('id, status, budget_inr'),
    supabase.from('services').select('id, category'),
    supabase.from('service_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
  ]);

  const B = (bookings ?? []) as Row[];
  const P = (payments ?? []) as Row[];
  const paid = P.filter((p) => p.status === 'paid');
  const revenue = paid.reduce((s, p) => s + p.amount_inr, 0);
  const bookingById = new Map(B.map((b) => [b.id, b]));
  const catById = new Map((services ?? []).map((s: Row) => [s.id, s.category]));

  const days: Array<{ key: string; name: string; bookings: number; revenue: number }> = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    days.push({
      key: d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }),
      name: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }),
      bookings: 0,
      revenue: 0,
    });
  }
  const dayOf = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  B.forEach((b) => { const d = days.find((x) => x.key === dayOf(b.created_at)); if (d) d.bookings += 1; });
  paid.forEach((p) => { const d = days.find((x) => x.key === dayOf(p.paid_at ?? p.created_at)); if (d) d.revenue += p.amount_inr; });

  const sum = (key: (p: Row) => string | undefined) => {
    const m = new Map<string, number>();
    paid.forEach((p) => { const k = key(p); if (k) m.set(k, (m.get(k) ?? 0) + p.amount_inr); });
    return [...m].map(([name, value]) => ({ name, value }));
  };
  const revenueByCity = sum((p) => bookingById.get(p.booking_id)?.city);
  const revenueByCategory = sum((p) => {
    const c = catById.get(bookingById.get(p.booking_id)?.service_id);
    return c ? c.charAt(0).toUpperCase() + c.slice(1) : undefined;
  });
  const statusMap = new Map<string, number>();
  B.forEach((b) => statusMap.set(b.status, (statusMap.get(b.status) ?? 0) + 1));
  const byStatus = [...statusMap].map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }));

  const pendingPayments = P.filter((p) => p.status === 'pending').length;
  const partners = (people ?? []).filter((p: Row) => p.role === 'handler' && p.is_verified).length;
  const applicants = (people ?? []).filter((p: Row) => p.role === 'pet_parent' && p.wants_handler).length;
  const pipeline = (b2b ?? []).filter((c: Row) => c.status !== 'completed').reduce((s: number, c: Row) => s + (c.budget_inr ?? 0), 0);

  return (
    <div className="container-page py-10">
      <PageHeader title="Control center" subtitle="Live numbers across all neighbourhoods." />
      {(newRequests ?? 0) > 0 && (
        <Link href="/admin/requests?status=new" className="mb-6 flex items-center justify-between gap-3 rounded-[var(--r-input)] bg-brand p-5 text-white">
          <span><span className="block text-xs font-semibold uppercase tracking-wide text-red-100">Waiting for a reply</span><span className="text-lg font-semibold">{newRequests} new service request{newRequests === 1 ? '' : 's'}</span></span>
          <span className="btn bg-white text-brand">Open requests</span>
        </Link>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Revenue collected" value={inr(revenue)} hint={`${paid.length} paid payments`} />
        <Stat title="Total bookings" value={B.length} hint={`${B.filter((b) => ['confirmed', 'handler_assigned', 'in_progress'].includes(b.status)).length} active`} />
        <Stat title="Verified partners" value={partners} hint={applicants ? `${applicants} applicant${applicants > 1 ? 's' : ''} waiting` : 'No applicants waiting'} />
        <Stat title="Payments to confirm" value={pendingPayments} hint="UPI and cash" />
        <Stat title="Foster applications open" value={(apps ?? []).filter((a: Row) => a.status === 'submitted').length} />
        <Stat title="Animals needing foster" value={(rescues ?? []).filter((r: Row) => r.foster_status === 'needs_foster').length} />
        <Stat title="B2B pipeline" value={inr(pipeline)} hint="Leads and active campaigns" />
        <Stat title="Completed sessions" value={B.filter((b) => b.status === 'completed').length} />
      </div>

      <div className="mt-8">
        <Charts daily={days.map(({ name, bookings: bk, revenue: rv }) => ({ name, bookings: bk, revenue: rv }))} revenueByCity={revenueByCity} byStatus={byStatus} revenueByCategory={revenueByCategory} />
      </div>

      <section className="mt-10 card p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><Download className="h-5 w-5 text-brand" />Export data (CSV)</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {EXPORTS.map((t) => (
            <Link key={t} href={`/admin/export/${t}`} prefetch={false} className="btn-outline btn-sm">{t.replace(/_/g, ' ')}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
