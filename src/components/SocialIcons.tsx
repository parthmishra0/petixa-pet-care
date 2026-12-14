/* Simple line icons for WhatsApp and Instagram, drawn to match the lucide set (24px grid, 2px stroke). */
type P = { className?: string };

export function WhatsAppIcon({ className = 'h-5 w-5' }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9.2 8.4c.2-.4.6-.4.9-.4h.4c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .5-.1.7l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.2.5-.2.7-.1l1.4.6c.3.1.4.3.4.5v.4c0 .3 0 .7-.4.9-.5.3-1.2.5-1.8.4-2.8-.5-5-2.7-5.5-5.5-.1-.6.1-1.3.4-1.8Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** "@handle" from an Instagram profile link, or '' when it isn't one. */
export function instagramHandle(url: string) {
  const m = /instagram\.com\/([A-Za-z0-9._]+)/i.exec(url || '');
  return m ? `@${m[1]}` : '';
}
