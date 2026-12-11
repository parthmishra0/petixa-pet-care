'use client';

import { useEffect, useRef, useState } from 'react';
import { ImagePlus, X, Star, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export const MIN_PHOTOS = 4;
export const MAX_PHOTOS = 8;

/** Shrinks a phone photo to at most 1600px on the long side and saves it as a JPEG, so uploads stay small. */
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, bad) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => bad(new Error('decode'));
      i.src = url;
    });
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d')!.drawImage(img, 0, 0, w, h);
    return await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('encode'))), 'image/jpeg', 0.85));
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Photo picker for partner profiles: 4 to 8 photos, uploaded straight from the phone to the partner's own folder.
 * The first photo is the main one on the swipe card. The chosen photos go into a hidden "photos" field.
 */
export default function PartnerPhotos({ userId, initial = [], name = 'photos', onChange }: { userId: string; initial?: string[]; name?: string; onChange?: (urls: string[]) => void }) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(0);
  const [err, setErr] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const update = (next: string[]) => { setUrls(next); onChange?.(next); };

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setErr('');
    const room = MAX_PHOTOS - urls.length;
    const list = Array.from(files).slice(0, room);
    if (files.length > room) setErr(`You can add up to ${MAX_PHOTOS} photos.`);
    setBusy((b) => b + list.length);
    const supabase = createClient();
    const added: string[] = [];
    for (const f of list) {
      try {
        const blob = await shrink(f);
        const path = `${userId}/partner-${crypto.randomUUID()}.jpg`;
        const { error } = await supabase.storage.from('pets-and-rescues').upload(path, blob, { contentType: 'image/jpeg' });
        if (error) throw error;
        added.push(supabase.storage.from('pets-and-rescues').getPublicUrl(path).data.publicUrl);
      } catch {
        setErr('One photo could not be added. Please use a JPG or PNG photo and try again.');
      } finally {
        setBusy((b) => b - 1);
      }
    }
    if (added.length) update([...urls, ...added].slice(0, MAX_PHOTOS));
    if (input.current) input.current.value = '';
  };

  const remove = (u: string) => update(urls.filter((x) => x !== u));
  const makeMain = (u: string) => update([u, ...urls.filter((x) => x !== u)]);
  const left = Math.max(0, MIN_PHOTOS - urls.length);
  // Stops the surrounding form from being sent until there are enough photos.
  useEffect(() => { input.current?.setCustomValidity(left ? `Add at least ${MIN_PHOTOS} photos of yourself` : busy ? 'Wait for the photos to finish uploading' : ''); }, [left, busy]);

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      <div className="grid grid-cols-4 gap-2">
        {urls.map((u, i) => (
          <div key={u} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-sunken">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0
              ? <span className="absolute inset-x-1 bottom-1 rounded-md bg-ink/75 py-0.5 text-center text-[10px] font-semibold text-white">Main</span>
              : <button type="button" onClick={() => makeMain(u)} aria-label={`Make photo ${i + 1} the main photo`} className="absolute bottom-1 left-1 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-ink shadow"><Star className="h-3.5 w-3.5" aria-hidden /></button>}
            <button type="button" onClick={() => remove(u)} aria-label={`Remove photo ${i + 1}`} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-ink shadow"><X className="h-3.5 w-3.5" aria-hidden /></button>
          </div>
        ))}
        {Array.from({ length: busy }).map((_, i) => (
          <div key={`b${i}`} className="grid aspect-[3/4] place-items-center rounded-xl bg-sunken"><Loader2 className="h-5 w-5 animate-spin text-muted" aria-label="Uploading" /></div>
        ))}
        {urls.length + busy < MAX_PHOTOS && (
          <button type="button" onClick={() => input.current?.click()} className="grid aspect-[3/4] place-items-center rounded-xl border-2 border-dashed border-line bg-white text-muted transition-colors hover:border-brand hover:text-brand">
            <span className="flex flex-col items-center gap-1 text-xs font-semibold"><ImagePlus className="h-6 w-6" aria-hidden />Add</span>
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple className="sr-only" onChange={(e) => add(e.target.files)} aria-label="Add photos" />
      <p className={`mt-2 text-sm ${left ? 'font-medium text-brand' : 'text-muted'}`} aria-live="polite">
        {left ? `Add ${left} more photo${left === 1 ? '' : 's'}. Partners need at least ${MIN_PHOTOS}.` : `${urls.length} photos added. The first one is your main photo.`}
      </p>
      {err && <p className="mt-1 text-sm text-brand" role="alert">{err}</p>}
    </div>
  );
}
