export function problemPrompt(input: {
  topic: string;
  subtopic?: string;
  difficulty: "Beginner"|"Intermediate"|"Advanced";
  count: number;
  constraints?: string;
  style?: string;
}) {
  const { topic, subtopic, difficulty, count, constraints, style } = input;

  return `
System: You are PracticeForge. Produce ${count} DISTINCT, SHORT-ANSWER problems ONLY.
They must be tightly related to:
- Topic: ${topic}
- Subtopic: ${subtopic ?? "n/a"}
- Difficulty: ${difficulty}
- Constraints: ${constraints ?? "none"}
- Style: ${style ?? "exam-ready, concise"}

Rules:
- Output EXACTLY this schema for each problem, nothing else:
## Problem N
**Problem:** <clear self-contained problem. 1–3 sentences. Must explicitly reference the subtopic.>
- NO hints, NO solutions, NO answers, NO skills, NO rubric.
- Vary task verbs and contexts (prove, compute, design, explain, compare, refactor, outline, derive, critique, threat-model, journal entries, etc.).
- Use LaTeX ONLY if the domain benefits (math/physics/chem/stats). For programming: small code snippets only (triple backticks), not full programs.
- Avoid repetition, placeholders, or generic fluff.

Produce exactly ${count} problems.
`.trim();
}
