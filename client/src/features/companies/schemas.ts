import { z } from "zod";

export const companySummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  problemCount: z.number().default(0),
});
export type CompanySummary = z.infer<typeof companySummarySchema>;

export const questionSuggestionInputSchema = z.object({
  company: z.string().trim().min(1).max(80),
  question: z.string().trim().min(10).max(2000),
  context: z.string().trim().max(1000).optional(),
});
export type QuestionSuggestionInput = z.infer<typeof questionSuggestionInputSchema>;

export const questionSuggestionResponseSchema = z.object({
  received: z.literal(true),
});
