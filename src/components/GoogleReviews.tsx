import { Star, ArrowUpRight } from 'lucide-react';
import { GOOGLE_REVIEWS, GOOGLE_RATING, GOOGLE_LISTING_URL } from '@/lib/reviews';
import Tilt from '@/components/Tilt';

function Stars({ n, className = 'h-4 w-4' }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5 text-brand" aria-label={`${n} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className={`${className} ${i < n ? 'fill-current' : 'opacity-25'}`} aria-hidden />)}
    </span>
  );
}

/** Real reviews from Petixa's Google listing. They scroll sideways on phones and sit in columns on wider screens. */
export default function GoogleReviews() {
  return (
    <section aria-labelledby="google-reviews" className="container-page pt-16 sm:pt-20">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="google-reviews" className="display text-4xl sm:text-5xl">What pet parents say</h2>
          <p className="mt-3 flex items-center gap-2 text-muted">
            <Stars n={5} />
            <span><strong className="font-semibold text-ink">{GOOGLE_RATING.stars}</strong> on Google, from {GOOGLE_RATING.count} reviews</span>
          </p>
        </div>
        <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="btn-outline w-fit">Read all reviews on Google<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
      </div>
      <ul className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {GOOGLE_REVIEWS.map((r) => (
          <li key={r.name} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <Tilt className="h-full rounded-[1.25rem]" max={5}>
            <figure className="review-card flex h-full flex-col rounded-[1.25rem] border border-line bg-white p-6">
              <Stars n={r.stars} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand">{r.name.charAt(0)}</span>
                <span>
                  <span className="block text-sm font-semibold">{r.name}</span>
                  <span className="block text-xs text-muted">Google review</span>
                </span>
              </figcaption>
            </figure>
            </Tilt>
          </li>
        ))}
      </ul>
    </section>
  );
}
