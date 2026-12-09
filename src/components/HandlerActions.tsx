'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, CheckCircle2, Loader2, LogIn, LogOut, Send } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { handlerProgress } from '@/app/actions/handler';

async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? file), 'image/jpeg', 0.82));
}

export default function HandlerActions({ bookingId, status }: { bookingId: string; status: string }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (status === 'completed') {
    return (
      <div className="card flex items-center gap-3 border-green-200 bg-green-50 p-5 text-green-800">
        <CheckCircle2 className="h-5 w-5" />
        <p className="font-semibold">This session is complete. Your payout has been added to your earnings.</p>
      </div>
    );
  }
  if (status !== 'handler_assigned' && status !== 'in_progress') {
    return <div className="card p-5 text-sm text-gray-600">This booking is not ready for check-in yet.</div>;
  }

  async function run(action: 'check_in' | 'update' | 'check_out') {
    setError('');
    const file = fileRef.current?.files?.[0];
    if (action !== 'update' && !file) return setError('Take or choose a photo first. It is the proof the pet parent sees.');
    setBusy(true);
    try {
      let photoPath: string | null = null;
      if (file) {
        const supabase = createClient();
        const blob = await shrink(file);
        photoPath = `${bookingId}/${crypto.randomUUID()}.jpg`;
        const { error: upErr } = await supabase.storage.from('booking-proofs').upload(photoPath, blob, { contentType: 'image/jpeg' });
        if (upErr) throw new Error('The photo could not be uploaded. Check your connection and try again.');
      }
      const res = await handlerProgress({ bookingId, action, note, photoPath });
      if (!res.ok) throw new Error(res.error);
      setNote('');
      setPreview(null);
      if (fileRef.current) fileRef.current.value = '';
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card space-y-4 p-5">
      <h2 className="text-lg font-semibold">{status === 'handler_assigned' ? 'Start this session' : 'Session in progress'}</h2>
      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
      <div>
        <label htmlFor="proof" className="label">Photo</label>
        <input
          ref={fileRef}
          id="proof"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setPreview(f ? URL.createObjectURL(f) : null);
          }}
          className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
        />
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Selected proof" className="mt-3 h-32 w-32 rounded-lg border border-line object-cover" />
        )}
      </div>
      <div>
        <label htmlFor="note" className="label">Note for the pet parent</label>
        <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="input" placeholder="How is the pet doing? Anything they should know?" />
      </div>
      {status === 'handler_assigned' ? (
        <button onClick={() => run('check_in')} disabled={busy} className="btn-primary btn-lg w-full">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}Check in and start
        </button>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <button onClick={() => run('update')} disabled={busy} className="btn-outline">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Post an update
          </button>
          <button onClick={() => run('check_out')} disabled={busy} className="btn-primary">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}Check out and complete
          </button>
        </div>
      )}
      <p className="flex items-center gap-1.5 text-xs text-gray-500"><Camera className="h-3.5 w-3.5" />Check-in and check-out need a photo. Updates can be a note, a photo, or both.</p>
    </div>
  );
}
