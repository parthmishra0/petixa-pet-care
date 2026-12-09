import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRCode from 'qrcode';
import { MapPin, Phone, MessageCircle, Receipt, UserCheck, Clock } from 'lucide-react';
import { cancelBooking } from '@/app/actions/bookings';
import { requireUser, inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { whatsappShareUrl } from '@/lib/adapters';
import { Flash, StatusBadge } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';
import PayPanel from '@/components/PayPanel';

export const metadata = { title: 'Booking' };

const EVENT_TITLE: Record<string, string> = {
  check_in: 'Handler checked in',
  check_out: 'Handler checked out',
  update: 'Update from your handler',
  note: 'Note',
  status_change: 'Status update',
};

export default async function BookingDetail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; message?: string; pay?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const { supabase, user } = await requireUser(`/bookings/${id}`);

  const { data: b } = await supabase.from('bookings').select('*, services(title, category, duration_mins), pets(name, breed, species)').eq('id', id).maybeSingle();
  if (!b) notFound();

  const [{ data: logs }, { data: payments }, { data: handler }, { data: settings }] = await Promise.all([
    supabase.from('booking_logs').select('*').eq('booking_id', id).order('logged_at'),
    supabase.from('payments').select('*').eq('booking_id', id).order('created_at'),
    b.handler_id ? supabase.from('profiles').select('full_name, phone, is_verified').eq('id', b.handler_id).maybeSingle() : Promise.resolve({ data: null }),
    supabase.from('app_settings').select('key, value').in('key', ['upi_id', 'payment_simulation', 'support_whatsapp']),
  ]);

  const setting = (k: string) => (settings ?? []).find((s: Row) => s.key === k)?.value;
  const isParent = b.parent_id === user.id;
  const paid = (payments ?? []).find((p: Row) => p.status === 'paid');
  const pending = (payments ?? []).find((p: Row) => p.status === 'pending');
  const open = !['cancelled', 'completed'].includes(b.status);

  // signed links for private proof photos
  const paths = (logs ?? []).map((l: Row) => l.proof_photo_url).filter(Boolean) as string[];
  const signed: Record<string, string> = {};
  if (paths.length) {
    const { data } = await supabase.storage.from('booking-proofs').createSignedUrls(paths, 3600);
    (data ?? []).forEach((s) => { if (s.path && s.signedUrl) signed[s.path] = s.signedUrl; });
  }

  let qr: string | null = null;
  const upiId = String(setting('upi_id') ?? 'petixa@upi');
  if (isParent && !paid && !pending && b.status !== 'cancelled') {
    qr = await QRCode.toDataURL(`upi://pay?pa=${upiId}&pn=Petixa%20Pet%20Care&am=${b.total_amount_inr}&tn=${b.booking_code}&cu=INR`, { margin: 1, width: 240, color: { dark: '#111827', light: '#FFFFFF' } });
  }

  const summary = `Petixa booking ${b.booking_code}\n${b.services?.title} for ${b.pets?.name ?? 'my pet'}\n${fmtDateTime(b.scheduled_at)}, ${b.city}\nTotal ${inr(b.total_amount_inr)}${handler ? `\nHandler: ${handler.full_name}` : ''}`;

  const timeline: Array<{ at: string; title: string; note?: string | null; photo?: string }> = [
    { at: b.created_at, title: 'Booking placed', note: `Booking ${b.booking_code} was created.` },
    ...(logs ?? []).filter((l: Row) => l.event_type !== 'status_change' || true).map((l: Row) => ({
      at: l.logged_at,
      title: EVENT_TITLE[l.event_type] ?? label(l.event_type),
      note: l.note,
      photo: l.proof_photo_url ? signed[l.proof_photo_url] : undefined,
    })),
  ];

  return (
    <div className="container-page max-w-5xl py-10">
      <LiveRefresh bookingId={id} userId={user.id} />
      <Link href="/bookings" className="text-sm font-medium text-brand hover:underline">← Back to bookings</Link>
      <div className="mb-6 mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm text-gray-500">{b.booking_code}</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{b.services?.title}</h1>
          <p className="text-sm text-gray-600">For {b.pets?.name ?? 'your pet'} · {fmtDateTime(b.scheduled_at)}</p>
        </div>
        <StatusBadge status={b.status} />
      </div>
      <Flash error={sp.error} message={sp.message} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {isParent && !paid && !pending && b.status !== 'cancelled' && (
            <PayPanel
              bookingId={id}
              amount={b.total_amount_inr}
              amountLabel={inr(b.total_amount_inr)}
              qr={qr}
              upiId={upiId}
              initial={(['upi_qr', 'razorpay', 'cash'].includes(sp.pay ?? '') ? sp.pay : 'upi_qr') as 'upi_qr' | 'razorpay' | 'cash'}
              sandbox={!process.env.RAZORPAY_KEY_ID}
            />
          )}
          {pending && !paid && (
            <div className="card flex items-start gap-3 border-brand bg-brand-soft p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div className="text-sm">
                <p className="font-semibold">Waiting for payment confirmation</p>
                <p className="text-gray-700">
                  {pending.method === 'cash' ? 'You chose to pay cash at the visit.' : `We received your ${label(pending.method)} details${pending.transaction_ref ? ` (ref ${pending.transaction_ref})` : ''}.`} Our team will confirm it shortly.
                </p>
              </div>
            </div>
          )}

          <section className="card p-6">
            <h2 className="text-lg font-semibold">Live updates</h2>
            <p className="text-sm text-gray-600">Your handler’s check-ins and photos appear here as they happen.</p>
            <ol className="mt-5 space-y-6 border-l-2 border-line pl-6">
              {timeline.map((t, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand" />
                  <p className="text-sm font-semibold">{t.title} <span className="font-normal text-gray-500">· {fmtDateTime(t.at)}</span></p>
                  {t.note && <p className="mt-1 text-sm text-gray-700">{t.note}</p>}
                  {t.photo && (
                    <a href={t.photo} target="_blank" rel="noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.photo} alt="Photo from your handler" className="mt-3 h-40 w-40 rounded-lg border border-line object-cover" />
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card p-5">
            <h2 className="font-semibold">Your handler</h2>
            {handler ? (
              <div className="mt-3 space-y-2 text-sm">
                <p className="flex items-center gap-2 font-semibold"><UserCheck className="h-4 w-4 text-brand" />{handler.full_name}{handler.is_verified && <span className="badge bg-green-100 text-green-800">Verified</span>}</p>
                {handler.phone && <p className="flex items-center gap-2 text-gray-600"><Phone className="h-4 w-4" />{handler.phone}</p>}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-600">A trained handler from {b.city} will be assigned soon. You will get a notification.</p>
            )}
          </section>

          <section className="card space-y-3 p-5 text-sm">
            <h2 className="font-semibold">Details</h2>
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{b.address}</p>
            {b.special_instructions && <p className="text-gray-600"><span className="font-semibold text-ink">Instructions:</span> {b.special_instructions}</p>}
            <div className="flex justify-between border-t border-line pt-3">
              <span className="text-gray-500">Total</span>
              <span className="font-semibold">{inr(b.total_amount_inr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment</span>
              {paid ? <StatusBadge status="paid" /> : <StatusBadge status="pending" />}
            </div>
          </section>

          <div className="space-y-2">
            <a href={whatsappShareUrl(summary)} target="_blank" rel="noreferrer" className="btn-outline w-full"><MessageCircle className="h-4 w-4 text-green-600" />Share on WhatsApp</a>
            <Link href={`/bookings/${id}/receipt`} className="btn-outline w-full"><Receipt className="h-4 w-4" />View receipt</Link>
            {isParent && open && ['pending', 'confirmed', 'handler_assigned'].includes(b.status) && (
              <form action={cancelBooking}>
                <input type="hidden" name="id" value={id} />
                <button className="btn-ghost w-full text-red-700">Cancel booking</button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
