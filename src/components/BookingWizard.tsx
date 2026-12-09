'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Footprints, Home, Scissors, PartyPopper, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { createBooking } from '@/app/actions/bookings';
import { bookingSchema } from '@/lib/schemas';
import { usePinLookup, getPosition, reverseGeocode, placeLabel } from '@/components/LocationFields';
import { PIN_RE } from '@/lib/places';
const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ');

type Svc = { id: string; title: string; category: string; description: string; base_price_inr: number; duration_mins: number; city: string; event_starts_at: string | null };
type Pet = { id: string; name: string; species: string; breed: string | null };

const CAT: Record<string, { label: string; icon: typeof Footprints }> = {
  walking: { label: 'Dog walking', icon: Footprints },
  boarding: { label: 'Boarding', icon: Home },
  grooming: { label: 'Grooming', icon: Scissors },
  event: { label: 'Events', icon: PartyPopper },
};

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const when = (d: string | Date) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(d));
const duration = (m: number) => (m >= 1440 ? 'per night' : m >= 60 ? `${m / 60 === Math.floor(m / 60) ? m / 60 : (m / 60).toFixed(1)} hr` : `${m} min`);

export default function BookingWizard({
  services,
  pets,
  defaultArea,
  defaultAddress,
  error,
}: {
  services: Svc[];
  pets: Pet[];
  defaultArea: { pincode: string; locality: string; city: string };
  defaultAddress: string;
  error?: string;
}) {
  const [step, setStep] = useState(1);
  const [pin, setPin] = useState(defaultArea.pincode);
  const [locality, setLocality] = useState(defaultArea.locality);
  const [city, setCity] = useState(defaultArea.city);
  const touched = useRef({ city: !!defaultArea.city, locality: !!defaultArea.locality });
  const lookup = usePinLookup(pin);
  const [gps, setGps] = useState<'idle' | 'asking' | 'ok' | 'fail'>('idle');
  const [detected, setDetected] = useState('');
  async function useMyLocation() {
    setGps('asking');
    const f = await getPosition();
    const g = f ? await reverseGeocode(f) : null;
    if (!g || !(g.pincode || g.city)) { setGps('fail'); return; }
    touched.current = { city: true, locality: true };
    if (g.pincode) setPin(g.pincode);
    if (g.city) setCity(g.city);
    if (g.locality) setLocality(g.locality);
    setDetected(placeLabel(g)); setGps('ok');
  }
  useEffect(() => {
    if (lookup.status !== 'ok' || !lookup.data) return;
    if (!touched.current.city && lookup.data.city) setCity(lookup.data.city);
    if (!touched.current.locality && lookup.data.localities?.length === 1) setLocality(lookup.data.localities[0]);
  }, [lookup.status, lookup.data]);
  const [cat, setCat] = useState('all');
  const [serviceId, setServiceId] = useState('');
  const [petId, setPetId] = useState(pets[0]?.id ?? '');
  const [local, setLocal] = useState('');
  const [address, setAddress] = useState(defaultAddress);
  const [notes, setNotes] = useState('');
  const [method, setMethod] = useState<'upi_qr' | 'razorpay' | 'cash'>('upi_qr');
  const [problem, setProblem] = useState(error ?? '');

  const service = services.find((s) => s.id === serviceId);
  const isEvent = service?.category === 'event';
  const visible = useMemo(() => services.filter((s) => cat === 'all' || s.category === cat), [services, cat]);
  const minLocal = useMemo(() => {
    const d = new Date(Date.now() + 60 * 60 * 1000);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }, []);
  const iso = isEvent && service?.event_starts_at ? service.event_starts_at : local ? new Date(local).toISOString() : '';

  function next() {
    setProblem('');
    if (step === 1) {
      if (!serviceId) return setProblem('Choose a service to continue');
      return setStep(2);
    }
    if (step === 2) {
      if (!petId) return setProblem('Add a pet first, then come back to book');
      if (!isEvent && !local) return setProblem('Choose a date and time');
      if (!isEvent && new Date(local).getTime() < Date.now() + 30 * 60 * 1000) return setProblem('Choose a time at least 30 minutes from now');
      if (!PIN_RE.test(pin)) return setProblem('Enter the 6-digit PIN code of the visit address');
      if (locality.trim().length < 2) return setProblem('Enter your neighbourhood or locality');
      if (city.trim().length < 2) return setProblem('Enter your city or town');
      const r = bookingSchema.pick({ pet_id: true, address: true }).safeParse({ pet_id: petId, address });
      if (!r.success) return setProblem(r.error.issues[0].message);
      return setStep(3);
    }
  }

  const steps = ['Service', 'Details', 'Review and pay'];

  return (
    <div>
      <ol className="mb-8 flex items-center gap-2 text-sm font-semibold" aria-label="Progress">
        {steps.map((t, i) => (
          <li key={t} className="flex flex-1 items-center gap-2">
            <span className={cx('grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs', step > i + 1 ? 'bg-brand text-white' : step === i + 1 ? 'bg-brand text-white' : 'bg-gray-100 text-gray-500')}>
              {step > i + 1 ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={cx('hidden sm:inline', step === i + 1 ? 'text-ink' : 'text-gray-500')}>{t}</span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-line" />}
          </li>
        ))}
      </ol>

      {problem && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{problem}</p>}

      {step === 1 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {['all', 'walking', 'boarding', 'grooming', 'event'].map((c) => (
                <button key={c} type="button" onClick={() => setCat(c)} className={cx('rounded-full border px-3 py-1.5 text-xs font-semibold', cat === c ? 'border-brand bg-brand text-white' : 'border-line hover:border-ink')}>
                  {c === 'all' ? 'All' : CAT[c].label}
                </button>
              ))}
            </div>
          </div>
          {visible.length === 0 ? (
            <p className="card p-6 text-sm text-gray-600">No services in this category yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {visible.map((s) => {
                const I = CAT[s.category].icon;
                const on = s.id === serviceId;
                return (
                  <button key={s.id} type="button" onClick={() => setServiceId(s.id)} aria-pressed={on} className={cx('card p-5 text-left transition', on ? 'border-brand ring-2 ring-brand-soft' : 'hover:border-ink')}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-surface text-ink"><I className="h-5 w-5" /></span>
                      <span className="text-right">
                        <span className="block text-lg font-semibold">{inr(s.base_price_inr)}</span>
                        <span className="text-xs text-gray-500">{duration(s.duration_mins)}</span>
                      </span>
                    </div>
                    <p className="mt-3 font-semibold">{s.title}</p>
                    <p className="mt-1 line-clamp-3 text-sm text-gray-600">{s.description}</p>
                    {s.event_starts_at && <p className="mt-2 text-xs font-semibold text-brand">{when(s.event_starts_at)} · Venue: {s.city}</p>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="card space-y-5 p-6">
          {pets.length === 0 ? (
            <p className="text-sm">You have no pets yet. <Link href="/pets/new" className="font-semibold text-brand underline">Add a pet</Link>, then come back to book.</p>
          ) : (
            <div>
              <label htmlFor="pet" className="label">Which pet is this for?</label>
              <select id="pet" value={petId} onChange={(e) => setPetId(e.target.value)} className="input">
                {pets.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.breed || p.species})</option>)}
              </select>
            </div>
          )}
          {isEvent ? (
            <p className="rounded-lg bg-brand-soft px-4 py-3 text-sm"><strong>{service?.title}</strong> takes place on {service?.event_starts_at && when(service.event_starts_at)}.</p>
          ) : (
            <div>
              <label htmlFor="when" className="label">Date and time</label>
              <input id="when" type="datetime-local" min={minLocal} value={local} onChange={(e) => setLocal(e.target.value)} className="input" />
            </div>
          )}
          <fieldset className="rounded-lg border border-line p-4">
            <legend className="px-1 text-sm font-medium">Your neighbourhood</legend>
            <button type="button" onClick={useMyLocation} disabled={gps === 'asking'} className="btn-outline btn-sm mb-3">{gps === 'asking' ? 'Finding your address…' : 'Use my current location'}</button>
            {gps === 'ok' && <p role="status" className="mb-3 inline-flex items-start gap-1.5 rounded-full border border-sage/25 bg-sage-soft px-3 py-1.5 text-xs font-medium text-sage"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />Location detected: {detected}</p>}
            {gps === 'fail' && <p role="alert" className="mb-3 text-xs text-slate-700">We could not detect your address. Please enter your PIN code below.</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="b-pin" className="label">PIN code</label>
                <input id="b-pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="560001" className="input tabular-nums" />
              </div>
              <div>
                <label htmlFor="b-city" className="label">City or town</label>
                <input id="b-city" value={city} onChange={(e) => { touched.current.city = true; setCity(e.target.value); }} autoComplete="address-level2" className="input" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="b-loc" className="label">Neighbourhood or locality</label>
                <input id="b-loc" list="b-loc-list" value={locality} onChange={(e) => { touched.current.locality = true; setLocality(e.target.value); }} placeholder="Indiranagar, Civic Center" className="input" />
                <datalist id="b-loc-list">{(lookup.data?.localities ?? []).map((l) => <option key={l} value={l} />)}</datalist>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">{defaultArea.pincode ? 'Filled in from your saved location. You can change it for this booking.' : 'We match a trained partner near this PIN code.'}</p>
          </fieldset>
          <div>
            <label htmlFor="addr" className="label">{isEvent ? 'Your address (for records)' : 'Address for the visit'}</label>
            <textarea id="addr" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className="input" placeholder="Flat, building, area, landmark, pincode" />
          </div>
          <div>
            <label htmlFor="notes" className="label">Anything your partner should know? <span className="font-normal text-gray-500">(optional)</span></label>
            <textarea id="notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="input" placeholder="Gate code, leash location, feeding instructions…" />
          </div>
        </div>
      )}

      {step === 3 && service && (
        <form action={createBooking} className="space-y-5">
          <input type="hidden" name="service_id" value={serviceId} />
          <input type="hidden" name="pet_id" value={petId} />
          <input type="hidden" name="scheduled_at" value={iso} />
          <input type="hidden" name="address" value={address} />
          <input type="hidden" name="special_instructions" value={notes} />
          <input type="hidden" name="area_pin" value={pin} />
          <input type="hidden" name="area_locality" value={locality} />
          <input type="hidden" name="area_city" value={city} />
          <input type="hidden" name="method" value={method} />
          <div className="card divide-y divide-line">
            {[
              ['Service', service.title],
              ['Pet', pets.find((p) => p.id === petId)?.name ?? ''],
              ['When', iso ? when(iso) : ''],
              ['Neighbourhood', `${locality}, ${city} ${pin}`],
              ['Address', address],
              ...(notes ? [['Notes', notes]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 px-5 py-3 text-sm">
                <span className="text-gray-500">{k}</span>
                <span className="text-right font-medium">{v}</span>
              </div>
            ))}
            <div className="flex justify-between px-5 py-4">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-semibold text-brand">{inr(service.base_price_inr)}</span>
            </div>
          </div>
          <fieldset>
            <legend className="label">How would you like to pay?</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {([['upi_qr', 'UPI QR', 'Scan and pay'], ['razorpay', 'Card or UPI', 'Through Razorpay'], ['cash', 'Cash', 'Pay your partner']] as const).map(([m, t, d]) => (
                <button key={m} type="button" onClick={() => setMethod(m)} aria-pressed={method === m} className={cx('card p-4 text-left', method === m ? 'border-brand bg-brand-soft' : 'hover:border-ink')}>
                  <span className="block font-semibold">{t}</span>
                  <span className="text-xs text-gray-600">{d}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <button className="btn-primary btn-lg w-full">Confirm booking</button>
          <p className="text-center text-xs text-gray-500">You will pay on the next screen. Nothing is charged yet.</p>
        </form>
      )}

      {step < 3 && (
        <div className="mt-6 flex justify-between">
          <button type="button" onClick={() => { setProblem(''); setStep(step - 1); }} disabled={step === 1} className="btn-outline"><ArrowLeft className="h-4 w-4" />Back</button>
          <button type="button" onClick={next} className="btn-primary">Continue<ArrowRight className="h-4 w-4" /></button>
        </div>
      )}
      {step === 3 && (
        <button type="button" onClick={() => setStep(2)} className="mt-4 text-sm font-medium text-gray-600 underline">Edit details</button>
      )}
    </div>
  );
}
