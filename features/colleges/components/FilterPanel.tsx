"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { COLLEGE_TYPES, OWNERSHIP_TYPES, INDIAN_STATES } from "@/config/site";
import { cn, formatINR } from "@/lib/utils";
import type { CollegeType, OwnershipType } from "@/types/college";

interface FilterPanelProps {
  className?: string;
}

/**
 * FilterPanel
 *
 * Sticky sidebar filter panel.
 * Uses checkbox-style toggle buttons for multi-select filters.
 * All state lives in useFiltersStore — no local state here.
 */
export function FilterPanel({ className }: FilterPanelProps) {
  const { filters, setFilter, resetFilters, activeFilterCount } =
    useFiltersStore();

  const count = activeFilterCount();

  // ── Helpers ──────────────────────────────────────────────────────────────

  const toggleType = (type: CollegeType) => {
    const current = filters.type ?? [];
    setFilter(
      "type",
      current.includes(type)
        ? current.filter((t) => t !== type)
        : [...current, type]
    );
  };

  const toggleOwnership = (ownership: OwnershipType) => {
    const current = filters.ownership ?? [];
    setFilter(
      "ownership",
      current.includes(ownership)
        ? current.filter((o) => o !== ownership)
        : [...current, ownership]
    );
  };

  const toggleState = (state: string) => {
    const current = filters.state ?? [];
    setFilter(
      "state",
      current.includes(state)
        ? current.filter((s) => s !== state)
        : [...current, state]
    );
  };

  // ── Fee range quick presets ───────────────────────────────────────────────

  const feePresets = [
    { label: "Under ₹1L", min: undefined, max: 100000 },
    { label: "₹1L – ₹3L", min: 100000, max: 300000 },
    { label: "₹3L – ₹6L", min: 300000, max: 600000 },
    { label: "Above ₹6L", min: 600000, max: undefined },
  ];

  const isActiveFeePreset = (min?: number, max?: number) =>
    filters.feesMin === min && filters.feesMax === max;

  const applyFeePreset = (min?: number, max?: number) => {
    if (isActiveFeePreset(min, max)) {
      setFilter("feesMin", undefined);
      setFilter("feesMax", undefined);
    } else {
      setFilter("feesMin", min);
      setFilter("feesMax", max);
    }
  };

  return (
    <aside
      className={cn(
        "flex flex-col gap-6 rounded-xl border border-border bg-card p-5",
        className
      )}
      aria-label="Filter colleges"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground text-sm">Filters</span>
          {count > 0 && (
            <Badge className="h-5 px-1.5 text-[10px] font-bold bg-primary text-primary-foreground">
              {count}
            </Badge>
          )}
        </div>
        {count > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-destructive"
            id="filter-reset-btn"
          >
            <RotateCcw size={11} className="mr-1" />
            Reset
          </Button>
        )}
      </div>

      <Separator className="opacity-50" />

      {/* College Type */}
      <section>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          College Type
        </h3>
        <div className="flex flex-col gap-1.5">
          {COLLEGE_TYPES.map(({ value, label }) => {
            const active = (filters.type ?? []).includes(value as CollegeType);
            return (
              <FilterToggleButton
                key={value}
                label={label}
                active={active}
                onClick={() => toggleType(value as CollegeType)}
                id={`filter-type-${value}`}
              />
            );
          })}
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Ownership */}
      <section>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Ownership
        </h3>
        <div className="flex flex-col gap-1.5">
          {OWNERSHIP_TYPES.map(({ value, label }) => {
            const active = (filters.ownership ?? []).includes(
              value as OwnershipType
            );
            return (
              <FilterToggleButton
                key={value}
                label={label}
                active={active}
                onClick={() => toggleOwnership(value as OwnershipType)}
                id={`filter-ownership-${value}`}
              />
            );
          })}
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Annual Fees */}
      <section>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Annual Fees
        </h3>
        <div className="flex flex-col gap-1.5">
          {feePresets.map((preset) => (
            <FilterToggleButton
              key={preset.label}
              label={preset.label}
              active={isActiveFeePreset(preset.min, preset.max)}
              onClick={() => applyFeePreset(preset.min, preset.max)}
              id={`filter-fees-${preset.label.replace(/[^a-z0-9]/gi, "-")}`}
            />
          ))}
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* State */}
      <section>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          State
        </h3>
        <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto scrollbar-thin pr-1">
          {/* Show only states present in our mock data */}
          {[
            "Delhi",
            "Maharashtra",
            "Tamil Nadu",
            "Karnataka",
            "Gujarat",
            "Rajasthan",
            "West Bengal",
            "Jharkhand",
            "Uttar Pradesh",
          ].map((state) => {
            const active = (filters.state ?? []).includes(state);
            return (
              <FilterToggleButton
                key={state}
                label={state}
                active={active}
                onClick={() => toggleState(state)}
                id={`filter-state-${state.replace(/\s+/g, "-")}`}
              />
            );
          })}
        </div>
      </section>
    </aside>
  );
}

// ─────────────────────────────────────────────
// Sub-component: toggle button row
// ─────────────────────────────────────────────

function FilterToggleButton({
  label,
  active,
  onClick,
  id,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  id: string;
}) {
  return (
    <button
      id={id}
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex items-center justify-between rounded-md px-3 py-2 text-sm transition-all duration-150 w-full text-left",
        active
          ? "bg-primary/15 text-primary font-medium border border-primary/30"
          : "text-muted-foreground hover:bg-accent hover:text-foreground border border-transparent"
      )}
    >
      <span>{label}</span>
      {active && (
        <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
      )}
    </button>
  );
}
