"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { addEntry, deleteEntry, updateEntry, uploadJourneyImage, removeJourneyImage } from "./actions";
import { JourneyEntryContent } from "@/components/JourneyTimeline";
import type { JourneyEntry } from "@/lib/content";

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
  entry?: JourneyEntry;
  onSubmit: (formData: FormData) => void | Promise<void>;
  onCancel?: () => void;
  pending: boolean;
  submitLabel: string;
}) {
  return (
    <form action={onSubmit} className="flex flex-col gap-2">
      <select name="type" defaultValue={entry?.type ?? "career"} className={fieldClass}>
        <option value="education">Education</option>
        <option value="career">Career</option>
      </select>
      <input
        name="title"
        placeholder="Title"
        defaultValue={entry?.title}
        className={fieldClass}
      />
      <input
        name="org"
        placeholder="Organization"
        defaultValue={entry?.org}
        required
        className={fieldClass}
      />
      <input
        name="dates"
        placeholder="Dates"
        defaultValue={entry?.dates}
        className={fieldClass}
      />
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

function ImageSlot({ index, image }: { index: number; image?: string }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setUploading(true);
    const formData = new FormData();
    formData.set("file", file);
    await uploadJourneyImage(index, formData);
    setUploading(false);
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-dashed border-foreground/30 text-xs text-foreground/50 hover:border-accent hover:text-accent"
      >
        {image ? (
          <Image src={image} alt="" fill sizes="64px" className="object-cover" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-center leading-tight">
            {uploading ? "…" : "+ Photo"}
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFile(file);
          event.target.value = "";
        }}
      />
      {image && (
        <button
          type="button"
          onClick={() => void removeJourneyImage(index)}
          className={actionButtonClass}
        >
          Remove photo
        </button>
      )}
    </div>
  );
}

export default function EditableJourney({ entries }: { entries: JourneyEntry[] }) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <div className="mt-6 flex flex-col gap-8">
      <ol className="relative border-l-2 border-foreground/15 pl-8">
        {entries.map((entry, index) => (
          <li key={index} className="group relative pb-10 last:pb-0">
            <span className="absolute -left-8 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background" />
            {editingIndex === index ? (
              <div className="flex flex-col gap-3">
                <EntryForm
                  entry={entry}
                  pending={pending}
                  submitLabel="Save"
                  onCancel={() => setEditingIndex(null)}
                  onSubmit={async (formData) => {
                    setPending(true);
                    await updateEntry("journey", index, formData);
                    setPending(false);
                    setEditingIndex(null);
                  }}
                />
                <ImageSlot index={index} image={entry.image} />
              </div>
            ) : (
              <>
                <JourneyEntryContent entry={entry} />
                <div className="mt-2 flex gap-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setEditingIndex(index)}
                    className={actionButtonClass}
                  >
                    Edit
                  </button>
                  <form
                    action={async (formData) => {
                      await deleteEntry("journey", formData);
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
          </li>
        ))}
      </ol>

      {adding ? (
        <EntryForm
          pending={pending}
          submitLabel="Add"
          onCancel={() => setAdding(false)}
          onSubmit={async (formData) => {
            setPending(true);
            await addEntry("journey", formData);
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
