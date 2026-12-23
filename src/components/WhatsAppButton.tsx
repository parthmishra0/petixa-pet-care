'use client';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function WhatsAppButton({ href }: { href: string }) {
  const path = usePathname();
  if (path.startsWith('/admin') || path === '/login' || path === '/signup') return null;
  // The care form has its own WhatsApp link, so phones keep the whole form clear.
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Petixa on WhatsApp" title="Chat with Petixa on WhatsApp"
      className={`wa-float no-print press fixed bottom-4 right-4 z-40 ${path === '/request-care' ? 'hidden sm:grid' : 'grid'} h-12 w-12 place-items-center sm:h-14 sm:w-14 rounded-full bg-brand text-white transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-brand focus-visible:ring-offset-2 ring-4 ring-white sm:bottom-6 sm:right-6`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
