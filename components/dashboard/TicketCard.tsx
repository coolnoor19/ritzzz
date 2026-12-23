import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatRunDate } from "@/lib/utils";
import type { Booking, Run } from "@/lib/types";

interface TicketCardProps {
  booking: Booking;
  run: Run;
  onCancel?: (bookingId: string) => void;
}

/** Deterministic pseudo-QR pattern so the UI looks real without a QR library. */
function QrPattern({ seed }: { seed: string }) {
  const size = 11;
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < size * size; i++) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    cells.push((hash >>> 16) % 2 === 0);
  }
  const finder = (x: number, y: number) =>
    (x < 3 && y < 3) || (x > size - 4 && y < 3) || (x < 3 && y > size - 4);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Ticket QR code" className="size-28 shrink-0 rounded-lg bg-white p-2 shadow-sm">
      {cells.map((on, i) => {
        const x = i % size;
        const y = Math.floor(i / size);
        return on || finder(x, y) ? <rect key={i} x={x} y={y} width="1" height="1" fill="#0a0a0a" /> : null;
      })}
    </svg>
  );
}

export function TicketCard({ booking, run, onCancel }: TicketCardProps) {
  const upcoming = booking.status === "upcoming";
  return (
    <article className="flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-card sm:flex-row sm:items-center">
      <QrPattern seed={booking.id + run.id} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="rounded-full bg-brand-soft text-brand-dark">{booking.distance}</Badge>
          <Badge variant="outline" className="rounded-full capitalize">{booking.status}</Badge>
        </div>
        <h3 className="mt-2 text-2xl text-ink">{run.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatRunDate(run.date)}, {run.time} &middot; {run.location}
        </p>
        <p className="mt-1 text-sm font-bold text-ink">Paid {formatPrice(booking.amount)}</p>
      </div>
      {upcoming && onCancel && (
        <Button
          variant="outline"
          onClick={() => onCancel(booking.id)}
          aria-label={`Cancel booking for ${run.title}`}
          className="h-11 w-full rounded-full border-destructive/40 font-bold text-destructive hover:bg-red-50 hover:text-destructive sm:w-auto"
        >
          Cancel booking
        </Button>
      )}
    </article>
  );
}
