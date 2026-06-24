"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/features/colleges/components/SearchBar";
import { SortDropdown } from "@/features/colleges/components/SortDropdown";
import { FilterPanel } from "@/features/colleges/components/FilterPanel";
import { FilterChips } from "@/features/colleges/components/FilterChips";
import { CollegeGrid } from "@/features/colleges/components/CollegeGrid";
import { CompareDrawer } from "@/features/compare/components/CompareDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { cn } from "@/lib/utils";

/**
 * CollegesPage
 *
 * The main College Listing page (Client Component).
 *
 * Layout:
 *   - Full-height with sticky filter sidebar on desktop
 *   - Collapsible filter drawer on mobile/tablet
 *   - Search + Sort in the toolbar above the grid
 *   - Active filter chips below the toolbar
 *   - CompareDrawer floating at the bottom
 */
export default function CollegesPage() {
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const { activeFilterCount } = useFiltersStore();
  const filterCount = activeFilterCount();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero Banner ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/30 dark:from-slate-950 dark:via-indigo-950/30 dark:to-violet-950/20 py-10 px-4 sm:px-6 lg:px-8">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <Badge
            variant="outline"
            className="mb-4 border-primary/30 bg-primary/5 text-primary text-xs font-semibold px-3 py-1"
          >
            🎓 Discover Your Perfect College
          </Badge>
          <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Find the Right{" "}
            <span className="text-gradient">College for You</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Explore, filter, and compare India&apos;s top colleges across
            engineering, medical, management, and more.
          </p>

          {/* Hero search bar */}
          <div className="mx-auto mt-7 max-w-2xl">
            <SearchBar className="shadow-lg shadow-indigo-500/10" />
          </div>
        </div>
      </section>

      {/* ── Main Layout ────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-8">

          {/* ── Desktop Sidebar ────────────────────────────────────────────── */}
          <aside className="hidden w-64 flex-shrink-0 lg:block">
            <div className="sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* ── Main Content Area ──────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar: Sort + Mobile Filter button */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {/* Mobile filter toggle */}
              <Button
                id="mobile-filter-toggle"
                variant="outline"
                size="sm"
                className={cn(
                  "lg:hidden gap-2 border-border text-muted-foreground hover:text-foreground",
                  filterCount > 0 && "border-primary/30 text-primary bg-primary/5"
                )}
                onClick={() => setMobilePanelOpen(true)}
                aria-label="Open filters"
              >
                <SlidersHorizontal size={14} />
                Filters
                {filterCount > 0 && (
                  <Badge className="h-4 px-1.5 text-[10px] font-bold bg-primary text-primary-foreground">
                    {filterCount}
                  </Badge>
                )}
              </Button>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Sort dropdown */}
              <SortDropdown />
            </div>

            {/* Active filter chips */}
            <div className="mb-5">
              <FilterChips />
            </div>

            {/* College Grid */}
            <CollegeGrid />
          </div>
        </div>
      </main>

      {/* ── Mobile Filter Sheet ──────────────────────────────────────────────── */}
      {mobilePanelOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobilePanelOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-full overflow-y-auto bg-card border-r border-border lg:hidden">
            <div className="flex items-center justify-between border-b border-border p-4">
              <span className="font-semibold text-foreground">Filters</span>
              <Button
                id="mobile-filter-close"
                variant="ghost"
                size="icon"
                onClick={() => setMobilePanelOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </Button>
            </div>
            <div className="p-4">
              <FilterPanel />
            </div>
          </div>
        </>
      )}

      {/* ── Compare Drawer ───────────────────────────────────────────────────── */}
      <CompareDrawer />
    </div>
  );
}
