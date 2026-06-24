"use client";

import { use, useState } from "react";
import { useCollegeDetail } from "@/features/college-detail/hooks/useCollegeDetail";
import { CollegeHero } from "@/features/college-detail/components/CollegeHero";
import { CollegeOverview } from "@/features/college-detail/components/CollegeOverview";
import { CoursesTable } from "@/features/college-detail/components/CoursesTable";
import { PlacementStats } from "@/features/college-detail/components/PlacementStats";
import { FacilitiesGrid } from "@/features/college-detail/components/FacilitiesGrid";
import { AdmissionInfo } from "@/features/college-detail/components/AdmissionInfo";
import { ReviewSection } from "@/features/college-detail/components/ReviewSection";
import { AddToCompareButton } from "@/features/college-detail/components/AddToCompareButton";
import { CollegeDetailSkeleton } from "@/features/college-detail/components/CollegeDetailSkeleton";
import { CompareDrawer } from "@/features/compare/components/CompareDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { RatingStars } from "@/components/shared/RatingStars";
import { formatINR } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  GraduationCap,
  TrendingUp,
  Building2,
  FileText,
  MessageSquare,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// ─────────────────────────────────────────────
// Tab definition
// ─────────────────────────────────────────────

const TABS = [
  { id: "overview", label: "Overview", icon: BookOpen },
  { id: "courses", label: "Courses", icon: GraduationCap },
  { id: "placements", label: "Placements", icon: TrendingUp },
  { id: "facilities", label: "Facilities", icon: Building2 },
  { id: "admission", label: "Admission", icon: FileText },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

export default function CollegeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const { data: college, isLoading, isError } = useCollegeDetail(id);

  // ── Loading ────────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <>
        <Navbar />
        <CollegeDetailSkeleton />
      </>
    );
  }

  // ── Not found / Error ──────────────────────────────────────────────────────
  if (isError || !college) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 border border-destructive/20">
            <AlertTriangle size={36} className="text-destructive" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-black text-foreground mb-2">
              College Not Found
            </h1>
            <p className="text-muted-foreground text-sm max-w-sm">
              The college you&apos;re looking for doesn&apos;t exist or may have been removed.
            </p>
          </div>
          <Link href="/colleges">
  <Button variant="outline" className="gap-2">
    <ArrowLeft size={14} />
    Back to All Colleges
  </Button>
</Link>
        </div>
      </>
    );
  }

  // ── Render tab content ─────────────────────────────────────────────────────
  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <CollegeOverview college={college} />;
      case "courses":
        return <CoursesTable college={college} />;
      case "placements":
        return <PlacementStats college={college} />;
      case "facilities":
        return <FacilitiesGrid college={college} />;
      case "admission":
        return <AdmissionInfo college={college} />;
      case "reviews":
        return <ReviewSection college={college} />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      {/* Top nav */}
      <Navbar />

      {/* Hero */}
      <CollegeHero college={college} />

      {/* ── Sticky Tab Navigation ─────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <nav
            className="flex gap-0 overflow-x-auto scrollbar-thin"
            aria-label="College detail tabs"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={isActive}
                  className={cn(
                    "relative flex items-center gap-1.5 whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-all duration-150 flex-shrink-0",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon size={14} />
                  {tab.label}
                  {/* Active underline */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full bg-primary" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ── Page Content ──────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-10">
          {/* Main content */}
          <main className="flex-1 min-w-0" role="tabpanel" aria-live="polite">
            {renderTabContent()}
          </main>

          {/* ── Desktop Sidebar ──────────────────────────────────────────── */}
          <aside className="hidden lg:flex flex-col gap-4 w-72 flex-shrink-0">
            {/* Sticky quick info card */}
            <div className="sticky top-32 flex flex-col gap-4">
              {/* Mini stat card */}
              <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-4">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
                    Overall Rating
                  </p>
                  <RatingStars
                    rating={college.rating}
                    size="md"
                    className="mb-1"
                  />
                  <p className="text-xs text-muted-foreground">
                    Based on {college.reviewCount.toLocaleString()} reviews
                  </p>
                </div>

                <div className="h-px bg-border" />

                <div className="grid grid-cols-2 gap-3">
                  <SidebarStat
                    label="NIRF Rank"
                    value={college.ranking.nirf ? `#${college.ranking.nirf}` : "N/A"}
                  />
                  {college.ranking.qs && (
                    <SidebarStat
                      label="QS Rank"
                      value={`#${college.ranking.qs}`}
                    />
                  )}
                  <SidebarStat
                    label="Min Fees"
                    value={formatINR(college.annualFees.min)}
                  />
                  <SidebarStat
                    label="Max Fees"
                    value={formatINR(college.annualFees.max)}
                  />
                  {(college as any).placements?.averagePackage && (
                    <SidebarStat
                      label="Avg Package"
                      value={`${(college as any).placements.averagePackage} LPA`}
                    />
                  )}
                  {(college as any).placements?.placementRate && (
                    <SidebarStat
                      label="Placed"
                      value={`${(college as any).placements.placementRate}%`}
                    />
                  )}
                </div>
              </div>

              {/* Compare CTA */}
              <AddToCompareButton college={college} variant="hero" className="w-full" />

              {/* Tab quick links */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Jump to Section
                </p>
                <div className="flex flex-col gap-1">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-left transition-colors",
                          activeTab === tab.id
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        <Icon size={13} />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile sticky compare button (renders below main content) */}
      <AddToCompareButton college={college} variant="sticky-mobile" />

      {/* Compare drawer */}
      <CompareDrawer />
    </div>
  );
}

// ─────────────────────────────────────────────
// Sidebar stat sub-component
// ─────────────────────────────────────────────

function SidebarStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span className="text-sm font-bold text-foreground">{value}</span>
    </div>
  );
}
