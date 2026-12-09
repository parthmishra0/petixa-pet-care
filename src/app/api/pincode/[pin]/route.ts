import { NextResponse } from 'next/server';
import { lookupPin } from '@/lib/pincode';

/** Server-side, cached lookup against India Post's public PIN API. Fails soft so forms can fall back to manual entry. */
export async function GET(_req: Request, { params }: { params: Promise<{ pin: string }> }) {
  const { pin } = await params;
  const r = await lookupPin(pin);
  if (r.ok) return NextResponse.json(r, { headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800' } });
  if (r.error === 'invalid') return NextResponse.json(r, { status: 400 });
  return NextResponse.json(r, { headers: { 'Cache-Control': r.error === 'not_found' ? 'public, s-maxage=3600' : 'no-store' } });
}
