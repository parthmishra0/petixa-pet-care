import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { setInquiryStatus } from '@/app/actions/providers';
import { fmtDateTime, label, type Row } from '@/lib/utils';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';

export const metadata = { title: 'Inquiries' };
const STATUSES = ['new', 'contacted', 'confirmed', 'closed'] as const;

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const filter = (STATUSES as readonly string[]).includes(sp.status ?? '') ? sp.status! : '';
  let q = supabase.from('provider_inquiries').select('*, providers(full_name, slug, phone, email)').order('created_at', { ascending: false }).limit(100);
  if (filter) q = q.eq('status', filter);
  const [{ data: rows }, { data: all }] = await Promise.all([q, supabase.from('provider_inquiries').select('status')]);
  const n = (s: string) => (all ?? []).filter((r: Row) => r.status === s).length;
  const back = `/admin/inquiries${filter ? `?status=${filter}` : ''}`;
  return (
    <div className="container-page py-10">
      <PageHeader title="Inquiries" subtitle="Messages sent to providers from their public profiles. Contact the pet parent, then update the status." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-5 flex flex-wrap gap-2">
        <Link href="/admin/inquiries" className={`btn-sm ${!filter ? 'btn-primary' : 'btn-outline'}`}>All ({(all ?? []).length})</Link>
        {STATUSES.map((s) => <Link key={s} href={`/admin/inquiries?status=${s}`} className={`btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}>{label(s)} ({n(s)})</Link>)}
      </div>
      <div className="space-y-3">
        {!rows?.length && <div className="card p-8 text-center text-gray-600">No inquiries in this view.</div>}
        {(rows ?? []).map((i: Row) => (
          <article key={i.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{i.name} <span className="font-normal text-gray-500">→ {i.providers?.full_name}</span></p>
                <p className="text-sm text-gray-600">
                  <a href={`tel:${i.phone}`} className="underline">{i.phone}</a>
                  {i.email && <> · <a href={`mailto:${i.email}`} className="underline">{i.email}</a></>} · {fmtDateTime(i.created_at)}
                </p>
              </div>
              <StatusBadge status={i.status} />
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-gray-800">{i.message}</p>
            <p className="mt-1 text-xs text-gray-500">{i.pet_details && `Pet: ${i.pet_details}`}{i.pet_details && i.preferred_date ? ' · ' : ''}{i.preferred_date && `Preferred date: ${i.preferred_date}`}</p>
            <form action={setInquiryStatus} className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <input type="hidden" name="id" value={i.id} /><input type="hidden" name="back" value={back} />
              <label className="text-sm font-medium" htmlFor={`s-${i.id}`}>Status</label>
              <select id={`s-${i.id}`} name="status" defaultValue={i.status} className="input w-auto py-1.5">
                {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
              </select>
              <button className="btn-primary btn-sm">Update</button>
              {i.providers?.slug && <Link href={`/providers/${i.providers.slug}`} className="ml-auto text-sm font-semibold text-brand underline">View provider</Link>}
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
