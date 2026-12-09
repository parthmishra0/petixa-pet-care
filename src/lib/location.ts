import { cookies } from 'next/headers';
import type { SupabaseClient } from '@supabase/supabase-js';

const num = (v: FormDataEntryValue | null) => {
  const n = Number(String(v ?? '').trim());
  return String(v ?? '').trim() !== '' && Number.isFinite(n) ? n : null;
};

/** Saves the location posted by a form (GPS fix if present, otherwise the PIN code) for the signed-in user. Never throws. */
export async function saveLocationFromForm(supabase: SupabaseClient, f: FormData) {
  const lat = num(f.get('latitude'));
  const lng = num(f.get('longitude'));
  const pin = String(f.get('pincode') ?? '').trim();
  const pincode = /^[1-9][0-9]{5}$/.test(pin) ? pin : null;
  const locality = String(f.get('area') ?? '').trim() || null;
  const city = String(f.get('city') ?? '').trim() || null;
  const state = String(f.get('state') ?? '').trim() || null;
  const gps = lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  if (!gps && !pincode) return;
  const { error } = await supabase.rpc('set_my_location', {
    p_lat: gps ? lat : null, p_lng: gps ? lng : null, p_source: gps ? 'gps' : 'pincode',
    p_pincode: pincode, p_locality: locality, p_city: city, p_state: state,
  });
  if (error) console.error('set_my_location failed', error.code, error.message);
}

/** Flags a fresh sign-in so the browser refreshes the user's GPS once (see LocationSync). */
export async function flagLocationSync() {
  (await cookies()).set('petixa_loc_sync', '1', { path: '/', maxAge: 600, sameSite: 'lax', httpOnly: false });
}
