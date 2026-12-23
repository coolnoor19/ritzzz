"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { RunCard } from "@/components/runs/RunCard";
import { RunFilter, type RunFilterValue } from "@/components/runs/RunFilter";
import type { Run } from "@/lib/types";

interface RunsBrowserProps {
  runs: Run[];
}

function matchesFilter(run: Run, filter: RunFilterValue): boolean {
  switch (filter) {
    case "All":
      return true;
    case "Free":
      return run.price === 0;
    case "Paid":
      return run.price > 0;
    case "Weekend":
      return run.isWeekend;
    default:
      return run.distances.includes(filter);
  }
}

export function RunsBrowser({ runs }: RunsBrowserProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<RunFilterValue>("All");
  const [sortAsc, setSortAsc] = useState(true);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return runs
      .filter((r) => matchesFilter(r, filter))
      .filter((r) => !q || `${r.title} ${r.location}`.toLowerCase().includes(q))
      .sort((a, b) => (sortAsc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  }, [runs, search, filter, sortAsc]);

  const reset = () => {
    setSearch("");
    setFilter("All");
  };

  return (
    <div>
      <RunFilter
        search={search}
        onSearchChange={setSearch}
        active={filter}
        onActiveChange={setFilter}
        sortAsc={sortAsc}
        onSortToggle={() => setSortAsc((v) => !v)}
      />
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "run" : "runs"}
      </p>
      <div className="mt-4">
        {visible.length === 0 ? (
          <EmptyState
            title="No runs found"
            description="Try a different search or clear your filters."
            action={
              <Button onClick={reset} className="h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-dark">
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((run) => (
              <RunCard key={run.id} run={run} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
