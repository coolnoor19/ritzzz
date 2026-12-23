"use client";

import { ErrorState } from "@/components/ui/ErrorState";

export default function RunsError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main" className="flex-1 pt-20">
      <ErrorState title="Couldn't load runs" description="Check your connection and try again." onRetry={retry} />
    </main>
  );
}
