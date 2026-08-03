import { getStudents, type StudentResourceType } from "@/lib/content";

const typeLabels: Record<StudentResourceType, string> = {
  lecture: "Lecture",
  resource: "Resource",
  affiliation: "Affiliation",
};

export default function ForMyStudentsPage() {
  const resources = getStudents();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">For My Students</h1>
      <ul className="mt-8 flex flex-col gap-6">
        {resources.map((resource, index) => (
          <li key={index}>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-medium">{resource.title}</span>
              <span className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
                {typeLabels[resource.type] ?? resource.type}
              </span>
            </div>
            {resource.description && (
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {resource.description}
              </p>
            )}
            {resource.url && (
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-zinc-700 underline dark:text-zinc-300"
              >
                {resource.url}
              </a>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
