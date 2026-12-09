import { NextResponse } from 'next/server';

type PostOffice = { Name?: string; District?: string; State?: string; Block?: string };

/** Server-side, cached lookup against India Post's public PIN API. Fails soft so forms can fall back to manual entry. */
export async function GET(_req: Request, { params }: { params: Promise<{ pin: string }> }) {
  const { pin } = await params;
  if (!/^[1-9][0-9]{5}$/.test(pin)) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal: AbortSignal.timeout(4000), next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const json = (await res.json()) as Array<{ Status?: string; PostOffice?: PostOffice[] | null }>;
    const offices = json?.[0]?.Status === 'Success' ? json[0].PostOffice ?? [] : [];
    if (!offices.length) return NextResponse.json({ ok: false, error: 'not_found' }, { headers: { 'Cache-Control': 'public, s-maxage=3600' } });
    const first = offices[0];
    const localities = [...new Set(offices.map((o) => (o.Name ?? '').trim()).filter(Boolean))].slice(0, 20);
    return NextResponse.json(
      { ok: true, city: (first.District ?? first.Block ?? '').trim(), state: (first.State ?? '').trim(), localities },
      { headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800' } },
    );
  } catch {
    return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  }
}
