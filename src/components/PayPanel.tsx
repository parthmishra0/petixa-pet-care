'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Banknote, CreditCard, QrCode, Loader2 } from 'lucide-react';
import { submitUpi, chooseCash } from '@/app/actions/bookings';
const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ');

type Method = 'upi_qr' | 'razorpay' | 'cash';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay?: any;
  }
}

function loadCheckout() {
  return new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load Razorpay'));
    document.body.appendChild(s);
  });
}

export default function PayPanel({
  bookingId,
  amountLabel,
  amount,
  qr,
  upiId,
  initial,
  sandbox,
}: {
  bookingId: string;
  amountLabel: string;
  amount: number;
  qr: string | null;
  upiId: string;
  initial: Method;
  sandbox: boolean;
}) {
  const router = useRouter();
  const [method, setMethod] = useState<Method>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function payRazorpay() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/pay/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Payment failed');
      if (data.mode === 'sandbox') {
        router.replace(`/bookings/${bookingId}?message=${encodeURIComponent('Sandbox payment received. Your booking is confirmed.')}`);
        router.refresh();
        return;
      }
      await loadCheckout();
      const rzp = new window.Razorpay({
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.orderId,
        name: 'Petixa Pet Care',
        description: `Booking ${data.code}`,
        theme: { color: '#DC2626' },
        handler: async (r: Record<string, string>) => {
          const v = await fetch('/api/pay/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(r),
          });
          if (v.ok) {
            router.replace(`/bookings/${bookingId}?message=${encodeURIComponent('Payment received. Your booking is confirmed.')}`);
            router.refresh();
          } else {
            setError('We could not verify the payment. If money was deducted, contact us and we will confirm it.');
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.open();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Payment failed');
      setBusy(false);
    }
  }

  const tabs: Array<[Method, string, typeof QrCode]> = [
    ['upi_qr', 'UPI QR', QrCode],
    ['razorpay', 'Card / UPI', CreditCard],
    ['cash', 'Cash', Banknote],
  ];

  return (
    <div className="card p-5">
      <h2 className="text-lg font-bold">Pay {amountLabel}</h2>
      <p className="text-sm text-gray-600">Your booking is confirmed once the payment is received.</p>
      <div role="tablist" className="mt-4 grid grid-cols-3 gap-2">
        {tabs.map(([m, t, I]) => (
          <button
            key={m}
            role="tab"
            aria-selected={method === m}
            onClick={() => setMethod(m)}
            className={cx('flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold', method === m ? 'border-brand bg-brand-soft text-brand' : 'border-line hover:border-ink')}
          >
            <I className="h-4 w-4" />{t}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}

      {method === 'upi_qr' && (
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="grid place-items-center rounded-lg border border-line p-4">
            {qr ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt={`UPI QR code to pay ${amountLabel}`} className="h-48 w-48" />
            ) : (
              <p className="text-sm text-gray-600">QR unavailable</p>
            )}
            <p className="mt-2 text-xs text-gray-500">UPI ID: <span className="font-mono">{upiId}</span></p>
          </div>
          <form action={submitUpi} className="space-y-3">
            <input type="hidden" name="booking_id" value={bookingId} />
            <ol className="list-decimal space-y-1 pl-5 text-sm text-gray-700">
              <li>Scan the QR in any UPI app and pay {amountLabel}.</li>
              <li>Enter the UPI reference number (UTR) from the receipt.</li>
              <li>We confirm it and your booking is locked in.</li>
            </ol>
            <input name="utr" required minLength={8} maxLength={30} placeholder="UPI reference number" className="input font-mono" aria-label="UPI reference number" />
            <button className="btn-primary w-full">I have paid</button>
          </form>
        </div>
      )}

      {method === 'razorpay' && (
        <div className="mt-5 space-y-3">
          {sandbox && (
            <p className="rounded-lg border border-line bg-gray-50 px-3 py-2 text-xs text-gray-600">
              Razorpay is in sandbox mode. No real money moves, and the payment is recorded as paid so you can test the whole flow.
            </p>
          )}
          <button onClick={payRazorpay} disabled={busy} className="btn-primary w-full">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
            {sandbox ? `Pay ${amountLabel} (sandbox)` : `Pay ${amountLabel}`}
          </button>
          <span className="sr-only">Amount {amount}</span>
        </div>
      )}

      {method === 'cash' && (
        <form action={chooseCash} className="mt-5 space-y-3">
          <input type="hidden" name="booking_id" value={bookingId} />
          <p className="text-sm text-gray-700">Pay {amountLabel} in cash to your handler at the visit. Our team will confirm it once collected.</p>
          <button className="btn-outline w-full">Pay by cash</button>
        </form>
      )}
    </div>
  );
}
