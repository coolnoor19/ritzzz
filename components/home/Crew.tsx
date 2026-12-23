import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { CrewMember } from "@/lib/types";

interface CrewProps {
  crew: CrewMember[];
  tone?: "dark" | "light";
}

export function Crew({ crew, tone = "dark" }: CrewProps) {
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby="crew-heading"
      className={cn("py-16 sm:py-24", dark ? "bg-ink text-white" : "bg-white")}
    >
      <Container>
        <SectionHeading id="crew-heading" tone={tone} eyebrow="The crew" title="Meet the people behind Ritzzz" />
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {crew.map((member, i) => (
            <li key={member.id} className="list-none">
              <Reveal delay={i * 0.08} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className={cn("truncate text-xl", dark ? "text-white" : "text-ink")}>{member.name}</h3>
                    <p className={cn("text-sm", dark ? "text-brand-soft" : "text-brand")}>{member.role}</p>
                  </div>
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-brand hover:text-white",
                      dark ? "bg-white/10" : "bg-muted"
                    )}
                  >
                    <InstagramIcon className="size-5" />
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
