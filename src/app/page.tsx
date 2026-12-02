import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen w-full bg-lingua-cream text-lingua-deep">
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <div
          className="max-w-2xl animate-fade-in"
          style={{ animationDuration: "0.8s" }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold text-lingua-deep mb-6 tracking-tight">
            LinguaWorld
          </h1>
          <p className="text-lg md:text-xl text-lingua-deep/80 mb-10 max-w-lg mx-auto leading-relaxed">
            Enter an animated world and learn languages through places, objects,
            characters and real-life situations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/world"
              className="px-8 py-4 bg-lingua-warm text-lingua-deep rounded-xl font-medium transition-all duration-200 hover:bg-lingua-earth hover:text-white focus:outline-none focus:ring-2 focus:ring-lingua-accent focus:ring-offset-2 text-lg"
            >
              Enter the World
            </Link>
            <Link
              href="#about"
              className="px-6 py-4 bg-white/70 text-lingua-deep rounded-xl font-medium border border-white/60 hover:bg-white transition-all focus:outline-none focus:ring-2 focus:ring-lingua-accent focus:ring-offset-2"
            >
              About
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="max-w-4xl mx-auto px-6 py-20 border-t border-lingua-earth/20"
      >
        <h2 className="text-3xl font-display font-bold text-lingua-deep mb-6 text-center">
          About LinguaWorld
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white/80 rounded-2xl p-6 border border-white/60 shadow-sm">
            <h3 className="font-display font-bold text-lg mb-2">
              Explore Places
            </h3>
            <p className="text-sm text-lingua-deep/80 leading-relaxed">
              Navigate an interactive 3D world map and step into everyday
              locations like cafés, homes, schools, markets, and libraries.
            </p>
          </div>
          <div className="bg-white/80 rounded-2xl p-6 border border-white/60 shadow-sm">
            <h3 className="font-display font-bold text-lg mb-2">
              Any Language Pair
            </h3>
            <p className="text-sm text-lingua-deep/80 leading-relaxed">
              Choose your learning language and your explanation language
              independently across 24+ supported languages and writing systems.
            </p>
          </div>
          <div className="bg-white/80 rounded-2xl p-6 border border-white/60 shadow-sm">
            <h3 className="font-display font-bold text-lg mb-2">
              Deep Knowledge
            </h3>
            <p className="text-sm text-lingua-deep/80 leading-relaxed">
              Connect everyday objects and scripted conversations to vocabulary,
              grammar, pronunciation, culture, and wider knowledge.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
