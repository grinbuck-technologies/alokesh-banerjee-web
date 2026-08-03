import Image from "next/image";
import type { JourneyEntry } from "@/lib/content";

export function JourneyEntryContent({ entry }: { entry: JourneyEntry }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        {entry.dates && (
          <p className="font-serif text-2xl font-semibold text-accent">{entry.dates}</p>
        )}
        <p
          className={
            entry.dates
              ? "mt-1 text-lg font-medium text-foreground"
              : "text-lg font-medium text-foreground"
          }
        >
          {entry.title || entry.org}
        </p>
        {entry.title && <p className="text-sm text-foreground/60">{entry.org}</p>}
        {entry.description && (
          <p className="mt-3 max-w-prose text-foreground/80">{entry.description}</p>
        )}
      </div>
      {entry.image && (
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-foreground/10 sm:h-20 sm:w-20">
          <Image src={entry.image} alt="" fill sizes="80px" className="object-cover" />
        </div>
      )}
    </div>
  );
}

export function JourneyTimeline({ entries }: { entries: JourneyEntry[] }) {
  return (
    <ol className="relative border-l-2 border-foreground/15 pl-8">
      {entries.map((entry, index) => (
        <li key={index} className="relative pb-14 last:pb-0">
          <span className="absolute -left-8 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background" />
          <JourneyEntryContent entry={entry} />
        </li>
      ))}
    </ol>
  );
}
