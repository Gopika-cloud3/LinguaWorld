"use client";

import { useApp } from "@/providers/app-provider";
import { WorldMap } from "@/components/world/world-map";
import { LanguageSelector } from "@/components/language/language-selector";
import { ContentSearch } from "@/components/learning/content-search";
import Link from "next/link";

export default function WorldPage() {
  const {
    learningLanguage,
    setLearningLanguage,
    explanationLanguage,
    setExplanationLanguage,
  } = useApp();

  return (
    <div className="min-h-screen bg-lingua-cream p-4 md:p-8">
      <nav className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <Link
          href="/"
          className="text-lingua-deep font-display font-bold text-xl flex items-center gap-2"
        >
          <span className="text-lingua-warm">🌍</span> LinguaWorld
        </Link>
        <div className="flex gap-2">
          <Link
            href="/"
            className="px-4 py-2 bg-white/70 text-lingua-deep rounded-lg font-medium border border-white/60 hover:bg-white transition-all"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto">
        <LanguageSelector
          label="Learning Language"
          value={learningLanguage ?? "en"}
          onChange={setLearningLanguage}
        />
        <LanguageSelector
          label="Explanation Language"
          value={explanationLanguage ?? "en"}
          onChange={setExplanationLanguage}
        />

        <div className="mb-6">
          <ContentSearch />
        </div>

        <section className="mb-8">
          <h2 className="text-3xl font-display font-bold text-lingua-deep mb-6">
            Explore the World
          </h2>
          <p className="text-lingua-deep/80 mb-6 max-w-xl">
            Travel between places, click on objects, meet characters and learn
            through real-life situations. Select a location to begin.
          </p>
          <WorldMap />
        </section>
      </div>
    </div>
  );
}