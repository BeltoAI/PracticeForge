"use client";
import { useState } from "react";
import GradientHeader from "@/components/GradientHeader";
import Controls from "@/components/Controls";
import Results from "@/components/Results";
import SearchBar from "@/components/SearchBar";
import { problemPrompt } from "@/lib/prompts";

type SearchResult = { title: string; url: string; snippet: string };

export default function Home() {
  const [out, setOut] = useState("");
  const [web, setWeb] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  async function generate(payload: any) {
    setLoading(true); setOut("");
    try {
      const prompt = problemPrompt(payload);
      const r = await fetch("/api/llm", { method: "POST", headers: { "Content-Type":"application/json" }, body: JSON.stringify({ prompt, max_tokens: 1400, temperature: 0.2 }) });
      const j = await r.json();
      setOut((j?.text || "").trim() || "Generation failed. Check LLM endpoint.");
    } catch (e: any) {
      setOut("Error: " + String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <GradientHeader />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Controls onGenerate={generate} />
            {loading ? (
              <div className="card p-8 flex flex-col items-center gap-3">
                <div className="animate-pulse w-24 h-24 rounded-full bg-white/10" />
                <p className="text-slate-300">Forging problems… checking math…</p>
              </div>
            ) : out ? <Results content={out} /> : (
              <div className="card p-8 text-slate-300">Tip: choose a topic (e.g., “Auditing – IKS”), set count & format, then Generate.</div>
            )}
          </div>
          <div className="space-y-4">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-2">Find real practice</h3>
              <SearchBar onSearch={(items)=> setWeb(items)} />
              <ul className="mt-4 space-y-3">
                {web.map((w,i)=>(
                  <li key={i} className="bg-white/5 rounded-lg p-3">
                    <a className="link font-semibold" href={w.url} target="_blank" rel="noreferrer">{w.title}</a>
                    <p className="text-sm text-slate-400 mt-1">{w.snippet}</p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 mt-3">Add TAVILY_API_KEY for live search; else curated links appear.</p>
            </div>
            <div className="card p-4">
              <h3 className="font-semibold">Status</h3>
              <ul className="text-sm text-slate-300 list-disc pl-5 mt-2">
                <li>LLM Base: reads from <code>LLM_BASE</code></li>
                <li>Search: Tavily (optional) or curated links</li>
                <li>Outputs: hints, step-by-step solutions, rubric</li>
              </ul>
            </div>
          </div>
        </div>
        <footer className="text-center text-slate-400 mt-10 mb-6 text-sm">Built with ❤️ • PracticeForge</footer>
      </div>
    </main>
  );
}
