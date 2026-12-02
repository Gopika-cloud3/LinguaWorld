import type { LanguageCode } from "@/lib/types";

const SPEECH_LANG_TAGS: Record<LanguageCode, string> = {
  en: "en-US",
  ta: "ta-IN",
  hi: "hi-IN",
  fr: "fr-FR",
  es: "es-ES",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
  ar: "ar-SA",
  ru: "ru-RU",
  nl: "nl-NL",
  tr: "tr-TR",
  id: "id-ID",
  th: "th-TH",
  vi: "vi-VN",
  el: "el-GR",
  he: "he-IL",
  sv: "sv-SE",
  ur: "ur-PK",
  bn: "bn-BD",
  ms: "ms-MY",
};

export function getSpeechLangTag(code: LanguageCode): string {
  return SPEECH_LANG_TAGS[code] ?? code;
}

export interface PlayPronunciationOptions {
  text: string;
  lang: LanguageCode;
  audioUrl?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

function speakWithSynthesis({
  text,
  lang,
  onStart,
  onEnd,
  onError,
}: PlayPronunciationOptions): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onError?.();
    return () => {};
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getSpeechLangTag(lang);
  utterance.rate = 0.95;
  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();

  synth.speak(utterance);

  return () => {
    synth.cancel();
  };
}

/**
 * Plays recorded audio when `audioUrl` is provided, falling back to
 * Web Speech API (`window.speechSynthesis`) if no recording is available
 * or if audio playback fails.
 */
export function playPronunciation(
  options: PlayPronunciationOptions
): () => void {
  const { text, audioUrl, onStart, onEnd, onError } = options;

  if (!text.trim() && !audioUrl) {
    onError?.();
    return () => {};
  }

  if (audioUrl && typeof Audio !== "undefined") {
    const audio = new Audio(audioUrl);
    let cancelled = false;
    let fallbackStop: (() => void) | null = null;

    onStart?.();
    audio.onended = () => {
      if (!cancelled) onEnd?.();
    };
    audio.onerror = () => {
      if (!cancelled) {
        fallbackStop = speakWithSynthesis(options);
      }
    };
    audio.play().catch(() => {
      if (!cancelled) {
        fallbackStop = speakWithSynthesis(options);
      }
    });

    return () => {
      cancelled = true;
      audio.pause();
      fallbackStop?.();
    };
  }

  return speakWithSynthesis(options);
}
