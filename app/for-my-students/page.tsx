import { getStudents } from "@/lib/content";
import { StudentsList } from "@/components/StudentsList";

export default function ForMyStudentsPage() {
  const resources = getStudents();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">For My Students</h1>
      <StudentsList resources={resources} />
    </main>
  );
}
