import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-3 text-xs font-bold uppercase tracking-[0.2em]", dark ? "text-brand-soft" : "text-brand")}>
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("text-balance text-3xl leading-[1.05] sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-ink")}>
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 text-base sm:text-lg", dark ? "text-white/75" : "text-muted-foreground")}>{description}</p>
      )}
    </div>
  );
}
