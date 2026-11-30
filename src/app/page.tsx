"use client";

import { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center text-center p-8">
      <div
        className="max-w-2xl animate-fade-in"
        style={{ animationDuration: "1s" }}
      >
        <h1 className="text-5xl md:text-7xl font-display font-bold text-lingua-deep mb-6 tracking-tight">
          LinguaWorld
        </h1>
        <p className="text-lg md:text-xl text-lingua-deep/80 mb-10 max-w-lg mx-auto leading-relaxed">
          Enter an animated world and learn languages through places, objects,
          characters and real-life situations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setEntered(true)}
            className="px-6 py-3 bg-[#F5E6D3] text-[#5D4037] rounded-xl font-medium transition-all duration-200 hover:bg-[#D4A373] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#8D6E63] focus:ring-offset-2 text-lg px-8 py-4"
          >
            Enter the World
          </button>
          <Link
            href="#about"
            className="px-6 py-3 bg-white/70 text-lingua-deep rounded-xl font-medium border border-white/60 hover:bg-white transition-all"
          >
            About
          </Link>
        </div>
      </div>

      {entered && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="animate-pulse rounded-full border-4 border-lingua-warm bg-white/90 w-24 h-24 flex items-center justify-center"
            role="status"
            aria-label="Loading world"
          >
            <span className="text-lingua-deep font-bold text-lg">⟳</span>
          </div>
        </div>
      )}
    </div>
  );
}