'use client';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ href }: { href: string }) {
  const path = usePathname();
  // Screens with their own controls along the bottom (swipe deck, chat box) skip it so nothing is covered.
  if (path.startsWith('/admin') || path.startsWith('/find/') || path.startsWith('/chat/')) return null;
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Petixa on WhatsApp"
      className="wa-float no-print soft-pulse group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-float transition-all duration-200 ease-out hover:bg-brand-dark active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-12 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 transition-transform duration-200 group-hover:-rotate-6 sm:h-5 sm:w-5" aria-hidden />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
