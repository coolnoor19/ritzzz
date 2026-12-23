"use client";

import { useState } from "react";
import Image from "next/image";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";
import type { GalleryCategory, GalleryItem } from "@/lib/types";

interface GalleryGridProps {
  items: GalleryItem[];
}

const CATEGORIES: ("All" | GalleryCategory)[] = ["All", "Runs", "Events", "Social"];

export function GalleryGrid({ items }: GalleryGridProps) {
  const [active, setActive] = useState<"All" | GalleryCategory>("All");
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-bold transition-all active:scale-95",
              active === c ? "border-brand bg-brand text-white" : "border-border bg-white text-ink hover:border-ink"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {visible.length === 0 ? (
          <EmptyState title="No photos yet" description="Check back after the next run." />
        ) : (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {visible.map((item) => (
              <li key={item.id} className="group relative aspect-square overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
