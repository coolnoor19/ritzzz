"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FIELDS = [
  { id: "title", label: "Run title", type: "text", placeholder: "Sunrise 5K" },
  { id: "date", label: "Date", type: "date", placeholder: "" },
  { id: "time", label: "Start time", type: "time", placeholder: "" },
  { id: "location", label: "Meeting point", type: "text", placeholder: "Kalinga Stadium, Gate 2" },
  { id: "capacity", label: "Capacity", type: "number", placeholder: "150" },
  { id: "price", label: "Price (INR)", type: "number", placeholder: "129" },
] as const;

export function CreateRunForm() {
  const [saved, setSaved] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // UI only: connect to the API later.
    setSaved(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-5 shadow-card sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.id}>
            <label htmlFor={`run-${f.id}`} className="mb-1.5 block text-sm font-bold text-ink">{f.label}</label>
            <Input id={`run-${f.id}`} name={f.id} type={f.type} placeholder={f.placeholder} required className="h-11 rounded-xl" onChange={() => setSaved(false)} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="run-description" className="mb-1.5 block text-sm font-bold text-ink">Description</label>
          <textarea
            id="run-description"
            name="description"
            rows={3}
            className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
        </div>
      </div>
      <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" className="h-11 w-full rounded-full bg-brand px-8 font-bold text-white hover:bg-brand-dark sm:w-auto">
          Create run
        </Button>
        {saved && (
          <p role="status" className="text-sm font-semibold text-brand-dark">
            Run saved (demo, no backend yet).
          </p>
        )}
      </div>
    </form>
  );
}
