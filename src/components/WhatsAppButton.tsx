'use client';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ href }: { href: string }) {
  const path = usePathname();
  if (path.startsWith('/admin') || path === '/login' || path === '/signup') return null;
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Petixa on WhatsApp" title="Chat with Petixa on WhatsApp"
      className="wa-float no-print press fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lg transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
