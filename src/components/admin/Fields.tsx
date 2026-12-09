'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

const BUCKET = 'site-assets';
const MAX = 8 * 1024 * 1024;

export function ImageField({ name, label, defaultValue = '', folder, hint }: { name: string; label: string; defaultValue?: string; folder: string; hint?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    setErr('');
    if (!f.type.startsWith('image/')) return setErr('Choose an image file.');
    if (f.size > MAX) return setErr('That file is over 8 MB. Choose a smaller one.');
    setBusy(true);
    const sb = createClient();
    const safe = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '').slice(-60) || 'image';
    const path = `${folder}/${Date.now()}-${safe}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, f, { cacheControl: '31536000', contentType: f.type });
    setBusy(false);
    if (error) return setErr(error.message.includes('row-level security') ? 'Only admins can upload. Sign in again.' : 'Upload failed. Try again.');
    setUrl(sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
  }

  return (
    <div>
      <label className="label" htmlFor={`f-${name}`}>{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-surface bg-[length:12px_12px]">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="max-h-full max-w-full object-contain" />
          ) : <span className="text-[10px] text-gray-400">None</span>}
        </span>
        <div className="min-w-0 flex-1">
          <input id={`f-${name}`} name={name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Paste an image address, or upload a file" className="input" />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <label className={`btn-outline btn-sm cursor-pointer ${busy ? 'opacity-50' : ''}`}>
              {busy ? 'Uploading…' : 'Upload image'}
              <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={busy} />
            </label>
            {url && <button type="button" className="text-xs font-semibold text-gray-600 underline" onClick={() => setUrl('')}>Clear</button>}
            {hint && <span className="text-xs text-gray-500">{hint}</span>}
          </div>
          {err && <p role="alert" className="mt-1 text-xs font-medium text-red-700">{err}</p>}
        </div>
      </div>
    </div>
  );
}

export function ColorField({ name, label, defaultValue }: { name: string; label: string; defaultValue: string }) {
  const [v, setV] = useState(defaultValue);
  return (
    <div>
      <label className="label" htmlFor={`c-${name}`}>{label}</label>
      <div className="flex items-center gap-2">
        <input id={`c-${name}`} type="color" value={/^#[0-9a-f]{6}$/i.test(v) ? v : '#000000'} onChange={(e) => setV(e.target.value.toUpperCase())} className="h-10 w-12 cursor-pointer rounded border border-line bg-white p-1" />
        <input name={name} value={v} onChange={(e) => setV(e.target.value)} maxLength={7} className="input w-28 font-mono uppercase" aria-label={`${label} hex code`} />
      </div>
    </div>
  );
}

export function RangeField({ name, label, min, max, defaultValue, unit = 'px' }: { name: string; label: string; min: number; max: number; defaultValue: number; unit?: string }) {
  const [v, setV] = useState(defaultValue);
  return (
    <div>
      <label className="label" htmlFor={`r-${name}`}>{label}: <span className="font-semibold">{v}{unit}</span></label>
      <input id={`r-${name}`} name={name} type="range" min={min} max={max} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-brand" />
    </div>
  );
}
