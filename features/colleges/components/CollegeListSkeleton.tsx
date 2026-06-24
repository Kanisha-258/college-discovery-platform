import { Skeleton } from "@/components/ui/skeleton";

/**
 * CollegeCardSkeleton
 * Mirrors the exact structure of CollegeCard for a zero-layout-shift loading state.
 */
function CollegeCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      {/* Banner */}
      <Skeleton className="h-36 w-full rounded-none" />

      <div className="flex flex-col gap-4 p-5">
        {/* Name */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>

        {/* Badges */}
        <div className="flex gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        {/* Stars */}
        <Skeleton className="h-4 w-28" />

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
        </div>

        {/* Highlights */}
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        {/* CTA */}
        <Skeleton className="h-9 w-full rounded-md mt-auto" />
      </div>
    </div>
  );
}

/**
 * CollegeListSkeleton
 *
 * Renders N skeleton cards in the same grid layout as CollegeGrid.
 * N defaults to 6 to fill a typical first viewport.
 */
export function CollegeListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CollegeCardSkeleton key={i} />
      ))}
    </div>
  );
}
