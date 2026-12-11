'use client';
import { useState } from 'react';

/** Phone photos are often 3 to 8 MB, more than a form can send. This shrinks them in the browser first. */
async function shrink(file: File, max = 1600, quality = 0.85): Promise<File> {
  if (!file.type.startsWith('image/')) return file;
  if (file.size < 700 * 1024 && file.type === 'image/jpeg') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', quality));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export default function PhotoInput({ id, name, required, className }: { id: string; name: string; required?: boolean; className?: string }) {
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const f = input.files?.[0];
    setErr('');
    if (!f) { setPreview(null); return; }
    setBusy(true);
    input.setCustomValidity('Your photo is still being prepared');
    const small = await shrink(f);
    try {
      const dt = new DataTransfer();
      dt.items.add(small);
      input.files = dt.files;
    } catch { /* older browsers keep the original file */ }
    if (small.size > 4 * 1024 * 1024) { setErr('This photo is too large. Please pick a smaller one.'); input.setCustomValidity('Photo too large'); }
    else input.setCustomValidity('');
    setPreview(URL.createObjectURL(small));
    setBusy(false);
  };

  return (
    <div>
      <input id={id} name={name} type="file" required={required} accept="image/jpeg,image/png,image/webp" onChange={onChange} className={className} />
      {busy && <p className="mt-1 text-xs text-muted" role="status">Preparing your photo…</p>}
      {err && <p className="mt-1 text-xs font-medium text-brand-dark" role="alert">{err}</p>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview && !busy && <img src={preview} alt="Your chosen photo" className="mt-2 h-24 w-24 rounded-xl object-cover" />}
    </div>
  );
}
