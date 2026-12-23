interface MarqueeProps {
  words: string[];
}

export function Marquee({ words }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[0, 1, 2].flatMap((repeat) =>
        words.map((word) => (
          <li
            key={`${repeat}-${word}`}
            className="flex items-center whitespace-nowrap font-display text-3xl uppercase tracking-tight sm:text-5xl"
          >
            <span className="px-5 sm:px-8">{word}</span>
            <span aria-hidden="true" className="text-white/50">
              &bull;
            </span>
          </li>
        ))
      )}
    </ul>
  );

  return (
    <section aria-label="Club motto" className="overflow-hidden bg-brand py-4 text-white sm:py-5">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
