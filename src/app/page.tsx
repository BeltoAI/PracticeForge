"use client";
import { useEffect, useMemo, useState } from "react";
import MarkdownLite from "@/components/MarkdownLite";
import ProblemCard from "@/components/ProblemCard";
import { problemPrompt } from "@/lib/prompts";
import { parseProblemsOnly } from "@/lib/parse";

type Difficulty = "Beginner"|"Intermediate"|"Advanced";

export default function Home(){
  const [topic,setTopic]=useState("Statistics");
  const [sub,setSub]=useState("Bayesian priors");
  const [difficulty,setDifficulty]=useState<Difficulty>("Intermediate");
  const [count,setCount]=useState(5);
  const [constraints,setConstraints]=useState("");
  const [style,setStyle]=useState("exam-ready, concise");
  const [safe,setSafe]=useState(false);

  const [out,setOut]=useState(""); const [loading,setLoading]=useState(false);
  const [err,setErr]=useState(""); const [health,setHealth]=useState<{ok:boolean;status?:number;reason?:string}|null>(null);

  const parsed = useMemo(()=>parseProblemsOnly(out),[out]);

  useEffect(()=>{ fetch("/api/health").then(r=>r.json()).then(setHealth).catch(()=>setHealth(null)); },[]);

  async function generate(safeMode:boolean){
    setLoading(true); setErr(""); setOut("");
    try{
      const prompt = problemPrompt({ topic, subtopic: sub, difficulty, count, constraints, style });
      const r = await fetch("/api/llm",{ method:"POST", headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ prompt, max_tokens:1200, temperature:0.3, safe:safeMode, fallbackContext:{ topic, subtopic: sub, count, format:"Short Answer", difficulty } })
      });
      const j = await r.json();
      if(!j.ok && !safeMode) setErr(j.error || "LLM error");
      setOut(String(j.text||"").trim());
    }catch(e:any){ setErr(String(e)); } finally{ setLoading(false); }
  }

  const quick = ["Python — Generators","Security — CSRF defense","Accounting — IFRS 15","Chemistry — Equilibrium","Physics — Energy methods","Biology — Enzymes","Economics — DiD","Statistics — Bayesian priors","Literature — Rhetoric","History — Printing press"];

  return (
    <main className="container py-4">
      <section className="text-center my-4 my-md-5">
        <h1 className="pf-hero-title display-4 pf-pop">PracticeForge</h1>
        <p className="pf-sub mt-2">Only problems on screen. Get hints/solutions on demand per problem.</p>
      </section>

      <div className="pf-card p-4 pf-pop">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label className="form-label">Topic</label>
            <input className="form-control" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Any subject"/>
          </div>
          <div className="col-md-5">
            <label className="form-label">Subtopic</label>
            <input className="form-control" value={sub} onChange={e=>setSub(e.target.value)} placeholder="Narrow scope (optional)"/>
          </div>
          <div className="col-md-2">
            <label className="form-label">Count</label>
            <input type="number" min={1} max={20} className="form-control" value={count} onChange={e=>setCount(parseInt(e.target.value||"5"))}/>
          </div>

          <div className="col-12 d-flex gap-2 flex-wrap">
            {quick.map(q=>{ const [t,s]=q.split(" — "); return (
              <button key={q} className="btn btn-sm pf-ghost" onClick={()=>{setTopic(t||q); setSub(s||"");}}>{q}</button>
            );})}
          </div>

          <div className="col-md-3">
            <label className="form-label">Difficulty</label>
            <select className="form-select" value={difficulty} onChange={e=>setDifficulty(e.target.value as Difficulty)}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">Safe Mode</label>
            <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" role="switch" id="pfSafe" checked={safe} onChange={e=>setSafe(e.target.checked)} />
              <label className="form-check-label small text-secondary" htmlFor="pfSafe">{safe ? "On (offline generator)" : "Off (use local LLM)"}</label>
            </div>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="small text-secondary mt-2">Health: {health ? (health.ok ? "✅ upstream OK" : `⚠️ ${health.reason || health.status}`) : "—"}</div>
          </div>

          <div className="col-12">
            <button className="btn pf-cta px-3" onClick={()=>generate(safe)} disabled={loading}>
              {loading ? (<><span className="spinner-border spinner-border-sm me-2"></span>Forging…</>) : (<>⚡ Forge Problems</>)}
            </button>
            <button className="btn btn-outline-light ms-2" onClick={()=>{
              fetch("/api/llm",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
                safe:true, fallbackContext:{ topic, subtopic: sub, count, format:"Short Answer", difficulty }
              })}).then(r=>r.json()).then(j=>{ setOut(String(j.text||"").trim()); setErr("");});
            }}>🎯 Demo set</button>
          </div>
        </div>
      </div>

      {err && out ? <div className="mt-3 small text-warning">Using Safe Mode (upstream flaky): {err}</div> : null}
      {err && !out ? (
        <div className="alert alert-danger mt-3 pf-pop d-flex justify-content-between align-items-center">
          <div><strong>Error:</strong> {err}</div>
          <button className="btn btn-sm btn-warning" onClick={()=>generate(true)}><i className="bi bi-lightning-charge-fill me-1"></i>Forge in Safe Mode</button>
        </div>
      ) : null}

      {out ? (
        <div className="mt-3 pf-pop">
          {parseProblemsOnly(out).length
            ? parseProblemsOnly(out).map(p => <ProblemCard key={p.index} p={p} />)
            : <div className="pf-card p-4 text-secondary">No problems detected. Try Safe Mode or a different topic.</div>}
        </div>
      ) : <div className="pf-card p-4 mt-3 text-secondary pf-pop">Set Topic/Subtopic and press <em>Forge Problems</em>.</div>}

      <footer className="text-center text-secondary mt-5 mb-4 small">Built with ❤️ • PracticeForge</footer>
    </main>
  );
}
