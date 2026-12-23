"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We could not load this page. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center px-6 py-24 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-red-50 text-destructive">
        <TriangleAlert className="size-7" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-3xl text-ink">{title}</h2>
      <p className="mt-2 max-w-sm text-muted-foreground">{description}</p>
      <Button onClick={onRetry} className="mt-6 h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-dark">
        Try again
      </Button>
    </div>
  );
}
