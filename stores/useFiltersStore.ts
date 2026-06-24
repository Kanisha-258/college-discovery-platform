import { create } from "zustand";
import type { CollegeType, OwnershipType, SortOption } from "@/types/college";
import type { CollegeFilters } from "@/types/api";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface FiltersStore {
  /** All currently active filter values */
  filters: CollegeFilters;

  /** Update a single filter key */
  setFilter: <K extends keyof CollegeFilters>(
    key: K,
    value: CollegeFilters[K]
  ) => void;

  /** Reset all filters to their defaults */
  resetFilters: () => void;

  /** Count of non-default active filters (for badge display) */
  activeFilterCount: () => number;
}

// ─────────────────────────────────────────────
// Default filter values
// ─────────────────────────────────────────────

const DEFAULT_FILTERS: CollegeFilters = {
  search: "",
  state: [],
  type: [],
  rankingMin: undefined,
  rankingMax: undefined,
  feesMin: undefined,
  feesMax: undefined,
  ownership: [],
  sortBy: "rank_asc",
  page: 1,
  pageSize: 9,
};

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const useFiltersStore = create<FiltersStore>()((set, get) => ({
  filters: DEFAULT_FILTERS,

  setFilter: (key, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
        // Reset to page 1 whenever any filter besides page changes
        ...(key !== "page" ? { page: 1 } : {}),
      },
    }));
  },

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  activeFilterCount: () => {
    const { filters } = get();
    let count = 0;
    if (filters.search) count++;
    if (filters.state && filters.state.length > 0) count++;
    if (filters.type && filters.type.length > 0) count++;
    if (filters.ownership && filters.ownership.length > 0) count++;
    if (filters.rankingMin !== undefined || filters.rankingMax !== undefined) count++;
    if (filters.feesMin !== undefined || filters.feesMax !== undefined) count++;
    return count;
  },
}));
