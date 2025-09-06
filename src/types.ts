export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Format = "Short Answer" | "Multiple Choice" | "Mixed";

export interface GenerationPayload {
  topic: string;
  subtopic?: string;
  difficulty: Difficulty;
  count: number;
  format: Format;
  constraints?: string;
  style?: string;
}

export interface LLMChoice { text?: string }
export interface LLMResponse { choices?: LLMChoice[] }

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}
