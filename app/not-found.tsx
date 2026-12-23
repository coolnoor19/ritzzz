import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-32 text-center">
      <p className="font-display text-8xl text-brand">404</p>
      <h1 className="mt-2 text-3xl text-ink sm:text-5xl">Wrong turn</h1>
      <p className="mt-3 max-w-sm text-muted-foreground">We couldn&apos;t find that page. Let&apos;s get you back on the route.</p>
      <Button asChild className="mt-6 h-12 rounded-full bg-brand px-8 font-bold text-white hover:bg-brand-dark">
        <Link href="/">Back home</Link>
      </Button>
    </main>
  );
}
