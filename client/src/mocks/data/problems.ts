import type { ProblemSummary } from "@/features/problems/schemas";
import { MOCK_PROBLEM_DETAILS } from "./problem-details";

export const MOCK_PROBLEMS: ProblemSummary[] = MOCK_PROBLEM_DETAILS.map((p, index) => ({
  slug: p.slug,
  title: p.title,
  difficulty: p.difficulty,
  tags: p.tags,
  companies: p.companies,
  solvedCount: 900 - index * 53,
  attemptCount: 2100 - index * 90,
}));
