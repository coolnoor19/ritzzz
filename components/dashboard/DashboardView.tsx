"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, Footprints, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatCard } from "@/components/ui/StatCard";
import { TicketCard } from "@/components/dashboard/TicketCard";
import type { Booking, Run } from "@/lib/types";

interface DashboardViewProps {
  name: string;
  totalKm: number;
  streak: number;
  runsCompleted: number;
  bookings: Booking[];
  runs: Run[];
}

export function DashboardView({ name, totalKm, streak, runsCompleted, bookings, runs }: DashboardViewProps) {
  const [items, setItems] = useState(bookings);
  const cancel = (id: string) => setItems((prev) => prev.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)));

  const upcoming = items.filter((b) => b.status === "upcoming");
  const past = items.filter((b) => b.status !== "upcoming");
  const runFor = (b: Booking) => runs.find((r) => r.id === b.runId);

  const renderList = (list: Booking[], withCancel: boolean) =>
    list.map((b) => {
      const run = runFor(b);
      return run ? <TicketCard key={b.id} booking={b} run={run} onCancel={withCancel ? cancel : undefined} /> : null;
    });

  return (
    <Container className="py-10 sm:py-14">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total distance" value={`${totalKm} km`} icon={Route} />
        <StatCard label="Weekly streak" value={`${streak} weeks`} icon={Flame} />
        <StatCard label="Runs completed" value={String(runsCompleted)} icon={Footprints} />
      </div>

      <section aria-labelledby="upcoming-bookings" className="mt-12">
        <h2 id="upcoming-bookings" className="text-3xl text-ink">Upcoming bookings</h2>
        <div className="mt-5 space-y-4">
          {upcoming.length === 0 ? (
            <EmptyState
              title="No upcoming runs"
              description={`Nothing booked yet, ${name}. Pick a run and lock your spot.`}
              action={
                <Button asChild className="h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-dark">
                  <Link href="/runs">Browse runs</Link>
                </Button>
              }
            />
          ) : (
            renderList(upcoming, true)
          )}
        </div>
      </section>

      <section aria-labelledby="past-runs" className="mt-12">
        <h2 id="past-runs" className="text-3xl text-ink">Past runs</h2>
        <div className="mt-5 space-y-4">
          {past.length === 0 ? (
            <EmptyState title="No past runs" description="Your finished and cancelled runs will show up here." />
          ) : (
            renderList(past, false)
          )}
        </div>
      </section>
    </Container>
  );
}
