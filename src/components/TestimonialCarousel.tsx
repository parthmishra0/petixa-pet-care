'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialCarousel({ items }: { items: Array<{ quote: string; name: string; role?: string }> }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => setAt(Math.round(el.scrollLeft / Math.max(1, (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth)));
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);
  const go = (n: number) => {
    const el = track.current; if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth;
    el.scrollTo({ left: Math.max(0, Math.min(items.length - 1, n)) * (w + 20), behavior: 'smooth' });
  };
  return (
    <div className="mt-8" role="region" aria-roledescription="carousel" aria-label="Pet parent testimonials">
      <div ref={track} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" tabIndex={0}>
        {items.map((t, i) => (
          <figure key={i} className="card flex w-[88%] shrink-0 snap-center flex-col p-6 sm:w-[60%] lg:w-[calc(33.333%-14px)]" aria-label={`Testimonial ${i + 1} of ${items.length}`}>
            <Quote className="h-6 w-6 text-brand" aria-hidden />
            <blockquote className="mt-3 flex-1 leading-relaxed text-gray-700">{t.quote}</blockquote>
            <figcaption className="mt-4 text-sm"><span className="font-semibold">{t.name}</span>{t.role && <span className="text-gray-500"> · {t.role}</span>}</figcaption>
          </figure>
        ))}
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-1.5" aria-hidden>{items.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all ${i === at ? 'w-6 bg-brand' : 'w-2 bg-gray-300'}`} />)}</div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(at - 1)} aria-label="Previous testimonial" className="btn-outline btn-sm !px-2"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => go(at + 1)} aria-label="Next testimonial" className="btn-outline btn-sm !px-2"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
