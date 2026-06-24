import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { College } from "@/types/college";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface CompareStore {
  /** Currently selected colleges for comparison (max 3) */
  compareList: College[];

  /** Add a college to the compare list. No-op if already present or list is full. */
  addToCompare: (college: College) => void;

  /** Remove a college from the compare list by id. */
  removeFromCompare: (id: string) => void;

  /** Clear all colleges from the compare list. */
  clearCompare: () => void;

  /** Returns true if the given college id is already in the compare list. */
  isInCompare: (id: string) => boolean;

  /** Returns true if the compare list has reached the maximum of 3. */
  isCompareFull: () => boolean;
}

const MAX_COMPARE_ITEMS = 3;

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      compareList: [],

      addToCompare: (college) => {
        const { compareList } = get();
        const alreadyIn = compareList.some((c) => c.id === college.id);
        const full = compareList.length >= MAX_COMPARE_ITEMS;

        if (alreadyIn || full) return;

        set({ compareList: [...compareList, college] });
      },

      removeFromCompare: (id) => {
        set((state) => ({
          compareList: state.compareList.filter((c) => c.id !== id),
        }));
      },

      clearCompare: () => set({ compareList: [] }),

      isInCompare: (id) => get().compareList.some((c) => c.id === id),

      isCompareFull: () => get().compareList.length >= MAX_COMPARE_ITEMS,
    }),
    {
      name: "college-compare-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
