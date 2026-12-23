import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-ink pb-12 pt-28 sm:pb-16 sm:pt-36">
      <Container>
        <SectionHeading as="h1" tone="dark" eyebrow={eyebrow} title={title} description={description} />
      </Container>
    </section>
  );
}
