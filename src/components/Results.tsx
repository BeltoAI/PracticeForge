"use client";
import { useState } from "react";

export default function Results({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(content); setCopied(true); setTimeout(()=>setCopied(false), 1200); };
  return (
    <div className="card p-6 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Generated Set</h3>
        <button className="btn" onClick={copy}>{copied ? "Copied!" : "Copy all"}</button>
      </div>
      <article className="prose prose-invert max-w-none whitespace-pre-wrap leading-7">{content}</article>
    </div>
  );
}
