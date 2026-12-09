import { requireRole, fmtDateTime, inr, label, type Row } from '@/lib/utils';
import { setProviderStatus } from '@/app/actions/providers';
import { TYPE_META, DAY_LABEL, PET_LABEL, type PetTypes, type ProviderType } from '@/lib/providers';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import Link from 'next/link';

export const metadata = { title: 'Provider directory admin' };

export default async function AdminProviders({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/providers');
  const status = ['pending', 'approved', 'rejected'].includes(sp.status ?? '') ? sp.status! : 'pending';
  // Full rows (phone, email, notes) come only through an admin-checked database function.
  const [{ data: providers, error }, { data: counts }] = await Promise.all([
    supabase.rpc('admin_list_providers', { p_status: status }),
    supabase.from('providers').select('status'),
  ]);
  if (error) console.error('admin_list_providers failed', error.code, error.message);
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
        {error && <div className="card border-red-200 bg-red-50 p-4 text-sm text-red-800">Could not load full provider details. Sign out and back in as an admin.</div>}
        {!providers?.length && !error && <div className="card p-8 text-center text-gray-600">Nothing in this view.</div>}
        {((providers ?? []) as Row[]).map((p: Row) => (
          <article key={p.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{p.full_name} <span className="text-base font-normal text-gray-500">· {TYPE_META[p.provider_type as ProviderType]?.label}</span></p>
                <p className="text-sm text-gray-600">{p.area}, {p.city} · {p.experience_years} yrs · {PET_LABEL[(p.pet_types ?? 'both') as PetTypes]} · from {inr(p.starting_rate_inr)}</p>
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
              <select name="pet_types" defaultValue={p.pet_types ?? 'both'} className="input max-w-[10rem] py-2" aria-label="Pets">{(Object.keys(PET_LABEL) as PetTypes[]).map((k) => <option key={k} value={k}>{PET_LABEL[k]}</option>)}</select>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_featured" defaultChecked={p.is_featured} className="h-4 w-4 accent-brand" />Featured</label>
              <button name="status" value="approved" className="btn-primary btn-sm">Approve</button>
              <button name="status" value="rejected" className="btn-outline btn-sm">Reject</button>
              {p.status !== 'pending' && <button name="status" value="pending" className="btn-ghost btn-sm">Back to pending</button>}
              {p.status === 'approved' && <Link href={`/providers/${p.slug}`} className="text-sm font-semibold text-brand underline">View public page</Link>}
            </form>
          </article>
        ))}
      </div>

      <p className="mt-10 text-sm text-gray-600">Looking for messages from pet parents? See <Link href="/admin/inquiries" className="font-semibold text-brand underline">Inquiries</Link>.</p>
    </div>
  );
}
