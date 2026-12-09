import Link from 'next/link';
import { PawPrint } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-soft text-brand"><PawPrint className="h-8 w-8" /></span>
        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-brand">Error 404</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">We could not find that page</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-600">The link may be old, or the page may have moved. Let us get you back to somewhere useful.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-primary">Go to home</Link>
          <Link href="/aasra-ghar" className="btn-outline">Meet Aasra Ghar animals</Link>
        </div>
      </div>
    </div>
  );
}
