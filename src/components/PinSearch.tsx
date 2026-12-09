'use client';
import { useEffect, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { usePinLookup } from '@/components/LocationFields';
import { PIN_RE } from '@/lib/places';

/** PIN search for the directory: a GET form, with a city hint from the PIN lookup. Other filters ride along as hidden fields. */
export default function PinSearch({ pin, city, hidden }: { pin: string; city: string; hidden: Record<string, string> }) {
  const [v, setV] = useState(pin);
  const [c, setC] = useState(city);
  const { status, data } = usePinLookup(v);
  useEffect(() => { if (status === 'ok' && data?.city) setC(data.city); }, [status, data]);
  return (
    <form method="get" action="/providers" className="mt-6 flex max-w-xl flex-col gap-2 sm:flex-row" role="search" aria-label="Search by PIN code">
      {Object.entries(hidden).map(([k, val]) => <input key={k} type="hidden" name={k} value={val} />)}
      <input type="hidden" name="city" value={c} />
      <div className="relative flex-1">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <label htmlFor="pin-search" className="sr-only">Your 6-digit PIN code</label>
        <input id="pin-search" name="pin" inputMode="numeric" maxLength={6} value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter your 6-digit PIN code" className="input !pl-9 tabular-nums" />
      </div>
      <button className="btn-primary" disabled={v.length > 0 && !PIN_RE.test(v)}><Search className="h-4 w-4" />Find nearby</button>
      {status === 'ok' && data?.city && <p className="text-xs text-slate-600 sm:hidden">{data.city}, {data.state}</p>}
    </form>
  );
}
