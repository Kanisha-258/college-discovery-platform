"use client";

import { GitCompare, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompareStore } from "@/stores/useCompareStore";
import { useUIStore } from "@/stores/useUIStore";
import { cn } from "@/lib/utils";
import type { College } from "@/types/college";

interface AddToCompareButtonProps {
  college: College;
  variant?: "hero" | "sticky-mobile" | "inline";
  className?: string;
}

/**
 * AddToCompareButton
 *
 * Three visual variants:
 *   - hero:          Large button for the CollegeHero desktop CTA
 *   - sticky-mobile: Full-width bar fixed to the bottom on mobile
 *   - inline:        Default button for other contexts
 *
 * Reads from and writes to useCompareStore.
 * Opens the CompareDrawer automatically when a college is added.
 */
export function AddToCompareButton({
  college,
  variant = "inline",
  className,
}: AddToCompareButtonProps) {
  const { addToCompare, removeFromCompare, isInCompare, isCompareFull } =
    useCompareStore();
  const { setCompareDrawerOpen } = useUIStore();

  const inCompare = isInCompare(college.id);
  const isFull = isCompareFull();
  const disabled = !inCompare && isFull;

  const handleClick = () => {
    if (inCompare) {
      removeFromCompare(college.id);
    } else {
      addToCompare(college);
      setCompareDrawerOpen(true);
    }
  };

  // ── Sticky mobile bar ──────────────────────────────────────────────────────
  if (variant === "sticky-mobile") {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl p-4 sm:hidden">
        <Button
          id="add-compare-sticky-btn"
          onClick={handleClick}
          disabled={disabled}
          className={cn(
            "w-full h-11 gap-2 font-semibold text-sm",
            inCompare
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : disabled
              ? "opacity-50 cursor-not-allowed"
              : "bg-card border border-primary/40 text-primary hover:bg-primary/10"
          )}
        >
          {inCompare ? (
            <>
              <Check size={16} />
              Added to Compare — Click to Remove
            </>
          ) : disabled ? (
            <>
              <AlertCircle size={16} />
              Compare list full (3/3)
            </>
          ) : (
            <>
              <GitCompare size={16} />
              Add to Compare
            </>
          )}
        </Button>
      </div>
    );
  }

  // ── Hero / Inline button ───────────────────────────────────────────────────
  return (
    <Button
      id={`add-compare-${variant}-btn`}
      onClick={handleClick}
      disabled={disabled}
      size={variant === "hero" ? "default" : "sm"}
      className={cn(
        "gap-2 font-semibold transition-all duration-200",
        variant === "hero" && "h-11 px-6",
        inCompare
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : disabled
          ? "opacity-50 cursor-not-allowed border border-border"
          : "border border-primary/40 bg-card text-primary hover:bg-primary/10",
        className
      )}
      aria-label={
        inCompare
          ? `Remove ${college.name} from compare`
          : `Add ${college.name} to compare`
      }
    >
      {inCompare ? (
        <>
          <Check size={14} />
          {variant === "hero" ? "Added to Compare" : "Added"}
        </>
      ) : disabled ? (
        <>
          <AlertCircle size={14} />
          {variant === "hero" ? "Compare Full (3/3)" : "Full"}
        </>
      ) : (
        <>
          <GitCompare size={14} />
          {variant === "hero" ? "Add to Compare" : "Compare"}
        </>
      )}
    </Button>
  );
}
