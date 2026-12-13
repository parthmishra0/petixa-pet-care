import { requireRole, inr, fmtDateTime, type Row } from '@/lib/utils';
import { markPayoutPaid, saveSettings } from '@/app/actions/admin';
import { razorpayLive, emailLive, whatsappLive } from '@/lib/adapters';
import { Field, Flash, PageHeader } from '@/components/ui';

export const metadata = { title: 'Payouts and settings' };

export default async function Settings({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(['admin'], '/admin/settings');
  const [{ data: settings }, { data: payouts }] = await Promise.all([
    supabase.from('app_settings').select('key, value'),
    supabase.from('handler_payouts').select('*, partner:profiles!handler_payouts_handler_id_fkey(full_name), bookings(booking_code)').order('created_at', { ascending: false }).limit(100),
  ]);
  const get = (k: string) => (settings ?? []).find((s: Row) => s.key === k)?.value;
  const integrations: Array<[string, boolean, string]> = [
    ['Razorpay payments', razorpayLive(), 'Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel'],
    ['Resend email (team alerts go to info@petixa.in)', emailLive(), 'Add RESEND_API_KEY in Vercel'],
    ['WhatsApp Business alerts', whatsappLive(), 'Add WHATSAPP_TOKEN and WHATSAPP_PHONE_ID in Vercel. For alerts to the team number, also add WHATSAPP_TEAM_TEMPLATE (an approved template with one variable)'],
  ];
  return (
    <div className="container-page py-10">
      <PageHeader title="Payouts and settings" />
      <Flash error={sp.error} message={sp.message} />
      <div className="grid gap-8 lg:grid-cols-3">
        <form action={saveSettings} className="card space-y-4 p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold">Platform settings</h2>
          <Field name="handler_payout_percent" label="Partner payout (% of booking amount)" type="number" defaultValue={Number(get('handler_payout_percent') ?? 70)} required hint="Applied when a session is completed." />
          <Field name="upi_id" label="UPI ID shown on the payment QR" defaultValue={String(get('upi_id') ?? '')} required placeholder="petixa@upi" />
          <Field name="support_whatsapp" label="Support WhatsApp number" defaultValue={String(get('support_whatsapp') ?? '')} placeholder="+919000000000" />
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="payment_simulation" defaultChecked={get('payment_simulation') === true} className="mt-1 h-4 w-4 accent-brand" />
            <span><strong>Allow sandbox card payments</strong><br /><span className="text-gray-600">Only used while Razorpay keys are not set. Turn this off before you take real bookings.</span></span>
          </label>
          <button className="btn-primary">Save settings</button>
        </form>
        <section className="card space-y-3 p-6">
          <h2 className="text-lg font-semibold">Integrations</h2>
          {integrations.map(([n, live, how]) => (
            <div key={n} className="rounded-lg border border-line p-3 text-sm">
              <p className="flex items-center justify-between font-semibold">{n}<span className={`badge ${live ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{live ? 'Live' : 'Sandbox'}</span></p>
              {!live && <p className="mt-1 text-xs text-gray-500">{how}</p>}
            </div>
          ))}
        </section>
      </div>

      <h2 className="mb-3 mt-10 text-lg font-semibold">Partner payouts</h2>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[620px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Partner</th><th className="th">Booking</th><th className="th">Amount</th><th className="th">Status</th><th className="th"></th></tr></thead>
          <tbody className="divide-y divide-line">
            {!payouts?.length && <tr><td colSpan={5} className="td text-center text-gray-500">Payouts appear when sessions are completed.</td></tr>}
            {(payouts ?? []).map((p: Row) => (
              <tr key={p.id}>
                <td className="td font-semibold">{p.partner?.full_name}</td>
                <td className="td font-mono text-xs">{p.bookings?.booking_code}</td>
                <td className="td font-semibold">{inr(p.amount_inr)}</td>
                <td className="td"><span className={`badge ${p.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{p.status}{p.paid_at ? ` · ${fmtDateTime(p.paid_at)}` : ''}</span></td>
                <td className="td">{p.status === 'pending' && <form action={markPayoutPaid}><input type="hidden" name="id" value={p.id} /><button className="btn-primary btn-sm">Mark paid</button></form>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
