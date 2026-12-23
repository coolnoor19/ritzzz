import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

export function Cta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-brand py-16 text-white sm:py-24">
      <Container className="text-center">
        <h2 id="cta-heading" className="mx-auto max-w-3xl text-balance text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
          Your next favourite Sunday starts here
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">Join 900+ runners in Bhubaneswar and find your pace.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 w-full rounded-full bg-white px-8 text-base font-bold text-ink transition-transform hover:scale-105 hover:bg-white/90 active:scale-95 sm:w-auto">
            <Link href="/register">Join Ritzzz</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full border-white bg-transparent px-8 text-base font-bold text-white transition-transform hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95 sm:w-auto">
            <Link href="/runs">Browse runs</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
