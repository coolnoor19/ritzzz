export function RunCardSkeleton() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-11 w-full animate-pulse rounded-full bg-muted" />
      </div>
    </div>
  );
}
