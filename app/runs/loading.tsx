import { Container } from "@/components/ui/Container";
import { RunCardSkeleton } from "@/components/runs/RunCardSkeleton";

export default function RunsLoading() {
  return (
    <main className="flex-1" aria-busy="true">
      <div className="bg-ink pb-12 pt-28 sm:pb-16 sm:pt-36">
        <Container>
          <div className="h-12 w-2/3 max-w-md animate-pulse rounded bg-white/15" />
        </Container>
      </div>
      <Container className="grid gap-6 py-10 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <RunCardSkeleton key={i} />
        ))}
      </Container>
    </main>
  );
}
