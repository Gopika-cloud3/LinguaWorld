import type { LanguageCode, LocalizedEntry, LocalizedText } from "@/lib/types";

export interface ResolvedText {
  text: string;
  isAuthored: boolean;
  fallbackLanguage?: LanguageCode;
}

export interface ResolvedEntry {
  entry: LocalizedEntry;
  isAuthored: boolean;
  fallbackLanguage?: LanguageCode;
}

export function resolveLocalizedText(
  map: LocalizedText | undefined,
  lang: LanguageCode,
  fallback: LanguageCode = "en"
): ResolvedText {
  if (!map) {
    return { text: "", isAuthored: false };
  }
  const direct = map[lang];
  if (direct) {
    return { text: direct, isAuthored: true };
  }
  const fb = map[fallback];
  if (fb) {
    return { text: fb, isAuthored: false, fallbackLanguage: fallback };
  }
  const firstKey = Object.keys(map)[0];
  return {
    text: firstKey ? map[firstKey] : "",
    isAuthored: false,
    fallbackLanguage: firstKey,
  };
}

export function resolveLocalizedEntry(
  map: Record<LanguageCode, LocalizedEntry> | undefined,
  lang: LanguageCode,
  fallback: LanguageCode = "en"
): ResolvedEntry {
  if (!map) {
    return { entry: { text: "" }, isAuthored: false };
  }
  const direct = map[lang];
  if (direct) {
    return { entry: direct, isAuthored: true };
  }
  const fb = map[fallback];
  if (fb) {
    return { entry: fb, isAuthored: false, fallbackLanguage: fallback };
  }
  const firstKey = Object.keys(map)[0];
  return {
    entry: firstKey ? map[firstKey] : { text: "" },
    isAuthored: false,
    fallbackLanguage: firstKey,
  };
}
