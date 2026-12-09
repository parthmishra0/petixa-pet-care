type PostOffice = { Name?: string; District?: string; State?: string; Block?: string };
export type PinInfo = { ok: true; city: string; state: string; localities: string[] } | { ok: false; error: 'invalid' | 'not_found' | 'unavailable' };

/** India Post lookup, shared by /api/pincode/[pin] and /api/reverse-geocode. Fails soft. */
export async function lookupPin(pin: string): Promise<PinInfo> {
  if (!/^[1-9][0-9]{5}$/.test(pin)) return { ok: false, error: 'invalid' };
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal: AbortSignal.timeout(4000), next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const json = (await res.json()) as Array<{ Status?: string; PostOffice?: PostOffice[] | null }>;
    const offices = json?.[0]?.Status === 'Success' ? json[0].PostOffice ?? [] : [];
    if (!offices.length) return { ok: false, error: 'not_found' };
    const first = offices[0];
    return {
      ok: true,
      city: (first.District ?? first.Block ?? '').trim(),
      state: (first.State ?? '').trim(),
      localities: [...new Set(offices.map((o) => (o.Name ?? '').trim()).filter(Boolean))].slice(0, 20),
    };
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}
