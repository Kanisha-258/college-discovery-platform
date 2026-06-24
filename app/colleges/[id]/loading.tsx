import { Navbar } from "@/components/layout/Navbar";
import { CollegeDetailSkeleton } from "@/features/college-detail/components/CollegeDetailSkeleton";

/**
 * Next.js route-level loading fallback for /colleges/[id].
 * Shown during RSC streaming before the page hydrates.
 */
export default function CollegeDetailLoading() {
  return (
    <>
      <Navbar />
      <CollegeDetailSkeleton />
    </>
  );
}
