import { NextResponse } from "next/server";
export const runtime = "nodejs";

async function searchViaTavily(query: string) {
  const key = process.env.TAVILY_API_KEY;
  if (!key) return null;
  const r = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Tavily-Api-Key": key },
    body: JSON.stringify({ query, search_depth: "basic", max_results: 5 }),
  });
  if (!r.ok) return null;
  const j = await r.json();
  return (j?.results || []).map((it: any) => ({ title: it.title, url: it.url, snippet: (it.content||"").slice(0,200) }));
}

export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    if (!query?.trim()) return NextResponse.json({ results: [] });
    const t = await searchViaTavily(query);
    if (t) return NextResponse.json({ results: t });
    const providers = [
      { title: "Khan Academy", base: "https://www.khanacademy.org/search?page_search_query=" },
      { title: "Brilliant", base: "https://brilliant.org/search/?q=" },
      { title: "Exercism", base: "https://exercism.org/search?q=" },
      { title: "LeetCode", base: "https://leetcode.com/problemset/?search=" },
      { title: "Project Euler", base: "https://projecteuler.net/archives" },
      { title: "Wikipedia", base: "https://en.wikipedia.org/wiki/Special:Search?search=" },
    ];
    const enc = encodeURIComponent(query);
    const results = providers.map(p => ({
      title: p.title,
      url: p.base.includes("archives") ? p.base : p.base + enc,
      snippet: `Explore "${query}" on ${p.title}.`,
    }));
    return NextResponse.json({ results });
  } catch (e: any) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
