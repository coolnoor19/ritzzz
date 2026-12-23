"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/types";

interface TestimonialsProps {
  items: Testimonial[];
}

export function Testimonials({ items }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  return (
    <section aria-labelledby="stories-heading" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading id="stories-heading" align="center" eyebrow="Runner stories" title="Straight from the pack" />
        <div className="mx-auto mt-10 max-w-3xl" aria-roledescription="carousel" aria-label="Runner stories">
          <div className="relative min-h-[22rem] overflow-hidden rounded-2xl bg-ink p-6 text-white sm:min-h-[18rem] sm:p-10" aria-live="polite">
            <Quote className="size-10 text-brand" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}`}
              >
                <blockquote className="mt-4 text-xl leading-snug sm:text-2xl">&ldquo;{current.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={current.image}
                    alt={`Portrait of ${current.name}`}
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold">{current.name}</p>
                    <p className="text-sm text-white/65">{current.runs} runs with Ritzzz</p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-2" aria-hidden="true">
              {items.map((item, i) => (
                <span key={item.id} className={cn("h-2 rounded-full transition-all", i === index ? "w-8 bg-brand" : "w-2 bg-ink/20")} />
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon-lg" onClick={() => go(-1)} aria-label="Previous story" className="rounded-full">
                <ChevronLeft aria-hidden="true" />
              </Button>
              <Button variant="outline" size="icon-lg" onClick={() => go(1)} aria-label="Next story" className="rounded-full">
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
