import { Flame, Heart, Smile, Users, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ValueItem } from "@/lib/types";

interface ValuesProps {
  values: ValueItem[];
}

const ICONS: Record<ValueItem["icon"], LucideIcon> = { users: Users, flame: Flame, heart: Heart, smile: Smile };

export function Values({ values }: ValuesProps) {
  return (
    <section aria-labelledby="values-heading" className="bg-brand-soft py-16 sm:py-24">
      <Container>
        <SectionHeading id="values-heading" eyebrow="Values" title="What we stand for" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = ICONS[v.icon];
            return (
              <li key={v.title} className="rounded-2xl border bg-white p-6 shadow-card">
                <span className="grid size-12 place-items-center rounded-full bg-brand text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl text-ink">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
