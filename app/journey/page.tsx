import Image from "next/image";
import { getJourney, type JourneyEntry } from "@/lib/content";

// Next's image optimizer blocks SVG by default (XSS defense-in-depth) - a
// safer fix than loosening that globally is to just skip optimization for
// SVGs, which don't benefit from raster resizing/caching anyway.
const isSvg = (src: string) => src.toLowerCase().endsWith(".svg");

export default function JourneyPage() {
  const entries = getJourney();
  const education = entries.filter((entry) => entry.type === "education");
  const career = entries.filter((entry) => entry.type === "career");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-20">
      <h1 className="font-serif text-3xl font-semibold text-foreground">Journey</h1>

      <div className="mt-12">
        <Timeline entries={education} />
      </div>

      <p className="my-14 border-l-2 border-accent/40 pl-6 text-lg italic leading-8 text-foreground/80">
        Chemistry and polymers taught me how things are built. Business school taught me how
        they&apos;re sold. Everything after was putting the two together.
      </p>

      <Timeline entries={career} />
    </main>
  );
}

function Timeline({ entries }: { entries: JourneyEntry[] }) {
  return (
    <ol className="relative border-l-2 border-foreground/15 pl-8">
      {entries.map((entry, index) => (
        <li key={index} className="relative pb-14 last:pb-0">
          <span className="absolute -left-8 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background" />
          <JourneyEntryRow entry={entry} />
        </li>
      ))}
    </ol>
  );
}

function EntryText({ entry }: { entry: JourneyEntry }) {
  return (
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
  );
}

function JourneyEntryRow({ entry }: { entry: JourneyEntry }) {
  // Education entries: institutional logo on the left, campus/building photo
  // on the right, text sandwiched between. Stacks (logo, text, photo) on
  // narrow viewports instead of squeezing everything into one row.
  if (entry.logo && entry.photo) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="relative h-12 w-12 shrink-0">
          <Image
            src={entry.logo}
            alt={`${entry.org} logo`}
            fill
            sizes="48px"
            unoptimized={isSvg(entry.logo)}
            className="object-contain"
          />
        </div>
        <div className="flex-1">
          <EntryText entry={entry} />
        </div>
        <div className="relative h-20 w-32 shrink-0 self-start overflow-hidden rounded-lg ring-1 ring-foreground/10">
          <Image
            src={entry.photo}
            alt={`${entry.org} campus`}
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  // Founder ventures that own one or more brands: every brand logo renders
  // at the same size, stacked vertically, right-aligned and clickable
  // through to the venture's site - equal weight, not a big parent mark
  // with smaller ones under it. Text and logos stay side-by-side even on
  // mobile, and the ring/card background is a persistent link affordance
  // (hover scale/opacity is a bonus for mouse users, not the only cue).
  if (entry.logos && entry.logos.length > 0) {
    return (
      <div className="flex flex-row items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <EntryText entry={entry} />
        </div>
        <div className="flex shrink-0 flex-col items-end gap-3 sm:gap-4">
          {entry.logos.map((logo) => (
            <a
              key={logo.src}
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-12 w-12 shrink-0 rounded-lg bg-foreground/[0.04] p-2 ring-1 ring-foreground/15 transition hover:scale-105 hover:opacity-80 hover:ring-accent/40 sm:h-28 sm:w-28 sm:p-3"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(min-width: 640px) 112px, 48px"
                unoptimized={isSvg(logo.src)}
                className="object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    );
  }

  // Career entries with just a company logo (no photo, not the user's own
  // venture): same left position as education, not clickable.
  if (entry.logo) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="relative h-12 w-12 shrink-0">
          <Image
            src={entry.logo}
            alt={`${entry.org} logo`}
            fill
            sizes="48px"
            unoptimized={isSvg(entry.logo)}
            className="object-contain"
          />
        </div>
        <div className="flex-1">
          <EntryText entry={entry} />
        </div>
      </div>
    );
  }

  return <EntryText entry={entry} />;
}
