"use client";
import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (results: any[]) => void }) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  async function doSearch() {
    if (!q.trim()) return;
    setLoading(true);
    try {
      const r = await fetch("/api/search", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ query: q }) });
      const j = await r.json();
      onSearch(j?.results || []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex gap-2">
      <input className="input p-3" placeholder="Search web resources (e.g., 'integration by parts practice')" value={q} onChange={e=>setQ(e.target.value)} />
      <button className="btn" onClick={doSearch} disabled={loading}>{loading ? "Searching..." : "Search"}</button>
    </div>
  );
}
