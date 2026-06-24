import { CollegeListSkeleton } from "@/features/colleges/components/CollegeListSkeleton";

/**
 * Loading fallback for /colleges route.
 * Next.js automatically shows this during RSC rendering.
 */
export default function CollegesLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar skeleton */}
      <div className="sticky top-0 z-50 h-16 w-full border-b border-border bg-background/80" />

      {/* Hero skeleton */}
      <div className="h-48 bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-slate-950 dark:to-indigo-950/30 border-b border-border" />

      {/* Grid skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <CollegeListSkeleton count={6} />
      </div>
    </div>
  );
}
