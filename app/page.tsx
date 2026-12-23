import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { CommunityFeed } from "@/components/home/CommunityFeed";
import { Crew } from "@/components/home/Crew";
import { Cta } from "@/components/home/Cta";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Marquee } from "@/components/home/Marquee";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { UpcomingRuns } from "@/components/home/UpcomingRuns";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import {
  ABOUT_SHORT,
  ACTIVITIES,
  ANNOUNCEMENTS,
  CLUB,
  CREW,
  FAQS,
  MARQUEE_WORDS,
  NEXT_RUN,
  RUNS,
  STATS,
  STEPS,
  TESTIMONIALS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: `${CLUB.name} Run Club | ${CLUB.city}`,
  description: CLUB.description,
  openGraph: {
    title: `${CLUB.name} Run Club | ${CLUB.city}`,
    description: CLUB.description,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero
        heading={CLUB.tagline}
        subtext="Weekend runs, social events and good people in Bhubaneswar. Pick a run, lock your spot, and show up."
        image={CLUB.heroImage}
        nextRun={NEXT_RUN}
      />
      <Marquee words={MARQUEE_WORDS} />
      <Stats stats={STATS} />
      <About heading={ABOUT_SHORT.heading} body={ABOUT_SHORT.body} image={ABOUT_SHORT.image} />
      <HowItWorks steps={STEPS} />
      <WhatWeDo activities={ACTIVITIES} />
      <UpcomingRuns runs={RUNS.slice(0, 3)} />
      <Crew crew={CREW} />
      <CommunityFeed items={ANNOUNCEMENTS} />
      <Testimonials items={TESTIMONIALS} />
      <Faq items={FAQS} />
      <Cta />
    </main>
  );
}
