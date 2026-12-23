import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import type { Stat } from "@/lib/types";

interface StatsProps {
  stats: Stat[];
}

export function Stats({ stats }: StatsProps) {
  return (
    <section aria-label="Club numbers" className="bg-ink py-14 text-white sm:py-20">
      <Container>
        <dl className="grid gap-10 text-center sm:grid-cols-3 sm:gap-6">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <dd className="font-display text-6xl leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft">{stat.label}</dt>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
