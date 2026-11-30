"use client";

export default function WorldLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-lingua-cream">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-lingua-warm border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-lingua-deep font-medium">Loading the world...</p>
      </div>
    </div>
  );
}