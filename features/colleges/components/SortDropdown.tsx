"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { SORT_OPTIONS } from "@/config/site";
import type { SortOption } from "@/types/college";

interface SortDropdownProps {
  className?: string;
}

/**
 * SortDropdown
 *
 * Renders a Shadcn Select that writes directly to useFiltersStore.
 * Sorting is applied inside the service layer on the next query.
 */
export function SortDropdown({ className }: SortDropdownProps) {
  const { filters, setFilter } = useFiltersStore();

  return (
    <Select
      value={filters.sortBy ?? "rank_asc"}
      onValueChange={(value) => setFilter("sortBy", value as SortOption)}
    >
      <SelectTrigger
        id="sort-dropdown"
        className={`h-11 min-w-[180px] bg-card border-border text-sm focus:ring-primary/50 ${className ?? ""}`}
        aria-label="Sort colleges"
      >
        <SelectValue placeholder="Sort by…" />
      </SelectTrigger>
      <SelectContent className="bg-card border-border">
        {SORT_OPTIONS.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="text-sm cursor-pointer focus:bg-primary/10 focus:text-primary"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
