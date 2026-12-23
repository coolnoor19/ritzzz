import Image from "next/image";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import type { CrewMember } from "@/lib/types";

interface OrganizerCardProps {
  organizer: CrewMember;
}

export function OrganizerCard({ organizer }: OrganizerCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-card">
      <Image
        src={organizer.image}
        alt={`Portrait of ${organizer.name}`}
        width={64}
        height={64}
        className="size-16 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Organizer</p>
        <p className="truncate text-lg font-bold text-ink">{organizer.name}</p>
        <p className="text-sm text-muted-foreground">{organizer.role}</p>
      </div>
      <a
        href={organizer.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${organizer.name} on Instagram`}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-muted transition-colors hover:bg-brand hover:text-white"
      >
        <InstagramIcon className="size-5" />
      </a>
    </div>
  );
}
