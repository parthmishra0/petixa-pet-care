'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

/** Refreshes the chat when a new message arrives, and keeps the newest message in view. */
export default function ChatLive({ requestId }: { requestId: string }) {
  const router = useRouter();
  useEffect(() => {
    document.getElementById('end')?.scrollIntoView({ block: 'end' });
    const supabase = createClient();
    const channel = supabase
      .channel(`chat-${requestId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'match_messages', filter: `request_id=eq.${requestId}` }, () => router.refresh())
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'match_requests', filter: `id=eq.${requestId}` }, () => router.refresh())
      .subscribe();
    // Fallback in case live updates are off: check every 15 seconds while the tab is open.
    const poll = setInterval(() => { if (document.visibilityState === 'visible') router.refresh(); }, 15000);
    return () => { clearInterval(poll); supabase.removeChannel(channel); };
  }, [requestId, router]);
  return null;
}
