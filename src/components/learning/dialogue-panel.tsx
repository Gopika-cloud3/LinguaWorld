"use client";

import { useState } from "react";
import type { CharacterConfig, LanguageCode, ScriptedDialogueNode } from "@/lib/types";
import { getLanguageByCode } from "@/data/languages";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";
import { SpeakButton } from "@/components/ui/speak-button";

interface DialogueTurn {
  speaker: "character" | "user";
  text: string;
  transliteration?: string;
  translation?: string;
}

interface DialoguePanelProps {
  character: CharacterConfig;
  currentNode: ScriptedDialogueNode | undefined;
  learningLanguage: LanguageCode;
  explanationLanguage: LanguageCode;
  onSelectOption: (nextNodeId: string | null, chosenText: string, chosenTranslation?: string) => void;
  onRestart: () => void;
  history: DialogueTurn[];
}

export function DialoguePanel({
  character,
  currentNode,
  learningLanguage,
  explanationLanguage,
  onSelectOption,
  onRestart,
  history,
}: DialoguePanelProps) {
  const [showTranslations, setShowTranslations] = useState(true);
  const learningLangMeta = getLanguageByCode(learningLanguage);
  const explanationLangMeta = getLanguageByCode(explanationLanguage);

  const lineResolved = currentNode
    ? resolveLocalizedEntry(currentNode.lines, learningLanguage)
    : undefined;
  const explanationResolved = currentNode
    ? resolveLocalizedEntry(currentNode.lines, explanationLanguage)
    : undefined;
  const grammarNoteResolved = currentNode?.grammarNote
    ? resolveLocalizedText(currentNode.grammarNote, explanationLanguage)
    : undefined;

  return (
    <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-lingua-earth/20 mb-4">
        <div>
          <h2 className="font-display font-bold text-lg text-lingua-deep">
            {character.name}
          </h2>
          <p className="text-xs text-lingua-deep/70">
            {character.role} · Scripted Dialogue
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTranslations((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-lingua-warm/60 text-lingua-deep hover:bg-lingua-warm transition-colors"
          >
            {showTranslations ? "Hide" : "Show"} {explanationLangMeta?.name ?? "Translation"}
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-lingua-earth/30 text-lingua-deep hover:bg-lingua-warm/40 transition-colors"
          >
            Restart
          </button>
        </div>
      </div>

      {/* Conversation History */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-64 pr-1">
        {history.map((turn, idx) => (
          <div
            key={`${turn.speaker}-${idx}`}
            className={`p-3 rounded-xl text-sm ${
              turn.speaker === "character"
                ? "bg-lingua-warm/40 text-lingua-deep mr-4"
                : "bg-lingua-earth text-white ml-4"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p dir={learningLangMeta?.rtl ? "rtl" : "ltr"} className="font-medium">
                {turn.text}
              </p>
              <SpeakButton
                text={turn.text}
                lang={learningLanguage}
                label="Listen to dialogue line"
              />
            </div>
            {turn.transliteration && (
              <p className="text-xs opacity-75 italic mt-1">
                {turn.transliteration}
              </p>
            )}
            {showTranslations && turn.translation && turn.translation !== turn.text && (
              <p className="text-xs opacity-80 mt-1 pt-1 border-t border-current/15">
                {turn.translation}
              </p>
            )}
          </div>
        ))}

        {currentNode && lineResolved && (
          <div className="p-3.5 rounded-xl bg-lingua-warm/70 text-lingua-deep border border-lingua-earth/25">
            {!lineResolved.isAuthored && (
              <p className="text-[11px] font-medium text-lingua-deep/70 mb-1">
                Not yet authored in {learningLangMeta?.name ?? learningLanguage} (showing English):
              </p>
            )}
            <div className="flex items-start justify-between gap-2">
              <p
                dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
                className="font-medium text-base"
              >
                {lineResolved.entry.text}
              </p>
              <SpeakButton
                text={lineResolved.entry.text}
                lang={
                  lineResolved.isAuthored
                    ? learningLanguage
                    : (lineResolved.fallbackLanguage ?? "en")
                }
                audioUrl={lineResolved.entry.audioUrl}
                label="Listen to character line"
              />
            </div>
            {lineResolved.entry.transliteration && (
              <p className="text-xs text-lingua-deep/75 italic mt-1">
                {lineResolved.entry.transliteration}
              </p>
            )}
            {showTranslations &&
              explanationResolved &&
              learningLanguage !== explanationLanguage && (
                <div className="mt-2 pt-2 border-t border-lingua-earth/20 text-xs text-lingua-deep/85">
                  {!explanationResolved.isAuthored && (
                    <span className="block text-[11px] opacity-75">
                      Translation not yet authored in {explanationLangMeta?.name ?? explanationLanguage}:
                    </span>
                  )}
                  <p dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}>
                    {explanationResolved.entry.text}
                  </p>
                </div>
              )}
          </div>
        )}
      </div>

      {grammarNoteResolved && grammarNoteResolved.text && (
        <div className="mb-4 p-3 rounded-xl bg-lingua-cream border border-lingua-earth/20 text-xs text-lingua-deep/85">
          <span className="font-semibold">Language Note: </span>
          {grammarNoteResolved.text}
        </div>
      )}

      {/* Predefined Branching Choices */}
      {currentNode && currentNode.options.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-lingua-deep/70">
            Choose a response:
          </p>
          {currentNode.options.map((option) => {
            const optLearn = resolveLocalizedText(option.text, learningLanguage);
            const optExp = resolveLocalizedText(option.text, explanationLanguage);
            return (
              <button
                key={option.id}
                type="button"
                onClick={() =>
                  onSelectOption(
                    option.nextNodeId,
                    optLearn.text,
                    optExp.text
                  )
                }
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-lingua-earth/30 hover:bg-lingua-warm/50 hover:border-lingua-earth transition-all text-sm text-lingua-deep focus:outline-none focus:ring-2 focus:ring-lingua-accent"
              >
                <span
                  dir={learningLangMeta?.rtl ? "rtl" : "ltr"}
                  className="block font-medium"
                >
                  {optLearn.text}
                </span>
                {showTranslations &&
                  learningLanguage !== explanationLanguage &&
                  optExp.text !== optLearn.text && (
                    <span
                      dir={explanationLangMeta?.rtl ? "rtl" : "ltr"}
                      className="block text-xs text-lingua-deep/70 mt-0.5"
                    >
                      {optExp.text}
                    </span>
                  )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
