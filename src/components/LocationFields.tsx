'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { ALL_CITIES, CITY_STATE, STATES, PIN_RE } from '@/lib/places';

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
};

/** PIN code first, then state, city and locality. Auto-fills from the PIN; every field stays editable. */
export default function LocationFields({ defaults, localityName = 'area', localityLabel = 'Locality or area', showLocality = true, required = true }: Props) {
  const id = useId();
  const [pin, setPin] = useState(defaults?.pincode ?? '');
  const [state, setState] = useState(defaults?.state ?? '');
  const [city, setCity] = useState(defaults?.city ?? '');
  const [area, setArea] = useState(defaults?.area ?? '');
  const touched = useRef({ state: !!defaults?.state, city: !!defaults?.city, area: !!defaults?.area });
  const { status, data } = usePinLookup(pin);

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
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-pin`} className="label">PIN code</label>
        <input id={`${id}-pin`} name="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[1-9][0-9]{5}" required
          value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="560001" className="input max-w-[12rem] tabular-nums" aria-describedby={`${id}-note`} />
        <p id={`${id}-note`} className={`mt-1.5 text-xs ${status === 'unavailable' || status === 'notfound' ? 'text-slate-700' : 'text-slate-500'}`} aria-live="polite">{note(status)}</p>
      </div>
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
          <datalist id={`${id}-loc`}>{(data?.localities ?? []).map((l) => <option key={l} value={l} />)}</datalist>
        </div>
      )}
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
