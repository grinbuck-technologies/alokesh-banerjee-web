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
  /** Path under /images/journey/ - single institutional mark, shown object-contain. */
  logo?: string;
  /** Path under /images/journey/ - education entries only, shown object-cover. */
  photo?: string;
  /** External URL - founder entries only, pairs with logo(s) as a clickable link. */
  link?: string;
  /** Multiple equal-weight brand marks for an entity that owns several brands - founder entries only, replaces `logo` when used. Each needs its own `alt` since they're visually distinct brands, not interchangeable copies of one mark. */
  logos?: { src: string; alt: string }[];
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
