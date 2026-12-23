import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { RunsBrowser } from "@/components/runs/RunsBrowser";
import { RUNS } from "@/lib/data";

const description = "Browse every upcoming Ritzzz run in Bhubaneswar. Filter by distance, price and weekend, then lock your spot.";

export const metadata: Metadata = {
  title: "Runs",
  description,
  openGraph: { title: "Runs | Ritzzz Run Club", description, url: "/runs" },
};

export default function RunsPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="All runs" title="Find your next run" description={description} />
      <section aria-label="Run listing" className="bg-muted/40 py-10 sm:py-14">
        <Container>
          <RunsBrowser runs={RUNS} />
        </Container>
      </section>
    </main>
  );
}
