"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only the home page has a full-bleed dark hero behind the navbar.
  const onDark = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        onDark ? "bg-transparent" : "bg-white/95 shadow-sm backdrop-blur"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" aria-label="Ritzzz Run Club, home" className="flex items-center gap-2 rounded-full">
            <Image src="/logo.png" alt="" width={44} height={44} priority className="size-10 rounded-full lg:size-11" />
            <span className={cn("font-display text-xl uppercase tracking-tight", onDark ? "text-white" : "text-ink")}>
              Ritzzz
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    onDark
                      ? active ? "bg-white/20 text-white" : "text-white/85 hover:bg-white/15 hover:text-white"
                      : active ? "bg-brand-soft text-brand-dark" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              className={cn(
                "hidden h-11 rounded-full px-5 font-semibold lg:inline-flex",
                onDark ? "text-white hover:bg-white/15 hover:text-white" : "text-ink hover:bg-ink/5"
              )}
            >
              <Link href="/login">Login</Link>
            </Button>
            <Button
              asChild
              className="hidden h-11 rounded-full bg-brand px-6 font-semibold text-white transition-transform hover:scale-105 hover:bg-brand-dark active:scale-95 lg:inline-flex"
            >
              <Link href="/register">Join Now</Link>
            </Button>
            <MobileMenu links={NAV_LINKS} activePath={pathname} onDark={onDark} />
          </div>
        </div>
      </Container>
    </header>
  );
}
