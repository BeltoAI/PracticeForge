"use client";
import { useState } from "react";
import Segment from "./Segment";
import Chip from "./Chip";
import type { GenerationPayload, Difficulty, Format } from "@/types";

export default function Controls({ onGenerate }: { onGenerate: (payload: GenerationPayload)=>void }) {
  const [topic, setTopic] = useState<string>("Auditing");
  const [subtopic, setSubtopic] = useState<string>("Internes Kontrollsystem (IKS)");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [count, setCount] = useState<number>(5);
  const [format, setFormat] = useState<Format>("Mixed");
  const [constraints, setConstraints] = useState<string>("");
  const [style, setStyle] = useState<string>("exam-ready, concise, step-by-step solutions");

  const quickTopics: string[] = [
    "Python – Loops",
    "Linear Algebra – Eigenvalues",
    "Calculus – Integration by Parts",
    "Chemistry – Stoichiometry",
    "Accounting – Revenue Recognition",
    "Security – Threat Modeling",
  ];

  function pick(q:string){
    const [t, s] = q.split(" – ");
    setTopic(t || q);
    setSubtopic(s || "");
  }

  return (
    <div className="card p-6 md:p-7 space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="badge">Topic</label>
          <input className="input p-3" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Any subject (Auditing, Python, Chemistry)" />
        </div>
        <div>
          <label className="badge">Subtopic</label>
          <input className="input p-3" value={subtopic} onChange={e=>setSubtopic(e.target.value)} placeholder="e.g., IKS controls, Loops, Stoichiometry" />
        </div>
      </div>

      <div className="chips">
        {quickTopics.map(q => <Chip key={q} label={q} onClick={()=>pick(q)} />)}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="badge">Difficulty</label>
          <Segment
            options={[{label:"Beginner",value:"Beginner"},{label:"Interm.",value:"Intermediate"},{label:"Advanced",value:"Advanced"}]}
            value={difficulty}
            onChange={(v)=>setDifficulty(v as Difficulty)}
          />
        </div>
        <div>
          <label className="badge">Format</label>
          <Segment
            options={[{label:"Short",value:"Short Answer"},{label:"MCQ",value:"Multiple Choice"},{label:"Mixed",value:"Mixed"}]}
            value={format}
            onChange={(v)=>setFormat(v as Format)}
          />
        </div>
        <div>
          <label className="badge">Number</label>
          <input type="number" min={1} max={20} className="input p-3" value={count} onChange={e=>setCount(parseInt(e.target.value||"5"))}/>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="badge">Constraints (optional)</label>
          <input className="input p-3" value={constraints} onChange={e=>setConstraints(e.target.value)} placeholder="No calculators; integer coefficients only; cite sources; etc." />
        </div>
        <div>
          <label className="badge">Style</label>
          <input className="input p-3" value={style} onChange={e=>setStyle(e.target.value)} placeholder="tone and structure preferences" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-slate-400 text-sm">Tiered hints, worked solutions, one-line answer, skill tags, rubric.</p>
        <button
          className="btn"
          onClick={()=>onGenerate({ topic, subtopic, difficulty, count, format, constraints, style })}
        >⚡ Forge Problems</button>
      </div>
    </div>
  );
}
