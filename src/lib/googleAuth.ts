/** Whether Google sign-in is switched on in Supabase. Null when Supabase can't be asked. */
export async function googleEnabled(fresh = false): Promise<boolean | null> {
  try {
    const r = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! },
      ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: 300 } }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    return !!d?.external?.google;
  } catch {
    return null;
  }
}
