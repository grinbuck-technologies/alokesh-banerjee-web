import { auth } from "@/lib/auth";
import { getFile } from "@/lib/github";
import type { Bio, JourneyEntry, StudentResource } from "@/lib/content";
import SignInButton from "./SignInButton";
import AdminDashboard from "./AdminDashboard";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <SignInButton />
      </main>
    );
  }

  const [{ data: journey }, { data: students }, { data: bio }] = await Promise.all([
    getFile<JourneyEntry[]>("content/journey.json"),
    getFile<StudentResource[]>("content/students.json"),
    getFile<Bio>("content/bio.json"),
  ]);

  return <AdminDashboard journey={journey} students={students} bio={bio.paragraphs} />;
}
