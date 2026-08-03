import { getJourney, type JourneyEntry } from "@/lib/content";

export default function JourneyPage() {
  const entries = getJourney();
  const education = entries.filter((entry) => entry.type === "education");
  const career = entries.filter((entry) => entry.type === "career");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">Journey</h1>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Education
        </h2>
        <ul className="mt-4 flex flex-col gap-6">
          {education.map((entry, index) => (
            <JourneyItem key={index} entry={entry} />
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Career
        </h2>
        <ul className="mt-4 flex flex-col gap-6">
          {career.map((entry, index) => (
            <JourneyItem key={index} entry={entry} />
          ))}
        </ul>
      </section>
    </main>
  );
}

function JourneyItem({ entry }: { entry: JourneyEntry }) {
  return (
    <li>
      <div className="flex flex-wrap items-baseline gap-x-2">
        {entry.title && <span className="font-medium">{entry.title}</span>}
        <span
          className={
            entry.title
              ? "text-zinc-600 dark:text-zinc-400"
              : "font-medium"
          }
        >
          {entry.org}
        </span>
        {entry.dates && (
          <span className="text-sm text-zinc-500 dark:text-zinc-500">
            {entry.dates}
          </span>
        )}
      </div>
      {entry.description && (
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {entry.description}
        </p>
      )}
    </li>
  );
}
