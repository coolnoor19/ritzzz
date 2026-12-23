import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Runner } from "@/lib/types";

interface LeaderboardProps {
  runners: Runner[];
}

export function Leaderboard({ runners }: LeaderboardProps) {
  return (
    <div className="h-full rounded-2xl border bg-card p-5 shadow-card sm:p-6">
      <h3 className="text-2xl text-ink">Leaderboard</h3>
      <p className="text-sm text-muted-foreground">Kilometres run this year</p>
      <ol className="mt-4 space-y-3">
        {runners.map((r, i) => (
          <li key={r.id} className="flex items-center gap-3">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full font-display text-sm",
                i === 0 ? "bg-brand text-white" : "bg-muted text-ink"
              )}
            >
              {i + 1}
            </span>
            <Image src={r.image} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-ink">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.runs} runs</p>
            </div>
            <p className="font-display text-xl text-brand">{r.km} km</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
