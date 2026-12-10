import { z } from "zod";

export const questionSuggestionSchema = z.object({
  company: z.string().trim().min(1).max(80),
  question: z.string().trim().min(10).max(2000),
  context: z.string().trim().max(1000).optional(),
});

export type QuestionSuggestion = z.infer<typeof questionSuggestionSchema>;
