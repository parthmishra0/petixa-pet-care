const PROMISES = [
  ['Your pet meets them first', 'The partner visits before any paid booking. You go ahead only if you are both comfortable.'],
  ['You know the full price first', 'We confirm the total for your dates and area, and you can still say no.'],
  ['Not a good match?', 'We look for someone else at no extra charge.'],
];

/** What a pet parent can count on before paying. */
export default function PromiseStrip({ className = '' }: { className?: string }) {
  return (
    <dl className={`grid gap-x-10 gap-y-5 sm:grid-cols-3 ${className}`}>
      {PROMISES.map(([t, d]) => (
        <div key={t} className="border-t-2 border-ink pt-3 sm:pt-4"><dt className="font-display text-2xl leading-tight">{t}</dt><dd className="mt-1 text-lg leading-snug text-muted">{d}</dd></div>
      ))}
    </dl>
  );
}
