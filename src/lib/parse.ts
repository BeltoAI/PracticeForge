export interface ParsedProblem { index:number; title:string; problem:string; }

const CLEAN=(s:string)=>s.replace(/\r/g,"").trim();

export function parseProblemsOnly(md:string): ParsedProblem[]{
  md=CLEAN(md); if(!md) return [];
  // If JSON array of {problem}, handle it
  const t = md.trim();
  if (t.startsWith("[") || t.startsWith("{")) {
    try {
      const j = JSON.parse(t);
      const arr = Array.isArray(j) ? j : j?.problems || [];
      return arr.map((x:any, i:number)=>({ index:i+1, title:`Problem ${i+1}`, problem: String(x.problem || x.text || x.prompt || "").trim() })).filter(x=>x.problem);
    } catch { /* fall through */ }
  }
  // Markdown blocks
  const blocks = md.split(/\n(?=##\s*Problem\s*\d*)/i).filter(b=>b.trim().startsWith("##"));
  const out: ParsedProblem[] = [];
  let i=1;
  for(const raw of blocks){
    const title = raw.match(/^##\s*(Problem\s*\d*)/i)?.[1] || `Problem ${i}`;
    let body  = raw.replace(/^##[^\n]*\n?/,"");
    let prob = body;
    const m = body.match(/^\s*\*\*(?:Problem)\*\*:\s*([\s\S]*)$/i);
    if (m) prob = m[1];
    // Strip any stray headers that shouldn't be here
    prob = prob.replace(/^\s*\*\*(?:Hints|Solution|Answer|Skills|Rubric)\*\*:[\s\S]*/i,"").trim();
    if (prob) out.push({ index:i, title, problem: prob });
    i++;
  }
  return out;
}
