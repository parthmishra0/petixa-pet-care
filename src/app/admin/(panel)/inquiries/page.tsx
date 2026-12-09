import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { setInquiryStatus } from '@/app/actions/providers';
import { setContactStatus } from '@/app/actions/contact';
import { CONTACT_TOPICS } from '@/lib/contact-topics';
import { fmtDateTime, label, type Row } from '@/lib/utils';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';

export const metadata = { title: 'Inquiries' };
const STATUSES = ['new', 'contacted', 'confirmed', 'closed'] as const;

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string; tab?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const filter = (STATUSES as readonly string[]).includes(sp.status ?? '') ? sp.status! : '';
  let q = supabase.from('provider_inquiries').select('*, providers(full_name, slug, phone, email)').order('created_at', { ascending: false }).limit(100);
  if (filter) q = q.eq('status', filter);
  const [{ data: rows }, { data: all }] = await Promise.all([q, supabase.from('provider_inquiries').select('status')]);
  const n = (s: string) => (all ?? []).filter((r: Row) => r.status === s).length;
  const tab = sp.tab === 'contact' ? 'contact' : 'providers';
  const [{ count: pCount }, { count: cCount }] = await Promise.all([
    supabase.from('provider_inquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
  ]);
  if (tab === 'contact') return <ContactMessages sp={sp} supabase={supabase} filter={filter} pNew={pCount ?? 0} cNew={cCount ?? 0} />;
  const back = `/admin/inquiries${filter ? `?status=${filter}` : ''}`;
  return (
    <div className="container-page py-10">
      <PageHeader title="Inquiries" subtitle="Messages sent to providers from their public profiles. Contact the pet parent, then update the status." />
      <Tabs tab="providers" pNew={pCount ?? 0} cNew={cCount ?? 0} />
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

function Tabs({ tab, pNew, cNew }: { tab: 'providers' | 'contact'; pNew: number; cNew: number }) {
  const t = (on: boolean) => `btn-sm ${on ? 'btn-primary' : 'btn-outline'}`;
  return (
    <div className="mb-5 flex flex-wrap gap-2 border-b border-line pb-4">
      <Link href="/admin/inquiries" className={t(tab === 'providers')}>Provider inquiries{pNew > 0 ? ` (${pNew} new)` : ''}</Link>
      <Link href="/admin/inquiries?tab=contact" className={t(tab === 'contact')}>Contact messages{cNew > 0 ? ` (${cNew} new)` : ''}</Link>
    </div>
  );
}

async function ContactMessages({ sp, supabase, filter, pNew, cNew }: { sp: { error?: string; message?: string }; supabase: Awaited<ReturnType<typeof requireAdmin>>['supabase']; filter: string; pNew: number; cNew: number }) {
  let q = supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100);
  if (filter) q = q.eq('status', filter);
  const [{ data: rows }, { data: all }] = await Promise.all([q, supabase.from('contact_messages').select('status')]);
  const n = (s: string) => (all ?? []).filter((r: Row) => r.status === s).length;
  const back = `/admin/inquiries?tab=contact${filter ? `&status=${filter}` : ''}`;
  return (
    <div className="container-page py-10">
      <PageHeader title="Inquiries" subtitle="Messages sent from the Contact page. Reply by phone or WhatsApp, then update the status." />
      <Tabs tab="contact" pNew={pNew} cNew={cNew} />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-5 flex flex-wrap gap-2">
        <Link href="/admin/inquiries?tab=contact" className={`btn-sm ${!filter ? 'btn-primary' : 'btn-outline'}`}>All ({(all ?? []).length})</Link>
        {STATUSES.map((s) => <Link key={s} href={`/admin/inquiries?tab=contact&status=${s}`} className={`btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}>{label(s)} ({n(s)})</Link>)}
      </div>
      <div className="space-y-3">
        {!rows?.length && <div className="card p-8 text-center text-gray-600">No contact messages in this view.</div>}
        {(rows ?? []).map((i: Row) => (
          <article key={i.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{i.name} <span className="font-normal text-gray-500">· {CONTACT_TOPICS.find((t) => t.value === i.topic)?.label ?? label(i.topic)}</span></p>
                <p className="text-sm text-gray-600">
                  <a href={`tel:${i.phone}`} className="underline">{i.phone}</a>
                  {i.email && <> · <a href={`mailto:${i.email}`} className="underline">{i.email}</a></>} · {fmtDateTime(i.created_at)}
                </p>
              </div>
              <StatusBadge status={i.status} />
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-gray-800">{i.message}</p>
            <form action={setContactStatus} className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <input type="hidden" name="id" value={i.id} /><input type="hidden" name="back" value={back} />
              <label className="text-sm font-medium" htmlFor={`c-${i.id}`}>Status</label>
              <select id={`c-${i.id}`} name="status" defaultValue={i.status} className="input w-auto py-1.5">{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
              <button className="btn-primary btn-sm">Update</button>
              <a href={`https://wa.me/${String(i.phone).replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm font-semibold text-brand underline">Reply on WhatsApp</a>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
