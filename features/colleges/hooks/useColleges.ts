import { useQuery } from "@tanstack/react-query";
import { getColleges } from "@/services/college.service";
import { queryKeys } from "@/lib/queryKeys";
import { useFiltersStore } from "@/stores/useFiltersStore";

// ─────────────────────────────────────────────────────────────────────────────
// useColleges
//
// Primary data hook for the College Listing page.
//
// Design decisions:
//   - Reads active filters directly from Zustand store (single source of truth)
//   - Uses the query key factory so cache invalidation is always consistent
//   - keepPreviousData: true → prevents flash of empty state between filter changes
//   - staleTime inherits from global queryClient (5 min) unless overridden here
// ─────────────────────────────────────────────────────────────────────────────

export function useColleges() {
  const { filters } = useFiltersStore();

  return useQuery({
    queryKey: queryKeys.colleges.list(filters),
    queryFn: () => getColleges(filters),
    placeholderData: (previousData) => previousData, // keeps prev results while new query loads
    staleTime: 2 * 60 * 1000, // 2 min — listing data refreshes more often than detail
  });
}
