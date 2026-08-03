import journeyData from "@/content/journey.json";
import studentsData from "@/content/students.json";
import bioData from "@/content/bio.json";

export type JourneyEntryType = "education" | "career";

export interface JourneyEntry {
  type: JourneyEntryType;
  title: string;
  org: string;
  dates: string;
  description: string;
  image?: string;
}

export type StudentResourceType = "lecture" | "resource" | "affiliation";

export interface StudentResource {
  title: string;
  type: StudentResourceType;
  url?: string;
  description: string;
}

export interface Bio {
  paragraphs: string[];
}

export function getJourney(): JourneyEntry[] {
  return journeyData as JourneyEntry[];
}

export function getStudents(): StudentResource[] {
  return studentsData as StudentResource[];
}

export function getBio(): Bio {
  return bioData as Bio;
}
