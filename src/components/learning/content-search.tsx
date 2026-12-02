"use client";

import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/providers/app-provider";
import { searchContent, type ContentSearchResult } from "@/lib/search";

interface ContentSearchProps {
  currentLocationId?: string;
  onSelectLocalProp?: (propId: string) => void;
  placeholder?: string;
}

const KIND_LABELS: Record<ContentSearchResult["kind"], string> = {
  location: "Location",
  vocabulary: "Word",
  dialogue: "Dialogue",
  knowledge: "Note",
};

export function ContentSearch({
  currentLocationId,
  onSelectLocalProp,
  placeholder = "Search words, dialogues, places, or notes...",
}: ContentSearchProps) {
  const { learningLanguage, explanationLanguage } = useApp();
  const [query, setQuery] = useState("");

  const results = searchContent(
    query,
    learningLanguage ?? "en",
    explanationLanguage ?? "en"
  );

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 bg-white/90 border border-white/60 shadow-sm rounded-2xl px-4 py-2.5">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4 text-lingua-deep/60 shrink-0"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search world content"
          className="w-full bg-transparent text-sm text-lingua-deep placeholder:text-lingua-deep/50 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-xs font-medium text-lingua-deep/60 hover:text-lingua-deep px-1.5"
          >
            Clear
          </button>
        )}
      </div>

      {query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-md border border-lingua-earth/20 rounded-2xl shadow-xl z-30 max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="text-xs text-lingua-deep/70 p-3 text-center">
              No matching words, dialogues, or places found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => {
                const isSameLocationProp =
                  currentLocationId &&
                  item.locationId === currentLocationId &&
                  item.propId &&
                  onSelectLocalProp;

                if (isSameLocationProp && item.propId) {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectLocalProp(item.propId!);
                          setQuery("");
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-lingua-warm/50 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-lingua-deep truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-lingua-deep/70 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-lingua-warm text-lingua-deep shrink-0">
                          {KIND_LABELS[item.kind]} · Here
                        </span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <Link
                      href={`/world/${item.locationId}`}
                      onClick={() => setQuery("")}
                      className="px-3 py-2 rounded-xl hover:bg-lingua-warm/50 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-lingua-deep truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-lingua-deep/70 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-lingua-cream border border-lingua-earth/20 text-lingua-deep shrink-0">
                        {KIND_LABELS[item.kind]} · {item.locationName}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
