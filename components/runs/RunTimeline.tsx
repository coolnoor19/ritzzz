interface RunTimelineProps {
  items: { time: string; label: string }[];
}

export function RunTimeline({ items }: RunTimelineProps) {
  return (
    <ol className="relative space-y-6 border-l-2 border-brand/30 pl-6">
      {items.map((item) => (
        <li key={item.time} className="relative">
          <span aria-hidden="true" className="absolute -left-[33px] top-1 size-4 rounded-full border-4 border-white bg-brand" />
          <p className="text-sm font-bold text-brand">{item.time}</p>
          <p className="text-ink">{item.label}</p>
        </li>
      ))}
    </ol>
  );
}
