import { Skeleton } from "@/components/ui/skeleton";

/**
 * CollegeDetailSkeleton
 *
 * Full-page skeleton that mirrors the layout of the College Detail page:
 *   - Hero banner
 *   - Info strip
 *   - Tab navigation
 *   - Content area
 *
 * Zero layout shift — every skeleton element matches the real element's dimensions.
 */
export function CollegeDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative">
        <Skeleton className="h-72 sm:h-80 md:h-96 w-full rounded-none" />

        {/* Info strip */}
        <div className="border-b border-border bg-card px-4 sm:px-6 lg:px-8 py-4">
          <div className="mx-auto max-w-7xl flex items-center gap-3">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-4 w-40 ml-auto" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab navigation skeleton */}
        <div className="flex gap-2 mb-8 border-b border-border pb-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-24 rounded-t-lg" />
          ))}
        </div>

        {/* Content skeleton */}
        <div className="flex gap-8">
          <div className="flex-1 flex flex-col gap-6">
            {/* Section title */}
            <Skeleton className="h-5 w-48" />

            {/* Quick facts grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>

            {/* Highlights */}
            <Skeleton className="h-5 w-36" />
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-14 rounded-xl" />
              ))}
            </div>

            {/* Text block */}
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 4 ? "w-3/4" : "w-full"}`} />
              ))}
            </div>
          </div>

          {/* Sidebar skeleton (desktop) */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
