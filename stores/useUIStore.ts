import { create } from "zustand";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface UIStore {
  /** Whether the filter sidebar is open (used on mobile / tablet) */
  isFilterSidebarOpen: boolean;

  /** Whether the floating compare drawer is visible */
  isCompareDrawerOpen: boolean;

  /** Open / close the filter sidebar */
  setFilterSidebarOpen: (open: boolean) => void;
  toggleFilterSidebar: () => void;

  /** Open / close the compare drawer */
  setCompareDrawerOpen: (open: boolean) => void;
  toggleCompareDrawer: () => void;
}

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const useUIStore = create<UIStore>()((set) => ({
  isFilterSidebarOpen: false,
  isCompareDrawerOpen: false,

  setFilterSidebarOpen: (open) => set({ isFilterSidebarOpen: open }),
  toggleFilterSidebar: () =>
    set((state) => ({ isFilterSidebarOpen: !state.isFilterSidebarOpen })),

  setCompareDrawerOpen: (open) => set({ isCompareDrawerOpen: open }),
  toggleCompareDrawer: () =>
    set((state) => ({ isCompareDrawerOpen: !state.isCompareDrawerOpen })),
}));
