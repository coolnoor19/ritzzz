import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, MapPin, Route, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatPrice, formatRunDate, spotsLeft } from "@/lib/utils";
import type { Run } from "@/lib/types";

interface RunCardProps {
  run: Run;
}

export function RunCard({ run }: RunCardProps) {
  const left = spotsLeft(run.capacity, run.booked);
  const soldOut = left === 0;
  const almostFull = !soldOut && left < 10;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-shadow hover:shadow-xl">
      <Link href={`/runs/${run.id}`} aria-label={`View details for ${run.title}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={run.image}
          alt={`Runners at ${run.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={cn("object-cover transition-transform duration-500 group-hover:scale-105", soldOut && "grayscale")}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge className="rounded-full bg-white px-3 py-1 text-ink">{formatPrice(run.price)}</Badge>
          {soldOut && <Badge className="rounded-full bg-ink px-3 py-1 text-white">Sold Out</Badge>}
          {almostFull && <Badge className="rounded-full bg-amber-400 px-3 py-1 text-ink">Almost Full</Badge>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl leading-tight text-ink">
          <Link href={`/runs/${run.id}`} className="hover:text-brand">
            {run.title}
          </Link>
        </h3>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {formatRunDate(run.date)}
          </li>
          <li className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {run.time}
          </li>
          <li className="col-span-2 flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
            <span className="truncate">{run.location}</span>
          </li>
          <li className="flex items-center gap-2">
            <Route className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {run.distances.join(" / ")}
          </li>
          <li className="flex items-center gap-2">
            <Users className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {soldOut ? "No spots left" : `${left} spots left`}
          </li>
        </ul>

        <div className="mt-auto pt-5">
          {soldOut ? (
            <Button disabled className="h-11 w-full rounded-full">
              Sold Out
            </Button>
          ) : (
            <Button asChild className="h-11 w-full rounded-full bg-brand font-bold text-white transition-transform hover:scale-[1.02] hover:bg-brand-dark active:scale-95">
              <Link href={`/runs/${run.id}`}>Book Spot</Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
