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

// ---------- WhatsApp alert to the Petixa team ----------
/** Petixa's own number that gets an alert for every request or booking. Override with WHATSAPP_TEAM_NUMBER. */
export const teamWhatsAppNumber = () => process.env.WHATSAPP_TEAM_NUMBER || '9982619231';

/**
 * Sends the team a WhatsApp alert. WhatsApp only delivers a message the business starts if it uses a
 * template Meta has approved, so set WHATSAPP_TEAM_TEMPLATE (with one body variable, {{1}}) for
 * dependable delivery. Without it, a plain text is tried, which WhatsApp delivers only if the team
 * number messaged the business number in the last 24 hours. Never throws: the bell alert still works.
 */
export async function alertTeamWhatsApp(text: string) {
  const digits = teamWhatsAppNumber().replace(/\D/g, '');
  const to = digits.length === 10 ? `91${digits}` : digits;
  const template = process.env.WHATSAPP_TEAM_TEMPLATE;
  if (!whatsappLive()) {
    console.log(`[whatsapp:simulation] team alert to=${to} text="${text.slice(0, 120)}"`);
    return { simulated: true };
  }
  // Template variables cannot hold new lines or long runs of spaces.
  const flat = text.replace(/\s*\n\s*/g, ' | ').replace(/\s{4,}/g, ' ').slice(0, 1000);
  const body = template
    ? { messaging_product: 'whatsapp', to, type: 'template', template: { name: template, language: { code: process.env.WHATSAPP_TEAM_TEMPLATE_LANG || 'en' }, components: [{ type: 'body', parameters: [{ type: 'text', text: flat }] }] } }
    : { messaging_product: 'whatsapp', to, type: 'text', text: { body: text.slice(0, 4000) } };
  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_ID}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('team WhatsApp alert failed', res.status, (await res.text()).slice(0, 300));
    return { simulated: false, ok: res.ok };
  } catch (e) {
    console.error('team WhatsApp alert error', e instanceof Error ? e.message : e);
    return { simulated: false, ok: false };
  }
}

// ---------- Email alert to the Petixa team ----------
/** Inbox that gets an email for every request or booking. Override with TEAM_ALERT_EMAIL. */
export const teamAlertEmail = () => process.env.TEAM_ALERT_EMAIL || 'info@petixa.in';

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Emails the team through Resend (simulated until RESEND_API_KEY is set). Never throws. */
export async function alertTeamEmail(subject: string, lines: string[]) {
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111827">${lines.map((l) => `<p style="margin:0 0 8px">${esc(l)}</p>`).join('')}</div>`;
  try {
    return await sendEmail(teamAlertEmail(), subject, html);
  } catch (e) {
    console.error('team email alert error', e instanceof Error ? e.message : e);
    return { simulated: false, ok: false };
  }
}
