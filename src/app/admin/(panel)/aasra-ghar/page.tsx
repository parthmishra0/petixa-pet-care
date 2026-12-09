import Link from 'next/link';
import { CityField } from '@/components/LocationFields';
import { requireRole, fmtDateTime, label, type Row } from '@/lib/utils';
import { createRescue, decideFoster, setRescueStatus } from '@/app/actions/admin';
import { setAasraApplication, setRescuerRequest } from '@/app/actions/aasra';
import { APP_STATUS, RESCUER_STATUS, ORG_TYPES, URGENCY, HOME_TYPES, FOSTER_ANIMALS, FOSTER_DURATIONS, PHOTO_BUCKET } from '@/lib/aasra';
import { MessageCircle } from 'lucide-react';
import { Field, Flash, PageHeader, SelectField, StatusBadge, TextArea } from '@/components/ui';

export const metadata = { title: 'Aasra Ghar admin' };

export default async function AdminAasra({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; fcity?: string; fanimals?: string; fmedical?: string; fstatus?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/aasra-ghar');
  let fq = supabase.from('aasra_ghar_applications').select('*').order('created_at', { ascending: false }).limit(100);
  if (sp.fcity?.trim()) fq = fq.ilike('city', `%${sp.fcity.trim().replace(/[%,]/g, '').slice(0, 40)}%`);
  if (sp.fanimals === 'dogs') fq = fq.in('animals', ['dogs', 'both']);
  if (sp.fanimals === 'cats') fq = fq.in('animals', ['cats', 'both']);
  if (sp.fmedical === 'yes') fq = fq.eq('medical_training', true);
  if (sp.fmedical === 'no') fq = fq.eq('medical_training', false);
  if (sp.fstatus && sp.fstatus in APP_STATUS) fq = fq.eq('status', sp.fstatus);
  const { data: network, error: netErr } = await fq;
  if (netErr) console.error('aasra applications load failed', netErr.code, netErr.message);
  const allPaths = (network ?? []).flatMap((a: Row) => a.photo_paths as string[]);
  const signed: Record<string, string> = {};
  if (allPaths.length) {
    const { data: urls } = await supabase.storage.from(PHOTO_BUCKET).createSignedUrls(allPaths, 3600);
    (urls ?? []).forEach((u) => { if (u.path && u.signedUrl) signed[u.path] = u.signedUrl; });
  }
  const wa = (phone: string, name: string) => `https://wa.me/${String(phone).replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}?text=${encodeURIComponent(`Hi ${name.split(' ')[0]}, this is the Aasra Ghar team at Petixa about your foster application.`)}`;
  const { data: requests } = await supabase.from('rescuer_requests').select('*').order('created_at', { ascending: false }).limit(100);
  const [{ data: apps }, { data: rescues }] = await Promise.all([
    supabase
      .from('foster_applications')
      .select('*, aasra_ghar_rescues(animal_name, city), applicant:profiles!foster_applications_applicant_id_fkey(full_name, phone, city)')
      .order('created_at', { ascending: false }),
    supabase.from('aasra_ghar_rescues').select('*').order('created_at', { ascending: false }),
  ]);
  return (
    <div className="container-page py-10">
      <PageHeader title="Aasra Ghar" subtitle="Approve foster and adoption applications and manage rescued animals." />
      <Flash error={sp.error} message={sp.message} />

      <section aria-labelledby="req-h" className="mb-14">
        <h2 id="req-h" className="text-lg font-semibold">NGO and rescuer foster requests <span className="font-normal text-gray-500">({(requests ?? []).length})</span></h2>
        <p className="mt-1 text-sm text-gray-600">NGOs and independent rescuers asking for temporary foster help. Contact details are visible to admins only.</p>
        <div className="mt-5 space-y-4">
          {!(requests ?? []).length && <div className="card p-8 text-center text-gray-600">No requests yet.</div>}
          {((requests ?? []) as Row[]).map((r) => (
            <article key={r.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{r.org_name} <span className="text-base font-normal text-gray-500">· {ORG_TYPES[r.org_type as keyof typeof ORG_TYPES]}</span></p>
                  <p className="text-sm text-gray-600">{r.contact_name} · {r.phone} · {r.email}</p>
                  <p className="text-sm text-gray-600">{[r.area, r.city, r.state].filter(Boolean).join(', ')} · PIN {r.pincode} · {fmtDateTime(r.created_at)}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <p className="mt-3 text-sm"><strong>{r.animal_count} {label(r.animals)}</strong> · {r.days_needed} · {URGENCY[r.urgency as keyof typeof URGENCY]}</p>
              <p className="mt-2 text-sm text-slate-700">{r.details}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a href={wa(r.phone, r.contact_name)} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><MessageCircle className="h-3.5 w-3.5" />WhatsApp</a>
              </div>
              <form action={setRescuerRequest} className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-[12rem_1fr_auto]">
                <input type="hidden" name="id" value={r.id} />
                <select name="status" defaultValue={r.status} className="input" aria-label="Status">{Object.entries(RESCUER_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                <input name="admin_note" defaultValue={r.admin_note ?? ''} placeholder="Admin note (private)" className="input" aria-label="Admin note" />
                <button className="btn-primary btn-sm">Save</button>
              </form>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="net-h" className="mb-14">
        <h2 id="net-h" className="text-lg font-semibold">Foster network applications <span className="font-normal text-gray-500">({(network ?? []).length})</span></h2>
        <p className="mt-1 text-sm text-gray-600">People who applied to join Aasra Ghar. Phone numbers, addresses and home photos are visible to admins only.</p>
        <form method="get" className="mt-4 grid gap-3 rounded-[var(--r-card)] border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-5" aria-label="Filter applications">
          <div><label className="label" htmlFor="fcity">City</label><input id="fcity" name="fcity" defaultValue={sp.fcity ?? ''} placeholder="Any city" className="input" /></div>
          <div><label className="label" htmlFor="fanimals">Animals</label><select id="fanimals" name="fanimals" defaultValue={sp.fanimals ?? ''} className="input"><option value="">Any</option><option value="dogs">Dogs</option><option value="cats">Cats</option></select></div>
          <div><label className="label" htmlFor="fmedical">Medical training</label><select id="fmedical" name="fmedical" defaultValue={sp.fmedical ?? ''} className="input"><option value="">Any</option><option value="yes">Yes</option><option value="no">No</option></select></div>
          <div><label className="label" htmlFor="fstatus">Status</label><select id="fstatus" name="fstatus" defaultValue={sp.fstatus ?? ''} className="input"><option value="">Any</option>{Object.entries(APP_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div className="flex items-end gap-2"><button className="btn-primary">Filter</button><Link href="/admin/aasra-ghar" className="btn-outline">Reset</Link></div>
        </form>
        {netErr && <p className="mt-4 rounded-[var(--r-input)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">Could not load applications. Sign out and back in as an admin.</p>}
        <div className="mt-5 space-y-4">
          {!netErr && !(network ?? []).length && <div className="card p-8 text-center text-gray-600">No applications match this view yet.</div>}
          {((network ?? []) as Row[]).map((a) => (
            <article key={a.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{a.full_name}</p>
                  <p className="text-sm text-gray-600">{a.phone} · {a.email}</p>
                  <p className="text-sm text-gray-600">{a.area}, {a.city}{a.state ? `, ${a.state}` : ''}{a.pincode ? ` · PIN ${a.pincode}` : ''}</p>
                  <p className="mt-1 text-xs text-gray-500">Applied {fmtDateTime(a.created_at)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="badge border border-line bg-white text-slate-700">{APP_STATUS[a.status as keyof typeof APP_STATUS] ?? label(a.status)}</span>
                  <a href={wa(a.phone, a.full_name)} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><MessageCircle className="h-3.5 w-3.5" />Message on WhatsApp</a>
                </div>
              </div>
              <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                <div><dt className="font-medium">Home</dt><dd className="text-gray-700">{HOME_TYPES[a.home_type as keyof typeof HOME_TYPES]}. {a.indoor_space}</dd></div>
                <div><dt className="font-medium">Can foster</dt><dd className="text-gray-700">{FOSTER_ANIMALS[a.animals as keyof typeof FOSTER_ANIMALS]} · {FOSTER_DURATIONS[a.duration as keyof typeof FOSTER_DURATIONS]}</dd></div>
                <div><dt className="font-medium">Existing pets</dt><dd className="text-gray-700">{a.has_pets ? a.pets_note || 'Yes' : 'None'}</dd></div>
                <div><dt className="font-medium">Household agrees</dt><dd className="text-gray-700">{a.household_consent ? 'Yes' : 'No'}</dd></div>
                <div><dt className="font-medium">Medical or first-aid training</dt><dd className="text-gray-700">{a.medical_training ? a.medical_details || 'Yes' : 'No'}</dd></div>
                <div><dt className="font-medium">Rescue experience</dt><dd className="text-gray-700">{a.rescue_experience ? a.rescue_details || 'Yes' : 'No'}</dd></div>
              </dl>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {((a.photo_paths ?? []) as string[]).map((path, i) => signed[path] ? (
                  <a key={path} href={signed[path]} target="_blank" rel="noopener noreferrer" className="block aspect-square overflow-hidden rounded-[var(--r-input)] border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={signed[path]} alt={`Home photo ${i + 1} from ${a.full_name}`} loading="lazy" className="h-full w-full object-cover" />
                  </a>
                ) : null)}
              </div>
              <form action={setAasraApplication} className="mt-4 grid gap-3 border-t border-line pt-4 md:grid-cols-[12rem_1fr_auto] md:items-end">
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="back" value="/admin/aasra-ghar" />
                <div><label className="label" htmlFor={`st-${a.id}`}>Status</label><select id={`st-${a.id}`} name="status" defaultValue={a.status} className="input">{Object.entries(APP_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
                <div><label className="label" htmlFor={`nt-${a.id}`}>Private admin note</label><input id={`nt-${a.id}`} name="admin_note" defaultValue={a.admin_note ?? ''} placeholder="Visible to admins only" className="input" /></div>
                <button className="btn-primary">Save</button>
              </form>
            </article>
          ))}
        </div>
      </section>

      <h2 className="mb-3 text-lg font-semibold">Applications for specific animals</h2>
      <div className="card mb-10 overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Animal</th><th className="th">Applicant</th><th className="th">Home and experience</th><th className="th">Status</th><th className="th">Decision</th></tr></thead>
          <tbody className="divide-y divide-line">
            {!apps?.length && <tr><td colSpan={5} className="td text-center text-gray-500">No applications yet.</td></tr>}
            {(apps ?? []).map((a: Row) => (
              <tr key={a.id}>
                <td className="td font-semibold"><Link href={`/aasra-ghar/${a.rescue_id}`} className="hover:underline">{a.aasra_ghar_rescues?.animal_name}</Link><p className="text-xs font-normal text-gray-500">{a.aasra_ghar_rescues?.city}</p></td>
                <td className="td">{a.applicant?.full_name}<p className="text-xs text-gray-500">{a.applicant?.phone} · {a.applicant?.city}</p></td>
                <td className="td max-w-sm"><p className="text-xs font-semibold uppercase text-gray-500">{label(a.home_type)}</p><p className="text-sm text-gray-700">{a.experience_notes}</p><p className="mt-1 text-xs text-gray-400">{fmtDateTime(a.created_at)}</p></td>
                <td className="td"><StatusBadge status={a.status} /></td>
                <td className="td">
                  {a.status === 'submitted' ? (
                    <div className="flex gap-2">
                      <form action={decideFoster}><input type="hidden" name="application_id" value={a.id} /><input type="hidden" name="decision" value="approved" /><button className="btn-primary btn-sm">Approve</button></form>
                      <form action={decideFoster}><input type="hidden" name="application_id" value={a.id} /><input type="hidden" name="decision" value="rejected" /><button className="btn-outline btn-sm">Reject</button></form>
                    </div>
                  ) : <span className="text-xs text-gray-500">Decided</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 text-lg font-semibold">Animals</h2>
      <div className="card mb-10 overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Animal</th><th className="th">City</th><th className="th">Health</th><th className="th">Status</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(rescues ?? []).map((r: Row) => (
              <tr key={r.id}>
                <td className="td font-semibold">{r.animal_name}<p className="text-xs font-normal text-gray-500">{label(r.species)} · {r.breed_mix} · {r.age_estimate}</p></td>
                <td className="td">{r.city}</td>
                <td className="td max-w-xs text-gray-700">{r.health_status}</td>
                <td className="td">
                  <form action={setRescueStatus} className="flex gap-2">
                    <input type="hidden" name="rescue_id" value={r.id} />
                    <select name="foster_status" defaultValue={r.foster_status} className="input w-auto py-1.5" aria-label={`Status for ${r.animal_name}`}>
                      <option value="needs_foster">Needs foster</option><option value="in_foster">In foster</option><option value="adopted">Adopted</option>
                    </select>
                    <button className="btn-outline btn-sm">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 text-lg font-semibold">Add a rescued animal</h2>
      <form action={createRescue} className="card space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field name="animal_name" label="Name" required />
          <SelectField name="species" label="Species" options={['dog', 'cat', 'other']} defaultValue="dog" required />
          <CityField name="city" label="City or town" />
          <Field name="breed_mix" label="Breed or mix" />
          <Field name="age_estimate" label="Age estimate" placeholder="About 8 months" />
          <Field name="health_status" label="Health status" placeholder="Vaccinated, dewormed…" />
        </div>
        <TextArea name="story" label="Story" rows={3} />
        <div>
          <label htmlFor="photo" className="label">Photo</label>
          <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand" />
        </div>
        <button className="btn-primary">Add animal</button>
      </form>
    </div>
  );
}
