"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { getFile, updateFile } from "@/lib/github";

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
  const session = await auth();
  if (!session?.user || session.user.email !== process.env.ADMIN_EMAIL) {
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
