export function problemPrompt(input: {
  topic: string;
  subtopic?: string;
  difficulty: "Beginner"|"Intermediate"|"Advanced";
  count: number;
  format: "Short Answer"|"Multiple Choice"|"Mixed";
  constraints?: string;
  style?: string;
}) {
  const { topic, subtopic, difficulty, count, format, constraints, style } = input;
  return `
System: You are PracticeForge, an exacting AI tutor. Produce ${count} high-quality, unique problems for:
Topic: ${topic}
Subtopic: ${subtopic ?? "n/a"}
Difficulty: ${difficulty}
Format: ${format}
Constraints: ${constraints ?? "none"}
Style: ${style ?? "exam-ready, with scaffolding"}

For EACH problem, return markdown with:
## Problem N
**Problem:** …
**Hints:** 1) gentle 2) guiding 3) decisive
**Solution:** worked, step-by-step, correct math (use LaTeX inline like $\\int x^2 dx$ when helpful)
**Answer:** one line
**Skills:** comma-separated tags
**Rubric:** bullet points

For MC or Mixed include choices A–D with exactly one correct; randomize the correct letter each time. Avoid trivial repetition.`;
}
