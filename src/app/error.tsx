'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { PawPrint } from 'lucide-react';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-soft text-brand"><PawPrint className="h-8 w-8" /></span>
        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-brand">Error 500</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Something went wrong on our side</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-600">Please try again. If it keeps happening, tell us and quote this code so we can find it quickly.</p>
        {error.digest && <p className="mt-2 font-mono text-xs text-gray-500">Reference: {error.digest}</p>}
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={reset} className="btn-primary">Try again</button>
          <Link href="/" className="btn-outline">Go to home</Link>
        </div>
      </div>
    </div>
  );
}
