/** Google Analytics helpers for the browser. Nothing is sent until a Measurement ID is saved in Admin, Design. */
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

export const GA_ID = /^G-[A-Z0-9]{4,20}$/;

/** Only sections whose addresses are the same for everyone keep the full path. Anything else is cut to its first part, so booking, pet and chat ids stay out. */
const FULL = /^\/(?:[^/]*|(?:blog|bengaluru|animal-ngos|join)\/.*)$/;
export const cleanPath = (path: string) => (FULL.test(path) ? path : '/' + path.split('/')[1]);

/** The page address without what people typed (area, PIN code, sign-in return address). Campaign tags are kept. */
export function cleanUrl(href: string) {
  const u = new URL(href);
  const keep = new URLSearchParams();
  u.searchParams.forEach((v, k) => { if (/^utm_(source|medium|campaign|content|term|id)$/.test(k)) keep.set(k, v.slice(0, 100)); });
  const q = keep.toString();
  return u.origin + cleanPath(u.pathname) + (q ? '?' + q : '');
}

export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', event, params);
}
