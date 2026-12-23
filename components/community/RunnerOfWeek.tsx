import Image from "next/image";
import { Trophy } from "lucide-react";

interface RunnerOfWeekProps {
  name: string;
  note: string;
  image: string;
  km: number;
}

export function RunnerOfWeek({ name, note, image, km }: RunnerOfWeekProps) {
  return (
    <div className="flex h-full flex-col gap-5 rounded-2xl bg-brand p-6 text-white sm:flex-row sm:items-center sm:p-8">
      <div className="relative size-32 shrink-0 overflow-hidden rounded-2xl sm:size-40">
        <Image src={image} alt={`Portrait of ${name}`} fill sizes="160px" className="object-cover" />
      </div>
      <div>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
          <Trophy className="size-4" aria-hidden="true" /> Runner of the week
        </p>
        <h3 className="mt-2 text-4xl">{name}</h3>
        <p className="mt-2 text-white/90">{note}</p>
        <p className="mt-3 font-bold">{km} km this year</p>
      </div>
    </div>
  );
}
