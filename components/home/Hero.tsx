"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { formatRunDate } from "@/lib/utils";
import type { Run } from "@/lib/types";

interface HeroProps {
  heading: string;
  subtext: string;
  image: string;
  nextRun: Run;
}

export function Hero({ heading, subtext, image, nextRun }: HeroProps) {
  const info = [
    { icon: CalendarDays, label: "Next run", value: `${formatRunDate(nextRun.date)}, ${nextRun.time}` },
    { icon: MapPin, label: "Place", value: nextRun.location },
    { icon: Users, label: "Runners joined", value: String(nextRun.booked) },
  ];

  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt="A group of runners racing along a city road at sunrise"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink to-transparent" />

      <Container className="pb-8 pt-28 sm:pb-12 lg:pb-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-widest"
        >
          Bhubaneswar Run Club
        </motion.p>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl text-balance text-4xl leading-[1.02] md:text-6xl lg:text-7xl"
        >
          {heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-xl text-base text-white/85 sm:text-lg"
        >
          {subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="h-12 w-full rounded-full bg-brand px-8 text-base font-bold text-white transition-transform hover:scale-105 hover:bg-brand-dark active:scale-95 sm:w-auto"
          >
            <Link href={`/runs/${nextRun.id}`}>
              Join Next Run
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full rounded-full border-white bg-white px-8 text-base font-bold text-ink transition-transform hover:scale-105 hover:bg-white/90 hover:text-ink active:scale-95 sm:w-auto"
          >
            <Link href="/runs">View Runs</Link>
          </Button>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 grid gap-4 border-t border-white/25 pt-6 sm:grid-cols-3"
        >
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-xs uppercase tracking-widest text-white/65">{label}</dt>
                <dd className="truncate text-sm font-semibold sm:text-base">{value}</dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
