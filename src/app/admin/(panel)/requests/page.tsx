import Link from 'next/link';
import { Phone, MessageCircle } from 'lucide-react';
import { requireAdmin } from '@/lib/admin';
import { updateServiceRequest } from '@/app/actions/requests';
import { REQUEST_LABEL, answerLines, type Answers, type RequestService } from '@/lib/requests';
import { fmtDateTime, label, type Row } from '@/lib/utils';
import { Flash, PageHeader } from '@/components/ui';

export const metadata = { title: 'Service requests' };
export const dynamic = 'force-dynamic';

const STATUSES = ['new', 'contacted', 'arranged', 'closed'] as const;
const PILL: Record<string, string> = { new: 'bg-brand-soft text-brand-dark', contacted: 'bg-sit-soft text-sit', arranged: 'bg-aasra-soft text-aasra', closed: 'bg-sunken text-muted' };
const PREF: Record<string, string> = { whatsapp: 'Prefers WhatsApp', call: 'Prefers a call', either: 'WhatsApp or call' };

const intl = (p: string) => { const d = p.replace(/\D/g, ''); return d.length === 10 ? `91${d}` : d; };

export default async function ServiceRequests({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string; service?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const filter = (STATUSES as readonly string[]).includes(sp.status ?? '') ? sp.status! : '';
  const svc = sp.service && sp.service in REQUEST_LABEL ? sp.service : '';
  let q = supabase.from('service_requests').select('*').order('created_at', { ascending: false }).limit(200);
  if (filter) q = q.eq('status', filter);
  if (svc) q = q.eq('service', svc);
  const [{ data: rows, error }, { data: all }] = await Promise.all([q, supabase.from('service_requests').select('status')]);
  const n = (s: string) => (all ?? []).filter((r: Row) => r.status === s).length;
  const qs = (o: Record<string, string>) => { const p = new URLSearchParams(Object.entries(o).filter(([, v]) => v)); return p.size ? `/admin/requests?${p}` : '/admin/requests'; };
  const back = qs({ status: filter, service: svc });

  return (
    <div className="container-page py-10">
      <PageHeader title="Service requests" subtitle="Requests from the service tiles while booking is paused. Reach out to the pet parent, arrange care, then update the status." />
      <Flash error={sp.error ?? (error ? 'Could not load requests.' : undefined)} message={sp.message} />
      <div className="mb-3 flex flex-wrap gap-2">
        <Link href={qs({ service: svc })} className={`btn-sm ${!filter ? 'btn-primary' : 'btn-outline'}`}>All ({(all ?? []).length})</Link>
        {STATUSES.map((s) => <Link key={s} href={qs({ status: s, service: svc })} className={`btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}>{label(s)} ({n(s)})</Link>)}
      </div>
      <div className="mb-5 flex flex-wrap gap-2">
        <Link href={qs({ status: filter })} className={`btn-sm ${!svc ? 'btn-primary' : 'btn-outline'}`}>Every service</Link>
        {Object.entries(REQUEST_LABEL).map(([k, v]) => <Link key={k} href={qs({ status: filter, service: k })} className={`btn-sm ${svc === k ? 'btn-primary' : 'btn-outline'}`}>{v}</Link>)}
      </div>
      <div className="space-y-3">
        {!rows?.length && <div className="card p-8 text-center text-gray-600">No requests in this view.</div>}
        {(rows ?? []).map((r: Row) => (
          <article key={r.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{REQUEST_LABEL[r.service as RequestService] ?? r.service} for {r.pet_name} <span className="font-normal capitalize text-gray-500">({r.pet_species})</span></p>
                <p className="text-sm text-gray-600">{r.contact_name} · <a href={`tel:+${intl(r.contact_phone)}`} className="underline">{r.contact_phone}</a> · {PREF[r.contact_pref] ?? r.contact_pref} · {fmtDateTime(r.created_at)}</p>
                <p className="mt-1 text-sm font-medium text-gray-800">{[r.locality, r.city].filter(Boolean).join(', ')}{r.pincode ? ` · PIN ${r.pincode}` : ''}</p>
              </div>
              <span className={`badge ${PILL[r.status] ?? 'bg-gray-100 text-gray-700'}`}>{label(r.status)}</span>
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {answerLines(r.service, (r.answers ?? {}) as Answers).map(([q2, a]) => (
                <div key={q2}><dt className="text-xs text-gray-500">{q2}</dt><dd className="font-medium text-gray-900">{a}</dd></div>
              ))}
            </dl>
            {r.notes && <p className="mt-3 whitespace-pre-line rounded-[var(--r-input)] bg-surface p-3 text-sm text-gray-800"><span className="font-semibold">Notes: </span>{r.notes}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`https://wa.me/${intl(r.contact_phone)}`} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp</a>
              <a href={`tel:+${intl(r.contact_phone)}`} className="btn-outline btn-sm"><Phone className="h-4 w-4" aria-hidden />Call</a>
            </div>
            <form action={updateServiceRequest} className="mt-4 grid gap-2 border-t border-line pt-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
              <input type="hidden" name="id" value={r.id} /><input type="hidden" name="back" value={back} />
              <select aria-label="Status" name="status" defaultValue={r.status} className="input w-auto py-1.5">
                {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
              </select>
              <input name="admin_note" defaultValue={r.admin_note ?? ''} maxLength={2000} className="input py-1.5" placeholder="Private team note, for example who is arranging it" aria-label="Team note" />
              <button className="btn-primary btn-sm">Save</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
