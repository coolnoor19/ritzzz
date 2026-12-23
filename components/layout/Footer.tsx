import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { CLUB, NAV_LINKS, SOCIAL_LINKS } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: InstagramIcon,
  WhatsApp: MessageCircle,
  YouTube: YoutubeIcon,
};

const FOOTER_LINKS = [...NAV_LINKS, { label: "Dashboard", href: "/dashboard" }];

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-14 text-white lg:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="" width={48} height={48} className="size-12 rounded-full" />
              <span className="font-display text-2xl uppercase tracking-tight">{CLUB.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-white/70">
              {CLUB.tagline} {CLUB.city}&apos;s community-first run club.
            </p>
            <ul className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-sans text-sm font-bold normal-case tracking-[0.2em] text-brand-soft">QUICK LINKS</h2>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-sm font-bold normal-case tracking-[0.2em] text-brand-soft">CONTACT</h2>
            <ul className="mt-4 space-y-3 text-white/75">
              <li>
                <a href={`mailto:${CLUB.email}`} className="flex items-center gap-2 hover:text-white">
                  <Mail className="size-4" aria-hidden="true" />
                  {CLUB.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CLUB.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
                  <Phone className="size-4" aria-hidden="true" />
                  {CLUB.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-white/15 pt-6 text-sm text-white/55">
          &copy; 2026 {CLUB.name} Run Club, {CLUB.city}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
