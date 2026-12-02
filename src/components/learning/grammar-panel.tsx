"use client";

import { useState } from "react";
import type { LanguageCode } from "@/lib/types";
import { getLanguageByCode } from "@/data/languages";
import { GRAMMAR_TOPICS } from "@/data/grammar";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";
import { SpeakButton } from "@/components/ui/speak-button";

interface GrammarPanelProps {
  learningLanguage: LanguageCode;
  explanationLanguage: LanguageCode;
}

export function GrammarPanel({
  learningLanguage,
  explanationLanguage,
}: GrammarPanelProps) {
  const [selectedTopicId, setSelectedTopicId] = useState(GRAMMAR_TOPICS[0].id);

  const learningLangMeta = getLanguageByCode(learningLanguage);
  const explanationLangMeta = getLanguageByCode(explanationLanguage);

  const activeTopic =
    GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) ?? GRAMMAR_TOPICS[0];

  const title = resolveLocalizedText(activeTopic.title, explanationLanguage);
  const explanation = resolveLocalizedText(
    activeTopic.explanation,
    explanationLanguage
  );

  return (
    <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="pb-3 border-b border-lingua-earth/20">
        <span className="text-xs uppercase tracking-wide font-semibold text-lingua-terracotta">
          Grammar Explorer
        </span>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {GRAMMAR_TOPICS.map((topic) => {
            const label = resolveLocalizedText(topic.title, explanationLanguage);
            const isSelected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(topic.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-lingua-earth text-white"
                    : "bg-lingua-warm/50 text-lingua-deep hover:bg-lingua-warm"
                }`}
              >
                {label.text}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2
          dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
          className="font-display font-bold text-lg text-lingua-deep"
        >
          {title.text}
        </h2>
        <p
          dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
          className="text-sm text-lingua-deep/85 mt-2 leading-relaxed"
        >
          {explanation.text}
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-lingua-deep/70">
          Examples in {learningLangMeta?.name ?? learningLanguage}:
        </p>
        {activeTopic.examples.map((ex, idx) => {
          const sentence = resolveLocalizedEntry(ex.sentence, learningLanguage);
          const meaning = resolveLocalizedText(ex.meaning, explanationLanguage);
          const sentenceLang = sentence.isAuthored
            ? learningLanguage
            : (sentence.fallbackLanguage ?? "en");

          return (
            <div
              key={`${activeTopic.id}-ex-${idx}`}
              className="p-3.5 rounded-xl bg-lingua-warm/35 border border-lingua-earth/20 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <p
                  dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
                  className="text-sm font-medium text-lingua-deep"
                >
                  {sentence.entry.text}
                </p>
                <SpeakButton
                  text={sentence.entry.text}
                  lang={sentenceLang}
                  label="Listen to grammar example"
                />
              </div>
              {sentence.entry.transliteration && (
                <p className="text-xs italic text-lingua-deep/75">
                  {sentence.entry.transliteration}
                </p>
              )}
              <p
                dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
                className="text-xs text-lingua-deep/75 pt-1 border-t border-lingua-earth/15"
              >
                {meaning.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
