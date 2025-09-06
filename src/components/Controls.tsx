"use client";
import { useState } from "react";

export default function Controls({ onGenerate }: { onGenerate: (payload:any)=>void }) {
  const [topic, setTopic] = useState("Calculus");
  const [subtopic, setSubtopic] = useState("Integration");
  const [difficulty, setDifficulty] = useState<"Beginner"|"Intermediate"|"Advanced">("Intermediate");
  const [count, setCount] = useState(5);
  const [format, setFormat] = useState<"Short Answer"|"Multiple Choice"|"Mixed">("Mixed");
  const [constraints, setConstraints] = useState("");
  const [style, setStyle] = useState("exam-ready, with scaffolding");

  return (
    <div className="card p-6 space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="badge">Topic</label>
          <input className="input p-3" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Any subject (Auditing, Python, Chemistry)"/>
        </div>
        <div>
          <label className="badge">Subtopic</label>
          <input className="input p-3" value={subtopic} onChange={e=>setSubtopic(e.target.value)} placeholder="e.g., IKS controls, Loops, Stoichiometry"/>
        </div>
        <div>
          <label className="badge">Difficulty</label>
          <select className="select p-3" value={difficulty} onChange={e=>setDifficulty(e.target.value as any)}>
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </div>
        <div>
          <label className="badge">Number of Problems</label>
          <input type="number" min={1} max={20} className="input p-3" value={count} onChange={e=>setCount(parseInt(e.target.value||"5"))}/>
        </div>
        <div>
          <label className="badge">Format</label>
          <select className="select p-3" value={format} onChange={e=>setFormat(e.target.value as any)}>
            <option>Short Answer</option><option>Multiple Choice</option><option>Mixed</option>
          </select>
        </div>
        <div>
          <label className="badge">Constraints (optional)</label>
          <input className="input p-3" value={constraints} onChange={e=>setConstraints(e.target.value)} placeholder="No calculators, integer coefficients only, etc."/>
        </div>
      </div>
      <div>
        <label className="badge">Style</label>
        <input className="input p-3" value={style} onChange={e=>setStyle(e.target.value)} placeholder="tone and structure preferences"/>
      </div>
      <div className="flex justify-end">
        <button className="btn" onClick={()=>onGenerate({ topic, subtopic, difficulty, count, format, constraints, style })}>Generate</button>
      </div>
    </div>
  );
}
