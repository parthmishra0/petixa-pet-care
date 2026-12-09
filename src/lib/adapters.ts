import crypto from 'node:crypto';

/**
 * Third-party adapters. Each one runs in simulation mode when its keys are missing
 * and switches to live mode on its own once the keys are added in Vercel.
 */

// ---------- Razorpay ----------
export const razorpayLive = () => !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET;

export async function razorpayCreateOrder(amountInr: number, receipt: string) {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: Math.round(amountInr * 100), currency: 'INR', receipt: receipt.slice(0, 40) }),
  });
  if (!res.ok) throw new Error('Razorpay could not create the order');
  return (await res.json()) as { id: string; amount: number; currency: string };
}

export function razorpayVerify(orderId: string, paymentId: string, signature: string) {
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET ?? '')
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- Resend email ----------
export const emailLive = () => !!process.env.RESEND_API_KEY;

export async function sendEmail(to: string, subject: string, html: string) {
  if (!emailLive()) {
    console.log(`[email:simulation] to=${to} subject="${subject}"`);
    return { simulated: true };
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.RESEND_FROM ?? 'Petixa <onboarding@resend.dev>', to, subject, html }),
  });
  return { simulated: false, ok: res.ok };
}

// ---------- WhatsApp Business Cloud API ----------
export const whatsappLive = () => !!process.env.WHATSAPP_TOKEN && !!process.env.WHATSAPP_PHONE_ID;

export async function sendWhatsApp(toPhone: string, text: string) {
  const digits = toPhone.replace(/\D/g, '');
  const to = digits.length === 10 ? `91${digits}` : digits;
  if (!whatsappLive()) {
    console.log(`[whatsapp:simulation] to=${to} text="${text.slice(0, 80)}"`);
    return { simulated: true };
  }
  const res = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'text', text: { body: text } }),
  });
  return { simulated: false, ok: res.ok };
}

export function whatsappShareUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
