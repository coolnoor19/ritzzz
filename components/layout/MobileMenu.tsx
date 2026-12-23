"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/lib/types";

interface MobileMenuProps {
  links: NavLink[];
  activePath: string;
  /** Style the trigger for use on a dark/transparent navbar. */
  onDark: boolean;
}

export function MobileMenu({ links, activePath, onDark }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Open menu"
          className={cn(
            "rounded-full lg:hidden",
            onDark ? "text-white hover:bg-white/15 hover:text-white" : "text-ink hover:bg-ink/5"
          )}
        >
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] max-w-sm border-l-0 bg-ink p-0 text-white">
        <SheetHeader className="p-6 pb-2">
          <SheetTitle className="sr-only">Main menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <Image src="/logo.png" alt="Ritzzz Run Club" width={56} height={56} className="rounded-full" />
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
          {links.map((link) => {
            const active = link.href === "/" ? activePath === "/" : activePath.startsWith(link.href);
            return (
              <SheetClose asChild key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b border-white/10 py-4 font-display text-3xl uppercase tracking-tight transition-colors hover:text-brand-soft",
                    active ? "text-brand-soft" : "text-white"
                  )}
                >
                  {link.label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3 p-6">
          <SheetClose asChild>
            <Button asChild variant="outline" size="lg" className="h-12 w-full rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/login">Login</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button asChild size="lg" className="h-12 w-full rounded-full bg-brand text-white hover:bg-brand-dark">
              <Link href="/register">Join Now</Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
