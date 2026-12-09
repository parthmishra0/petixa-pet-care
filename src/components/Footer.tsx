import Link from 'next/link';
import { Logo } from '@/components/ui';

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-gray-300">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Walks, stays, grooming and community events for pets in Bengaluru, Bhilai and Raipur. Every visit is done by a handler Petixa has vetted and trained.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Petixa</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#services" className="hover:text-white">Services and events</Link></li>
            <li><Link href="/#how" className="hover:text-white">How it works</Link></li>
            <li><Link href="/providers" className="hover:text-white">Find a provider</Link></li>
            <li><Link href="/providers/apply" className="hover:text-white">Become a provider</Link></li>
            <li><Link href="/aasra-ghar" className="hover:text-white">Aasra Ghar</Link></li>
            <li><Link href="/#faq" className="hover:text-white">Questions</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Legal</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-400">© {new Date().getFullYear()} Petixa Pet Care. All rights reserved.</div>
    </footer>
  );
}
