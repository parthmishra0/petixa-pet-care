'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { SendHorizontal } from 'lucide-react';
import { sendChatMessage } from '@/app/actions/match';

export default function ChatComposer({ id }: { id: string }) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [pending, start] = useTransition();

  const send = () => {
    const body = text.trim();
    if (!body || pending) return;
    setError('');
    start(async () => {
      const res = await sendChatMessage(id, body);
      if (!res.ok) { setError(res.error ?? 'Your message did not send. Please try again.'); return; }
      setText('');
      router.refresh();
    });
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); send(); }}>
      {error && <p className="mb-2 text-sm font-medium text-brand" role="alert">{error}</p>}
      <div className="flex items-end gap-2">
        <label htmlFor="body" className="sr-only">Message</label>
        <textarea id="body" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} rows={1} placeholder="Write a message"
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          className="input max-h-32 min-h-12 flex-1 resize-none rounded-3xl py-3" />
        <button disabled={pending || !text.trim()} aria-label="Send message" className="press grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white disabled:opacity-50">
          <SendHorizontal className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </form>
  );
}
