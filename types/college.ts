// ─────────────────────────────────────────────
// Enumeration Types
// ─────────────────────────────────────────────

export type CollegeType =
  | "engineering"
  | "medical"
  | "arts"
  | "commerce"
  | "law"
  | "management";

export type OwnershipType = "government" | "private" | "deemed" | "autonomous";

export type SortOption =
  | "rank_asc"
  | "rank_desc"
  | "fees_asc"
  | "fees_desc"
  | "rating_desc";

export type AdmissionChance = "high" | "medium" | "low";

export type CourseLevel = "UG" | "PG" | "PhD";

// ─────────────────────────────────────────────
// Sub-entity Interfaces
// ─────────────────────────────────────────────

export interface Location {
  city: string;
  state: string;
  pincode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Ranking {
  nirf?: number;
  qs?: number;
  india?: number;
}

export interface FeeRange {
  min: number;
  max: number;
  currency: "INR";
}

export interface Cutoff {
  exam: string; // 'JEE Main', 'CAT', 'NEET'
  category: string; // 'General', 'OBC', 'SC', 'ST'
  rank?: number;
  percentile?: number;
}

export interface Course {
  id: string;
  name: string;
  duration: string; // '4 years', '2 years'
  level: CourseLevel;
  seats: number;
  fees: FeeRange;
  cutoff?: Cutoff;
}

export interface PlacementData {
  year: number;
  averagePackage: number; // in LPA
  highestPackage: number; // in LPA
  placementRate: number; // percentage 0–100
  topRecruiters: string[];
  medianPackage: number; // in LPA
}

export interface Facility {
  name: string;
  icon: string; // Lucide icon name string
  available: boolean;
}

export interface SeatCategory {
  category: string;
  seats: number;
}

export interface AdmissionInfo {
  examsAccepted: string[];
  applicationDeadline: string; // ISO date string
  seatMatrix: SeatCategory[];
  officialPortal: string;
}

export interface Review {
  id: string;
  author: string;
  avatarInitials: string;
  rating: number; // 1–5
  title: string;
  body: string;
  pros: string[];
  cons: string[];
  batch: number; // graduation year
  createdAt: string; // ISO date string
}

// ─────────────────────────────────────────────
// Core College Entity (used in listing cards)
// ─────────────────────────────────────────────

export interface College {
  id: string;
  name: string;
  slug: string;
  location: Location;
  type: CollegeType;
  ownership: OwnershipType;
  ranking: Ranking;
  rating: number; // 1–5
  reviewCount: number;
  annualFees: FeeRange;
  logoUrl: string;
  bannerUrl: string;
  established: number;
  affiliatedTo: string;
  accreditation: string[]; // ['NAAC A+', 'NBA', 'NIRF Top 10']
  summary: string;
  websiteUrl: string;
  highlights: string[]; // 3–4 quick bullet points
}

// ─────────────────────────────────────────────
// Extended Detail (used only on /colleges/[id])
// ─────────────────────────────────────────────

export interface CollegeDetail extends College {
  courses: Course[];
  placements: PlacementData;
  facilities: Facility[];
  admissionProcess: AdmissionInfo;
  reviews: Review[];
  gallery: string[];
  about: string; // long-form description
}
