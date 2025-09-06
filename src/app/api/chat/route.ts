import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function POST(req: Request){
  const base = process.env.LLM_BASE;
  const model = process.env.LLM_MODEL || "local";
  const { problem, message, mode } = await req.json() as { problem: string; message: string; mode?: "hint"|"explain"|"solution" };
  if (!base) return NextResponse.json({ ok:false, error:"LLM_BASE not set" });

  const sys = [
    "You are a crisp tutor. Be brief and useful.",
    "If mode=hint: ONE short hint (<=2 sentences). No final result.",
    "If mode=explain: Short step-by-step outline. No final numeric/symbolic result.",
    "If mode=solution: Provide the full step-by-step solution and the final result at the end."
  ].join("\n");

  const prompt = `System:\n${sys}\n\nProblem:\n${problem}\n\nUser:\n${message}\n\nAssistant:`;

  try{
    const r = await fetch(`${base}/v1/completions`, {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ model, prompt, max_tokens:300, temperature:0.35 }),
      signal: AbortSignal.timeout(14000)
    });
    const j = await r.json().catch(async()=>({ text: await r.text() }));
    const text = (j?.choices?.[0]?.text ?? j?.text ?? "").trim();
    return NextResponse.json({ ok:true, text });
  }catch(e:any){
    return NextResponse.json({ ok:false, error:String(e?.message||e) });
  }
}
