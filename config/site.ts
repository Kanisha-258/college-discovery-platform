import type { SiteConfig } from "@/types/common";

export const siteConfig: SiteConfig = {
  name: "CollegeDiscover",
  description:
    "India's most comprehensive college discovery platform. Compare colleges, predict admissions, and find your perfect college.",
  url: "https://college-discover.vercel.app",
  nav: [
    { label: "Colleges", href: "/colleges" },
    { label: "Compare", href: "/compare" },
    { label: "Predictor", href: "/predictor" },
  ],
};

// ─────────────────────────────────────────────
// App-wide constants
// ─────────────────────────────────────────────

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const COLLEGE_TYPES = [
  { value: "engineering", label: "Engineering" },
  { value: "medical", label: "Medical" },
  { value: "management", label: "Management" },
  { value: "arts", label: "Arts & Humanities" },
  { value: "commerce", label: "Commerce" },
  { value: "law", label: "Law" },
] as const;

export const OWNERSHIP_TYPES = [
  { value: "government", label: "Government" },
  { value: "private", label: "Private" },
  { value: "deemed", label: "Deemed University" },
  { value: "autonomous", label: "Autonomous" },
] as const;

export const SORT_OPTIONS = [
  { value: "rank_asc", label: "Rank: Best First" },
  { value: "rank_desc", label: "Rank: Lowest First" },
  { value: "fees_asc", label: "Fees: Low to High" },
  { value: "fees_desc", label: "Fees: High to Low" },
  { value: "rating_desc", label: "Rating: High to Low" },
] as const;

export const ENTRANCE_EXAMS = [
  { value: "JEE Main", label: "JEE Main" },
  { value: "JEE Advanced", label: "JEE Advanced" },
  { value: "NEET", label: "NEET" },
  { value: "CAT", label: "CAT" },
  { value: "XAT", label: "XAT" },
  { value: "BITSAT", label: "BITSAT" },
  { value: "CUET", label: "CUET" },
] as const;

export const RESERVATION_CATEGORIES = [
  { value: "General", label: "General" },
  { value: "OBC-NCL", label: "OBC-NCL" },
  { value: "SC", label: "SC" },
  { value: "ST", label: "ST" },
  { value: "EWS", label: "EWS" },
] as const;

export const MAX_COMPARE_ITEMS = 3;
export const DEFAULT_PAGE_SIZE = 9;
