import { redirect } from 'next/navigation';
import { getSessionProfile } from '@/lib/utils';

/** Server-side admin check used by every admin page and action. Anyone else goes to the admin login. */
export async function requireAdmin() {
  const s = await getSessionProfile();
  if (!s.user || s.profile?.role !== 'admin') redirect('/admin/login');
  return { supabase: s.supabase, user: s.user!, profile: s.profile! };
}
