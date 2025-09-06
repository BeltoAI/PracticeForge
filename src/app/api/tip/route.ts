import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: Request){
  const base = process.env.LLM_BASE; const model = process.env.LLM_MODEL || "local";
  const { problemText } = await req.json() as { problemText:string };
  if(!base) return NextResponse.json({ ok:false, error:"LLM_BASE not set" });
  const prompt = `One concise hint (max 2 sentences). Do not give the solution.\nProblem:\n${problemText}`;
  try{
    const r = await fetch(`${base}/v1/completions`, { method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ model, prompt, max_tokens:80, temperature:0.3 }), signal: AbortSignal.timeout(12000) });
    const j = await r.json().catch(async()=>({ text: await r.text() }));
    const text = j?.choices?.[0]?.text ?? j?.text ?? "";
    return NextResponse.json({ ok:true, hint:String(text).trim() });
  }catch(e:any){ return NextResponse.json({ ok:false, error:String(e) }); }
}
