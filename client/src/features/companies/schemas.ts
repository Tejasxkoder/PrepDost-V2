import { z } from "zod";

export const companySummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  problemCount: z.number().default(0),
});
export type CompanySummary = z.infer<typeof companySummarySchema>;
