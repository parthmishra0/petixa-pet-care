'use client';
import LocationFields from '@/components/LocationFields';
import { useRef, useState, useTransition } from 'react';
import { ImagePlus, X, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { submitAasraApplication } from '@/app/actions/aasra';
import { HOME_TYPES, FOSTER_DURATIONS, FOSTER_ANIMALS, PHOTO_BUCKET, PHOTO_MIN, PHOTO_MAX, PHOTO_MAX_BYTES, PHOTO_RAW_MAX_BYTES, PHOTO_TYPES } from '@/lib/aasra';

function YesNo({ name, value, onChange, legend }: { name: string; value: boolean; onChange: (v: boolean) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="inline-flex overflow-hidden rounded-[var(--r-input)] border border-line" role="radiogroup">
        {([['yes', 'Yes', true], ['no', 'No', false]] as const).map(([v, l, b]) => (
          <label key={v} className={`cursor-pointer px-5 py-2 text-sm font-medium transition-colors duration-150 ${value === b ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-surface'}`}>
            <input type="radio" name={name} value={v} checked={value === b} onChange={() => onChange(b)} className="sr-only" />{l}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Decode any phone photo (JPEG, PNG, WebP, HEIC where the browser supports it), cap the long edge and re-encode as JPEG under the 5 MB bucket limit. */
async function shrink(file: File): Promise<File> {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) throw new Error('decode');
  let edge = 1600, q = 0.82;
  for (let i = 0; i < 5; i++) {
    const k = Math.min(1, edge / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('canvas');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, 'image/jpeg', q));
    if (blob && blob.size <= PHOTO_MAX_BYTES * 0.9) { bmp.close?.(); return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }); }
    edge = Math.round(edge * 0.8); q = Math.max(0.6, q - 0.06);
  }
  bmp.close?.();
  throw new Error('size');
}

export type AasraPrefill = { full_name?: string; phone?: string; email?: string; pincode?: string; city?: string; state?: string; area?: string };
export default function AasraApplyForm({ initialError, prefill = {} }: { initialError?: string; prefill?: AasraPrefill }) {
  const [error, setError] = useState(initialError ?? '');
  const [files, setFiles] = useState<File[]>([]);
  const [pets, setPets] = useState(false);
  const [medical, setMedical] = useState(false);
  const [rescue, setRescue] = useState(false);
  const [busy, setBusy] = useState(false);
  const [, start] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [working, setWorking] = useState(false);
  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list);
    if (fileRef.current) fileRef.current.value = '';
    setError('');
    setWorking(true);
    const next = [...files];
    for (const f of picked) {
      const ext = f.name.toLowerCase().split('.').pop() ?? '';
      const okType = PHOTO_TYPES.includes(f.type) || ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif'].includes(ext);
      if (!okType) { setError(`${f.name} is not a JPG, PNG, WebP or HEIC image.`); continue; }
      if (f.size > PHOTO_RAW_MAX_BYTES) { setError(`${f.name} is larger than 30 MB. Choose a smaller photo.`); continue; }
      if (next.length >= PHOTO_MAX) { setError(`You can add up to ${PHOTO_MAX} photos.`); break; }
      try { next.push(await shrink(f)); }
      catch { setError(`${f.name} could not be read on this phone. If it is a HEIC photo, take a new one or choose a JPG.`); }
    }
    setFiles(next);
    setWorking(false);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (files.length < PHOTO_MIN) {
      setError(`Please attach at least ${PHOTO_MIN} photos of the space where an animal would stay. You have added ${files.length}.`);
      document.getElementById('photos')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!formRef.current?.reportValidity()) return;
    setBusy(true);
    try {
      const id = crypto.randomUUID();
      const supabase = createClient();
      const paths: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const path = `${id}/${i}.jpg`;
        let upErr: unknown = null;
        for (let attempt = 0; attempt < 3; attempt++) {
          const r = await supabase.storage.from(PHOTO_BUCKET).upload(path, files[i], { contentType: 'image/jpeg', upsert: false });
          upErr = r.error; if (!upErr || /exist|duplicate/i.test(String((r.error as { message?: string })?.message))) { upErr = null; break; }
          await new Promise((res) => setTimeout(res, 800 * (attempt + 1)));
        }
        if (upErr) throw new Error(`Photo ${i + 1} could not be uploaded. Check your connection and try again.`);
        paths.push(path);
      }
      const fd = new FormData(formRef.current!);
      fd.set('id', id);
      fd.set('photo_paths', JSON.stringify(paths));
      start(() => { void submitAasraApplication(fd); });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  const sect = 'rounded-[var(--r-card)] border border-line bg-white p-6 space-y-5';
  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && <div role="alert" className="flex items-start gap-2 rounded-[var(--r-input)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} /><span>{error}</span></div>}

      <section className={sect}>
        <h2 className="text-base font-semibold tracking-tight">About you</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="full_name" className="label">Full name</label><input id="full_name" name="full_name" required autoComplete="name" defaultValue={prefill.full_name ?? ""} className="input" /></div>
          <div><label htmlFor="phone" className="label">Phone (WhatsApp)</label><input id="phone" name="phone" type="tel" required autoComplete="tel" defaultValue={prefill.phone ?? ""} placeholder="98450 12345" className="input" /></div>
          <div><label htmlFor="email" className="label">Email</label><input id="email" name="email" type="email" required autoComplete="email" defaultValue={prefill.email ?? ""} className="input" /></div>
          <div className="sm:col-span-2"><LocationFields gps postCoords={false} defaults={{ pincode: prefill.pincode, city: prefill.city, state: prefill.state, area: prefill.area }} /></div>
        </div>
      </section>

      <section className={sect}>
        <h2 className="text-base font-semibold tracking-tight">Your home</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="home_type" className="label">Home type</label><select id="home_type" name="home_type" required defaultValue="" className="input"><option value="" disabled>Select</option>{Object.entries(HOME_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div><label htmlFor="animals" className="label">Animals you can foster</label><select id="animals" name="animals" required defaultValue="" className="input"><option value="" disabled>Select</option>{Object.entries(FOSTER_ANIMALS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div><label htmlFor="duration" className="label">Typical time you can host</label><select id="duration" name="duration" required defaultValue="" className="input"><option value="" disabled>Select</option>{Object.entries(FOSTER_DURATIONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        </div>
        <div><label htmlFor="indoor_space" className="label">Indoor space you could offer</label><textarea id="indoor_space" name="indoor_space" required rows={3} placeholder="A spare room with a tiled floor and a door that closes, or a balcony with a grille." className="input" /></div>
        <YesNo name="has_pets" value={pets} onChange={setPets} legend="Do you have pets at home already?" />
        {pets && <div><label htmlFor="pets_note" className="label">Tell us about them</label><input id="pets_note" name="pets_note" placeholder="One vaccinated Indie dog, friendly with others" className="input" /></div>}
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" name="household_consent" required className="mt-0.5 h-4 w-4 accent-brand" /><span>Everyone I live with (family or roommates) agrees to host a foster animal.</span></label>
      </section>

      <section className={sect}>
        <h2 className="text-base font-semibold tracking-tight">Training and experience</h2>
        <YesNo name="medical_training" value={medical} onChange={setMedical} legend="Any medical, first-aid, para-vet or wound-care training?" />
        {medical && <div><label htmlFor="medical_details" className="label">Please specify</label><textarea id="medical_details" name="medical_details" required rows={2} placeholder="Course, certificate or work, and when" className="input" /></div>}
        <YesNo name="rescue_experience" value={rescue} onChange={setRescue} legend="Any past rescue, fostering or NGO volunteering experience?" />
        {rescue && <div><label htmlFor="rescue_details" className="label">Please describe</label><textarea id="rescue_details" name="rescue_details" required rows={3} placeholder="What you did, with which group, and for how long" className="input" /></div>}
      </section>

      <section className={sect} id="photos">
        <div>
          <h2 className="text-base font-semibold tracking-tight">Photos of your home</h2>
          <p className="mt-1 text-sm text-slate-600">Add at least {PHOTO_MIN} and up to {PHOTO_MAX} clear photos of the space where an animal would stay: the room, the floor, the door or grille, and the building entrance. Only the Aasra Ghar team can see them.</p>
        </div>
        <div>
          <input ref={fileRef} id="photo_input" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" multiple onChange={(e) => void addFiles(e.target.files)} className="sr-only" />
          <label htmlFor="photo_input" className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--r-btn)] border border-line bg-white px-4 py-2.5 text-sm font-medium transition-colors duration-150 hover:border-ink focus-within:ring-2 focus-within:ring-brand"><ImagePlus className="h-4 w-4" strokeWidth={1.75} />{working ? 'Preparing photos…' : 'Choose photos'}</label>
          <span className={`ml-3 text-sm ${files.length >= PHOTO_MIN ? 'text-slate-600' : 'text-red-700'}`} aria-live="polite">{files.length} of {PHOTO_MIN} to {PHOTO_MAX} added</span>
        </div>
        {files.length > 0 && (
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="relative aspect-square overflow-hidden rounded-[var(--r-input)] border border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={URL.createObjectURL(f)} alt={`Home photo ${i + 1}`} className="h-full w-full object-cover" />
                <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove photo ${i + 1}`} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-white/95 text-ink ring-1 ring-line"><X className="h-3.5 w-3.5" strokeWidth={2} /></button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <button disabled={busy || working} className="btn-primary btn-lg w-full">{busy ? 'Uploading and submitting…' : 'Submit my application'}</button>
      <p className="text-center text-xs text-slate-500">Your phone number, address details and photos are seen only by the Aasra Ghar team and are never shown publicly.</p>
    </form>
  );
}
