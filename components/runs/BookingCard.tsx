"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn, formatPrice, spotsLeft } from "@/lib/utils";
import type { Run, RunDistance } from "@/lib/types";

interface BookingCardProps {
  run: Run;
  distance: RunDistance;
  onDistanceChange: (distance: RunDistance) => void;
  /** Index of the price tier that is currently open for booking. */
  activeTier: number;
}

export function BookingCard({ run, distance, onDistanceChange, activeTier }: BookingCardProps) {
  const [confirmed, setConfirmed] = useState(false);
  const left = spotsLeft(run.capacity, run.booked);
  const soldOut = left === 0;
  const price = run.tiers[activeTier].price;

  return (
    <div id="booking" className="scroll-mt-24 rounded-2xl border bg-card p-5 shadow-card sm:p-6">
      <h2 className="text-2xl text-ink">Book your spot</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {soldOut ? "This run is sold out." : left < 10 ? `Almost full. Only ${left} spots left.` : `${left} spots left`}
      </p>

      <fieldset className="mt-5">
        <legend className="text-sm font-bold text-ink">Distance</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {run.distances.map((d) => (
            <label
              key={d}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-2.5 text-center text-sm font-bold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand",
                distance === d ? "border-brand bg-brand text-white" : "border-border hover:border-ink"
              )}
            >
              <input
                type="radio"
                name="distance"
                value={d}
                checked={distance === d}
                onChange={() => onDistanceChange(d)}
                className="sr-only"
              />
              {d}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <p className="text-sm font-bold text-ink">Pricing</p>
        <ul className="mt-2 space-y-2">
          {run.tiers.map((tier, i) => (
            <li
              key={tier.name}
              className={cn(
                "flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm",
                i === activeTier ? "border-brand bg-brand-soft font-bold text-brand-dark" : "text-muted-foreground"
              )}
            >
              <span>
                {tier.name}
                {i === activeTier && " (current)"}
              </span>
              <span>{formatPrice(tier.price)}</span>
            </li>
          ))}
        </ul>
      </div>

      <Button
        onClick={() => setConfirmed(true)}
        disabled={soldOut}
        className="mt-6 h-12 w-full rounded-full bg-brand text-base font-bold text-white transition-transform hover:scale-[1.02] hover:bg-brand-dark active:scale-95"
      >
        {soldOut ? "Sold Out" : `Book ${distance} for ${formatPrice(price)}`}
      </Button>

      <Dialog open={confirmed} onOpenChange={setConfirmed}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <span className="mb-2 grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </span>
            <DialogTitle className="font-display text-3xl uppercase tracking-tight">You&apos;re in!</DialogTitle>
            <DialogDescription>
              {distance} at {run.title}. This is a demo booking, no payment was taken.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" className="h-11 rounded-full" onClick={() => setConfirmed(false)}>
              Close
            </Button>
            <Button asChild className="h-11 rounded-full bg-brand text-white hover:bg-brand-dark">
              <Link href="/dashboard">View my bookings</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
