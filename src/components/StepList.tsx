/** Steps in order, side by side on wide screens, with big numerals. */
export default function StepList({ steps }: { steps: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ol className={`mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 ${steps.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {steps.map(([title, text], n) => (
        <li key={title}>
          <span className="font-display text-5xl font-extrabold leading-none text-brand" aria-hidden>{n + 1}</span>
          <h3 className="mt-3 text-xl leading-tight sm:text-2xl">{title}</h3>
          <p className="mt-2 text-lg leading-snug text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}
