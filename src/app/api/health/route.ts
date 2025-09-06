import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET(){
  const base = process.env.LLM_BASE;
  if(!base) return NextResponse.json({ ok:false, reason:"LLM_BASE not set" });
  try{
    const r = await fetch(`${base}/v1/completions`, {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ model: process.env.LLM_MODEL || "local", prompt:"ping", max_tokens:4, temperature:0 }),
      signal: AbortSignal.timeout(6000)
    });
    return NextResponse.json({ ok:r.ok, status:r.status });
  }catch(e:any){ return NextResponse.json({ ok:false, reason:String(e?.message||e) }); }
}
