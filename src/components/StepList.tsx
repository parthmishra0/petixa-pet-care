/** Numbered steps in a row of cards. */
export default function StepList({ steps }: { steps: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([title, text], n) => (
        <li key={title} className="rounded-3xl border border-line bg-white p-5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft font-bold text-brand-dark" aria-hidden>{n + 1}</span>
          <h3 className="mt-3 font-bold">{title}</h3>
          <p className="mt-1 leading-relaxed text-gray-600">{text}</p>
        </li>
      ))}
    </ol>
  );
}
