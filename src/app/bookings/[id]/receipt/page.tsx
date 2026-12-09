import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser, inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { Logo } from '@/components/ui';
import PrintButton from '@/components/PrintButton';

export const metadata = { title: 'Receipt' };

export default async function Receipt({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireUser(`/bookings/${id}/receipt`);
  const { data: b } = await supabase.from('bookings').select('*, services(title, category, duration_mins), pets(name, breed)').eq('id', id).maybeSingle();
  if (!b) notFound();
  const [{ data: payments }, { data: parent }] = await Promise.all([
    supabase.from('payments').select('*').eq('booking_id', id).order('created_at'),
    supabase.from('profiles').select('full_name, email, phone').eq('id', b.parent_id).maybeSingle(),
  ]);
  const paid = (payments ?? []).find((p: Row) => p.status === 'paid');
  return (
    <div className="container-page max-w-2xl py-10">
      <div className="no-print mb-5 flex items-center justify-between">
        <Link href={`/bookings/${id}`} className="text-sm font-medium text-brand hover:underline">← Back to booking</Link>
        <PrintButton />
      </div>
      <article className="card p-8">
        <div className="flex items-start justify-between border-b border-line pb-6">
          <Logo />
          <div className="text-right">
            <p className="text-2xl font-semibold tracking-tight">Receipt</p>
            <p className="font-mono text-sm text-gray-600">{b.booking_code}</p>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-4 py-6 text-sm sm:grid-cols-2">
          <div><dt className="text-gray-500">Billed to</dt><dd className="font-semibold">{parent?.full_name}</dd><dd className="text-gray-600">{parent?.email}</dd><dd className="text-gray-600">{parent?.phone}</dd></div>
          <div><dt className="text-gray-500">Date of service</dt><dd className="font-semibold">{fmtDateTime(b.scheduled_at)}</dd><dd className="text-gray-600">{b.city}</dd></div>
          <div className="sm:col-span-2"><dt className="text-gray-500">Address</dt><dd>{b.address}</dd></div>
        </dl>
        <table className="w-full border-y border-line text-sm">
          <thead><tr className="bg-surface"><th className="th">Description</th><th className="th text-right">Amount</th></tr></thead>
          <tbody>
            <tr>
              <td className="td"><p className="font-semibold">{b.services?.title}</p><p className="text-gray-600">For {b.pets?.name ?? 'your pet'}{b.pets?.breed ? ` (${b.pets.breed})` : ''}</p></td>
              <td className="td text-right font-semibold">{inr(b.total_amount_inr)}</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-4 flex justify-between text-lg"><span className="font-semibold">Total</span><span className="font-semibold">{inr(b.total_amount_inr)}</span></div>
        <div className="mt-6 rounded-lg border border-line p-4 text-sm">
          {paid ? (
            <p><span className="font-semibold text-green-700">Paid</span> by {label(paid.method)} on {fmtDateTime(paid.paid_at)}{paid.transaction_ref ? ` · Ref ${paid.transaction_ref}` : ''}</p>
          ) : (
            <p><span className="font-semibold">Payment pending.</span> This receipt becomes final once payment is confirmed.</p>
          )}
        </div>
        <p className="mt-8 text-center text-xs text-gray-500">Thank you for choosing Petixa Pet Care. Your pet was looked after by a trained Petixa partner.</p>
      </article>
    </div>
  );
}
