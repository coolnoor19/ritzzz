import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnnouncementCard } from "@/components/community/AnnouncementCard";
import type { Announcement } from "@/lib/types";

interface CommunityFeedProps {
  items: Announcement[];
}

export function CommunityFeed({ items }: CommunityFeedProps) {
  return (
    <section aria-labelledby="community-heading" className="bg-brand-soft py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="community-heading" eyebrow="Community" title="Latest from the club" />
          <Button asChild variant="outline" className="h-11 w-full rounded-full border-ink bg-transparent px-6 font-bold sm:w-auto">
            <Link href="/community">
              Visit community <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 3).map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <AnnouncementCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
