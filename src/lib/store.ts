import { create } from "zustand";
import type { ProjectInput, PreMortemAnalysis } from "./types";

interface AppState {
  projectInput: ProjectInput | null;
  setProjectInput: (input: ProjectInput) => void;

  analysis: PreMortemAnalysis | null;
  setAnalysis: (analysis: PreMortemAnalysis) => void;

  isAnalyzing: boolean;
  setIsAnalyzing: (loading: boolean) => void;

  error: string | null;
  setError: (error: string | null) => void;

  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  projectInput: null,
  setProjectInput: (input) => set({ projectInput: input }),

  analysis: null,
  setAnalysis: (analysis) => set({ analysis }),

  isAnalyzing: false,
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

  error: null,
  setError: (error) => set({ error }),

  reset: () =>
    set({
      projectInput: null,
      analysis: null,
      isAnalyzing: false,
      error: null,
    }),
}));
