import type { CompanySummary } from "@/features/companies/schemas";
import { slugify } from "@/lib/utils";
import { MOCK_PROBLEM_DETAILS } from "./problem-details";

const counts = new Map<string, number>();
for (const problem of MOCK_PROBLEM_DETAILS) {
  for (const company of problem.companies) counts.set(company, (counts.get(company) ?? 0) + 1);
}

export const MOCK_COMPANIES: CompanySummary[] = [...counts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([name, problemCount]) => ({ slug: slugify(name), name, problemCount }));
