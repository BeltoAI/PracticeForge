"use client";
import { useEffect, useState } from "react";
import type { ParsedProblem } from "@/lib/parse";
import MarkdownLite from "./MarkdownLite";

export default function ProblemCard({ p }: { p: ParsedProblem }) {
  const [ai,setAI]=useState<string>(""); const [q,setQ]=useState(""); const [busy,setBusy]=useState(false);
  useEffect(()=>{ try{ (window as any).MathJax?.typesetPromise?.(); }catch{} }, [ai]);

  async function ask(mode:"hint"|"explain"|"solution"){
    const msg = q.trim() || (mode==="hint" ? "Give me one hint." : mode==="explain" ? "Outline how to start without the final result." : "Give the full solution.");
    setBusy(true); setAI("");
    try{
      const r = await fetch("/api/chat",{ method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ problem: p.problem, message: msg, mode })});
      const j = await r.json(); setAI(j?.text || j?.error || "No response.");
    }catch(e:any){ setAI(String(e)); } finally{ setBusy(false); }
  }

  return (
    <div className="pf-card p-4 p-md-5 mb-3 pf-pop">
      <div className="d-flex align-items-center gap-2 mb-2">
        <span className="badge" style={{background:"linear-gradient(90deg,var(--brand),var(--accent))",color:"#0b0f19",fontWeight:800}}>{p.index}</span>
        <span className="fw-bold">{p.title}</span>
      </div>

      <MarkdownLite text={p.problem} />

      <div className="d-flex flex-wrap gap-2 mt-3">
        <button className="btn btn-outline-info btn-sm" onClick={()=>ask("hint")} disabled={busy}>{busy?"Thinking…":"Hint"}</button>
        <button className="btn pf-ghost btn-sm" onClick={()=>ask("explain")} disabled={busy}>Outline</button>
        <button className="btn btn-success btn-sm" onClick={()=>ask("solution")} disabled={busy}>Full solution</button>
      </div>

      <div className="input-group mt-2">
        <input className="form-control" placeholder="Ask about this problem" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn btn-outline-light" onClick={()=>ask("explain")} disabled={busy}>Send</button>
      </div>

      {ai && <div className="alert alert-secondary mt-3"><MarkdownLite text={ai}/></div>}
    </div>
  );
}
