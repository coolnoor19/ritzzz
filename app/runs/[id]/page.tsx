import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OrganizerCard } from "@/components/runs/OrganizerCard";
import { RunBooking } from "@/components/runs/RunBooking";
import { RunTimeline } from "@/components/runs/RunTimeline";
import { CREW, RUNS, getRunById } from "@/lib/data";
import { formatRunDate } from "@/lib/utils";

export function generateStaticParams() {
  return RUNS.map((run) => ({ id: run.id }));
}

export async function generateMetadata(props: PageProps<"/runs/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const run = getRunById(id);
  if (!run) return { title: "Run not found" };
  return {
    title: run.title,
    description: run.description,
    openGraph: { title: `${run.title} | Ritzzz Run Club`, description: run.description, url: `/runs/${run.id}`, images: [{ url: run.image, alt: run.title }] },
  };
}

export default async function RunDetailsPage(props: PageProps<"/runs/[id]">) {
  const { id } = await props.params;
  const run = getRunById(id);
  if (!run) notFound();

  const organizer = CREW.find((c) => c.id === run.organizerId) ?? CREW[0];

  return (
    <main id="main" className="flex-1 pb-24 lg:pb-0">
      <section aria-label="Run banner" className="relative isolate flex min-h-[22rem] items-end overflow-hidden bg-ink pt-28 text-white sm:min-h-[26rem]">
        <Image src={run.image} alt={`Runners at ${run.title}`} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/65" />
        <Container className="pb-8 sm:pb-12">
          <h1 className="max-w-3xl text-balance text-4xl leading-[1.02] md:text-6xl">{run.title}</h1>
          <ul className="mt-5 flex flex-col gap-2 text-sm font-semibold sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-base">
            <li className="flex items-center gap-2"><CalendarDays className="size-5 text-brand-soft" aria-hidden="true" />{formatRunDate(run.date)}</li>
            <li className="flex items-center gap-2"><Clock className="size-5 text-brand-soft" aria-hidden="true" />{run.time}</li>
            <li className="flex items-center gap-2"><MapPin className="size-5 text-brand-soft" aria-hidden="true" />{run.location}</li>
          </ul>
        </Container>
      </section>

      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="about-run">
            <h2 id="about-run" className="text-3xl text-ink">About this run</h2>
            <p className="mt-3 text-lg text-muted-foreground">{run.description}</p>
          </section>

          <section aria-labelledby="meeting-point">
            <h2 id="meeting-point" className="text-3xl text-ink">Meeting point</h2>
            <div role="img" aria-label={`Map placeholder for ${run.location}`} className="mt-4 grid aspect-[16/9] place-items-center rounded-2xl border bg-brand-soft">
              <div className="text-center text-brand-dark">
                <MapPin className="mx-auto size-10" aria-hidden="true" />
                <p className="mt-2 px-4 font-bold">{run.location}</p>
                <p className="text-sm">{run.city}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="included">
            <h2 id="included" className="text-3xl text-ink">What is included</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {run.included.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="size-4" aria-hidden="true" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="route">
            <h2 id="route" className="text-3xl text-ink">Route</h2>
            <p className="mt-3 text-muted-foreground">
              A looped, marshalled route from {run.location}. Pick {run.distances.join(", ")} and turn back at the cone marked with your distance.
            </p>
          </section>

          <section aria-labelledby="schedule">
            <h2 id="schedule" className="text-3xl text-ink">Schedule</h2>
            <div className="mt-6"><RunTimeline items={run.schedule} /></div>
          </section>

          <section aria-labelledby="rules">
            <h2 id="rules" className="text-3xl text-ink">Rules</h2>
            <ul className="mt-4 space-y-3">
              {run.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {rule}
                </li>
              ))}
            </ul>
          </section>

          <OrganizerCard organizer={organizer} />
        </div>

        <RunBooking run={run} />
      </Container>
    </main>
  );
}
