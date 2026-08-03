import { getJourney, type JourneyEntry } from "@/lib/content";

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
        </li>
      ))}
    </ol>
  );
}
