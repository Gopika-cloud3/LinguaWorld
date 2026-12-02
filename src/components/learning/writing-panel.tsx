"use client";

import { useState } from "react";
import type { InteractivePropConfig, LanguageCode } from "@/lib/types";
import { getLanguageByCode } from "@/data/languages";
import { getVocabularyById } from "@/data/vocabulary";
import { resolveLocalizedEntry } from "@/lib/localization";
import { SpeakButton } from "@/components/ui/speak-button";

interface WritingPanelProps {
  propsInScene: InteractivePropConfig[];
  learningLanguage: LanguageCode;
  explanationLanguage: LanguageCode;
}

function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function WritingPanel({
  propsInScene,
  learningLanguage,
  explanationLanguage,
}: WritingPanelProps) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState<"idle" | "correct" | "try-again">("idle");
  const [revealed, setRevealed] = useState(false);

  const learningLangMeta = getLanguageByCode(learningLanguage);
  const explanationLangMeta = getLanguageByCode(explanationLanguage);

  const activeProp = propsInScene[index % propsInScene.length];
  const vocab = activeProp ? getVocabularyById(activeProp.vocabularyId) : undefined;

  if (!vocab) {
    return (
      <div className="bg-white/90 rounded-2xl p-5 border border-white/60 shadow-lg text-sm text-lingua-deep/80">
        No writing prompts are available for this location yet.
      </div>
    );
  }

  const target = resolveLocalizedEntry(vocab.entries, learningLanguage);
  const prompt = resolveLocalizedEntry(vocab.entries, explanationLanguage);
  const targetLang = target.isAuthored
    ? learningLanguage
    : (target.fallbackLanguage ?? "en");

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (normalizeAnswer(input) === normalizeAnswer(target.entry.text)) {
      setChecked("correct");
    } else {
      setChecked("try-again");
    }
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % propsInScene.length);
    setInput("");
    setChecked("idle");
    setRevealed(false);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-lingua-earth/20">
        <div>
          <span className="text-xs uppercase tracking-wide font-semibold text-lingua-terracotta">
            Writing Practice
          </span>
          <h2 className="font-display font-bold text-lg text-lingua-deep mt-0.5">
            Write in {learningLangMeta?.name ?? learningLanguage}
          </h2>
          {learningLangMeta && (
            <p className="text-xs text-lingua-deep/70">
              Script: {learningLangMeta.writingSystem}
              {learningLangMeta.rtl ? " (Right-to-Left)" : ""}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-lingua-warm/60 text-lingua-deep hover:bg-lingua-warm transition-colors"
        >
          Next Word →
        </button>
      </div>

      <div className="p-4 rounded-xl bg-lingua-warm/35 border border-lingua-earth/20">
        <p className="text-xs font-medium text-lingua-deep/70 mb-1">
          Meaning ({explanationLangMeta?.name ?? explanationLanguage}):
        </p>
        <p
          dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
          className="text-base font-bold text-lingua-deep"
        >
          {prompt.entry.text}
        </p>
        {target.entry.transliteration && (
          <p className="text-xs text-lingua-deep/75 mt-1">
            Hint (transliteration): <span className="italic">{target.entry.transliteration}</span>
          </p>
        )}
      </div>

      <form onSubmit={handleCheck} className="space-y-3">
        <label className="block">
          <span className="text-xs font-medium text-lingua-deep/75 block mb-1.5">
            Type the word or phrase:
          </span>
          <input
            type="text"
            dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (checked !== "idle") setChecked("idle");
            }}
            placeholder={`Type in ${learningLangMeta?.nativeName ?? learningLanguage}...`}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-lingua-earth/30 text-sm text-lingua-deep focus:outline-none focus:ring-2 focus:ring-lingua-accent"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-lingua-earth text-white text-xs font-medium hover:bg-lingua-terracotta transition-colors"
          >
            Check
          </button>
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="px-3.5 py-2 rounded-xl bg-white border border-lingua-earth/30 text-lingua-deep text-xs font-medium hover:bg-lingua-warm/40 transition-colors"
          >
            {revealed ? "Hide Answer" : "Show Answer"}
          </button>
          <SpeakButton
            text={target.entry.text}
            lang={targetLang}
            audioUrl={target.entry.audioUrl}
            label="Hear target word"
          />
        </div>
      </form>

      {checked === "correct" && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
          Exact match! Well done.
        </div>
      )}

      {checked === "try-again" && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          Not an exact match yet—check spelling or accents, or click &ldquo;Show Answer&rdquo; to compare.
        </div>
      )}

      {revealed && (
        <div className="p-3 rounded-xl bg-lingua-cream border border-lingua-earth/20 text-sm text-lingua-deep">
          <span className="text-xs text-lingua-deep/70 block mb-0.5">
            Target form:
          </span>
          <p dir={learningLangMeta?.rtl ? "rtl" : "ltr"} className="font-bold">
            {target.entry.text}
          </p>
        </div>
      )}
    </div>
  );
}
