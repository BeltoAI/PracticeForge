export default function GradientHeader() {
  return (
    <div className="text-center py-12">
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
        Practice<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">Forge</span>
      </h1>
      <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
        Generate rigorous practice problems with hints, solutions, and real web resources.
      </p>
      <p className="badge mt-1">Local LLM • Optional live web search</p>
    </div>
  );
}
