import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventCard } from "@/components/events/EventCard";
import { EVENTS } from "@/lib/data";

const description = "Run & Rave, Turf Social, Field Day, Duo Run and Festival Run. The big days on the Ritzzz calendar.";

export const metadata: Metadata = {
  title: "Events",
  description,
  openGraph: { title: "Events | Ritzzz Run Club", description, url: "/events" },
};

export default function EventsPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="Special events" title="Bigger. Louder. Together." description={description} />
      <section aria-label="Event listing" className="bg-white py-10 sm:py-16">
        <Container className="grid gap-6 md:grid-cols-2">
          {EVENTS.map((event, i) => (
            <div key={event.id} className={i === 0 ? "md:col-span-2" : undefined}>
              <EventCard event={event} priority={i === 0} />
            </div>
          ))}
        </Container>
      </section>
    </main>
  );
}
