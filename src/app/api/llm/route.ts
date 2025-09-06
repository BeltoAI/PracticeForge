import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: Request) {
  try {
    const { prompt, max_tokens = 1200, temperature = 0.2 } = await req.json();
    if (!process.env.LLM_BASE) return NextResponse.json({ error: "LLM_BASE not set" }, { status: 500 });
    const r = await fetch(`${process.env.LLM_BASE}/v1/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.LLM_MODEL || "local", prompt, max_tokens, temperature }),
    });
    if (!r.ok) return NextResponse.json({ error: await r.text() }, { status: 502 });
    const j = await r.json();
    return NextResponse.json({ ok: true, text: j?.choices?.[0]?.text ?? "" });
  } catch (e: any) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
