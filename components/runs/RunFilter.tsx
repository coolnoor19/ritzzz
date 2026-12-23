"use client";

import { ArrowDownUp, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const RUN_FILTERS = ["All", "3K", "5K", "10K", "Free", "Paid", "Weekend"] as const;
export type RunFilterValue = (typeof RUN_FILTERS)[number];

interface RunFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  active: RunFilterValue;
  onActiveChange: (value: RunFilterValue) => void;
  sortAsc: boolean;
  onSortToggle: () => void;
}

export function RunFilter({ search, onSearchChange, active, onActiveChange, sortAsc, onSortToggle }: RunFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search runs or places"
            aria-label="Search runs"
            className="h-12 rounded-full bg-white pl-12 text-base"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={onSortToggle}
          className="h-12 w-full rounded-full px-6 font-bold sm:w-auto"
        >
          <ArrowDownUp aria-hidden="true" />
          Date: {sortAsc ? "Soonest" : "Latest"}
        </Button>
      </div>

      <div role="group" aria-label="Filter runs" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {RUN_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => onActiveChange(f)}
            className={cn(
              "shrink-0 rounded-full border px-5 py-2 text-sm font-bold transition-all active:scale-95",
              active === f ? "border-brand bg-brand text-white" : "border-border bg-white text-ink hover:border-ink"
            )}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
