"use client";

import { useState } from "react";
import type { InteractivePropConfig, LanguageCode } from "@/lib/types";
import { getLanguageByCode } from "@/data/languages";
import { getReadingPassage } from "@/data/reading-passages";
import { getVocabularyById } from "@/data/vocabulary";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";
import { SpeakButton } from "@/components/ui/speak-button";

interface ReadingPanelProps {
  locationId: string;
  propsInScene: InteractivePropConfig[];
  learningLanguage: LanguageCode;
  explanationLanguage: LanguageCode;
}

export function ReadingPanel({
  locationId,
  propsInScene,
  learningLanguage,
  explanationLanguage,
}: ReadingPanelProps) {
  const [showTranslation, setShowTranslation] = useState(true);
  const passage = getReadingPassage(locationId);
  const learningLangMeta = getLanguageByCode(learningLanguage);
  const explanationLangMeta = getLanguageByCode(explanationLanguage);

  if (!passage) {
    return (
      <div className="bg-white/90 rounded-2xl p-5 border border-white/60 shadow-lg text-sm text-lingua-deep/80">
        No reading passage is authored for this location yet.
      </div>
    );
  }

  const titleLearn = resolveLocalizedText(passage.title, learningLanguage);
  const bodyLearn = resolveLocalizedEntry(passage.paragraphs, learningLanguage);
  const bodyExp = resolveLocalizedEntry(passage.paragraphs, explanationLanguage);
  const promptExp = resolveLocalizedText(passage.reflectionPrompt, explanationLanguage);

  return (
    <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-lingua-earth/20">
        <div>
          <span className="text-xs uppercase tracking-wide font-semibold text-lingua-terracotta">
            Reading Practice
          </span>
          <h2
            dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
            className="font-display font-bold text-lg text-lingua-deep mt-0.5"
          >
            {titleLearn.text}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowTranslation((prev) => !prev)}
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-lingua-warm/60 text-lingua-deep hover:bg-lingua-warm transition-colors shrink-0"
        >
          {showTranslation ? "Hide" : "Show"} {explanationLangMeta?.name ?? "Translation"}
        </button>
      </div>

      <div className="p-4 rounded-xl bg-lingua-warm/40 border border-lingua-earth/20 space-y-2">
        {!bodyLearn.isAuthored && (
          <p className="text-[11px] text-lingua-deep/70">
            Not yet authored in {learningLangMeta?.name ?? learningLanguage} (showing English):
          </p>
        )}
        <div className="flex items-start justify-between gap-3">
          <p
            dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
            className="text-sm leading-relaxed text-lingua-deep font-medium"
          >
            {bodyLearn.entry.text}
          </p>
          <SpeakButton
            text={bodyLearn.entry.text}
            lang={
              bodyLearn.isAuthored
                ? learningLanguage
                : (bodyLearn.fallbackLanguage ?? "en")
            }
            label="Listen to reading passage"
          />
        </div>
        {bodyLearn.entry.transliteration && (
          <p className="text-xs italic text-lingua-deep/75">
            {bodyLearn.entry.transliteration}
          </p>
        )}
        {showTranslation &&
          learningLanguage !== explanationLanguage &&
          bodyExp.entry.text !== bodyLearn.entry.text && (
            <p
              dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
              className="text-xs text-lingua-deep/80 pt-2 border-t border-lingua-earth/15 leading-relaxed"
            >
              {bodyExp.entry.text}
            </p>
          )}
      </div>

      <div className="p-3 rounded-xl bg-lingua-cream border border-lingua-earth/20 text-xs text-lingua-deep/85">
        <span className="font-semibold">Reading Tip: </span>
        {promptExp.text}
      </div>

      {/* Key Words in Passage */}
      <div>
        <p className="text-xs font-medium text-lingua-deep/70 mb-2">
          Key vocabulary in this scene:
        </p>
        <div className="flex flex-wrap gap-2">
          {propsInScene.map((prop) => {
            const vocab = getVocabularyById(prop.vocabularyId);
            if (!vocab) return null;
            const word = resolveLocalizedEntry(vocab.entries, learningLanguage);
            return (
              <div
                key={prop.id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-lingua-earth/25 text-xs text-lingua-deep"
              >
                <span dir={learningLangMeta?.rtl ? "rtl" : "ltr"} className="font-medium">
                  {word.entry.text}
                </span>
                <SpeakButton
                  text={word.entry.text}
                  lang={
                    word.isAuthored
                      ? learningLanguage
                      : (word.fallbackLanguage ?? "en")
                  }
                  className="w-5 h-5"
                  label={`Listen to ${word.entry.text}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
