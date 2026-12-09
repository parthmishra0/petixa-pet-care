import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Phone, Syringe, Utensils, Stethoscope, Smile } from 'lucide-react';
import { requireRole, fmtDateTime, label, type Row } from '@/lib/utils';
import { StatusBadge } from '@/components/ui';
import HandlerActions from '@/components/HandlerActions';
import LiveRefresh from '@/components/LiveRefresh';

export const metadata = { title: 'Session' };

export default async function HandlerSession({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await requireRole(['handler', 'city_host', 'admin'], `/partner/${id}`);
  const { data: b } = await supabase.from('bookings').select('*, services(title, category, duration_mins)').eq('id', id).maybeSingle();
  if (!b) notFound();

  const [{ data: pet }, { data: parent }, { data: logs }] = await Promise.all([
    b.pet_id ? supabase.from('pets').select('*').eq('id', b.pet_id).maybeSingle() : Promise.resolve({ data: null }),
    supabase.from('profiles').select('full_name, phone').eq('id', b.parent_id).maybeSingle(),
    supabase.from('booking_logs').select('*').eq('booking_id', id).order('logged_at'),
  ]);

  const paths = (logs ?? []).map((l: Row) => l.proof_photo_url).filter(Boolean) as string[];
  const signed: Record<string, string> = {};
  if (paths.length) {
    const { data } = await supabase.storage.from('booking-proofs').createSignedUrls(paths, 3600);
    (data ?? []).forEach((s) => { if (s.path && s.signedUrl) signed[s.path] = s.signedUrl; });
  }

  const mine = b.handler_id === user.id;

  return (
    <div className="container-page max-w-5xl py-10">
      <LiveRefresh bookingId={id} userId={user.id} />
      <Link href="/partner" className="text-sm font-medium text-brand hover:underline">← Back to workspace</Link>
      <div className="mb-6 mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm text-gray-500">{b.booking_code}</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{b.services?.title}</h1>
          <p className="text-sm text-gray-600">{fmtDateTime(b.scheduled_at)} · {b.city}</p>
        </div>
        <StatusBadge status={b.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {mine || b.handler_id === null ? (
            <HandlerActions bookingId={id} status={b.status} />
          ) : (
            <div className="card p-5 text-sm text-gray-600">This session is assigned to another partner.</div>
          )}

          <section className="card p-6">
            <h2 className="text-lg font-semibold">Session log</h2>
            {!logs?.length ? (
              <p className="mt-2 text-sm text-gray-600">Nothing logged yet.</p>
            ) : (
              <ol className="mt-5 space-y-6 border-l-2 border-line pl-6">
                {logs.map((l: Row) => (
                  <li key={l.id} className="relative">
                    <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand" />
                    <p className="text-sm font-semibold">{label(l.event_type)} <span className="font-normal text-gray-500">· {fmtDateTime(l.logged_at)}</span></p>
                    {l.note && <p className="mt-1 text-sm text-gray-700">{l.note}</p>}
                    {l.proof_photo_url && signed[l.proof_photo_url] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={signed[l.proof_photo_url]} alt="Proof" className="mt-3 h-36 w-36 rounded-lg border border-line object-cover" />
                    )}
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card space-y-3 p-5 text-sm">
            <h2 className="font-semibold">Pet</h2>
            {pet ? (
              <>
                <p className="text-lg font-semibold">{pet.name}</p>
                <p className="text-gray-600">{label(pet.species)}{pet.breed ? ` · ${pet.breed}` : ''}{pet.age_months != null ? ` · ${pet.age_months} months` : ''}{pet.weight_kg ? ` · ${pet.weight_kg} kg` : ''}</p>
                <p className="flex gap-2"><Syringe className="mt-0.5 h-4 w-4 shrink-0 text-brand" />Vaccinations: {label(pet.vaccination_status)}</p>
                {pet.temperament && <p className="flex gap-2"><Smile className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{pet.temperament}</p>}
                {pet.dietary_notes && <p className="flex gap-2"><Utensils className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{pet.dietary_notes}</p>}
                {pet.medical_notes && (
                  <p className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-900"><Stethoscope className="mt-0.5 h-4 w-4 shrink-0" />{pet.medical_notes}</p>
                )}
              </>
            ) : (
              <p className="text-gray-600">No pet details available.</p>
            )}
          </section>
          <section className="card space-y-3 p-5 text-sm">
            <h2 className="font-semibold">Pet parent</h2>
            <p className="font-semibold">{parent?.full_name}</p>
            {parent?.phone && <a href={`tel:${parent.phone}`} className="flex items-center gap-2 text-brand"><Phone className="h-4 w-4" />{parent.phone}</a>}
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{b.address}</p>
            {b.special_instructions && <p className="text-gray-700"><span className="font-semibold">Instructions:</span> {b.special_instructions}</p>}
          </section>
        </aside>
      </div>
    </div>
  );
}
