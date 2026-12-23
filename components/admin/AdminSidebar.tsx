import { CalendarDays, LayoutDashboard, Settings, Users, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: "#overview", icon: LayoutDashboard },
  { label: "Runs", href: "#runs", icon: CalendarDays },
  { label: "Create run", href: "#create", icon: Users },
  { label: "Settings", href: "#overview", icon: Settings },
];

export function AdminSidebar() {
  return (
    <nav aria-label="Admin" className="rounded-2xl bg-ink p-3 text-white lg:sticky lg:top-24">
      <p className="hidden px-3 pb-3 pt-2 font-display text-lg uppercase lg:block">Admin</p>
      <ul className="flex gap-1 overflow-x-auto lg:flex-col">
        {ITEMS.map(({ label, href, icon: Icon }, i) => (
          <li key={label} className="shrink-0">
            <a
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10",
                i === 0 && "bg-brand"
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
