import { requireRole, fmtDateTime, inr, label, type Row } from '@/lib/utils';
import { setProviderStatus, setInquiryStatus } from '@/app/actions/providers';
import { TYPE_META, DAY_LABEL, type ProviderType } from '@/lib/providers';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import Link from 'next/link';

export const metadata = { title: 'Provider directory admin' };

export default async function AdminProviders({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/providers');
  const status = ['pending', 'approved', 'rejected'].includes(sp.status ?? '') ? sp.status! : 'pending';
  const [{ data: providers }, { data: inquiries }, { data: counts }] = await Promise.all([
    supabase.from('providers').select('*, provider_services(title, price_inr, unit)').eq('status', status).order('created_at', { ascending: false }).limit(100),
    supabase.from('provider_inquiries').select('*, providers(full_name, slug)').order('created_at', { ascending: false }).limit(30),
    supabase.from('providers').select('status'),
  ]);
  const n = (s: string) => (counts ?? []).filter((c: Row) => c.status === s).length;
  const back = `/admin/providers?status=${status}`;

  return (
    <div className="container-page py-10">
      <PageHeader title="Provider directory" subtitle="Review applications. Only approved profiles appear on the public directory." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-5 flex flex-wrap gap-2">
        {(['pending', 'approved', 'rejected'] as const).map((s) => (
          <Link key={s} href={`/admin/providers?status=${s}`} className={`btn-sm ${status === s ? 'btn-primary' : 'btn-outline'}`}>{label(s)} ({n(s)})</Link>
        ))}
      </div>
      <div className="space-y-4">
        {!providers?.length && <div className="card p-8 text-center text-gray-600">Nothing in this view.</div>}
        {(providers ?? []).map((p: Row) => (
          <article key={p.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{p.full_name} <span className="text-base font-normal text-gray-500">· {TYPE_META[p.provider_type as ProviderType]?.label}</span></p>
                <p className="text-sm text-gray-600">{p.area}, {p.city} · {p.experience_years} yrs · from {inr(p.starting_rate_inr)}</p>
                <p className="text-sm text-gray-600">{p.phone} · {p.email} · applied {fmtDateTime(p.created_at)}</p>
                <p className="mt-1 text-sm text-gray-600">Available: {(p.available_days ?? []).map((d: string) => DAY_LABEL[d]).join(', ') || '—'}</p>
              </div>
              <StatusBadge status={p.status} />
            </div>
            {p.headline && <p className="mt-3 font-medium">{p.headline}</p>}
            <p className="mt-2 whitespace-pre-line text-sm text-gray-700">{p.bio}</p>
            {!!p.provider_services?.length && (
              <p className="mt-2 text-sm text-gray-600">{p.provider_services.map((s: Row) => `${s.title} ${inr(s.price_inr)} ${s.unit}`).join(' · ')}</p>
            )}
            <form action={setProviderStatus} className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
              <input type="hidden" name="provider_id" value={p.id} />
              <input type="hidden" name="back" value={back} />
              <input name="admin_note" defaultValue={p.admin_note ?? ''} placeholder="Internal note (optional)" className="input max-w-xs py-2" aria-label="Internal note" />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_featured" defaultChecked={p.is_featured} className="h-4 w-4 accent-red-600" />Featured</label>
              <button name="status" value="approved" className="btn-primary btn-sm">Approve</button>
              <button name="status" value="rejected" className="btn-outline btn-sm">Reject</button>
              {p.status !== 'pending' && <button name="status" value="pending" className="btn-ghost btn-sm">Back to pending</button>}
              {p.status === 'approved' && <Link href={`/providers/${p.slug}`} className="text-sm font-semibold text-brand underline">View public page</Link>}
            </form>
          </article>
        ))}
      </div>

      <h2 className="mb-3 mt-12 text-lg font-bold">Recent inquiries</h2>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="border-b border-line bg-gray-50"><tr><th className="th">Provider</th><th className="th">From</th><th className="th">Message</th><th className="th">Received</th><th className="th">Status</th></tr></thead>
          <tbody className="divide-y divide-line">
            {!inquiries?.length && <tr><td colSpan={5} className="td text-center text-gray-500">No inquiries yet.</td></tr>}
            {(inquiries ?? []).map((i: Row) => (
              <tr key={i.id}>
                <td className="td font-semibold">{i.providers?.full_name}</td>
                <td className="td">{i.name}<p className="text-xs text-gray-500">{i.phone}{i.email ? ` · ${i.email}` : ''}</p></td>
                <td className="td max-w-sm text-sm text-gray-700">{i.message}{i.pet_details && <p className="text-xs text-gray-500">Pet: {i.pet_details}</p>}{i.preferred_date && <p className="text-xs text-gray-500">Preferred: {i.preferred_date}</p>}</td>
                <td className="td whitespace-nowrap">{fmtDateTime(i.created_at)}</td>
                <td className="td">
                  <form action={setInquiryStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={i.id} /><input type="hidden" name="back" value={back} />
                    <select name="status" defaultValue={i.status} className="input w-auto py-1.5" aria-label="Inquiry status">
                      {['new', 'contacted', 'closed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}
                    </select>
                    <button className="btn-outline btn-sm">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
