import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AboutProps {
  heading: string;
  body: string[];
  image: string;
}

export function About({ heading, body, image }: AboutProps) {
  return (
    <section aria-labelledby="about-heading" className="bg-white py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
            <Image
              src={image}
              alt="Ritzzz runners smiling together after a morning run"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading id="about-heading" eyebrow="About Ritzzz" title={heading} />
          <div className="mt-5 space-y-4 text-base text-muted-foreground sm:text-lg">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Button asChild className="mt-8 h-12 w-full rounded-full bg-ink px-8 font-bold text-white transition-transform hover:scale-105 hover:bg-ink/90 active:scale-95 sm:w-auto">
            <Link href="/about">Our story</Link>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
