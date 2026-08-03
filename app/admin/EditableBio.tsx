"use client";

import { useState } from "react";
import { addEntry, deleteEntry, updateEntry } from "./actions";
import { renderWithTextLinks } from "@/components/BioParagraphs";

const textareaClass =
  "w-full resize-y border border-foreground/20 bg-transparent p-3 text-lg leading-8 text-foreground/90 focus:border-accent focus:outline-none";
const actionButtonClass = "text-xs font-medium text-foreground/50 hover:text-accent";
const saveButtonClass =
  "self-start rounded bg-accent px-3 py-1.5 text-xs font-medium text-background hover:opacity-90 disabled:opacity-50";
const addButtonClass =
  "self-start rounded border border-dashed border-foreground/30 px-4 py-2 text-sm text-foreground/60 hover:border-accent hover:text-accent";

export default function EditableBio({ paragraphs }: { paragraphs: string[] }) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <div className="mt-6 flex flex-col gap-6">
      {paragraphs.map((paragraph, index) =>
        editingIndex === index ? (
          <form
            key={index}
            className="flex flex-col gap-2"
            action={async (formData) => {
              setPending(true);
              await updateEntry("bio", index, formData);
              setPending(false);
              setEditingIndex(null);
            }}
          >
            <textarea
              name="text"
              defaultValue={paragraph}
              rows={4}
              required
              className={textareaClass}
            />
            <div className="flex gap-3">
              <button type="submit" disabled={pending} className={saveButtonClass}>
                {pending ? "Saving…" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => setEditingIndex(null)}
                className={actionButtonClass}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div key={index} className="group relative">
            <p className="text-lg leading-8 text-foreground/90">
              {renderWithTextLinks(paragraph)}
            </p>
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
                  await deleteEntry("bio", formData);
                }}
              >
                <input type="hidden" name="index" value={index} />
                <button type="submit" className={actionButtonClass}>
                  Delete
                </button>
              </form>
            </div>
          </div>
        ),
      )}

      {adding ? (
        <form
          className="flex flex-col gap-2"
          action={async (formData) => {
            setPending(true);
            await addEntry("bio", formData);
            setPending(false);
            setAdding(false);
          }}
        >
          <textarea
            name="text"
            placeholder="New paragraph"
            rows={4}
            required
            className={textareaClass}
          />
          <div className="flex gap-3">
            <button type="submit" disabled={pending} className={saveButtonClass}>
              {pending ? "Adding…" : "Add"}
            </button>
            <button type="button" onClick={() => setAdding(false)} className={actionButtonClass}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setAdding(true)} className={addButtonClass}>
          + Add paragraph
        </button>
      )}
    </div>
  );
}
