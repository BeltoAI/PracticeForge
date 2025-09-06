import { NextResponse } from "next/server";
import { makeFallbackSet } from "@/lib/offline";
export const runtime = "nodejs";

const looksSchema=(t:string)=>/##\s*Problem\s*\d/i.test(t);

async function callOnce(base:string, body:any, ms:number){
  const ctrl = new AbortController(); const to = setTimeout(()=>ctrl.abort(), ms);
  try{
    const r = await fetch(`${base}/v1/completions`, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(body), signal: ctrl.signal });
    const j = await r.json().catch(async()=>({ text: await r.text().catch(()=>"") }));
    const text = String(j?.choices?.[0]?.text ?? j?.text ?? "").trim();
    return { ok: r.ok, text };
  } finally { clearTimeout(to); }
}

export async function POST(req: Request){
  const base = process.env.LLM_BASE;
  const model = process.env.LLM_MODEL || "local";
  const { prompt, max_tokens=1200, temperature=0.3, safe=false, fallbackContext } =
    await req.json().catch(()=>({})) as { prompt?:string; max_tokens?:number; temperature?:number; safe?:boolean; fallbackContext?: any };

  if (safe || !base){
    const text = makeFallbackSet(fallbackContext ?? { topic:"General", subtopic:"n/a", count:5, format:"Short Answer" });
    return NextResponse.json({ ok:true, safe:true, text });
  }

  const tries=[24000, 20000, 20000]; let text="", last="unknown";
  for (let i=0;i<tries.length;i++){
    try{
      const r = await callOnce(base, { model, prompt, max_tokens, temperature }, tries[i]);
      if (r.ok && r.text) { text=r.text; break; }
      last = r.ok ? "empty upstream text" : "upstream not ok";
    }catch(e:any){ last=String(e?.message||e); }
    await new Promise(R=>setTimeout(R, 250+Math.random()*250));
  }

  if (!text || !looksSchema(text)){
    const fallback = makeFallbackSet(fallbackContext ?? { topic:"General", subtopic:"n/a", count:5, format:"Short Answer" });
    return NextResponse.json({ ok:false, error:`Upstream fetch failed: ${last}`, fallback:true, text: fallback });
  }

  return NextResponse.json({ ok:true, text });
}
