import { NextResponse } from "next/server";
export const runtime = "nodejs";

type R = { title:string; url:string; snippet:string };

function domain(topic:string){
  const t = (topic||"").toLowerCase();
  if (/(python|javascript|typescript|java|golang|regex|algorithm|data structure|leetcode|coding)/.test(t)) return "programming";
  if (/(security|owasp|xss|csrf|threat|pentest|auth)/.test(t)) return "security";
  if (/(account|ifrs|gaap|iks|audit|revenue|depreciation)/.test(t)) return "accounting";
  if (/(chem|stoich|equilibrium|acid|base|kinetic|titration)/.test(t)) return "chemistry";
  if (/(physics|kinematic|energy|circuit|wave|optics|mechanics)/.test(t)) return "physics";
  if (/(bio|genetic|enzyme|cell|evolution|ecology)/.test(t)) return "biology";
  if (/(econ|econom|elasticity|supply|demand|keynes|growth)/.test(t)) return "economics";
  if (/(stat|probab|bayes|regression|anova|bootstrap|mle|ci)/.test(t)) return "statistics";
  if (/(literature|poetry|rhetoric|novel|drama|essay)/.test(t)) return "literature";
  if (/(history|reformation|revolution|empire|war|renaissance)/.test(t)) return "history";
  return "general";
}

