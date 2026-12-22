export default function PageLoading() {
  return <div className="container-page py-16" aria-busy="true"><div className="h-8 w-56 animate-pulse rounded-lg bg-gray-100" /><div className="mt-6 grid gap-4 sm:grid-cols-3">{[0,1,2].map(i=><div key={i} className="h-40 animate-pulse rounded-[var(--r-card)] bg-gray-100" />)}</div></div>;
}
