'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { ALL_CITIES, CITY_STATE, STATES, PIN_RE } from '@/lib/places';
import { Crosshair, Check } from 'lucide-react';

export type GpsFix = { latitude: number; longitude: number };
/** Ask the browser for the current position. Resolves null when blocked, unsupported or slow. */
export function getPosition(timeoutMs = 10000): Promise<GpsFix | null> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ latitude: p.coords.latitude, longitude: p.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 60_000 },
    );
  });
}

export type GeoPlace = { pincode: string; locality: string; city: string; state: string; localities: string[] };
/** GPS fix -> PIN, locality, city and state through our server route. Resolves null when it cannot tell. */
export async function reverseGeocode(fix: GpsFix): Promise<GeoPlace | null> {
  try {
    const r = await fetch(`/api/reverse-geocode?lat=${fix.latitude.toFixed(5)}&lng=${fix.longitude.toFixed(5)}`, { cache: 'no-store' });
    const j = (await r.json()) as { ok?: boolean } & Partial<GeoPlace>;
    if (!j.ok) return null;
    return { pincode: j.pincode ?? '', locality: j.locality ?? '', city: j.city ?? '', state: j.state ?? '', localities: j.localities ?? [] };
  } catch { return null; }
}
export const placeLabel = (g: GeoPlace) => [g.locality, g.city].filter(Boolean).join(', ') + (g.pincode ? ` — ${g.pincode}` : '');

type Lookup = { ok: boolean; city?: string; state?: string; localities?: string[] };
type Status = 'idle' | 'loading' | 'ok' | 'notfound' | 'unavailable';

export function usePinLookup(pin: string) {
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<Lookup | null>(null);
  useEffect(() => {
    if (!PIN_RE.test(pin)) { setStatus('idle'); setData(null); return; }
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    setStatus('loading');
    fetch(`/api/pincode/${pin}`, { signal: ctl.signal })
      .then((r) => r.json() as Promise<Lookup & { error?: string }>)
      .then((j) => { setData(j); setStatus(j.ok ? 'ok' : j.error === 'not_found' ? 'notfound' : 'unavailable'); })
      .catch(() => setStatus('unavailable'))
      .finally(() => clearTimeout(timer));
    return () => { ctl.abort(); clearTimeout(timer); };
  }, [pin]);
  return { status, data };
}

const note = (s: Status) =>
  s === 'loading' ? 'Looking up your PIN code…'
  : s === 'ok' ? 'Filled in from your PIN code. You can edit any field.'
  : s === 'notfound' ? 'We could not find that PIN code. Check it, or type your city and state below.'
  : s === 'unavailable' ? 'PIN lookup is unavailable right now. Please type your city and state below.'
  : 'Enter your 6-digit PIN code and we will fill in the rest.';

type Props = {
  defaults?: { pincode?: string; city?: string; state?: string; area?: string };
  localityName?: string; localityLabel?: string; showLocality?: boolean; required?: boolean;
  /** Show a "use my current location" button. Coordinates are posted as latitude and longitude. */
  gps?: boolean;
  /** Post the exact coordinates with the form. Leave off where the form does not store a location. */
  postCoords?: boolean;
  /** With gps, the PIN code becomes optional once a location is captured. */
  pinOptionalWithGps?: boolean;
  /** Ask for the PIN code only. City and state are filled in from it, and their boxes open when that fails or on "Change". */
  compact?: boolean;
};

