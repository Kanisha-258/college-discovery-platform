"use client";

import { X, GitCompare, ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCompareStore } from "@/stores/useCompareStore";
import { useUIStore } from "@/stores/useUIStore";
import { cn } from "@/lib/utils";
import { MAX_COMPARE_ITEMS } from "@/config/site";
import type { College } from "@/types/college";

/**
 * CompareDrawer
 *
 * Floating bottom tray that appears when colleges are added to compare.
 * Controlled by useUIStore.isCompareDrawerOpen.
 *
 * Shows selected colleges as mini cards with remove buttons.
 * Navigates to /compare when "Compare Now" is clicked.
 */
export function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useCompareStore();
  const { isCompareDrawerOpen, setCompareDrawerOpen } = useUIStore();

  // Don't render if no colleges are selected
  if (compareList.length === 0) return null;

  return (
    <>
      {/* Backdrop (mobile) */}
      {isCompareDrawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setCompareDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating drawer */}
      <div
        role="region"
        aria-label="College comparison tray"
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-5xl",
          "transition-transform duration-300 ease-in-out",
          isCompareDrawerOpen ? "translate-y-0" : "translate-y-[calc(100%-52px)]"
        )}
      >
        <div className="mx-4 mb-4 rounded-2xl border border-border bg-card/95 backdrop-blur-xl shadow-2xl shadow-black/20">

          {/* ── Drawer Handle / Header ──────────────────────────────────────── */}
          <button
            id="compare-drawer-handle"
            className="flex w-full items-center justify-between px-5 py-3.5 border-b border-border"
            onClick={() => setCompareDrawerOpen(!isCompareDrawerOpen)}
            aria-label={isCompareDrawerOpen ? "Collapse compare tray" : "Expand compare tray"}
            aria-expanded={isCompareDrawerOpen}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
                <GitCompare size={14} className="text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                Compare Colleges
              </span>
              <Badge className="h-5 px-1.5 text-[10px] font-bold bg-primary text-primary-foreground">
                {compareList.length}/{MAX_COMPARE_ITEMS}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              {/* Progress dots */}
              <div className="flex gap-1.5">
                {Array.from({ length: MAX_COMPARE_ITEMS }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors duration-200",
                      i < compareList.length ? "bg-primary" : "bg-border"
                    )}
                  />
                ))}
              </div>
              <div className={cn(
                "text-muted-foreground transition-transform duration-300",
                isCompareDrawerOpen && "rotate-180"
              )}>
                <ArrowRight size={14} className="rotate-90" />
              </div>
            </div>
          </button>

          {/* ── Drawer Body ─────────────────────────────────────────────────── */}
          {isCompareDrawerOpen && (
            <div className="flex flex-col gap-4 p-5">
              {/* Selected college mini-cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Filled slots */}
                {compareList.map((college) => (
                  <CompareSlot
                    key={college.id}
                    college={college}
                    onRemove={() => removeFromCompare(college.id)}
                  />
                ))}

                {/* Empty slots */}
                {Array.from({
                  length: MAX_COMPARE_ITEMS - compareList.length,
                }).map((_, i) => (
                  <EmptySlot key={`empty-${i}`} />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3">
                <Link
                  id="compare-now-btn"
                  href="/compare"
                  className={cn(
                    "flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground h-10 transition-colors hover:bg-primary/90",
                    compareList.length < 2 && "pointer-events-none opacity-50"
                  )}
                  aria-disabled={compareList.length < 2}
                >
                  <GitCompare size={14} />
                  Compare Now
                </Link>
                <Button
                  id="compare-clear-btn"
                  variant="outline"
                  size="sm"
                  onClick={clearCompare}
                  className="gap-1.5 border-border text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  <Trash2 size={13} />
                  Clear
                </Button>
              </div>

              {compareList.length < 2 && (
                <p className="text-center text-xs text-muted-foreground">
                  Add at least 2 colleges to compare
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// Filled slot
// ─────────────────────────────────────────────

function CompareSlot({
  college,
  onRemove,
}: {
  college: College;
  onRemove: () => void;
}) {
  return (
    <div className="relative flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-card border border-border overflow-hidden">
        {college.logoUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={college.logoUrl}
            alt={college.name}
            className="h-full w-full object-contain p-0.5"
          />
        ) : (
          <span className="text-xs font-bold text-muted-foreground">
            {college.name.slice(0, 2)}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-foreground line-clamp-2 leading-tight">
          {college.name}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          {college.location.city}
        </p>
      </div>
      <button
        onClick={onRemove}
        aria-label={`Remove ${college.name} from comparison`}
        className="flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <X size={12} />
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Empty slot
// ─────────────────────────────────────────────

function EmptySlot() {
  return (
    <div className="flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-4 text-xs text-muted-foreground gap-2 min-h-[64px]">
      <span className="text-lg opacity-30">+</span>
      <span>Add a college</span>
    </div>
  );
}
