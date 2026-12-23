"use client";

import { useState } from "react";
import { BookingCard } from "@/components/runs/BookingCard";
import { MobileBookBar } from "@/components/runs/MobileBookBar";
import { spotsLeft } from "@/lib/utils";
import type { Run, RunDistance } from "@/lib/types";

interface RunBookingProps {
  run: Run;
}

const ACTIVE_TIER = 0;

export function RunBooking({ run }: RunBookingProps) {
  const [distance, setDistance] = useState<RunDistance>(run.distances[0]);

  return (
    <>
      <aside aria-label="Booking" className="lg:sticky lg:top-24 lg:self-start">
        <BookingCard run={run} distance={distance} onDistanceChange={setDistance} activeTier={ACTIVE_TIER} />
      </aside>
      <MobileBookBar
        price={run.tiers[ACTIVE_TIER].price}
        distance={distance}
        disabled={spotsLeft(run.capacity, run.booked) === 0}
      />
    </>
  );
}
