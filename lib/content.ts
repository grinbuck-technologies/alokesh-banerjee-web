import journeyData from "@/content/journey.json";
import studentsData from "@/content/students.json";
import bioData from "@/content/bio.json";

export type JourneyEntryType = "education" | "career";

/** A brand launched within a career entry's venture (not its own timeline row). */
export interface JourneySubBrand {
  name: string;
  year: string;
  /** Path under /images/journey/ - opaque colored-tile lockup, shown object-cover. */
  logo: string;
}

export interface JourneyEntry {
  type: JourneyEntryType;
  title: string;
  org: string;
  dates: string;
  description: string;
  /** Path under /images/journey/ - institutional mark, shown object-contain. */
  logo?: string;
  /** Path under /images/journey/ - education entries only, shown object-cover. */
  photo?: string;
  /** External URL - founder entries only, pairs with logo as a clickable link. */
  link?: string;
  /** Alternate wordmark shown alongside the primary logo, e.g. a script variant. */
  secondaryLogo?: string;
  /** Sub-brands launched under this venture, e.g. product lines. */
  subBrands?: JourneySubBrand[];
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
