import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { Container } from "@/components/ui/Container";
import { BOOKINGS, RUNS, USER_PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "My Bookings",
  description: "Your upcoming Ritzzz runs, past runs, distance and streak.",
  openGraph: { title: "My Bookings | Ritzzz Run Club", description: "Your upcoming Ritzzz runs, past runs, distance and streak.", url: "/dashboard" },
};

export default function DashboardPage() {
  return (
    <main id="main" className="flex-1">
      <section className="bg-ink pb-10 pt-28 sm:pt-36">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-soft">Dashboard</p>
          <h1 className="mt-3 text-4xl text-white sm:text-5xl">Hey {USER_PROFILE.name}, ready to run?</h1>
        </Container>
      </section>
      <DashboardView
        name={USER_PROFILE.name}
        totalKm={USER_PROFILE.totalKm}
        streak={USER_PROFILE.streak}
        runsCompleted={USER_PROFILE.runsCompleted}
        bookings={BOOKINGS}
        runs={RUNS}
      />
    </main>
  );
}
