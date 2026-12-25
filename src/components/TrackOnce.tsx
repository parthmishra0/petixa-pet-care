'use client';

import { useEffect } from 'react';
import { track } from '@/lib/track';

/** Counts a finished form once per browser tab, so a refresh of the thank-you page is not counted again. */
export default function TrackOnce({ event, form }: { event: string; form: string }) {
  useEffect(() => {
    // Waits a moment so the analytics on the same page is ready first.
    const t = setTimeout(() => {
      const key = `petixa.sent.${form}`;
      try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch { /* counted anyway */ }
      track(event, { form });
    }, 500);
    return () => clearTimeout(t);
  }, [event, form]);
  return null;
}
