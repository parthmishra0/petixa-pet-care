import Link from 'next/link';
import { requireRole, fmtDateTime, label, CITIES, type Row } from '@/lib/utils';
import { createRescue, decideFoster, setRescueStatus } from '@/app/actions/admin';
import { Field, Flash, PageHeader, SelectField, StatusBadge, TextArea } from '@/components/ui';

export const metadata = { title: 'Aasra Ghar admin' };

export default async function AdminAasra({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/aasra-ghar');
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

      <h2 className="mb-3 text-lg font-bold">Applications</h2>
      <div className="card mb-10 overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="border-b border-line bg-gray-50"><tr><th className="th">Animal</th><th className="th">Applicant</th><th className="th">Home and experience</th><th className="th">Status</th><th className="th">Decision</th></tr></thead>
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

      <h2 className="mb-3 text-lg font-bold">Animals</h2>
      <div className="card mb-10 overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="border-b border-line bg-gray-50"><tr><th className="th">Animal</th><th className="th">City</th><th className="th">Health</th><th className="th">Status</th></tr></thead>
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

      <h2 className="mb-3 text-lg font-bold">Add a rescued animal</h2>
      <form action={createRescue} className="card space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field name="animal_name" label="Name" required />
          <SelectField name="species" label="Species" options={['dog', 'cat', 'other']} defaultValue="dog" required />
          <SelectField name="city" label="City" options={[...CITIES]} required />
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
