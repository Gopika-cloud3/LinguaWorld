import type { Language } from "@/lib/types";

export const LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", rtl: false, writingSystem: "alphabetic" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", rtl: false, writingSystem: "abugida" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", rtl: false, writingSystem: "abugida" },
  { code: "fr", name: "French", nativeName: "Français", rtl: false, writingSystem: "alphabetic" },
  { code: "es", name: "Spanish", nativeName: "Español", rtl: false, writingSystem: "alphabetic" },
  { code: "de", name: "German", nativeName: "Deutsch", rtl: false, writingSystem: "alphabetic" },
  { code: "it", name: "Italian", nativeName: "Italiano", rtl: false, writingSystem: "alphabetic" },
  { code: "pt", name: "Portuguese", nativeName: "Português", rtl: false, writingSystem: "alphabetic" },
  { code: "ja", name: "Japanese", nativeName: "日本語", rtl: false, writingSystem: "logographic" },
  { code: "ko", name: "Korean", nativeName: "한국어", rtl: false, writingSystem: "featural" },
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
  { code: "bn", name: "Bengali", nativeName: "বাংলা", rtl: false, writingSystem: "abugida" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu", rtl: false, writingSystem: "alphabetic" },
];

export function getLanguageByCode(code: string): Language | undefined {
  return LANGUAGES.find((lang) => lang.code === code);
}
