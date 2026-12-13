import Link from 'next/link';
import { CalendarDays, PawPrint, Plus, MessageCircle, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { RESCUER_STATUS, APP_STATUS, ORG_TYPES } from '@/lib/aasra';
import { requireUser, inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { Empty, Flash, PageHeader, Stat, StatusBadge } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';
import { redirect } from 'next/navigation';
import { BOOK_HREF, BOOK_LABEL, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { getPartner } from '@/lib/jobs';

export const metadata = { title: 'Dashboard' };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireUser('/dashboard');
  // Partners open into their own jobs app.
  if (profile.role !== 'admin' && (await getPartner(supabase, user.id))) redirect(sp.message ? `/jobs?message=${encodeURIComponent(sp.message)}` : '/jobs');
  const now = new Date().toISOString();
  const [{ data: upcoming }, { data: recent }, { data: pets }, { data: notes }, { data: apps }, { data: support }, { data: fosterHomes }, { data: rescuerReqs }, { data: inquiries }, { data: partnerApp }] = await Promise.all([
    supabase.from('bookings').select('*, services(title), pets(name)').eq('parent_id', user.id).gte('scheduled_at', now).neq('status', 'cancelled').order('scheduled_at').limit(5),
    supabase.from('bookings').select('*, services(title), pets(name)').eq('parent_id', user.id).lt('scheduled_at', now).order('scheduled_at', { ascending: false }).limit(3),
    supabase.from('pets').select('id, name, species, breed, photo_url').eq('owner_id', user.id),
    supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
    supabase.from('foster_applications').select('*, aasra_ghar_rescues(animal_name, city)').eq('applicant_id', user.id).order('created_at', { ascending: false }),
    supabase.from('app_settings').select('value').eq('key', 'support_whatsapp').maybeSingle(),
    supabase.rpc('my_aasra_applications'),
    supabase.from('rescuer_requests').select('id, org_type, org_name, animals, animal_count, days_needed, status, city, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('provider_inquiries').select('id, kind, status, created_at, service_needed').eq('parent_id', user.id).order('created_at', { ascending: false }).limit(5),
    supabase.from('providers').select('id, status, provider_type, location_updated_at, training_notes').eq('user_id', user.id).maybeSingle(),
  ]);
  // Aasra Ghar activity is shown only to people who actually take part in it.
  const fosters = (fosterHomes ?? []) as Row[];
  const requests = (rescuerReqs ?? []) as Row[];
  const aasraCount = fosters.length + requests.length + (apps?.length ?? 0);
  const showAasra = aasraCount > 0;
  const wa = String(support?.value ?? '').replace(/\D/g, '');
  const live = (upcoming ?? []).find((b: Row) => b.status === 'in_progress');

  return (
    <div className="container-page py-10">
      <LiveRefresh userId={user.id} />
      <PageHeader
        title={`Hello, ${(profile.full_name || 'there').split(' ')[0]}`}
        subtitle={`${profile.city ?? ''} · Your pets, bookings and updates in one place.`}
        action={<Link href={BOOK_HREF} className="btn-primary"><Plus className="h-4 w-4" />{BOOK_LABEL}</Link>}
      />
      <Flash error={sp.error} message={sp.message} />

      {live && (
        <Link href={`/bookings/${live.id}`} className="mb-6 flex items-center justify-between rounded-[var(--r-input)] bg-brand p-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-red-100">Happening now</p>
            <p className="text-lg font-semibold">{live.services?.title} with {live.pets?.name}</p>
          </div>
          <span className="btn bg-white text-brand">See live updates</span>
        </Link>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat title="Upcoming bookings" value={upcoming?.length ?? 0} />
        <Stat title="My pets" value={pets?.length ?? 0} />
        {showAasra ? <Stat title="Aasra Ghar activity" value={aasraCount} hint="Foster applications and requests" /> : <Stat title="Care inquiries" value={inquiries?.length ?? 0} />}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><CalendarDays className="h-5 w-5 text-brand" />Upcoming</h2>
          {!upcoming?.length ? (
            <Empty title="Nothing booked" hint="Book a walk, a stay, grooming or an event." href={BOOK_HREF} cta={BOOK_LABEL} />
          ) : (
            <div className="card divide-y divide-line">
              {upcoming.map((b: Row) => (
                <Link key={b.id} href={`/bookings/${b.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-surface">
                  <div>
                    <p className="font-semibold">{b.services?.title} <span className="font-normal text-gray-500">for {b.pets?.name ?? 'your pet'}</span></p>
                    <p className="text-sm text-gray-600">{fmtDateTime(b.scheduled_at)} · {inr(b.total_amount_inr)}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </Link>
              ))}
            </div>
          )}

          {!!recent?.length && (
            <>
              <h2 className="mb-3 mt-8 text-lg font-semibold">Recent</h2>
              <div className="card divide-y divide-line">
                {recent.map((b: Row) => (
                  <Link key={b.id} href={`/bookings/${b.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-surface">
                    <div>
                      <p className="font-semibold">{b.services?.title}</p>
                      <p className="text-sm text-gray-600">{fmtDateTime(b.scheduled_at)}</p>
                    </div>
                    <StatusBadge status={b.status} />
                  </Link>
                ))}
              </div>
            </>
          )}

          {!showAasra && (
            <>
              <h2 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold"><MapPin className="h-5 w-5 text-brand" />Care Partners near you</h2>
              <div className="card flex flex-wrap items-center justify-between gap-3 p-5 text-sm">
                <p className="max-w-md text-gray-600">Find vetted Care Partners near your home and send an inquiry. Your pet’s profile is already unlocked.</p>
                <Link href={FIND_HREF} className="btn-primary btn-sm">{FIND_LABEL}</Link>
              </div>
              <h2 className="mb-3 mt-8 text-lg font-semibold">My care inquiries</h2>
              {!inquiries?.length ? (
                <div className="card p-5 text-sm text-gray-600">No inquiries yet. <Link href={FIND_HREF} className="font-semibold text-brand underline">{FIND_LABEL}</Link>.</div>
              ) : (
                <div className="card divide-y divide-line">
                  {(inquiries as Row[]).map((i) => (
                    <div key={i.id} className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-semibold">{i.kind === 'appoint' ? 'Request for a Petixa-appointed Partner' : 'Inquiry to a Care Partner'}</p>
                        <p className="text-sm text-gray-600">{i.service_needed ? `${label(i.service_needed)} · ` : ''}{fmtDateTime(i.created_at)}</p>
                      </div>
                      <StatusBadge status={i.status} />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {partnerApp && (
            <>
              <h2 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold"><ShieldCheck className="h-5 w-5 text-brand" />My Partner application</h2>
              <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-semibold">{label(partnerApp.provider_type)}</p>
                  <p className="text-sm text-gray-600">{partnerApp.location_updated_at ? `Location updated ${fmtDateTime(partnerApp.location_updated_at)}` : 'Location not set yet. Use the location bar at the top of the page.'}</p>
                  {partnerApp.training_notes && <p className="mt-1 text-sm text-gray-600">Training: {partnerApp.training_notes}</p>}
                </div>
                <StatusBadge status={partnerApp.status} />
              </div>
            </>
          )}

          {showAasra && (
            <>
              <h2 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold"><HeartHandshake className="h-5 w-5 text-brand" />Aasra Ghar</h2>
              <div className="space-y-4">
                {fosters.length > 0 && (
                  <div className="card divide-y divide-line">
                    <p className="p-4 pb-3 text-sm font-semibold">My foster home application</p>
                    {fosters.map((f) => (
                      <div key={f.id} className="flex items-center justify-between gap-4 p-4">
                        <div><p className="font-semibold">{[f.area, f.city].filter(Boolean).join(', ')}</p><p className="text-sm text-gray-600">Applied {fmtDateTime(f.created_at)}</p></div>
                        <span className="badge bg-gray-100 text-gray-700">{APP_STATUS[f.status as keyof typeof APP_STATUS] ?? label(f.status)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {requests.length > 0 && (
                  <div className="card divide-y divide-line">
                    <p className="p-4 pb-3 text-sm font-semibold">My foster help requests</p>
                    {requests.map((r) => (
                      <div key={r.id} className="flex items-center justify-between gap-4 p-4">
                        <div><p className="font-semibold">{r.org_name}</p><p className="text-sm text-gray-600">{ORG_TYPES[r.org_type as keyof typeof ORG_TYPES]} · {r.animal_count} {label(r.animals)} · {r.days_needed} · {r.city}</p></div>
                        <span className="badge bg-gray-100 text-gray-700">{RESCUER_STATUS[r.status as keyof typeof RESCUER_STATUS] ?? label(r.status)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {!!apps?.length && (
                  <div className="card divide-y divide-line">
                    <p className="p-4 pb-3 text-sm font-semibold">My foster and adoption applications</p>
                    {apps.map((a: Row) => (
                      <div key={a.id} className="flex items-center justify-between gap-4 p-4">
                        <div><p className="font-semibold">{a.aasra_ghar_rescues?.animal_name}</p><p className="text-sm text-gray-600">{label(a.home_type)} · applied {fmtDateTime(a.created_at)}</p></div>
                        <StatusBadge status={a.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </section>

        <aside className="space-y-6">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold"><PawPrint className="h-5 w-5 text-brand" />My pets</h2>
              <Link href="/pets" className="text-sm font-semibold text-brand">Manage</Link>
            </div>
            {!pets?.length ? (
              <div className="card p-5 text-sm text-gray-600">No pets yet. <Link href="/pets/new" className="font-semibold text-brand underline">Add one</Link>.</div>
            ) : (
              <div className="card divide-y divide-line">
                {pets.map((p: Row) => (
                  <Link key={p.id} href={`/pets/${p.id}`} className="flex items-center gap-3 p-3 hover:bg-surface">
                    <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-surface text-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.photo_url ? <img src={p.photo_url} alt="" className="h-full w-full object-cover" /> : <PawPrint className="h-5 w-5" />}
                    </span>
                    <span><span className="block font-semibold">{p.name}</span><span className="text-xs text-gray-600">{p.breed || label(p.species)}</span></span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Latest updates</h2>
              <Link href="/notifications" className="text-sm font-semibold text-brand">All</Link>
            </div>
            <div className="card divide-y divide-line">
              {!notes?.length && <p className="p-4 text-sm text-gray-600">Updates from your partner show up here.</p>}
              {(notes ?? []).map((n: Row) => (
                <Link key={n.id} href={n.link ?? '/notifications'} className="block p-3 hover:bg-surface">
                  <p className={`text-sm ${n.is_read ? '' : 'font-semibold'}`}>{n.title}</p>
                  <p className="text-xs text-gray-500">{fmtDateTime(n.created_at)}</p>
                </Link>
              ))}
            </div>
          </section>

          {wa && (
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="btn-outline w-full"><MessageCircle className="h-4 w-4 text-green-600" />Message the Petixa team</a>
          )}
        </aside>
      </div>
    </div>
  );
}
