import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RunCard } from "@/components/runs/RunCard";
import type { Run } from "@/lib/types";

interface UpcomingRunsProps {
  runs: Run[];
}

export function UpcomingRuns({ runs }: UpcomingRunsProps) {
  return (
    <section aria-labelledby="upcoming-heading" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="upcoming-heading" eyebrow="Upcoming runs" title="Lace up. Next up." />
          <Button asChild variant="outline" className="h-11 w-full rounded-full border-ink px-6 font-bold sm:w-auto">
            <Link href="/runs">
              All runs <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {runs.map((run, i) => (
            <Reveal key={run.id} delay={i * 0.08}>
              <RunCard run={run} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
