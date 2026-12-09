import { redirect } from 'next/navigation';
import { getSessionProfile } from '@/lib/utils';

/** Server-side admin check used by every admin page and action. Anyone else goes to the admin login. */
export async function requireAdmin() {
  const s = await getSessionProfile();
  if (!s.user || s.profile?.role !== 'admin') redirect('/admin/login');
  return { supabase: s.supabase, user: s.user!, profile: s.profile! };
}

/** Admin-only coordination link. Raw coordinates reach here only through the admin-checked admin_user_locations function. */
export const mapsLink = (lat: number | null | undefined, lng: number | null | undefined) =>
  lat != null && lng != null ? `https://www.google.com/maps?q=${lat},${lng}` : '';
