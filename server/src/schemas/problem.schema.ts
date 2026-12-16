import { z } from "zod";

const exampleSchema = z.object({
  input: z.string().min(1),
  output: z.string().min(1),
  explanation: z.string().optional(),
});

const testCaseSchema = z.object({
  input: z.string(),
  expectedOutput: z.string(),
  isHidden: z.boolean().default(false),
});

const starterCodeSchema = z.object({
  javascript: z.string().optional(),
  python: z.string().optional(),
  java: z.string().optional(),
  cpp: z.string().optional(),
});

const problemTagSchema = z.enum([
  "array",
  "string",
  "linked-list",
  "tree",
  "graph",
  "dynamic-programming",
  "binary-search",
  "stack",
  "queue",
  "heap",
  "hashing",
  "recursion",
  "sorting",
  "greedy",
  "math",
  "two-pointers",
  "sliding-window",
  "backtracking",
]);

export const createProblemSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.array(problemTagSchema).default([]),
  examples: z.array(exampleSchema).default([]),
  testCases: z.array(testCaseSchema).min(1, "At least one test case is required"),
  starterCode: starterCodeSchema.optional(),
  companies: z.array(z.string()).default([]),
  hints: z.array(z.string()).default([]),
  solution: z.string().optional(),
  isActive: z.boolean().optional(),
});

export type CreateProblemInput = z.infer<typeof createProblemSchema>;
