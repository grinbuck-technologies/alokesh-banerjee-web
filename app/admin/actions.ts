"use server";

import { revalidatePath } from "next/cache";
import { getEffectiveAdminEmail, isAdminEmail } from "@/lib/auth";
import { getFile, updateFile, putFile } from "@/lib/github";

export type Section = "journey" | "students" | "bio";

const SECTION_PATHS: Record<Section, string> = {
  journey: "content/journey.json",
  students: "content/students.json",
  bio: "content/bio.json",
};

const SECTION_ROUTES: Record<Section, string> = {
  journey: "/journey",
  students: "/for-my-students",
  bio: "/",
};

async function requireAdmin(): Promise<void> {
  const email = await getEffectiveAdminEmail();
  if (!isAdminEmail(email)) {
    throw new Error("Not authorized");
  }
}

function readList(section: Section, data: unknown): unknown[] {
  return section === "bio"
    ? (data as { paragraphs: string[] }).paragraphs
    : (data as unknown[]);
}

function writeList(section: Section, list: unknown[]): unknown {
  return section === "bio" ? { paragraphs: list } : list;
}

function entryFromFormData(section: Section, formData: FormData): unknown {
  if (section === "journey") {
    return {
      type: formData.get("type"),
      title: formData.get("title"),
      org: formData.get("org"),
      dates: formData.get("dates"),
      description: formData.get("description"),
    };
  }
  if (section === "students") {
    return {
      title: formData.get("title"),
      type: formData.get("type"),
      url: formData.get("url"),
      description: formData.get("description"),
    };
  }
  return formData.get("text");
}

export async function addEntry(section: Section, formData: FormData) {
  await requireAdmin();
  const path = SECTION_PATHS[section];
  const { data, sha } = await getFile<unknown>(path);
  const list = readList(section, data);
  list.push(entryFromFormData(section, formData));
  await updateFile(path, writeList(section, list), sha, `Add entry to ${section}`);
  revalidatePath("/admin");
  revalidatePath(SECTION_ROUTES[section]);
}

export async function deleteEntry(section: Section, formData: FormData) {
  await requireAdmin();
  const index = Number(formData.get("index"));
  const path = SECTION_PATHS[section];
  const { data, sha } = await getFile<unknown>(path);
  const list = readList(section, data);
  list.splice(index, 1);
  await updateFile(path, writeList(section, list), sha, `Delete entry from ${section}`);
  revalidatePath("/admin");
  revalidatePath(SECTION_ROUTES[section]);
}

export async function updateEntry(section: Section, index: number, formData: FormData) {
  await requireAdmin();
  const path = SECTION_PATHS[section];
  const { data, sha } = await getFile<unknown>(path);
  const list = readList(section, data);
  const updates = entryFromFormData(section, formData);
  // Merge rather than replace so fields the form doesn't touch (like a
  // journey entry's image, set via a separate upload action) survive.
  list[index] =
    section === "bio" ? updates : { ...(list[index] as object), ...(updates as object) };
  await updateFile(path, writeList(section, list), sha, `Update entry in ${section}`);
  revalidatePath("/admin");
  revalidatePath(SECTION_ROUTES[section]);
}

export async function uploadJourneyImage(index: number, formData: FormData) {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("No file provided");
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");
  const fileName = `${Date.now()}-${safeName}`;
  const publicUrl = `/images/journey/${fileName}`;

  await putFile(`public${publicUrl}`, base64, `Add image for journey entry ${index}`);

  const path = SECTION_PATHS.journey;
  const { data, sha } = await getFile<unknown>(path);
  const list = readList("journey", data);
  list[index] = { ...(list[index] as object), image: publicUrl };
  await updateFile(path, writeList("journey", list), sha, `Attach image to journey entry ${index}`);

  revalidatePath("/admin");
  revalidatePath(SECTION_ROUTES.journey);
}

export async function removeJourneyImage(index: number) {
  await requireAdmin();
  const path = SECTION_PATHS.journey;
  const { data, sha } = await getFile<unknown>(path);
  const list = readList("journey", data);
  const entry: Record<string, unknown> = { ...(list[index] as object) };
  delete entry.image;
  list[index] = entry;
  await updateFile(path, writeList("journey", list), sha, `Remove image from journey entry ${index}`);
  revalidatePath("/admin");
  revalidatePath(SECTION_ROUTES.journey);
}
