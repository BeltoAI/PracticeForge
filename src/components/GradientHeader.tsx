export default function GradientHeader() {
  return (
    <div className="relative text-center py-14 md:py-20">
      <div className="bg-aura" />
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
        Practice
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300">
          Forge
        </span>
      </h1>
      <p className="mt-5 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
        Generate **usable** practice sets with tiered hints, worked solutions, and links to real exercises.
      </p>
      <p className="mt-1 text-sm text-slate-400">Local LLM · Optional live web search</p>
    </div>
  );
}
