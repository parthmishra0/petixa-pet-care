import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Sends people who came to work with pets to the short registration, before they fill in a pet owner's form. */
export default function WorkWithPets({ className = '' }: { className?: string }) {
  return (
    <Link href="/join" className={`flex items-center justify-between gap-3 rounded-[var(--r-input)] bg-brand-soft px-5 py-4 transition-colors duration-150 hover:bg-blush focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`}>
      <span><span className="block text-lg font-bold">Want to work as a dog walker or sitter?</span><span className="font-semibold text-brand-dark">Register here instead</span></span>
      <ArrowRight className="h-6 w-6 shrink-0 text-brand" aria-hidden />
    </Link>
  );
}
