import Link from 'next/link';
import { Plus } from 'lucide-react';
import { requireUser, inr, fmtDateTime, type Row } from '@/lib/utils';
import { Empty, Flash, PageHeader, StatusBadge } from '@/components/ui';
import { BOOK_HREF, BOOK_LABEL } from '@/lib/launch';
import LiveRefresh from '@/components/LiveRefresh';

export const metadata = { title: 'Bookings' };

export default async function Bookings({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireUser('/bookings');
  const isAdmin = profile.role === 'admin';
  let q = supabase.from('bookings').select('*, services(title, category), pets(name)').order('scheduled_at', { ascending: false }).limit(100);
  if (!isAdmin) q = q.eq('parent_id', user.id);
  const { data: bookings } = await q;
  return (
    <div className="container-page py-10">
      <LiveRefresh userId={user.id} />
      <PageHeader
        title={isAdmin ? 'All bookings' : 'My bookings'}
        subtitle={isAdmin ? 'Assign partners and confirm payments from the admin console.' : 'Track every visit, check-in and receipt.'}
        action={!isAdmin && <Link href={BOOK_HREF} className="btn-primary"><Plus className="h-4 w-4" />{BOOK_LABEL}</Link>}
      />
      <Flash error={sp.error} message={sp.message} />
      {!bookings?.length ? (
        <Empty title="No bookings yet" hint="Book a walk, a stay, grooming or an event. Your partner is assigned after you book." href={BOOK_HREF} cta={BOOK_LABEL} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-line bg-surface">
              <tr><th className="th">Booking</th><th className="th">Service</th><th className="th">Pet</th><th className="th">When</th><th className="th">Total</th><th className="th">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {bookings.map((b: Row) => (
                <tr key={b.id} className="hover:bg-surface">
                  <td className="td font-mono text-xs"><Link href={`/bookings/${b.id}`} className="font-semibold text-brand hover:underline">{b.booking_code}</Link></td>
                  <td className="td">{b.services?.title}</td>
                  <td className="td">{b.pets?.name ?? '—'}</td>
                  <td className="td whitespace-nowrap">{fmtDateTime(b.scheduled_at)}</td>
                  <td className="td font-semibold">{inr(b.total_amount_inr)}</td>
                  <td className="td"><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
