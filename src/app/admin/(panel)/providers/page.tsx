import { requireRole, fmtDateTime, inr, label, type Row } from '@/lib/utils';
import { setProviderStatus } from '@/app/actions/providers';
import { deletePartnerProfile } from '@/app/actions/admin';
import ConfirmButton from '@/components/ConfirmButton';
import { TYPE_META, DAY_LABEL, PET_LABEL, type PetTypes, type ProviderType } from '@/lib/providers';
import { EXPERIENCE_WITH } from '@/lib/schemas';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import { MessageCircle } from 'lucide-react';
import { mapsLink } from '@/lib/admin';
import Link from 'next/link';

export const metadata = { title: 'Partner applications' };

const STAGES = [
  ['pending', 'Pending review'],
  ['shortlisted', 'Shortlisted'],
  ['interview', 'Interview scheduled'],
  ['training', 'In training'],
  ['approved', 'Approved'],
  ['rejected', 'Rejected'],
] as const;
const STAGE_LABEL: Record<string, string> = Object.fromEntries(STAGES);

/** ISO timestamp to the value a datetime-local input expects, in Indian time. */
const toLocalInput = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 5.5 * 3600_000);
  return d.toISOString().slice(0, 16);
};
const waLink = (phone: string, name: string) => `https://wa.me/${String(phone).replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}?text=${encodeURIComponent(`Hi ${name.split(' ')[0]}, this is the Petixa team about your partner application.`)}`;

