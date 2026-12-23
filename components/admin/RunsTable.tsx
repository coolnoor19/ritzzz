import { Badge } from "@/components/ui/badge";
import { formatRunDate } from "@/lib/utils";
import type { AdminRunRow } from "@/lib/types";

interface RunsTableProps {
  rows: AdminRunRow[];
}

export function RunsTable({ rows }: RunsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card shadow-card">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <caption className="sr-only">All runs</caption>
        <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3">Run</th>
            <th scope="col" className="px-4 py-3">Date</th>
            <th scope="col" className="px-4 py-3">Booked</th>
            <th scope="col" className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className="px-4 py-3 font-bold text-ink">{row.title}</th>
              <td className="px-4 py-3">{formatRunDate(row.date)}</td>
              <td className="px-4 py-3">{row.booked} / {row.capacity}</td>
              <td className="px-4 py-3">
                <Badge className={row.status === "Live" ? "rounded-full bg-brand-soft text-brand-dark" : "rounded-full bg-ink text-white"}>
                  {row.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
