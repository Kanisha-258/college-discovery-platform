import { useQuery } from "@tanstack/react-query";
import { getCollegeById } from "@/services/college.service";
import { queryKeys } from "@/lib/queryKeys";

// ─────────────────────────────────────────────────────────────────────────────
// useCollegeDetail
//
// Fetches the full CollegeDetail object for a single college.
//
// Design decisions:
//   - staleTime 10 min: detail data changes far less frequently than the listing.
//   - enabled: !!id: guards against empty string IDs during page hydration.
//   - The query key comes from the central factory for consistent invalidation.
// ─────────────────────────────────────────────────────────────────────────────

export function useCollegeDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.colleges.detail(id),
    queryFn: () => getCollegeById(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled: !!id,
  });
}