export default async function AdminProviders({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/providers');
  const status = STAGES.some(([k]) => k === sp.status) ? sp.status! : 'pending';
  // Full rows (phone, email, screening answers, notes) come only through an admin-checked database function.
  const [{ data: providers, error }, { data: counts }] = await Promise.all([
    supabase.rpc('admin_list_providers', { p_status: status }),
    supabase.from('providers').select('status'),
  ]);
  if (error) console.error('admin_list_providers failed', error.code, error.message);
  const n = (s: string) => (counts ?? []).filter((c: Row) => c.status === s).length;
  const back = `/admin/providers?status=${status}`;

  return (
    <div className="container-page py-10">
      <PageHeader title="Partner applications" subtitle="Vetting pipeline: review each application, shortlist, interview, complete mandatory training, then approve. Only approved profiles appear publicly." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-6 flex flex-wrap gap-2">
        {STAGES.map(([s, l]) => (
          <Link key={s} href={`/admin/providers?status=${s}`} className={`btn-sm ${status === s ? 'btn-primary' : 'btn-outline'}`}>{l} ({n(s)})</Link>
        ))}
      </div>
      <div className="space-y-4">
        {error && <div className="card border-red-200 bg-red-50 p-4 text-sm text-red-800">Could not load full provider details. Sign out and back in as an admin.</div>}
        {!providers?.length && !error && <div className="card p-8 text-center text-gray-600">Nothing in this stage.</div>}
        {((providers ?? []) as Row[]).map((p: Row) => (
          <article key={p.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{p.full_name} <span className="text-base font-normal text-gray-500">· {TYPE_META[p.provider_type as ProviderType]?.label}</span></p>
                <p className="text-sm text-gray-600">{p.area}, {p.city}{p.state ? `, ${p.state}` : ''}{p.pincode ? ` ${p.pincode}` : ''} · {p.experience_years} yrs · {PET_LABEL[(p.pet_types ?? 'both') as PetTypes]} · {p.starting_rate_inr ? `from ${inr(p.starting_rate_inr)}` : 'price not added yet'}</p>
                <p className="text-sm text-gray-600">{p.phone} · {p.email} · applied {fmtDateTime(p.created_at)}</p>
                <p className="text-sm text-gray-600">Location: {p.location_updated_at ? `${p.location_source === 'gps' ? 'GPS' : 'PIN code'} updated ${fmtDateTime(p.location_updated_at)}` : 'not captured yet'}{mapsLink(p.latitude, p.longitude) && <> · <a href={mapsLink(p.latitude, p.longitude)} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline">Open on Google Maps</a> <span className="text-xs text-gray-500">(admin only)</span></>}</p>
                <p className="mt-1 text-sm text-gray-600">Available: {(p.available_days ?? []).map((d: string) => DAY_LABEL[d]).join(', ') || '-'}</p>
                {p.interview_at && <p className="mt-1 text-sm font-medium">Interview: {fmtDateTime(p.interview_at)}</p>}
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="badge border border-line bg-white text-slate-700">{STAGE_LABEL[p.status] ?? label(p.status)}</span>
                <a href={waLink(p.phone, p.full_name)} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><MessageCircle className="h-3.5 w-3.5" />WhatsApp</a>
              </div>
            </div>
            {p.headline && <p className="mt-3 font-medium">{p.headline}</p>}
            <p className="mt-2 whitespace-pre-line text-sm text-gray-700">{p.bio}</p>
            {!!p.provider_services?.length && <p className="mt-2 text-sm text-gray-600">{p.provider_services.map((s: Row) => `${s.title} ${inr(s.price_inr)} ${s.unit}`).join(' · ')}</p>}

            {p.scenario_leash ? (
              <details className="mt-4 rounded-[var(--r-input)] border border-line bg-surface p-4 text-sm">
                <summary className="cursor-pointer font-semibold">Screening answers</summary>
                <dl className="mt-3 space-y-3">
                  <div><dt className="font-medium">Hands-on experience</dt><dd className="text-gray-700">{(p.experience_with ?? []).map((k: string) => EXPERIENCE_WITH[k as keyof typeof EXPERIENCE_WITH]).join(', ') || 'None ticked'}</dd></div>
                  <div><dt className="font-medium">Slipped collar or aggressive reaction</dt><dd className="whitespace-pre-line text-gray-700">{p.scenario_leash}</dd></div>
                  <div><dt className="font-medium">Sick, injured or refuses food</dt><dd className="whitespace-pre-line text-gray-700">{p.scenario_sick}</dd></div>
                  <div><dt className="font-medium">Nearest emergency vet</dt><dd className="text-gray-700">{p.emergency_vet}</dd></div>
                  <div><dt className="font-medium">Backup plan</dt><dd className="text-gray-700">{p.backup_plan}</dd></div>
                  <div><dt className="font-medium">Commitments</dt><dd className="text-gray-700">ID verification, no off-leash walking, regular photo or video updates{p.agrees_training ? ', interview and mandatory training' : ''}: agreed</dd></div>
                  {p.reference_note && <div><dt className="font-medium">References or work proof</dt><dd className="whitespace-pre-line text-gray-700">{p.reference_note}</dd></div>}
                </dl>
              </details>
            ) : (
              <div className="mt-4 rounded-[var(--r-input)] border border-line bg-surface p-4 text-sm">
                <p className="font-semibold">Registered with the short form. Ask these in the interview:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                  <li>What would you do if a dog slips its collar or turns aggressive on a walk?</li>
                  <li>What would you do if a pet vomits, gets hurt or will not eat?</li>
                  <li>Which emergency vet is nearest to you, and who covers if you cannot come?</li>
                </ul>
                {p.agrees_id_check && <p className="mt-2 text-gray-700">Agreed when registering: 18 or older, ID check, interview and training, dogs on a leash, photo updates.</p>}
              </div>
            )}

            <form action={setProviderStatus} className="mt-4 space-y-3 border-t border-line pt-4">
              <input type="hidden" name="provider_id" value={p.id} />
              <input type="hidden" name="back" value={back} />
              <div className="grid gap-3 md:grid-cols-3">
                <div><label className="label" htmlFor={`at-${p.id}`}>Interview date and time (IST)</label><input id={`at-${p.id}`} type="datetime-local" name="interview_at" defaultValue={toLocalInput(p.interview_at)} className="input" /></div>
                <div><label className="label" htmlFor={`pt-${p.id}`}>Pets</label><select id={`pt-${p.id}`} name="pet_types" defaultValue={p.pet_types ?? 'both'} className="input">{(Object.keys(PET_LABEL) as PetTypes[]).map((k) => <option key={k} value={k}>{PET_LABEL[k]}</option>)}</select></div>
                <div><label className="label" htmlFor={`an-${p.id}`}>Internal note</label><input id={`an-${p.id}`} name="admin_note" defaultValue={p.admin_note ?? ''} placeholder="Short note (optional)" className="input" /></div>
              </div>
              <div><label className="label" htmlFor={`sn-${p.id}`}>Admin screening notes (admin only)</label><textarea id={`sn-${p.id}`} name="screening_notes" rows={3} defaultValue={p.screening_notes ?? ''} placeholder="Interview impressions, reference calls, ID check result" className="input" /></div>
              <div><label className="label" htmlFor={`tn-${p.id}`}>Partner training notes (admin only)</label><textarea id={`tn-${p.id}`} name="training_notes" rows={3} defaultValue={p.training_notes ?? ''} placeholder="Sessions completed, topics covered, assessment result" className="input" /></div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="mr-2 flex items-center gap-2 text-sm"><input type="checkbox" name="is_featured" defaultChecked={p.is_featured} className="h-4 w-4 accent-brand" />Featured</label>
                {p.status !== 'shortlisted' && <button name="status" value="shortlisted" className="btn-outline btn-sm">Shortlist</button>}
                <button name="status" value="interview" className="btn-outline btn-sm">{p.status === 'interview' ? 'Update interview' : 'Schedule interview'}</button>
                {p.status !== 'training' && <button name="status" value="training" className="btn-outline btn-sm">{p.status === 'training' ? 'Update training' : 'Move to training'}</button>}
                <button name="status" value="approved" className="btn-primary btn-sm">Approve</button>
                <button name="status" value="rejected" className="btn-outline btn-sm">Reject</button>
                {p.status !== 'pending' && <button name="status" value="pending" className="btn-ghost btn-sm">Back to pending</button>}
                {p.status === 'approved' && <Link href={`/providers/${p.slug}`} className="text-sm font-medium text-brand underline">View public page</Link>}
              </div>
            </form>
            <form action={deletePartnerProfile} className="mt-3 flex justify-end">
              <input type="hidden" name="provider_id" value={p.id} />
              <input type="hidden" name="back" value={back} />
              <ConfirmButton message={`Delete ${p.full_name}'s partner profile for good? Their listing, services and match requests will be removed. Their sign-in account stays. This can't be undone.`} className="text-xs font-medium text-red-700 underline hover:text-red-800">Delete partner profile</ConfirmButton>
            </form>
          </article>
        ))}
      </div>

      <p className="mt-10 text-sm text-gray-600">Looking for messages from pet parents? See <Link href="/admin/inquiries" className="font-semibold text-brand underline">Inquiries</Link>.</p>
    </div>
  );
}
