import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnnouncementCard } from "@/components/community/AnnouncementCard";
import { GalleryGrid } from "@/components/community/GalleryGrid";
import { Leaderboard } from "@/components/community/Leaderboard";
import { RunnerOfWeek } from "@/components/community/RunnerOfWeek";
import { ANNOUNCEMENTS, GALLERY, LEADERBOARD, RUNNER_OF_WEEK } from "@/lib/data";

const description = "Photos, stories, leaderboards and news from the Ritzzz community in Bhubaneswar.";

export const metadata: Metadata = {
  title: "Community",
  description,
  openGraph: { title: "Community | Ritzzz Run Club", description, url: "/community" },
};

export default function CommunityPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="Community" title="900 runners. One crew." description={description} />

      <section aria-labelledby="spotlight" className="bg-white py-12 sm:py-16">
        <Container>
          <h2 id="spotlight" className="sr-only">Spotlight</h2>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <RunnerOfWeek {...RUNNER_OF_WEEK} />
            <Leaderboard runners={LEADERBOARD} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="gallery-heading" className="bg-brand-soft py-12 sm:py-16">
        <Container>
          <SectionHeading id="gallery-heading" eyebrow="Gallery" title="Moments from the road" />
          <div className="mt-8">
            <GalleryGrid items={GALLERY} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="news-heading" className="bg-white py-12 sm:py-16">
        <Container>
          <SectionHeading id="news-heading" eyebrow="Announcements" title="What's new" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ANNOUNCEMENTS.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
