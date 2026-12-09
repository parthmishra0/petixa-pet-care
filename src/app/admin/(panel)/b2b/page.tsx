import { CityField } from '@/components/LocationFields';
import { requireRole, inr, label, type Row } from '@/lib/utils';
import { createCampaign, deleteCampaign, setCampaignStatus } from '@/app/actions/admin';
import { Field, Flash, PageHeader, SelectField, StatusBadge } from '@/components/ui';

export const metadata = { title: 'B2B campaigns' };

export default async function B2B({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/b2b');
  const { data } = await supabase.from('b2b_campaigns').select('*').order('created_at', { ascending: false });
  const total = (s: string) => (data ?? []).filter((c: Row) => c.status === s).reduce((a: number, c: Row) => a + (c.budget_inr ?? 0), 0);
  return (
    <div className="container-page py-10">
      <PageHeader title="B2B pet brand campaigns" subtitle="Track brand activations from first enquiry to completion." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {(['lead', 'active', 'completed'] as const).map((s) => (
          <div key={s} className="card p-5"><StatusBadge status={s} /><p className="mt-3 text-2xl font-semibold">{inr(total(s))}</p><p className="text-xs text-gray-500">{(data ?? []).filter((c: Row) => c.status === s).length} campaign(s)</p></div>
        ))}
      </div>
      <div className="card mb-10 overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Brand</th><th className="th">Contact</th><th className="th">Campaign</th><th className="th">City</th><th className="th">Budget</th><th className="th">Status</th><th className="th"></th></tr></thead>
          <tbody className="divide-y divide-line">
            {!data?.length && <tr><td colSpan={7} className="td text-center text-gray-500">No campaigns yet.</td></tr>}
            {(data ?? []).map((c: Row) => (
              <tr key={c.id}>
                <td className="td font-semibold">{c.brand_name}</td>
                <td className="td">{c.contact_name}<p className="text-xs text-gray-500"><a href={`mailto:${c.contact_email}`} className="hover:underline">{c.contact_email}</a></p></td>
                <td className="td">{c.campaign_type}</td>
                <td className="td">{c.city}</td>
                <td className="td font-semibold">{c.budget_inr != null ? inr(c.budget_inr) : '—'}</td>
                <td className="td">
                  <form action={setCampaignStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={c.id} />
                    <select name="status" defaultValue={c.status} className="input w-auto py-1.5" aria-label={`Status for ${c.brand_name}`}>
                      {['lead', 'active', 'completed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}
                    </select>
                    <button className="btn-outline btn-sm">Save</button>
                  </form>
                </td>
                <td className="td"><form action={deleteCampaign}><input type="hidden" name="id" value={c.id} /><button className="text-xs font-semibold text-red-700 underline">Delete</button></form></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 text-lg font-semibold">Add a campaign</h2>
      <form action={createCampaign} className="card space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field name="brand_name" label="Brand" required />
          <Field name="contact_name" label="Contact person" required />
          <Field name="contact_email" label="Contact email" type="email" required />
          <CityField name="city" label="City or town" />
          <Field name="campaign_type" label="Campaign" placeholder="Sampling at Paint with Puppies" required />
          <Field name="budget_inr" label="Budget (INR)" type="number" />
          <SelectField name="status" label="Stage" options={['lead', 'active', 'completed']} defaultValue="lead" required />
        </div>
        <button className="btn-primary">Add campaign</button>
      </form>
    </div>
  );
}
