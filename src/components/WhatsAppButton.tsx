'use client';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ href }: { href: string }) {
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Petixa on WhatsApp"
      className="wa-float no-print press fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-[var(--r-btn)] bg-brand px-4 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
