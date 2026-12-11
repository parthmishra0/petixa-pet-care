export default function Loading() {
  return (
    <div className="container-page py-8 sm:py-12" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-3 h-8 w-64 max-w-full" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="skeleton col-span-2 h-44 rounded-3xl lg:row-span-2 lg:h-auto" />
        {[0, 1, 2].map((i) => <div key={i} className={`skeleton h-40 rounded-3xl ${i === 2 ? 'col-span-2' : ''}`} />)}
      </div>
    </div>
  );
}