function curated(topic:string, subtopic:string, q:string): R[] {
  const d = domain(topic);
  const tag = (u:string)=>u + (q ? `?utm=pf&q=${encodeURIComponent(q)}` : "");
  const common:R[] = [
    { title:"Khan Academy (practice)", url: tag("https://www.khanacademy.org/"), snippet:"Free practice across math, science, computing, econ, and more." },
    { title:"Brilliant (interactive practice)", url: tag("https://brilliant.org/"), snippet:"Guided interactive problem solving." },
  ];
  const byDom: Record<string,R[]> = {
    programming: [
      { title:"LeetCode Problemset", url: tag("https://leetcode.com/problemset/"), snippet:"Structured coding problems." },
      { title:"HackerRank Practice", url: tag("https://www.hackerrank.com/domains"), snippet:"Algorithm and domain challenges." },
      { title:"Exercism", url: tag("https://exercism.org/"), snippet:"Language-specific exercises with mentoring." },
      { title:"Codeforces Problemset", url: tag("https://codeforces.com/problemset"), snippet:"Competitive programming problems." },
      { title:"Project Euler", url: tag("https://projecteuler.net/"), snippet:"Math + programming puzzles." },
      { title:"Codewars", url: tag("https://www.codewars.com/"), snippet:"Kata by difficulty." },
    ],
    security: [
      { title:"PortSwigger Web Security Academy Labs", url: tag("https://portswigger.net/web-security/all-labs"), snippet:"Hands-on web security labs by category." },
      { title:"OWASP Juice Shop", url: tag("https://owasp.org/www-project-juice-shop/"), snippet:"Deliberately insecure app with challenges." },
      { title:"OWASP WebGoat", url: tag("https://owasp.org/www-project-webgoat/"), snippet:"Tutorials + exploitable lessons." },
      { title:"TryHackMe (labs)", url: tag("https://tryhackme.com/"), snippet:"Guided cybersecurity rooms." },
      { title:"Hack The Box Academy", url: tag("https://academy.hackthebox.com/"), snippet:"Skill-based modules and labs." },
    ],
    accounting: [
      { title:"AccountingCoach Practice", url: tag("https://www.accountingcoach.com/practice"), snippet:"Practice quizzes and problems." },
      { title:"IFRS Foundation (resources)", url: tag("https://www.ifrs.org/"), snippet:"Standards, examples, and guidance." },
      { title:"Corporate Finance Institute – Accounting Quizzes", url: tag("https://courses.corporatefinanceinstitute.com/collections"), snippet:"Applied accounting & finance quizzes." },
      { title:"WallStreetMojo – Accounting Questions", url: tag("https://www.wallstreetmojo.com/category/accounting/"), snippet:"Practice questions and explanations." },
    ],
    chemistry: [
      { title:"ChemCollective", url: tag("https://chemcollective.org/activities"), snippet:"Virtual labs and problem activities." },
      { title:"Chemistry LibreTexts", url: tag("https://chem.libretexts.org/"), snippet:"Open problems & end-of-chapter exercises." },
      { title:"Khan Academy Chemistry Practice", url: tag("https://www.khanacademy.org/science/chemistry"), snippet:"Topic-organized practice." },
    ],
    physics: [
      { title:"Physics LibreTexts", url: tag("https://phys.libretexts.org/"), snippet:"Problems by chapter and field." },
      { title:"Khan Academy Physics Practice", url: tag("https://www.khanacademy.org/science/physics"), snippet:"Concept + problem sets." },
      { title:"AP Physics (College Board)", url: tag("https://apstudents.collegeboard.org/courses"), snippet:"Past FRQs and practice." },
    ],
    biology: [
      { title:"Khan Academy Biology", url: tag("https://www.khanacademy.org/science/biology"), snippet:"Practice for core biology topics." },
      { title:"Biology LibreTexts", url: tag("https://bio.libretexts.org/"), snippet:"Problems & review questions." },
      { title:"OpenStax Biology", url: tag("https://openstax.org/details/books/biology-2e"), snippet:"End-of-chapter exercises." },
    ],
    economics: [
      { title:"Khan Academy Micro/Macro", url: tag("https://www.khanacademy.org/economics-finance-domain"), snippet:"Practice by micro and macro topics." },
      { title:"OpenStax Economics", url: tag("https://openstax.org/subjects/business"), snippet:"Exercises and problems." },
      { title:"MRUniversity", url: tag("https://mru.org/"), snippet:"Exercises and videos by topic." },
    ],
    statistics: [
      { title:"OpenIntro Statistics (exercises)", url: tag("https://www.openintro.org/book/os/"), snippet:"Free textbook with problems & solutions." },
      { title:"Khan Academy Statistics", url: tag("https://www.khanacademy.org/math/statistics-probability"), snippet:"Practice skills by unit." },
      { title:"Brilliant – Probability & Stats", url: tag("https://brilliant.org/courses/probability/"), snippet:"Interactive problems." },
    ],
    literature: [
      { title:"AP English Practice FRQs (College Board)", url: tag("https://apstudents.collegeboard.org/courses"), snippet:"Past prompts and scoring guidelines." },
      { title:"CommonLit Assignments", url: tag("https://www.commonlit.org/"), snippet:"Reading passages with questions." },
    ],
    history: [
      { title:"World History Project (OER)", url: tag("https://www.oerproject.com/World-History"), snippet:"Activities and checks." },
      { title:"Khan Academy World/US History", url: tag("https://www.khanacademy.org/humanities"), snippet:"Practice & quizzes." },
      { title:"College Board AP History FRQs", url: tag("https://apstudents.collegeboard.org/courses"), snippet:"Past prompts and scoring." },
    ],
    general: [],
  };
  const qnote = (r:R)=>({ ...r, snippet: r.snippet + (q ? ` (query: "${q}")` : "") });
  return [...(byDom[d]||[]), ...common].map(qnote).slice(0,8);
}

export async function POST(req: Request){
  const body = await req.json().catch(()=>({}));
  const topic     = String(body.topic||"").trim();
  const subtopic  = String(body.subtopic||"").trim();
  const query     = String(body.query||"").trim() || [topic, subtopic, "practice problems"].filter(Boolean).join(" ");
  const key       = process.env.TAVILY_API_KEY;

  if (key) {
    try{
      const r = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key:key, query, max_results:8, search_depth:"advanced", include_answer:false }),
        signal: AbortSignal.timeout(12000)
      });
      const j = await r.json();
      const results: R[] = (j?.results||[]).map((x:any)=>({
        title: String(x.title||"").slice(0,140),
        url: String(x.url||""),
        snippet: String(x.content||"").slice(0,220)
      }));
      if (results.length) return NextResponse.json({ ok:true, engine:"tavily", query, results });
      return NextResponse.json({ ok:true, engine:"tavily-fallback", query, results: curated(topic, subtopic, query) });
    }catch(e:any){
      return NextResponse.json({ ok:true, engine:"error-fallback", query, reason:String(e?.message||e), results: curated(topic, subtopic, query) });
    }
  }
  return NextResponse.json({ ok:true, engine:"curated", query, results: curated(topic, subtopic, query) });
}
