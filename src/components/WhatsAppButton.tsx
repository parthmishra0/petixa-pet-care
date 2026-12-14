'use client';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function WhatsAppButton({ href }: { href: string }) {
  const path = usePathname();
  if (path.startsWith('/admin') || path === '/login' || path === '/signup') return null;
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Petixa on WhatsApp" title="Chat with Petixa on WhatsApp"
      className="wa-float no-print press fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-brand focus-visible:ring-offset-2 ring-4 ring-white/80 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
