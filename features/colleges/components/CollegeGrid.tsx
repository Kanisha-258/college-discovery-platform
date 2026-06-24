"use client";

import { useColleges } from "@/features/colleges/hooks/useColleges";
import { CollegeCard } from "./CollegeCard";
import { CollegeListSkeleton } from "./CollegeListSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CollegeGrid
 *
 * Orchestrator organism — owns the query result and renders:
 *   - Skeleton:   initial / loading state
 *   - EmptyState: zero results after filtering
 *   - Grid:       populated college cards
 *   - Pagination: prev/next controls
 */
export function CollegeGrid() {
  const { data, isLoading, isFetching, isError } = useColleges();
  const { filters, setFilter, resetFilters } = useFiltersStore();

  // ── Loading (initial) ──────────────────────────────────────────────────────
  if (isLoading) {
    return <CollegeListSkeleton count={6} />;
  }

  // ── Error ─────────────────────────────────────────────────────────────────
  if (isError) {
    return (
      <EmptyState
        title="Something went wrong"
        description="We couldn't load colleges right now. Please try again."
        action={{ label: "Retry", onClick: () => window.location.reload() }}
      />
    );
  }

  // ── Empty ─────────────────────────────────────────────────────────────────
  if (!data || data.data.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No colleges found"
        description="Try adjusting your search or removing some filters to see more results."
        action={{
          label: "Clear all filters",
          onClick: resetFilters,
        }}
      />
    );
  }

  const { data: colleges, total, page, pageSize, hasNextPage } = data;
  const totalPages = Math.ceil(total / pageSize);
  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-col gap-6">
      {/* Results count + refetching indicator */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {startItem}–{endItem}
          </span>{" "}
          of{" "}
          <span className="font-medium text-foreground">{total}</span> colleges
        </p>
        {isFetching && !isLoading && (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground animate-pulse">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            Updating…
          </span>
        )}
      </div>

      {/* College Grid */}
      <div
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 transition-opacity duration-200",
          isFetching && "opacity-60 pointer-events-none"
        )}
      >
        {colleges.map((college) => (
          <CollegeCard key={college.id} college={college} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            id="pagination-prev-btn"
            variant="outline"
            size="sm"
            disabled={page <= 1 || isFetching}
            onClick={() => setFilter("page", page - 1)}
            className="gap-1.5 border-border text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft size={14} />
            Previous
          </Button>

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              const isActive = pageNum === page;
              // Show only nearby pages
              if (
                pageNum !== 1 &&
                pageNum !== totalPages &&
                Math.abs(pageNum - page) > 1
              ) {
                if (pageNum === 2 || pageNum === totalPages - 1) {
                  return (
                    <span key={pageNum} className="text-muted-foreground text-sm px-1">
                      …
                    </span>
                  );
                }
                return null;
              }
              return (
                <Button
                  key={pageNum}
                  id={`pagination-page-${pageNum}`}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className={cn(
                    "h-8 w-8 p-0 text-xs",
                    isActive && "bg-primary text-primary-foreground"
                  )}
                  onClick={() => setFilter("page", pageNum)}
                  disabled={isFetching}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>

          <Button
            id="pagination-next-btn"
            variant="outline"
            size="sm"
            disabled={!hasNextPage || isFetching}
            onClick={() => setFilter("page", page + 1)}
            className="gap-1.5 border-border text-muted-foreground hover:text-foreground"
          >
            Next
            <ChevronRight size={14} />
          </Button>
        </div>
      )}
    </div>
  );
}
