import type { College, CollegeType, OwnershipType, SortOption } from "./college";

// ─────────────────────────────────────────────
// API Envelope
// ─────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

// ─────────────────────────────────────────────
// Filter & Sort Types
// ─────────────────────────────────────────────

export interface CollegeFilters {
  search?: string;
  state?: string[];
  type?: CollegeType[];
  rankingMin?: number;
  rankingMax?: number;
  feesMin?: number;
  feesMax?: number;
  ownership?: OwnershipType[];
  sortBy?: SortOption;
  page?: number;
  pageSize?: number;
}

// ─────────────────────────────────────────────
// Predictor Types
// ─────────────────────────────────────────────

export interface PredictorFormData {
  exam: string; // 'JEE Main' | 'JEE Advanced' | 'NEET' | 'CAT'
  rank?: number;
  percentile?: number;
  category: string; // 'General' | 'OBC' | 'SC' | 'ST' | 'EWS'
  preferredStates: string[];
  preferredTypes: CollegeType[];
}

export interface PredictorResult {
  college: College;
  admissionChance: "high" | "medium" | "low";
  matchScore: number; // 0–100
  cutoffRank?: number;
  cutoffPercentile?: number;
  closingRank?: number;
}

export interface PredictorResponse {
  results: PredictorResult[];
  totalMatches: number;
  examUsed: string;
}

// ─────────────────────────────────────────────
// Compare Types
// ─────────────────────────────────────────────

export interface CompareRow {
  label: string;
  key: string; // keyof CollegeDetail or computed key
  format?: "currency" | "percentage" | "rank" | "text";
}
