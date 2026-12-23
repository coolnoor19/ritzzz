import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Partner } from "@/lib/types";

interface PartnersProps {
  partners: Partner[];
}

export function Partners({ partners }: PartnersProps) {
  return (
    <section aria-labelledby="partners-heading" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading id="partners-heading" align="center" eyebrow="Partners" title="Backed by good people" />
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {partners.map((p) => (
            <li key={p.id} className="grid h-24 place-items-center rounded-2xl border bg-muted/50 px-4 text-center font-display text-xl uppercase tracking-tight text-ink/70">
              {p.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
