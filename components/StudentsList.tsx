import type { StudentResource } from "@/lib/content";

export function StudentResourceContent({ entry }: { entry: StudentResource }) {
  if (entry.type === "affiliation") {
    return (
      <p className="text-sm text-foreground/80">
        <span className="font-medium text-foreground">{entry.title}</span>
        {entry.description && <> — {entry.description}</>}
      </p>
    );
  }

  return (
    <article className="flex flex-col gap-2 rounded-lg border border-foreground/10 p-5">
      <h3 className="font-medium text-foreground">{entry.title}</h3>
      {entry.description && <p className="text-sm text-foreground/70">{entry.description}</p>}
      {entry.url && (
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto text-sm font-medium text-accent hover:underline"
        >
          View slides &rarr;
        </a>
      )}
    </article>
  );
}

export function StudentsList({ resources }: { resources: StudentResource[] }) {
  const affiliations = resources.filter((entry) => entry.type === "affiliation");
  const materials = resources.filter((entry) => entry.type !== "affiliation");

  return (
    <>
      {affiliations.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Past Academic Roles
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {affiliations.map((entry, index) => (
              <li key={index}>
                <StudentResourceContent entry={entry} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {materials.length > 0 && (
        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Lectures &amp; Resources
          </h2>
          <p className="mt-3 text-foreground/80">
            While I no longer teach actively, the material from those years is still here for
            anyone who finds it useful.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {materials.map((entry, index) => (
              <StudentResourceContent key={index} entry={entry} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
