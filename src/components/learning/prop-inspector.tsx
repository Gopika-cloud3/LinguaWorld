"use client";

import { useState } from "react";
import type { InteractivePropConfig, LanguageCode } from "@/lib/types";
import { getLanguageByCode } from "@/data/languages";
import { getVocabularyById } from "@/data/vocabulary";
import { getKnowledgeTopicById } from "@/data/knowledge";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";
import { SpeakButton } from "@/components/ui/speak-button";

interface PropInspectorProps {
  prop: InteractivePropConfig;
  learningLanguage: LanguageCode;
  explanationLanguage: LanguageCode;
  onTalkToCharacter: () => void;
}

export function PropInspector({
  prop,
  learningLanguage,
  explanationLanguage,
  onTalkToCharacter,
}: PropInspectorProps) {
  const [activeTopicId, setActiveTopicId] = useState<string | undefined>(
    prop.knowledgeTopicId
  );

  const vocab = getVocabularyById(prop.vocabularyId);
  const learningLangMeta = getLanguageByCode(learningLanguage);
  const explanationLangMeta = getLanguageByCode(explanationLanguage);

  const propTitle = resolveLocalizedText(prop.name, learningLanguage);
  const wordEntry = vocab
    ? resolveLocalizedEntry(vocab.entries, learningLanguage)
    : undefined;
  const meaningEntry = vocab
    ? resolveLocalizedEntry(vocab.entries, explanationLanguage)
    : undefined;
  const exampleLearn = vocab?.exampleSentences
    ? resolveLocalizedText(vocab.exampleSentences, learningLanguage)
    : undefined;
  const exampleExp = vocab?.exampleSentences
    ? resolveLocalizedText(vocab.exampleSentences, explanationLanguage)
    : undefined;

  const topic = activeTopicId ? getKnowledgeTopicById(activeTopicId) : undefined;
  const topicTitle = topic
    ? resolveLocalizedText(topic.title, explanationLanguage)
    : undefined;
  const topicDesc = topic
    ? resolveLocalizedText(topic.description, explanationLanguage)
    : undefined;

  return (
    <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-lingua-earth/20">
        <div>
          <span className="text-xs uppercase tracking-wide font-semibold text-lingua-terracotta">
            {vocab?.partOfSpeech ?? "Object"}
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <h2
              dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
              className="font-display font-bold text-2xl text-lingua-deep"
            >
              {wordEntry?.entry.text ?? propTitle.text}
            </h2>
            <SpeakButton
              text={wordEntry?.entry.text ?? propTitle.text}
              lang={
                wordEntry?.isAuthored
                  ? learningLanguage
                  : (wordEntry?.fallbackLanguage ?? "en")
              }
              audioUrl={wordEntry?.entry.audioUrl}
              label="Listen to word pronunciation"
            />
          </div>
          {wordEntry && !wordEntry.isAuthored && (
            <p className="text-[11px] text-lingua-deep/65 mt-0.5">
              Not yet authored in {learningLangMeta?.name ?? learningLanguage} (showing English)
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onTalkToCharacter}
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-lingua-warm/70 text-lingua-deep hover:bg-lingua-warm transition-colors shrink-0"
        >
          Back to Chat
        </button>
      </div>

      {/* Pronunciation & Transliteration */}
      {(wordEntry?.entry.transliteration || wordEntry?.entry.pronunciation) && (
        <div className="flex flex-wrap gap-3 text-sm text-lingua-deep/85">
          {wordEntry.entry.transliteration && (
            <span className="px-2.5 py-1 rounded-lg bg-lingua-cream border border-lingua-earth/20">
              Transliteration: <strong>{wordEntry.entry.transliteration}</strong>
            </span>
          )}
          {wordEntry.entry.pronunciation && (
            <span className="px-2.5 py-1 rounded-lg bg-lingua-cream border border-lingua-earth/20">
              IPA: <span className="font-mono">{wordEntry.entry.pronunciation}</span>
            </span>
          )}
        </div>
      )}

      {/* Meaning in Explanation Language */}
      {meaningEntry && (
        <div className="p-3.5 rounded-xl bg-lingua-warm/35 border border-lingua-earth/20">
          <p className="text-xs font-medium text-lingua-deep/70 mb-1">
            Meaning ({explanationLangMeta?.name ?? explanationLanguage})
          </p>
          <p
            dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
            className="font-medium text-lingua-deep"
          >
            {meaningEntry.entry.text}
          </p>
          {!meaningEntry.isAuthored && (
            <p className="text-[11px] text-lingua-deep/65 mt-1">
              Translation not yet authored in {explanationLangMeta?.name ?? explanationLanguage}.
            </p>
          )}
        </div>
      )}

      {/* Example Sentence */}
      {exampleLearn && exampleLearn.text && (
        <div className="p-3.5 rounded-xl bg-white border border-lingua-earth/20">
          <p className="text-xs font-medium text-lingua-deep/70 mb-1">
            Example Sentence
          </p>
          <div className="flex items-start justify-between gap-2">
            <p
              dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
              className="text-sm font-medium text-lingua-deep"
            >
              {exampleLearn.text}
            </p>
            <SpeakButton
              text={exampleLearn.text}
              lang={
                exampleLearn.isAuthored
                  ? learningLanguage
                  : (exampleLearn.fallbackLanguage ?? "en")
              }
              label="Listen to example sentence"
            />
          </div>
          {exampleExp &&
            learningLanguage !== explanationLanguage &&
            exampleExp.text !== exampleLearn.text && (
              <p
                dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
                className="text-xs text-lingua-deep/75 mt-1.5 pt-1.5 border-t border-lingua-earth/15"
              >
                {exampleExp.text}
              </p>
            )}
        </div>
      )}

      {/* Interconnected Knowledge Topic */}
      {topic && topicTitle && topicDesc && (
        <div className="p-3.5 rounded-xl bg-lingua-cream border border-lingua-earth/25">
          <span className="text-[11px] uppercase tracking-wide font-semibold text-lingua-terracotta">
            Knowledge · {topic.category}
          </span>
          <h3 className="font-display font-bold text-sm text-lingua-deep mt-1">
            {topicTitle.text}
          </h3>
          <p className="text-xs text-lingua-deep/80 mt-1 leading-relaxed">
            {topicDesc.text}
          </p>

          {topic.relatedTopicIds.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-lingua-earth/15 flex flex-wrap gap-1.5">
              <span className="text-[11px] text-lingua-deep/65 mr-1 self-center">
                Explore next:
              </span>
              {topic.relatedTopicIds.map((relId) => {
                const rel = getKnowledgeTopicById(relId);
                if (!rel) return null;
                const relTitle = resolveLocalizedText(rel.title, explanationLanguage);
                return (
                  <button
                    key={relId}
                    type="button"
                    onClick={() => setActiveTopicId(relId)}
                    className="px-2.5 py-1 text-xs rounded-full bg-white border border-lingua-earth/30 text-lingua-deep hover:bg-lingua-warm transition-colors"
                  >
                    {relTitle.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
