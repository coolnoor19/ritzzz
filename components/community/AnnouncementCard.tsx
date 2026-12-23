import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatRunDate } from "@/lib/utils";
import type { Announcement } from "@/lib/types";

interface AnnouncementCardProps {
  item: Announcement;
}

export function AnnouncementCard({ item }: AnnouncementCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          <Badge className="rounded-full bg-brand-soft px-3 text-brand-dark">{item.tag}</Badge>
          <time dateTime={item.date} className="text-sm text-muted-foreground">
            {formatRunDate(item.date)}
          </time>
        </div>
        <h3 className="mt-3 text-xl leading-tight text-ink">{item.title}</h3>
        <p className="mt-2 text-muted-foreground">{item.excerpt}</p>
      </div>
    </article>
  );
}
