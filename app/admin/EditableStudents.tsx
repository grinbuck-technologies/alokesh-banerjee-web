"use client";

import { useState } from "react";
import { addEntry, deleteEntry, updateEntry } from "./actions";
import { StudentResourceContent } from "@/components/StudentsList";
import type { StudentResource } from "@/lib/content";

const fieldClass =
  "border border-foreground/20 bg-transparent px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none";
const actionButtonClass = "text-xs font-medium text-foreground/50 hover:text-accent";
const saveButtonClass =
  "self-start rounded bg-accent px-3 py-1.5 text-xs font-medium text-background hover:opacity-90 disabled:opacity-50";
const addButtonClass =
  "self-start rounded border border-dashed border-foreground/30 px-4 py-2 text-sm text-foreground/60 hover:border-accent hover:text-accent";

function EntryForm({
  entry,
  onSubmit,
  onCancel,
  pending,
  submitLabel,
}: {
  entry?: StudentResource;
  onSubmit: (formData: FormData) => void | Promise<void>;
  onCancel?: () => void;
  pending: boolean;
  submitLabel: string;
}) {
  return (
    <form action={onSubmit} className="flex flex-col gap-2">
      <input
        name="title"
        placeholder="Title"
        defaultValue={entry?.title}
        required
        className={fieldClass}
      />
      <select name="type" defaultValue={entry?.type ?? "resource"} className={fieldClass}>
        <option value="lecture">Lecture</option>
        <option value="resource">Resource</option>
        <option value="affiliation">Affiliation</option>
      </select>
      <input name="url" placeholder="URL" defaultValue={entry?.url} className={fieldClass} />
      <textarea
        name="description"
        placeholder="Description"
        defaultValue={entry?.description}
        className={fieldClass}
      />
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className={saveButtonClass}>
          {pending ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className={actionButtonClass}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default function EditableStudents({ resources }: { resources: StudentResource[] }) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        {resources.map((entry, index) => (
          <div key={index} className="group relative">
            {editingIndex === index ? (
              <EntryForm
                entry={entry}
                pending={pending}
                submitLabel="Save"
                onCancel={() => setEditingIndex(null)}
                onSubmit={async (formData) => {
                  setPending(true);
                  await updateEntry("students", index, formData);
                  setPending(false);
                  setEditingIndex(null);
                }}
              />
            ) : (
              <>
                <StudentResourceContent entry={entry} />
                <div className="mt-1 flex gap-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setEditingIndex(index)}
                    className={actionButtonClass}
                  >
                    Edit
                  </button>
                  <form
                    action={async (formData) => {
                      await deleteEntry("students", formData);
                    }}
                  >
                    <input type="hidden" name="index" value={index} />
                    <button type="submit" className={actionButtonClass}>
                      Delete
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {adding ? (
        <EntryForm
          pending={pending}
          submitLabel="Add"
          onCancel={() => setAdding(false)}
          onSubmit={async (formData) => {
            setPending(true);
            await addEntry("students", formData);
            setPending(false);
            setAdding(false);
          }}
        />
      ) : (
        <button type="button" onClick={() => setAdding(true)} className={addButtonClass}>
          + Add entry
        </button>
      )}
    </div>
  );
}
