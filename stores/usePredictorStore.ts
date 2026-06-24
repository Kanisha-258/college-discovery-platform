import { create } from "zustand";
import type { PredictorFormData, PredictorResult } from "@/types/api";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface PredictorStore {
  /** Current wizard step (0-indexed: 0 = exam, 1 = score, 2 = preferences, 3 = results) */
  step: number;

  /** Accumulated form data across all wizard steps */
  formData: Partial<PredictorFormData>;

  /** Results from the prediction API call */
  results: PredictorResult[] | null;

  /** Whether a prediction is currently being fetched */
  isLoading: boolean;

  /** Navigate to a specific step */
  setStep: (step: number) => void;

  /** Go to next step */
  nextStep: () => void;

  /** Go to previous step */
  prevStep: () => void;

  /** Merge partial form data into the store */
  updateFormData: (data: Partial<PredictorFormData>) => void;

  /** Store the fetched prediction results */
  setResults: (results: PredictorResult[]) => void;

  /** Set loading state */
  setIsLoading: (loading: boolean) => void;

  /** Reset everything to initial state */
  resetPredictor: () => void;
}

const TOTAL_STEPS = 4;

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const usePredictorStore = create<PredictorStore>()((set, get) => ({
  step: 0,
  formData: {},
  results: null,
  isLoading: false,

  setStep: (step) =>
    set({ step: Math.max(0, Math.min(step, TOTAL_STEPS - 1)) }),

  nextStep: () => {
    const { step } = get();
    set({ step: Math.min(step + 1, TOTAL_STEPS - 1) });
  },

  prevStep: () => {
    const { step } = get();
    set({ step: Math.max(step - 1, 0) });
  },

  updateFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  setResults: (results) => set({ results }),

  setIsLoading: (isLoading) => set({ isLoading }),

  resetPredictor: () =>
    set({ step: 0, formData: {}, results: null, isLoading: false }),
}));
