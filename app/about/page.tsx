import type { Metadata } from "next";
import { OurStory } from "@/components/about/OurStory";
import { Partners } from "@/components/about/Partners";
import { Values } from "@/components/about/Values";
import { Crew } from "@/components/home/Crew";
import { PageHeader } from "@/components/ui/PageHeader";
import { CREW, PARTNERS, TIMELINE, VALUES } from "@/lib/data";

const description = "The story, values and crew behind Ritzzz, Bhubaneswar's community-first run club.";

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { title: "About | Ritzzz Run Club", description, url: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="About us" title="Run together. Grow together." description={description} />
      <OurStory items={TIMELINE} />
      <Values values={VALUES} />
      <Crew crew={CREW} />
      <Partners partners={PARTNERS} />
    </main>
  );
}
