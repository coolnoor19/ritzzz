import { Footprints, Search, Ticket, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Step } from "@/lib/types";

interface HowItWorksProps {
  steps: Step[];
}

const ICONS: Record<Step["icon"], LucideIcon> = {
  search: Search,
  ticket: Ticket,
  footprints: Footprints,
};

export function HowItWorks({ steps }: HowItWorksProps) {
  return (
    <section aria-labelledby="how-heading" className="bg-brand-soft py-16 sm:py-24">
      <Container>
        <SectionHeading id="how-heading" align="center" eyebrow="How it works" title="Three steps to your first run" />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <li key={step.title} className="list-none">
                <Reveal delay={i * 0.1} className="relative h-full rounded-2xl border bg-white p-6 shadow-card sm:p-8">
                  <span className="absolute right-6 top-4 font-display text-6xl text-brand/15" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="grid size-14 place-items-center rounded-full bg-brand text-white">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl text-ink">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
