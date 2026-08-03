import { getStudents } from "@/lib/content";

export default function ForMyStudentsPage() {
  const resources = getStudents();
  const affiliations = resources.filter((entry) => entry.type === "affiliation");
  const materials = resources.filter((entry) => entry.type !== "affiliation");

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">For My Students</h1>

      {affiliations.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Past Academic Roles
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {affiliations.map((entry, index) => (
              <li key={index} className="text-sm text-foreground/80">
                <span className="font-medium text-foreground">{entry.title}</span>
                {entry.description && <> — {entry.description}</>}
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
              <article
                key={index}
                className="flex flex-col gap-2 rounded-lg border border-foreground/10 p-5"
              >
                <h3 className="font-medium text-foreground">{entry.title}</h3>
                {entry.description && (
                  <p className="text-sm text-foreground/70">{entry.description}</p>
                )}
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
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
