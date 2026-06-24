"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { COLLEGE_TYPES, OWNERSHIP_TYPES, SORT_OPTIONS } from "@/config/site";
import { formatINR, getTypeLabel } from "@/lib/utils";
import type { CollegeType, OwnershipType } from "@/types/college";

/**
 * FilterChips
 *
 * Renders removable badge chips for each active filter.
 * Each chip calls the appropriate setFilter() to remove itself.
 * Returns null if no active filters — no DOM overhead.
 */
export function FilterChips() {
  const { filters, setFilter, activeFilterCount } = useFiltersStore();

  if (activeFilterCount() === 0) return null;

  const removeType = (type: CollegeType) => {
    setFilter(
      "type",
      (filters.type ?? []).filter((t) => t !== type)
    );
  };

  const removeState = (state: string) => {
    setFilter(
      "state",
      (filters.state ?? []).filter((s) => s !== state)
    );
  };

  const removeOwnership = (ownership: OwnershipType) => {
    setFilter(
      "ownership",
      (filters.ownership ?? []).filter((o) => o !== ownership)
    );
  };

  const removeFeesMin = () => setFilter("feesMin", undefined);
  const removeFeesMax = () => setFilter("feesMax", undefined);

  return (
    <div className="flex flex-wrap gap-2">
      {/* Search chip */}
      {filters.search && (
        <FilterChip
          label={`"${filters.search}"`}
          onRemove={() => setFilter("search", "")}
        />
      )}

      {/* Type chips */}
      {(filters.type ?? []).map((type) => (
        <FilterChip
          key={type}
          label={getTypeLabel(type)}
          onRemove={() => removeType(type)}
        />
      ))}

      {/* State chips */}
      {(filters.state ?? []).map((state) => (
        <FilterChip
          key={state}
          label={state}
          onRemove={() => removeState(state)}
        />
      ))}

      {/* Ownership chips */}
      {(filters.ownership ?? []).map((ownership) => {
        const label =
          OWNERSHIP_TYPES.find((o) => o.value === ownership)?.label ?? ownership;
        return (
          <FilterChip
            key={ownership}
            label={label}
            onRemove={() => removeOwnership(ownership)}
          />
        );
      })}

      {/* Fees min chip */}
      {filters.feesMin !== undefined && (
        <FilterChip
          label={`Fees ≥ ${formatINR(filters.feesMin)}`}
          onRemove={removeFeesMin}
        />
      )}

      {/* Fees max chip */}
      {filters.feesMax !== undefined && (
        <FilterChip
          label={`Fees ≤ ${formatINR(filters.feesMax)}`}
          onRemove={removeFeesMax}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Sub-component: individual chip
// ─────────────────────────────────────────────

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <Badge
      variant="secondary"
      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
    >
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="rounded-full hover:bg-primary/20 transition-colors ml-0.5"
      >
        <X size={10} />
      </button>
    </Badge>
  );
}
