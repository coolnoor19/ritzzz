import type { Metadata } from "next";
import { IndianRupee, Ticket, Users } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { CreateRunForm } from "@/components/admin/CreateRunForm";
import { RunsTable } from "@/components/admin/RunsTable";
import { Container } from "@/components/ui/Container";
import { StatCard } from "@/components/ui/StatCard";
import { ADMIN_RUNS, ADMIN_STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admin",
  description: "Ritzzz admin dashboard.",
  robots: { index: false, follow: false },
  openGraph: { title: "Admin | Ritzzz Run Club", description: "Ritzzz admin dashboard.", url: "/admin" },
};

export default function AdminPage() {
  return (
    <main id="main" className="flex-1 bg-muted/40 pb-16 pt-24 sm:pt-28">
      <Container className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <AdminSidebar />
        <div className="min-w-0 space-y-10">
          <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-24">
            <h1 id="overview-heading" className="text-4xl text-ink">Admin dashboard</h1>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <StatCard label="Total runners" value={ADMIN_STATS.runners.toLocaleString("en-IN")} icon={Users} />
              <StatCard label="Total bookings" value={ADMIN_STATS.bookings.toLocaleString("en-IN")} icon={Ticket} />
              <StatCard label="Revenue" value={`₹${ADMIN_STATS.revenue.toLocaleString("en-IN")}`} icon={IndianRupee} />
            </div>
          </section>
          <section id="runs" aria-labelledby="runs-heading" className="scroll-mt-24">
            <h2 id="runs-heading" className="mb-4 text-3xl text-ink">Runs</h2>
            <RunsTable rows={ADMIN_RUNS} />
          </section>
          <section id="create" aria-labelledby="create-heading" className="scroll-mt-24">
            <h2 id="create-heading" className="mb-4 text-3xl text-ink">Create run</h2>
            <CreateRunForm />
          </section>
        </div>
      </Container>
    </main>
  );
}
