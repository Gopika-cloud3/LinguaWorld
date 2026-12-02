"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { AppState, LanguageCode } from "@/lib/types";
import { LANGUAGES } from "@/data/languages";

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [learningLanguage, setLearningLanguage] = useState<LanguageCode>("en");
  const [explanationLanguage, setExplanationLanguage] = useState<LanguageCode>("en");
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [isWorldView, setWorldView] = useState(true);

  const value: AppState = {
    learningLanguage,
    setLearningLanguage,
    explanationLanguage,
    setExplanationLanguage,
    currentLocation,
    setCurrentLocation,
    isWorldView,
    setWorldView,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

export { LANGUAGES as INITIAL_LANGUAGES };