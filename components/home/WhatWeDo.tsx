"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Activity } from "@/lib/types";

interface WhatWeDoProps {
  activities: Activity[];
}

export function WhatWeDo({ activities }: WhatWeDoProps) {
  const [activeId, setActiveId] = useState(activities[0].id);
  const active = activities.find((a) => a.id === activeId) ?? activities[0];

  return (
    <section aria-labelledby="what-heading" className="bg-ink py-16 text-white sm:py-24">
      <Container>
        <SectionHeading
          id="what-heading"
          tone="dark"
          eyebrow="What we do"
          title="More than just running"
          description="Pick your game. Every format is built to bring people together."
        />

        <div
          role="group"
          aria-label="Activities"
          className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {activities.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={a.id === activeId}
              onClick={() => setActiveId(a.id)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-all active:scale-95",
                a.id === activeId
                  ? "border-brand bg-brand text-white"
                  : "border-white/25 text-white/80 hover:border-white hover:text-white"
              )}
            >
              {a.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
          >
            {active.images.map((image, i) => (
              <div
                key={`${image.src}-${i}`}
                className={cn(
                  "group relative overflow-hidden rounded-2xl",
                  i === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:row-span-2 md:aspect-auto" : "aspect-square"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
