"use client";

import { useState } from "react";
import Link from "next/link";
import type { Location, LocationSceneConfig } from "@/lib/types";
import { useApp } from "@/providers/app-provider";
import { LANGUAGES } from "@/data/languages";
import { getDialogueNode } from "@/data/dialogues";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";
import { LocationScene } from "./location-scene";
import { DialoguePanel } from "../learning/dialogue-panel";
import { PropInspector } from "../learning/prop-inspector";

interface DialogueTurn {
  speaker: "character" | "user";
  text: string;
  transliteration?: string;
  translation?: string;
}

interface LocationExperienceProps {
  location: Location;
  scene: LocationSceneConfig;
}

export function LocationExperience({
  location,
  scene,
}: LocationExperienceProps) {
  const {
    learningLanguage,
    setLearningLanguage,
    explanationLanguage,
    setExplanationLanguage,
  } = useApp();

  const activeLearning = learningLanguage ?? "fr";
  const activeExplanation = explanationLanguage ?? "en";

  const [selectedPropId, setSelectedPropId] = useState<string | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string>(
    scene.character.initialNodeId
  );
  const [history, setHistory] = useState<DialogueTurn[]>([]);

  const currentNode = getDialogueNode(currentNodeId);
  const selectedProp = scene.props.find((p) => p.id === selectedPropId);

  const handleSelectOption = (
    nextNodeId: string | null,
    chosenText: string,
    chosenTranslation?: string
  ) => {
    if (currentNode) {
      const charLearn = resolveLocalizedEntry(currentNode.lines, activeLearning);
      const charExp = resolveLocalizedEntry(currentNode.lines, activeExplanation);
      setHistory((prev) => [
        ...prev,
        {
          speaker: "character",
          text: charLearn.entry.text,
          transliteration: charLearn.entry.transliteration,
          translation: charExp.entry.text,
        },
        {
          speaker: "user",
          text: chosenText,
          translation: chosenTranslation,
        },
      ]);
    }

    if (nextNodeId) {
      setCurrentNodeId(nextNodeId);
    }
  };

  const handleRestartDialogue = () => {
    setHistory([]);
    setCurrentNodeId(scene.character.initialNodeId);
  };

  return (
    <main className="min-h-screen bg-lingua-cream text-lingua-deep p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/world"
              className="px-4 py-2 bg-white/85 text-lingua-deep rounded-xl font-medium border border-white/60 hover:bg-white transition-colors text-sm"
            >
              ← World Map
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold">
                {location.name}
              </h1>
              <p className="text-sm text-lingua-deep/75">{location.description}</p>
            </div>
          </div>

          {/* Independent Language Pair Selectors */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm bg-white/85 px-3 py-2 rounded-xl border border-white/60">
              <span className="font-medium text-lingua-deep/80">Learn:</span>
              <select
                aria-label="Learning Language"
                value={activeLearning}
                onChange={(e) => setLearningLanguage(e.target.value)}
                className="bg-transparent font-semibold text-lingua-deep focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm bg-white/85 px-3 py-2 rounded-xl border border-white/60">
              <span className="font-medium text-lingua-deep/80">Explain in:</span>
              <select
                aria-label="Explanation Language"
                value={activeExplanation}
                onChange={(e) => setExplanationLanguage(e.target.value)}
                className="bg-transparent font-semibold text-lingua-deep focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </header>

        {/* Main 3D Scene + Learning Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <LocationScene
              scene={scene}
              selectedPropId={selectedPropId}
              characterSelected={!selectedPropId}
              animationState={currentNode?.animation ?? "idle"}
              onSelectProp={(id) => setSelectedPropId(id)}
              onSelectCharacter={() => setSelectedPropId(null)}
            />

            {/* Accessible Quick-Select Bar for Keyboard / Mobile */}
            <div className="bg-white/80 rounded-2xl p-3 border border-white/60 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-lingua-deep/70 px-1">
                Explore in scene:
              </span>
              <button
                type="button"
                onClick={() => setSelectedPropId(null)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  !selectedPropId
                    ? "bg-lingua-earth text-white"
                    : "bg-white text-lingua-deep hover:bg-lingua-warm/60"
                }`}
              >
                Talk to {scene.character.name}
              </button>
              {scene.props.map((prop) => {
                const label = resolveLocalizedText(prop.name, activeLearning);
                const isSelected = selectedPropId === prop.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => setSelectedPropId(prop.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-lingua-earth text-white"
                        : "bg-white text-lingua-deep hover:bg-lingua-warm/60"
                    }`}
                  >
                    {label.text}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            {selectedProp ? (
              <PropInspector
                key={selectedProp.id}
                prop={selectedProp}
                learningLanguage={activeLearning}
                explanationLanguage={activeExplanation}
                onTalkToCharacter={() => setSelectedPropId(null)}
              />
            ) : (
              <DialoguePanel
                character={scene.character}
                currentNode={currentNode}
                learningLanguage={activeLearning}
                explanationLanguage={activeExplanation}
                onSelectOption={handleSelectOption}
                onRestart={handleRestartDialogue}
                history={history}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
