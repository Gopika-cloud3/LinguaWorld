"use client";

import { useEffect, useRef, useState } from "react";
import type { LanguageCode } from "@/lib/types";
import { playPronunciation } from "@/lib/audio";

interface SpeakButtonProps {
  text: string;
  lang: LanguageCode;
  audioUrl?: string;
  label?: string;
  className?: string;
}

export function SpeakButton({
  text,
  lang,
  audioUrl,
  label = "Listen to pronunciation",
  className = "",
}: SpeakButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRef.current?.();
    };
  }, []);

  const handleClick = () => {
    if (isPlaying) {
      stopRef.current?.();
      setIsPlaying(false);
      return;
    }

    stopRef.current = playPronunciation({
      text,
      lang,
      audioUrl,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-lingua-accent ${
        isPlaying
          ? "bg-lingua-earth text-white border-lingua-earth"
          : "bg-white/90 text-lingua-deep border-lingua-earth/30 hover:bg-lingua-warm"
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5"
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        {isPlaying && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
      </svg>
    </button>
  );
}
