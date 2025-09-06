export type Format = "Short Answer";

function pick<T>(xs:T[], i:number){ return xs[(i-1) % xs.length]; }

function domain(topic:string){
  const t=topic.toLowerCase();
  if (/(python|javascript|java|golang|typescript|algorithm|data structure|sql|regex)/.test(t)) return "programming";
  if (/(security|threat|owasp|xss|csrf|auth|encryption)/.test(t)) return "security";
  if (/(account|ifrs|gaap|iks|audit|revenue|depreciation)/.test(t)) return "accounting";
  if (/(history|rome|reformation|revolution|renaissance|empire|war)/.test(t)) return "history";
  if (/(chem|stoich|equilibrium|acid|base|kinetic|titration)/.test(t)) return "chemistry";
  if (/(physics|kinematic|newton|energy|circuit|wave|optics)/.test(t)) return "physics";
  if (/(bio|genetic|enzyme|cell|evolution|ecology)/.test(t)) return "biology";
  if (/(econ|econom|elasticity|supply|demand|keynes|growth)/.test(t)) return "economics";
  if (/(stat|probab|bayes|regression|anova|bootstrap|mle|ci)/.test(t)) return "statistics";
  if (/(literature|poetry|rhetoric|metaphor|novel|drama)/.test(t)) return "literature";
  return "general";
}

function mk(titleN:number, s:string){ return [`## Problem ${titleN}`, `**Problem:** ${s}`, ""].join("\n"); }

export function makeFallbackSet(ctx:{ topic:string; subtopic?:string; count:number; format:Format, difficulty?:string }): string {
  const { topic, subtopic="" } = ctx;
  const N=Math.max(1, Math.min(20, ctx.count||5));
  const d=domain(topic);
  const out:string[]=[];

  for(let i=1;i<=N;i++){
    if (d==="programming"){
      const langs=["Python","JavaScript","TypeScript","Go"];
      const lang=pick(langs,i);
      const prompts=[
        `In ${lang}, write a function \`chunk_${i}\` that splits an array into chunks of size k (last chunk may be shorter). Analyze time/space. Scope: ${topic} — ${subtopic}.`,
        `Refactor a ${lang} snippet with nested loops over ${subtopic} into an O(n) pass using a hashmap; describe the invariant.`,
        `Design tests for a ${lang} function that parses ${subtopic} input (edge cases, malformed data). No libraries.`,
        `Implement a ${lang} streaming parser for ${subtopic} logs: yield records lazily; discuss backpressure.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="security"){
      const prompts=[
        `Threat-model a ${subtopic} endpoint handling user uploads. Identify 3 concrete threats and 3 mitigations.`,
        `For ${topic} — ${subtopic}, specify a rate-limiting scheme that resists credential stuffing and preserves UX.`,
        `Design a logging plan for ${subtopic} auth flows that enables incident response without storing secrets.`,
        `Explain how to prevent ${subtopic} XSS in a SPA using CSP + framework-level escaping.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="accounting"){
      const prompts=[
        `Under IFRS 15, draft journal entries for ${subtopic} SaaS annual prepayment recognized monthly; state the monthly amount.`,
        `For ${topic} — ${subtopic}, outline depreciation entries for a server cluster (straight-line, useful life 4 years, residual 10%).`,
        `Prepare adjusting entries for ${subtopic} accrued expenses and reversing entries next period.`,
        `Map control activities (IKS) to ${subtopic} revenue recognition risks (3 risks, 3 controls).`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="history"){
      const prompts=[
        `In ≤120 words, explain how ${subtopic} within ${topic} altered information diffusion; cite one primary source.`,
        `Compare two causes of ${subtopic} and argue which was more proximate; reference one historian.`,
        `Outline a counterfactual: ${subtopic} doesn't occur—predict one institutional change that likely differs and why.`,
        `Evaluate bias in a ${topic} ${subtopic} pamphlet: identify audience, purpose, and two persuasive devices.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="chemistry"){
      const prompts=[
        `For ${subtopic}, derive an ICE table and write the expression for $K_\\mathrm{eq}$. State assumptions clearly.`,
        `Compute theoretical yield for ${subtopic} reaction given masses of reagents; list the limiting reagent.`,
        `Design a titration plan for ${subtopic}: indicator choice, expected equivalence volume, and key sources of error.`,
        `Sketch how temperature shifts ${subtopic} equilibrium using Le Châtelier’s principle.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="physics"){
      const prompts=[
        `Derive the equation of motion for ${subtopic} using energy methods; state all boundary conditions.`,
        `For ${topic} — ${subtopic}, compute the time-of-flight with drag neglected; then state how drag alters scaling.`,
        `Design an experiment to measure a parameter in ${subtopic}; give apparatus, method, and error model.`,
        `Explain which conservation law constrains ${subtopic}, and solve a minimal numeric example.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="biology"){
      const prompts=[
        `Explain a regulatory pathway in ${subtopic} and predict the phenotype of a loss-of-function mutation.`,
        `Design a CRISPR experiment targeting ${subtopic}; specify guide selection and an off-target mitigation.`,
        `Compare two enzyme kinetics regimes relevant to ${subtopic}; propose how to distinguish them experimentally.`,
        `Describe how ${subtopic} impacts homeostasis; cite one feedback mechanism.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="economics"){
      const prompts=[
        `Given ${subtopic}, define a measurable outcome and design a difference-in-differences setup. Identify a likely violation.`,
        `For ${topic} — ${subtopic}, derive short-run vs long-run effects on equilibrium price with brief justification.`,
        `Compute price elasticity at a chosen point for a plausible demand function relevant to ${subtopic}.`,
        `Propose an IV strategy for ${subtopic}; defend instrument relevance and exclusion.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="statistics"){
      const prompts=[
        `For ${subtopic}, specify the likelihood and derive the MLE; state regularity conditions.`,
        `Design a bootstrap CI for a ${subtopic} estimator; describe resampling scheme and number of replicates.`,
        `Set up a power analysis for ${subtopic}; define effect size and compute required n (symbolically).`,
        `Explain when a Bayesian prior is conjugate for ${subtopic} and give the posterior form.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else if (d==="literature"){
      const prompts=[
        `Identify two rhetorical devices in a short passage about ${subtopic} and explain their effect (≤80 words).`,
        `Outline a thesis comparing two texts that treat ${subtopic}; list two supporting quotes you would seek.`,
        `Scan the meter of a 4-line excerpt concerning ${subtopic}; note one deviation and its effect.`,
        `Critique an unreliable narrator’s portrayal of ${subtopic} with one textual cue.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
    else {
      const prompts=[
        `State one falsifiable claim about ${topic} — ${subtopic} and design a minimal test (variables, control, metric).`,
        `Draft a data collection plan for ${subtopic}: sampling frame, bias risks, and ethical guardrails.`,
        `Define success metrics for a project on ${subtopic}; include a leading and a lagging indicator.`,
        `Propose a causal diagram (text) for ${subtopic} and list one back-door path to block.`,
      ];
      out.push(mk(i, pick(prompts,i)));
    }
  }

  return out.join("\n");
}
