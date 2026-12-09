import { NextResponse } from 'next/server';
import { lookupPin } from '@/lib/pincode';

const UA = 'PetixaPetCare/1.0 (support@petixa.in)';
const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 80) : '');
type Hit = { pincode: string; locality: string; city: string; state: string };

async function nominatim(lat: number, lng: number): Promise<Hit | null> {
  const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=en&lat=${lat}&lon=${lng}`, {
    headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(3500), cache: 'no-store',
  });
  if (!r.ok) throw new Error(`nominatim ${r.status}`);
  const a = ((await r.json()) as { address?: Record<string, string> }).address;
  if (!a) return null;
  return {
    pincode: clean(a.postcode).replace(/\s/g, ''),
    locality: clean(a.neighbourhood || a.suburb || a.city_district || a.quarter || a.residential || a.village || a.hamlet),
    city: clean(a.city || a.town || a.municipality || a.state_district || a.county || a.village),
    state: clean(a.state),
  };
}

async function bigDataCloud(lat: number, lng: number): Promise<Hit | null> {
  const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`, { signal: AbortSignal.timeout(3500), cache: 'no-store' });
  if (!r.ok) throw new Error(`bdc ${r.status}`);
  const j = (await r.json()) as { postcode?: string; locality?: string; city?: string; principalSubdivision?: string };
  return { pincode: clean(j.postcode).replace(/\s/g, ''), locality: clean(j.locality), city: clean(j.city), state: clean(j.principalSubdivision) };
}

/**
 * Turns GPS coordinates into a PIN code, locality, city and state for India.
 * OpenStreetMap Nominatim first, BigDataCloud if it is slow, rate-limited or incomplete.
 * Nothing is stored or cached here; coordinates only travel to the geocoder.
 */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const lat = Number(sp.get('lat')), lng = Number(sp.get('lng'));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < 6 || lat > 38 || lng < 67 || lng > 98) {
    return NextResponse.json({ ok: false, error: 'out_of_range' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
  }
  const hdr = { 'Cache-Control': 'no-store' };
  let hit: Hit | null = null, source = '';
  for (const [name, fn] of [['nominatim', nominatim], ['bigdatacloud', bigDataCloud]] as const) {
    try {
      const h = await fn(lat, lng);
      if (!h) continue;
      // keep the first result as a base, but let the fallback fill gaps
      if (!hit) { hit = h; source = name; }
      else { hit = { pincode: hit.pincode || h.pincode, locality: hit.locality || h.locality, city: hit.city || h.city, state: hit.state || h.state }; }
      if (/^[1-9][0-9]{5}$/.test(hit.pincode) && hit.city && hit.state) break;
    } catch { /* try the next provider */ }
  }
  if (!hit) return NextResponse.json({ ok: false, error: 'unavailable' }, { headers: hdr });
  const pinOk = /^[1-9][0-9]{5}$/.test(hit.pincode);
  let localities: string[] = [];
  if (pinOk) {
    const p = await lookupPin(hit.pincode);
    if (p.ok) {
      localities = p.localities;
      if (!hit.city) hit.city = p.city;
      if (!hit.state) hit.state = p.state;
    }
  }
  if (hit.locality && !localities.includes(hit.locality)) localities = [hit.locality, ...localities];
  return NextResponse.json({ ok: true, pincode: pinOk ? hit.pincode : '', locality: hit.locality, city: hit.city, state: hit.state, localities, source }, { headers: hdr });
}
