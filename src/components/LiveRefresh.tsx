'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

/** Refreshes the page when the booking, its log, or the user's notifications change. */
export default function LiveRefresh({ bookingId, userId }: { bookingId?: string; userId: string }) {
  const router = useRouter();
  useEffect(() => {
    const supabase = createClient();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => router.refresh(), 400);
    };
    let channel = supabase
      .channel(`live-${bookingId ?? userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` }, refresh);
    if (bookingId) {
      channel = channel
        .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings', filter: `id=eq.${bookingId}` }, refresh)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'booking_logs', filter: `booking_id=eq.${bookingId}` }, refresh);
    }
    channel.subscribe();
    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [bookingId, userId, router]);
  return null;
}
