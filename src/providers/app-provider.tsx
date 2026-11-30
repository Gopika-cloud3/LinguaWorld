"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { AppState, Language } from "@/lib/types";

const INITIAL_LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", rtl: false, writingSystem: "alphabetic" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", rtl: false, writingSystem: "alphabetic" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", rtl: false, writingSystem: "alphabetic" },
  { code: "fr", name: "French", nativeName: "Français", rtl: false, writingSystem: "alphabetic" },
  { code: "es", name: "Spanish", nativeName: "Español", rtl: false, writingSystem: "alphabetic" },
  { code: "de", name: "German", nativeName: "Deutsch", rtl: false, writingSystem: "alphabetic" },
  { code: "it", name: "Italian", nativeName: "Italiano", rtl: false, writingSystem: "alphabetic" },
  { code: "pt", name: "Portuguese", nativeName: "Português", rtl: false, writingSystem: "alphabetic" },
  { code: "ja", name: "Japanese", nativeName: "日本語", rtl: false, writingSystem: "logographic" },
  { code: "ko", name: "Korean", nativeName: "한국어", rtl: false, writingSystem: "alphabetic" },
  { code: "zh", name: "Mandarin Chinese", nativeName: "中文", rtl: false, writingSystem: "logographic" },
  { code: "ar", name: "Arabic", nativeName: "العربية", rtl: true, writingSystem: "abjad" },
  { code: "ru", name: "Russian", nativeName: "Русский", rtl: false, writingSystem: "alphabetic" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands", rtl: false, writingSystem: "alphabetic" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", rtl: false, writingSystem: "alphabetic" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", rtl: false, writingSystem: "alphabetic" },
  { code: "th", name: "Thai", nativeName: "ไทย", rtl: false, writingSystem: "abugida" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", rtl: false, writingSystem: "alphabetic" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά", rtl: false, writingSystem: "alphabetic" },
  { code: "he", name: "Hebrew", nativeName: "עברית", rtl: true, writingSystem: "abjad" },
  { code: "sv", name: "Swedish", nativeName: "Svenska", rtl: false, writingSystem: "alphabetic" },
  { code: "ur", name: "Urdu", nativeName: "اردو", rtl: true, writingSystem: "abjad" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", rtl: false, writingSystem: "alphabetic" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu", rtl: false, writingSystem: "alphabetic" },
];

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [learningLanguage, setLearningLanguage] = useState<LanguageCodeType>("en");
  const [explanationLanguage, setExplanationLanguage] = useState<LanguageCodeType>("en");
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

export { INITIAL_LANGUAGES };

type LanguageCodeType = string;