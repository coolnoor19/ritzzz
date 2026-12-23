import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, formatRunDate } from "@/lib/utils";
import type { ClubEvent } from "@/lib/types";

interface EventCardProps {
  event: ClubEvent;
  priority?: boolean;
}

export function EventCard({ event, priority = false }: EventCardProps) {
  return (
    <article className="group relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-2xl bg-ink text-white shadow-card sm:min-h-[28rem]">
      <Image
        src={event.image}
        alt={`${event.title} event`}
        fill
        priority={priority}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      <div className="p-6 sm:p-8">
        <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest">{formatPrice(event.price)}</span>
        <h3 className="mt-4 text-4xl leading-none sm:text-5xl">{event.title}</h3>
        <p className="mt-2 text-white/85">{event.tagline}</p>
        <ul className="mt-4 flex flex-col gap-1.5 text-sm text-white/80 sm:flex-row sm:gap-5">
          <li className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden="true" />{formatRunDate(event.date)}</li>
          <li className="flex items-center gap-2"><MapPin className="size-4" aria-hidden="true" />{event.location}</li>
        </ul>
        <Button asChild className="mt-6 h-11 w-full rounded-full bg-white font-bold text-ink transition-transform hover:scale-105 hover:bg-white/90 active:scale-95 sm:w-auto">
          <Link href="/register" aria-label={`Get tickets for ${event.title}`}>
            Get tickets <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
