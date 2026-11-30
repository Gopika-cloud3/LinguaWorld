"use client";

import { INITIAL_LANGUAGES } from "@/providers/app-provider";
import type { Language } from "@/lib/types";

interface LanguageChipProps {
  lang: Language;
  isSelected: boolean;
  onSelect: (code: string) => void;
}

function LanguageChip({ lang, isSelected, onSelect }: LanguageChipProps) {
  return (
    <button
      onClick={() => onSelect(lang.code)}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        isSelected
          ? "bg-lingua-earth text-white"
          : "bg-white/80 text-lingua-deep border border-white/60 hover:bg-lingua-warm"
      }`}
    >
      {lang.nativeName}
    </button>
  );
}

export function LanguageSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (code: string) => void;
}) {

  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/60 shadow-lg p-4 rounded-2xl mb-6">
      <label className="block text-sm font-medium text-lingua-deep mb-3">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {INITIAL_LANGUAGES.map((lang) => (
          <LanguageChip
            key={lang.code}
            lang={lang}
            isSelected={value === lang.code}
            onSelect={onChange}
          />
        ))}
      </div>
    </div>
  );
}