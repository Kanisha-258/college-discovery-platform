import type { CollegeFilters } from "@/types/api";

// ─────────────────────────────────────────────────────────────────────────────
// Query Key Factory
//
// Centralised source of truth for all TanStack Query cache keys.
// Using `as const` ensures keys are typed as readonly tuples, enabling:
//   - Full type inference in useQuery / useInfiniteQuery
//   - Precise cache invalidation with queryClient.invalidateQueries()
//   - Zero risk of accidental key mismatches across the app
// ─────────────────────────────────────────────────────────────────────────────

export const queryKeys = {
  colleges: {
    /** Invalidates ALL college-related queries */
    all: ["colleges"] as const,

    /** Paginated/filtered college listing */
    list: (filters: CollegeFilters) =>
      ["colleges", "list", filters] as const,

    /** Single college detail by id */
    detail: (id: string) => ["colleges", "detail", id] as const,

    /** Debounced search suggestions */
    search: (query: string) => ["colleges", "search", query] as const,
  },

  compare: {
    /** Invalidates ALL compare queries */
    all: ["compare"] as const,

    /** Result of comparing specific college ids */
    result: (ids: string[]) => ["compare", "result", [...ids].sort()] as const,
  },

  predictor: {
    /** Invalidates ALL predictor queries */
    all: ["predictor"] as const,

    /** Prediction results for a given form input */
    result: (input: object) => ["predictor", "result", input] as const,
  },
} as const;
