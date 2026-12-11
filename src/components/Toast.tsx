'use client';
import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

/** A success message that slides up from the bottom. Short ones go away on their own; longer ones stay until dismissed so nothing important is missed. */
export default function Toast({ message, ms = 6000 }: { message: string; ms?: number }) {
  const [shown, setShown] = useState(true);
  useEffect(() => {
    setShown(true);
    if (message.length > 90) return;
    const t = setTimeout(() => setShown(false), ms);
    return () => clearTimeout(t);
  }, [message, ms]);
  if (!shown) return null;
  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[70] flex justify-center px-4 sm:bottom-8">
      <div role="status" aria-live="polite" className="toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-charcoal px-4 py-3 text-sm text-white shadow-lift">
        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success text-white"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /></span>
        <span className="min-w-0 flex-1 leading-snug">{message}</span>
        <button type="button" onClick={() => setShown(false)} aria-label="Dismiss" className="-m-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
