'use client';
import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const TOOLS: Array<[string, string, string, string]> = [
  ['Bold', '**', '**', 'bold text'], ['Italic', '_', '_', 'italic text'], ['Heading', '\n## ', '\n', 'Heading'],
  ['Bullet list', '\n- ', '\n', 'List item'], ['Quote', '\n> ', '\n', 'Quote'], ['Link', '[', '](https://)', 'link text'],
];

export default function MarkdownEditor({ name, defaultValue = '' }: { name: string; defaultValue?: string }) {
  const [text, setText] = useState(defaultValue);
  const [preview, setPreview] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  function wrap(before: string, after: string, ph: string) {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const sel = text.slice(a, b) || ph;
    const next = text.slice(0, a) + before + sel + after + text.slice(b);
    setText(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + before.length, a + before.length + sel.length); });
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        {TOOLS.map(([l, b, a, p]) => <button key={l} type="button" onClick={() => wrap(b, a, p)} disabled={preview} className="btn-outline btn-sm">{l}</button>)}
        <span className="mx-1 h-5 w-px bg-line" />
        <button type="button" onClick={() => setPreview((v) => !v)} className={preview ? 'btn-primary btn-sm' : 'btn-outline btn-sm'}>{preview ? 'Back to writing' : 'Preview'}</button>
      </div>
      <textarea ref={ref} id={name} name={name} value={text} onChange={(e) => setText(e.target.value)} rows={18} className={`input font-mono ${preview ? 'hidden' : ''}`} placeholder="Write in Markdown. Use the buttons above for bold, headings, lists and links." />
      {preview && (
        <div className="prose prose-gray max-w-none rounded-lg border border-line bg-white p-5 prose-a:text-brand">
          {text.trim() ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown> : <p className="text-gray-500">Nothing to preview yet.</p>}
        </div>
      )}
    </div>
  );
}
