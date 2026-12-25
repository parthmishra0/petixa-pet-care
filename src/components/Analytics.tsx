'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { cleanUrl, track } from '@/lib/track';

/** Which contact link was tapped. Phone numbers and message text are never sent. */
function contactEvent(href: string) {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\/\d/.test(href)) return 'whatsapp_click';
  if (href.startsWith('tel:')) return 'call_click';
  if (href.startsWith('mailto:')) return 'email_click';
  if (/\/downloads\/.+\.apk/.test(href)) return 'app_download';
  return null;
}

/** Google Analytics: page views without personal details, and taps on WhatsApp, call, email and the app download. */
export default function Analytics({ id }: { id: string }) {
  const path = usePathname();
  const off = path.startsWith('/admin');
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (off) return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      // Google's script needs the arguments object itself, not an array.
      window.gtag = function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
      window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      window.gtag('js', new Date());
      window.gtag('config', id, { send_page_view: false, allow_google_signals: false, page_location: cleanUrl(window.location.href), page_referrer: '' });
    }
    if (last.current === path) return;
    let from = last.current ? window.location.origin : document.referrer;
    try { if (from) from = new URL(from).origin === window.location.origin ? window.location.origin : from; } catch { from = ''; }
    last.current = path;
    const page = { page_location: cleanUrl(window.location.href), page_referrer: from };
    window.gtag('set', page);
    // The new page's title is written just after the address changes.
    const t = setTimeout(() => track('page_view', { ...page, page_title: document.title }), 300);
    return () => clearTimeout(t);
  }, [id, off, path]);

  useEffect(() => {
    if (off) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      const event = a && contactEvent(a.href);
      if (event) track(event);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [off]);

  return off ? null : <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />;
}
