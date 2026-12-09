'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Crosshair, MapPin, X, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getPosition, reverseGeocode, placeLabel, usePinLookup } from '@/components/LocationFields';
import { PIN_RE } from '@/lib/places';

const FLAG = 'petixa_loc_sync';
const hasFlag = () => typeof document !== 'undefined' && document.cookie.split('; ').some((c) => c.startsWith(`${FLAG}=`));
const clearFlag = () => { document.cookie = `${FLAG}=; Max-Age=0; path=/; SameSite=Lax`; };

async function permission(): Promise<'granted' | 'denied' | 'prompt'> {
  try {
    if (!navigator.permissions) return 'prompt';
    const r = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
    return r.state as 'granted' | 'denied' | 'prompt';
  } catch { return 'prompt'; }
}

type Props = { signedIn: boolean; hasLocation: boolean; variant?: 'bar' | 'card' };

/**
 * Keeps a signed-in user's neighbourhood location fresh.
 * - On every fresh sign-in, if the browser already allows location, it updates silently.
 * - Otherwise it shows a 1-tap "Update my neighbourhood location" bar, with a PIN code fallback if GPS is blocked.
 */
export default function LocationSync({ signedIn, hasLocation, variant = 'bar' }: Props) {
  const router = useRouter();
  const [show, setShow] = useState(variant === 'card' && signedIn && !hasLocation);
  const [busy, setBusy] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [done, setDone] = useState(false);
  const [detected, setDetected] = useState('');
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  const { status, data } = usePinLookup(pin);

  const saveGps = useCallback(async (silent: boolean) => {
    const fix = await getPosition();
    if (!fix) { if (!silent) { setBlocked(true); setShow(true); } return false; }
    const g = await reverseGeocode(fix);
    const { error } = await createClient().rpc('set_my_location', { p_lat: fix.latitude, p_lng: fix.longitude, p_source: 'gps', p_pincode: g?.pincode || null, p_locality: g?.locality || null, p_city: g?.city || null, p_state: g?.state || null });
    if (error) { if (!silent) setErr('Could not save your location. Please try again.'); return false; }
    setDetected(g ? placeLabel(g) : '');
    clearFlag(); setDone(true); setShow(variant === 'card'); router.refresh();
    return true;
  }, [router, variant]);

  useEffect(() => {
    if (!signedIn || variant === 'card') return;
    let live = true;
    (async () => {
      const fresh = hasFlag();
      if (!fresh && hasLocation) return;
      const perm = await permission();
      if (!live) return;
      if (perm === 'granted') { if (await saveGps(true)) return; }
      if (perm === 'denied') setBlocked(true);
      if (!fresh && sessionStorage.getItem('petixa_loc_dismissed')) return;
      setShow(true);
    })();
    return () => { live = false; };
  }, [signedIn, hasLocation, saveGps, variant]);

  const onTap = async () => { setBusy(true); setErr(''); await saveGps(false); setBusy(false); };
  const savePin = async () => {
    if (!PIN_RE.test(pin)) { setErr('Enter a valid 6-digit PIN code.'); return; }
    setBusy(true); setErr('');
    const { error } = await createClient().rpc('set_my_location', { p_lat: null, p_lng: null, p_source: 'pincode', p_pincode: pin, p_locality: data?.localities?.length === 1 ? data.localities[0] : null, p_city: status === 'ok' ? data?.city ?? null : null, p_state: status === 'ok' ? data?.state ?? null : null });
    setBusy(false);
    if (error) { setErr('Could not save your PIN code. Please try again.'); return; }
    clearFlag(); setDone(true); setShow(variant === 'card'); router.refresh();
  };
  const dismiss = () => { try { sessionStorage.setItem('petixa_loc_dismissed', '1'); } catch { /* ignore */ } clearFlag(); setShow(false); };

  if (!signedIn || (!show && !done)) return null;
  const card = variant === 'card';
  return (
    <div role="region" aria-label="Neighbourhood location" className={card ? 'card p-6' : 'border-b border-gray-100 bg-surface'}>
      <div className={card ? '' : 'container-page flex flex-col gap-3 py-2.5 sm:flex-row sm:items-center sm:justify-between'}>
        <p className={`flex items-start gap-2 text-sm ${card ? 'font-semibold' : 'text-slate-700'}`}>
          {done ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /> : <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />}
          <span>{done ? (detected ? `Location detected: ${detected}. Saved privately; only you and Petixa admins can see it.` : 'Location saved. Only you and Petixa admins can see it.') : card ? 'Share your neighbourhood location to see care partners near your home.' : 'Update your neighbourhood location so we can show care near your home.'}</span>
        </p>
        {!done && (
          <div className="flex flex-wrap items-center gap-2">
            {!blocked && <button type="button" onClick={onTap} disabled={busy} className="btn-primary btn-sm"><Crosshair className="h-3.5 w-3.5" aria-hidden />{busy ? 'Finding you…' : 'Update my neighbourhood location'}</button>}
            <div className="flex items-center gap-2">
              <label htmlFor={`loc-pin-${variant}`} className="sr-only">PIN code</label>
              <input id={`loc-pin-${variant}`} inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder={blocked ? 'Enter your PIN code' : 'or PIN code'} className="input !h-9 !w-36 !py-1 tabular-nums" />
              <button type="button" onClick={savePin} disabled={busy || pin.length !== 6} className="btn-outline btn-sm">Save</button>
            </div>
            {!card && <button type="button" onClick={dismiss} aria-label="Dismiss" className="btn-ghost btn-sm !px-2"><X className="h-4 w-4" /></button>}
          </div>
        )}
      </div>
      {(blocked || err) && !done && <p role="alert" className={`text-xs text-slate-700 ${card ? 'mt-3' : 'container-page pb-2'}`}>{err || 'Your browser is blocking location access, so use your PIN code instead.'}</p>}
    </div>
  );
}
