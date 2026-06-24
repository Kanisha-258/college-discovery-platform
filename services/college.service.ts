import { mockColleges } from "@/data/colleges";
import type { College, CollegeDetail } from "@/types/college";
import type { CollegeFilters, PaginatedResponse } from "@/types/api";

// ─────────────────────────────────────────────────────────────────────────────
// College Service
//
// In this phase, data is sourced from the local mock dataset and filtered
// entirely client-side. In production, replace each function body with a
// `fetch()` call to the corresponding API route.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Simulates a small network delay for realistic loading UX.
 * Remove in production.
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─────────────────────────────────────────────────────────────────────────────
// getColleges
// Returns a paginated, filtered, sorted list of colleges.
// ─────────────────────────────────────────────────────────────────────────────

export async function getColleges(
  filters: CollegeFilters = {}
): Promise<PaginatedResponse<College>> {
  await delay(400); // simulate network latency

  let data: CollegeDetail[] = [...mockColleges];

  // ── Search ─────────────────────────────────────────────────────────────────
  if (filters.search && filters.search.trim() !== "") {
    const query = filters.search.toLowerCase().trim();
    data = data.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.location.city.toLowerCase().includes(query) ||
        c.location.state.toLowerCase().includes(query) ||
        c.type.toLowerCase().includes(query) ||
        c.accreditation.some((a) => a.toLowerCase().includes(query))
    );
  }

  // ── State Filter ───────────────────────────────────────────────────────────
  if (filters.state && filters.state.length > 0) {
    data = data.filter((c) => filters.state!.includes(c.location.state));
  }

  // ── Type Filter ────────────────────────────────────────────────────────────
  if (filters.type && filters.type.length > 0) {
    data = data.filter((c) => filters.type!.includes(c.type));
  }

  // ── Ownership Filter ───────────────────────────────────────────────────────
  if (filters.ownership && filters.ownership.length > 0) {
    data = data.filter((c) => filters.ownership!.includes(c.ownership));
  }

  // ── Fees Filter ────────────────────────────────────────────────────────────
  if (filters.feesMin !== undefined) {
    data = data.filter((c) => c.annualFees.min >= filters.feesMin!);
  }
  if (filters.feesMax !== undefined) {
    data = data.filter((c) => c.annualFees.min <= filters.feesMax!);
  }

  // ── Ranking Filter ─────────────────────────────────────────────────────────
  if (filters.rankingMin !== undefined) {
    data = data.filter(
      (c) => c.ranking.nirf !== undefined && c.ranking.nirf >= filters.rankingMin!
    );
  }
  if (filters.rankingMax !== undefined) {
    data = data.filter(
      (c) => c.ranking.nirf !== undefined && c.ranking.nirf <= filters.rankingMax!
    );
  }

  // ── Sort ───────────────────────────────────────────────────────────────────
  switch (filters.sortBy ?? "rank_asc") {
    case "rank_asc":
      data.sort((a, b) => (a.ranking.nirf ?? 9999) - (b.ranking.nirf ?? 9999));
      break;
    case "rank_desc":
      data.sort((a, b) => (b.ranking.nirf ?? 0) - (a.ranking.nirf ?? 0));
      break;
    case "fees_asc":
      data.sort((a, b) => a.annualFees.min - b.annualFees.min);
      break;
    case "fees_desc":
      data.sort((a, b) => b.annualFees.min - a.annualFees.min);
      break;
    case "rating_desc":
      data.sort((a, b) => b.rating - a.rating);
      break;
    default:
      data.sort((a, b) => (a.ranking.nirf ?? 9999) - (b.ranking.nirf ?? 9999));
  }

  // ── Pagination ─────────────────────────────────────────────────────────────
  const total = data.length;
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = filters.pageSize ?? 9;
  const start = (page - 1) * pageSize;
  const sliced = data.slice(start, start + pageSize);

  return {
    data: sliced as College[],
    total,
    page,
    pageSize,
    hasNextPage: start + pageSize < total,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// getCollegeById
// Returns a single college's full detail.
// ─────────────────────────────────────────────────────────────────────────────

export async function getCollegeById(id: string): Promise<CollegeDetail | null> {
  await delay(300);
  return mockColleges.find((c) => c.id === id || c.slug === id) ?? null;
}
