export interface Conversation {
  message: string;
  sentBy: "llm" | "user";
}

export interface LLMResponse {
  name: string | null;
  email: string | null;
  linkedinProfile: string | null;
  idea: string | null;
  nextQuestion: string;
}
