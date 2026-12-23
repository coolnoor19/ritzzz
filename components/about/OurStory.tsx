import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TimelineItem } from "@/lib/types";

interface OurStoryProps {
  items: TimelineItem[];
}


export function OurStory({ items }: OurStoryProps) {
  return (
    <section aria-labelledby="story-heading" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading id="story-heading" eyebrow="Our story" title="From one loop to a movement" />
        <ol className="relative mt-12 space-y-8 border-l-2 border-brand/30 pl-8 sm:pl-12">
          {items.map((item) => (
            <li key={item.year} className="relative list-none">
              <span aria-hidden="true" className="absolute -left-[41px] top-2 size-4 rounded-full border-4 border-white bg-brand sm:-left-[57px]" />
              <Reveal>
                <p className="font-display text-5xl text-brand">{item.year}</p>
                <h3 className="mt-1 text-2xl text-ink">{item.title}</h3>
                <p className="mt-1 max-w-xl text-muted-foreground">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
