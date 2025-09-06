"use client";
import { useState } from "react";
import type { SearchResult } from "@/types";

export default function SearchBar({ onSearch }: { onSearch: (results: SearchResult[]) => void }) {
  const [q, setQ] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function doSearch() {
    if (!q.trim()) return;
    setLoading(true);
    try {
      const r = await fetch("/api/search", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ query: q }) });
      const j = await r.json();
      onSearch((j?.results ?? []) as SearchResult[]);
    } finally { setLoading(false); }
  }

  return (
    <div className="flex gap-2">
      <input className="input p-3" placeholder="Try: 'integration by parts practice' or 'loops exercises python'" value={q} onChange={e=>setQ(e.target.value)} />
      <button className="btn" onClick={doSearch} disabled={loading}>{loading ? "Searching..." : "Search"}</button>
    </div>
  );
}