/** PIN code first, then state, city and locality. Auto-fills from the PIN; every field stays editable. */
export default function LocationFields({ defaults, localityName = 'area', localityLabel = 'Locality or area', showLocality = true, required = true, gps = false, postCoords = true, pinOptionalWithGps = false, compact = false }: Props) {
  const [fix, setFix] = useState<GpsFix | null>(null);
  const [gpsState, setGpsState] = useState<'idle' | 'asking' | 'ok' | 'denied'>('idle');
  const [place, setPlace] = useState<GeoPlace | null>(null);
  const [geoFailed, setGeoFailed] = useState(false);
  const askGps = async () => {
    setGpsState('asking'); setGeoFailed(false);
    const f = await getPosition();
    if (!f) { setGpsState('denied'); return; }
    setFix(f);
    const g = await reverseGeocode(f);
    if (g && (g.pincode || g.city)) {
      // the detected place wins over anything typed earlier; every field stays editable afterwards
      touched.current = { state: true, city: true, area: true };
      if (g.pincode) setPin(g.pincode);
      if (g.state) setState(g.state);
      if (g.city) setCity(g.city);
      if (showLocality && g.locality) setArea(g.locality);
      setPlace(g);
    } else setGeoFailed(true);
    setGpsState('ok');
  };
  const id = useId();
  const [pin, setPin] = useState(defaults?.pincode ?? '');
  const [state, setState] = useState(defaults?.state ?? '');
  const [city, setCity] = useState(defaults?.city ?? '');
  const [area, setArea] = useState(defaults?.area ?? '');
  const touched = useRef({ state: !!defaults?.state, city: !!defaults?.city, area: !!defaults?.area });
  const { status, data } = usePinLookup(pin);
  const [opened, setOpened] = useState(!compact);
  const full = opened || status === 'notfound' || status === 'unavailable';

  useEffect(() => {
    if (status !== 'ok' || !data) return;
    if (!touched.current.state && data.state) setState(data.state);
    if (!touched.current.city && data.city) setCity(data.city);
    if (!touched.current.area && showLocality && data.localities?.length === 1) setArea(data.localities[0]);
  }, [status, data, showLocality]);

  const onCity = (v: string) => {
    touched.current.city = true; setCity(v);
    const s = CITY_STATE[v.trim().toLowerCase()];
    if (s && !touched.current.state) setState(s);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {gps && (
        <div className="sm:col-span-2">
          <button type="button" onClick={askGps} disabled={gpsState === 'asking'} className="btn-outline w-full sm:w-auto">
            {gpsState === 'ok' ? <Check className="h-4 w-4 text-brand" aria-hidden /> : <Crosshair className="h-4 w-4" aria-hidden />}
            {gpsState === 'asking' ? 'Finding your address…' : gpsState === 'ok' ? 'Location detected' : 'Use my current location'}
          </button>
          {fix && postCoords && <><input type="hidden" name="latitude" value={fix.latitude} /><input type="hidden" name="longitude" value={fix.longitude} /></>}
          {place ? (
            <p role="status" aria-live="polite" className="mt-2 inline-flex max-w-full items-start gap-1.5 rounded-full border border-sage/25 bg-sage-soft px-3 py-1.5 text-xs font-medium text-sage">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /><span className="min-w-0">Location detected: {placeLabel(place)}. Check the details below and edit if needed.</span>
            </p>
          ) : (
            <p className="mt-1.5 text-base text-muted" aria-live="polite">
              {gpsState === 'asking' ? 'Finding your address…'
                : gpsState === 'ok' && geoFailed ? 'We found you but could not work out the address. Please enter your PIN code below.'
                : gpsState === 'denied' ? 'Location is blocked or unavailable. No problem, enter your PIN code below instead.'
                : 'Optional. We fill in the address for you. Your exact location stays private.'}
            </p>
          )}
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-pin`} className="label">PIN code</label>
        <input id={`${id}-pin`} name="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[1-9][0-9]{5}" required={!(gps && pinOptionalWithGps && !!fix)}
          value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="560001" className="input max-w-[12rem] tabular-nums" aria-describedby={`${id}-note`} />
        <p id={`${id}-note`} className={`mt-1.5 text-base ${status === 'unavailable' || status === 'notfound' ? 'text-ink' : 'text-muted'}`} aria-live="polite">{full || status !== 'ok' ? (compact && status === 'idle' ? 'So we can find a partner near you.' : note(status)) : <><strong className="text-ink">{[city, state].filter(Boolean).join(', ')}</strong> <button type="button" onClick={() => setOpened(true)} className="ml-1 font-semibold text-brand underline underline-offset-2">Change</button></>}</p>
      </div>
      {!full && <><input type="hidden" name="state" value={state} /><input type="hidden" name="city" value={city} /></>}
      {full && <>
      <div>
        <label htmlFor={`${id}-state`} className="label">State</label>
        <input id={`${id}-state`} name="state" list={`${id}-states`} value={state} onChange={(e) => { touched.current.state = true; setState(e.target.value); }} required={required} autoComplete="address-level1" className="input" />
        <datalist id={`${id}-states`}>{STATES.map((s) => <option key={s} value={s} />)}</datalist>
      </div>
      <div>
        <label htmlFor={`${id}-city`} className="label">City or town</label>
        <input id={`${id}-city`} name="city" list={`${id}-cities`} value={city} onChange={(e) => onCity(e.target.value)} required={required} autoComplete="address-level2" placeholder="Search or type your town" className="input" />
        <datalist id={`${id}-cities`}>{ALL_CITIES.map((c) => <option key={c} value={c} />)}</datalist>
      </div>
      {showLocality && (
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-area`} className="label">{localityLabel}</label>
          <input id={`${id}-area`} name={localityName} list={`${id}-loc`} value={area} onChange={(e) => { touched.current.area = true; setArea(e.target.value); }} required={required} placeholder="Indiranagar, Civic Center" className="input" />
          <datalist id={`${id}-loc`}>{Array.from(new Set([...(place?.localities ?? []), ...(data?.localities ?? [])])).map((l) => <option key={l} value={l} />)}</datalist>
        </div>
      )}
      </>}
    </div>
  );
}

/** Just a searchable city input (no PIN), for account forms. */
export function CityField({ name = 'city', label = 'City or town', defaultValue = '', required = true }: { name?: string; label?: string; defaultValue?: string; required?: boolean }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={name} list={`${id}-l`} defaultValue={defaultValue} required={required} autoComplete="address-level2" placeholder="Search or type your town" className="input" />
      <datalist id={`${id}-l`}>{ALL_CITIES.map((c) => <option key={c} value={c} />)}</datalist>
    </div>
  );
}
