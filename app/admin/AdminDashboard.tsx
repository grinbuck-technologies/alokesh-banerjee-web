"use client";

import { useState } from "react";
import type { Section } from "./actions";
import EditableJourney from "./EditableJourney";
import EditableStudents from "./EditableStudents";
import EditableBio from "./EditableBio";
import type { JourneyEntry, StudentResource } from "@/lib/content";

interface Props {
  journey: JourneyEntry[];
  students: StudentResource[];
  bio: string[];
}

const SECTIONS: { id: Section; label: string }[] = [
  { id: "journey", label: "Journey" },
  { id: "students", label: "For My Students" },
  { id: "bio", label: "Landing Bio" },
];

export default function AdminDashboard({ journey, students, bio }: Props) {
  const [section, setSection] = useState<Section>("journey");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <p className="mt-1 text-sm text-foreground/60">
        This is a live preview of the site — hover any item to edit or delete it in place.
      </p>

      <div className="mt-6 flex gap-6 border-b border-foreground/10 pb-2">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={
              s.id === section
                ? "font-semibold text-accent"
                : "text-foreground/50 hover:text-accent"
            }
          >
            {s.label}
          </button>
        ))}
      </div>

      {section === "journey" && <EditableJourney entries={journey} />}
      {section === "students" && <EditableStudents resources={students} />}
      {section === "bio" && <EditableBio paragraphs={bio} />}
    </main>
  );
}
