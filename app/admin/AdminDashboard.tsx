"use client";

import { useState } from "react";
import { addEntry, deleteEntry, type Section } from "./actions";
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

const fieldClass =
  "border border-black/20 dark:border-white/20 bg-transparent px-3 py-2 text-sm";
const buttonClass =
  "self-start rounded bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black";

export default function AdminDashboard({ journey, students, bio }: Props) {
  const [section, setSection] = useState<Section>("journey");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold">Admin</h1>

      <div className="mt-6 flex gap-6 border-b border-black/10 pb-2 dark:border-white/10">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={
              s.id === section
                ? "font-semibold text-black dark:text-white"
                : "text-zinc-500 hover:text-black dark:hover:text-white"
            }
          >
            {s.label}
          </button>
        ))}
      </div>

      {section === "journey" && <JourneySection entries={journey} />}
      {section === "students" && <StudentsSection entries={students} />}
      {section === "bio" && <BioSection paragraphs={bio} />}
    </main>
  );
}

function DeleteButton({ section, index }: { section: Section; index: number }) {
  return (
    <form action={deleteEntry.bind(null, section)}>
      <input type="hidden" name="index" value={index} />
      <button type="submit" className="text-sm text-red-600 underline">
        Delete
      </button>
    </form>
  );
}

function JourneySection({ entries }: { entries: JourneyEntry[] }) {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <ul className="flex flex-col gap-3">
        {entries.map((entry, index) => (
          <li
            key={index}
            className="flex items-center justify-between gap-4 border-b border-black/5 pb-2 dark:border-white/5"
          >
            <span className="text-sm">
              {entry.title ? `${entry.title} — ` : ""}
              {entry.org} ({entry.type})
            </span>
            <DeleteButton section="journey" index={index} />
          </li>
        ))}
      </ul>

      <form action={addEntry.bind(null, "journey")} className="flex flex-col gap-3">
        <select name="type" defaultValue="career" className={fieldClass}>
          <option value="education">Education</option>
          <option value="career">Career</option>
        </select>
        <input name="title" placeholder="Title" className={fieldClass} />
        <input name="org" placeholder="Organization" required className={fieldClass} />
        <input name="dates" placeholder="Dates" className={fieldClass} />
        <textarea name="description" placeholder="Description" className={fieldClass} />
        <button type="submit" className={buttonClass}>
          Add
        </button>
      </form>
    </div>
  );
}

function StudentsSection({ entries }: { entries: StudentResource[] }) {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <ul className="flex flex-col gap-3">
        {entries.map((entry, index) => (
          <li
            key={index}
            className="flex items-center justify-between gap-4 border-b border-black/5 pb-2 dark:border-white/5"
          >
            <span className="text-sm">
              {entry.title} ({entry.type})
            </span>
            <DeleteButton section="students" index={index} />
          </li>
        ))}
      </ul>

      <form action={addEntry.bind(null, "students")} className="flex flex-col gap-3">
        <input name="title" placeholder="Title" required className={fieldClass} />
        <select name="type" defaultValue="resource" className={fieldClass}>
          <option value="lecture">Lecture</option>
          <option value="resource">Resource</option>
          <option value="affiliation">Affiliation</option>
        </select>
        <input name="url" placeholder="URL" className={fieldClass} />
        <textarea name="description" placeholder="Description" className={fieldClass} />
        <button type="submit" className={buttonClass}>
          Add
        </button>
      </form>
    </div>
  );
}

function BioSection({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <ul className="flex flex-col gap-3">
        {paragraphs.map((text, index) => (
          <li
            key={index}
            className="flex items-start justify-between gap-4 border-b border-black/5 pb-2 dark:border-white/5"
          >
            <p className="text-sm">{text}</p>
            <DeleteButton section="bio" index={index} />
          </li>
        ))}
      </ul>

      <form action={addEntry.bind(null, "bio")} className="flex flex-col gap-3">
        <textarea name="text" placeholder="New paragraph" required className={fieldClass} />
        <button type="submit" className={buttonClass}>
          Add
        </button>
      </form>
    </div>
  );
}
