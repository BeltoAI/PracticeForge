"use client";
import React, { useEffect, useMemo } from "react";
declare global { interface Window { MathJax?: any; Prism?: any } }
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function preserveMath(input:string){
  const toks:string[]=[]; let t=input;
  const push=(m:string)=>{ const i=toks.length; toks.push(m); return `__MJX_${i}__`; };
  t=t.replace(/\$\$([\s\S]*?)\$\$/g,(_,g)=>push(`$$${g}$$`));
  t=t.replace(/\$([^$]+)\$/g,(_,g)=>push(`$${g}$`));
  t=t.replace(/\\\(([\s\S]*?)\\\)/g,(_,g)=>push(`\\(${g}\\)`));
  t=t.replace(/\\\[([\s\S]*?)\\\]/g,(_,g)=>push(`\\[${g}\\]`));
  return { t, toks };
}
const restore=(html:string,toks:string[])=>html.replace(/__MJX_(\d+)__/g,(_,i)=>toks[+i]??"");
export default function MarkdownLite({ text }:{ text:string }){
  const html = useMemo(()=>{
    if(!text?.trim()) return "—";
    const { t, toks } = preserveMath(text); let out = esc(t);
    out = out.replace(/```([a-z0-9+-]*)\n([\s\S]*?)```/gi,(_m,lang,code)=>`<pre class="line-numbers"><code class="language-${String(lang||'none').toLowerCase()}">${esc(code)}</code></pre>`);
    out = out.replace(/`([^`]+?)`/g,"<code>$1</code>");
    out = out.replace(/^\s*###\s+(.*)$/gm,"<h3>$1</h3>").replace(/^\s*##\s+(.*)$/gm,"<h2>$1</h2>");
    out = out.replace(/\*\*([^*]+?)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+?)\*/g,"<em>$1</em>");
    out = out.replace(/(?:^(?:\s*[-*•]\s+.+)\n?)+/gm,blk=>`<ul>${blk.trim().split(/\n+/).map(l=>`<li>${l.replace(/^\s*[-*•]\s+/,"")}</li>`).join("")}</ul>`);
    out = out.split(/\n{2,}/).map(p=>`<p>${p.replace(/\n/g,"<br/>")}</p>`).join("");
    return restore(out, toks);
  },[text]);
  useEffect(()=>{ try{ window.Prism?.highlightAll?.(); }catch{} try{ window.MathJax?.typesetPromise?.(); }catch{} },[html]);
  return <div className="leading-7" dangerouslySetInnerHTML={{ __html: html }} />;
}
