import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';

/** Profile columns any signed-in user may read. Raw latitude and longitude are deliberately excluded. */
export const PROFILE_COLS = 'id,email,full_name,phone,city,role,is_verified,onboarded,avatar_url,created_at,updated_at,wants_handler,pincode,locality,state,location_source,location_updated_at';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>;

export const inr = (n: number | null | undefined) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n ?? 0);

export const fmtDateTime = (d: string | Date | null | undefined) =>
  d
    ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(d))
    : '';

export const fmtDate = (d: string | Date | null | undefined) =>
  d ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(d)) : '';

export const label = (s: string | null | undefined) =>
  (s ?? '').replace(/_/g, ' ').replace(/handler/gi, 'partner').replace(/^\w/, (c) => c.toUpperCase());

export const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ');

function withFlash(path: string, key: 'error' | 'message', text: string) {
  const [base, hash] = path.split('#');
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}${key}=${encodeURIComponent(text)}${hash ? `#${hash}` : ''}`;
}

export function fail(path: string, message: string): never {
  redirect(withFlash(path, 'error', message));
}

export function done(path: string, message: string): never {
  redirect(withFlash(path, 'message', message));
}

export async function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

export async function getSessionProfile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null as Row | null };
  const { data: profile } = await supabase.from('profiles').select(PROFILE_COLS).eq('id', user.id).maybeSingle();
  return { supabase, user, profile: profile as Row | null };
}

export async function requireUser(next = '/dashboard') {
  const s = await getSessionProfile();
  if (!s.user || !s.profile) redirect(`/login?next=${encodeURIComponent(next)}`);
  return { supabase: s.supabase, user: s.user!, profile: s.profile! };
}

export async function requireRole(roles: string[], next: string) {
  const adminOnly = roles.length === 1 && roles[0] === 'admin';
  const s = adminOnly ? await getSessionProfile() : await requireUser(next);
  if (adminOnly) {
    if (!s.user || s.profile?.role !== 'admin') redirect('/admin/login');
    return { supabase: s.supabase, user: s.user!, profile: s.profile! };
  }
  if (!roles.includes(s.profile!.role)) redirect('/');
  return s as Awaited<ReturnType<typeof requireUser>>;
}

export function homeFor(role: string) {
  return role === 'admin' ? '/admin' : role === 'handler' || role === 'city_host' ? '/partner' : '/dashboard';
}

export function safeNext(next: string | null | undefined, fallback: string) {
  // Browsers read "/\\evil.com" as "//evil.com" and drop tabs and new lines, so those are refused too.
  return next && /^\/(?!\/)/.test(next) && !/[\\\u0000-\u001f\u007f]/.test(next) ? next : fallback;
}

export function toCsv(rows: Row[]) {
  if (!rows.length) return '';
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    if (v === null || v === undefined) return '';
    let s = typeof v === 'object' ? JSON.stringify(v) : String(v);
    // Text someone typed must never run as a formula when the file is opened in Excel or Google Sheets.
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
}

export const STATUS_STYLE: Record<string, string> = {
  pending: 'bg-gray-100 text-gray-700',
  confirmed: 'bg-sit-soft text-sit',
  handler_assigned: 'bg-sit-soft text-sit',
  in_progress: 'bg-walk-soft text-walk',
  completed: 'bg-aasra-soft text-aasra',
  cancelled: 'bg-gray-200 text-gray-600',
  paid: 'bg-aasra-soft text-aasra',
  refunded: 'bg-gray-200 text-gray-600',
  needs_foster: 'bg-brand-soft text-brand-dark',
  in_foster: 'bg-brand-soft text-brand-dark',
  adopted: 'bg-aasra-soft text-aasra',
  submitted: 'bg-gray-100 text-gray-700',
  approved: 'bg-aasra-soft text-aasra',
  rejected: 'bg-gray-200 text-gray-600',
  lead: 'bg-gray-100 text-gray-700',
  active: 'bg-brand-soft text-brand-dark',
  shortlisted: 'bg-gray-100 text-gray-800',
  interview: 'bg-sit-soft text-sit',
  verified: 'bg-aasra-soft text-aasra',
  paused: 'bg-gray-200 text-gray-600',
  new: 'bg-brand-soft text-brand-dark',
  in_review: 'bg-sit-soft text-sit',
  foster_matched: 'bg-aasra-soft text-aasra',
  closed: 'bg-gray-200 text-gray-600',
  pending_payment: 'bg-gray-100 text-gray-600',
  packed: 'bg-sit-soft text-sit',
  shipped: 'bg-brand-soft text-brand-dark',
  delivered: 'bg-aasra-soft text-aasra',
};
