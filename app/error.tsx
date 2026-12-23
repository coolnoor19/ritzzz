"use client";

import { ErrorState } from "@/components/ui/ErrorState";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main" className="flex-1 pt-20">
      <ErrorState onRetry={retry} />
    </main>
  );
}
