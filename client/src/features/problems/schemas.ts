import { z } from "zod";

export const difficultySchema = z.enum(["easy", "medium", "hard"]);
export type Difficulty = z.infer<typeof difficultySchema>;

export const problemSummarySchema = z.object({
  slug: z.string(),
  title: z.string(),
  difficulty: difficultySchema,
  tags: z.array(z.string()).default([]),
  companies: z.array(z.string()).default([]),
  solvedCount: z.number().default(0),
  attemptCount: z.number().default(0),
});
export type ProblemSummary = z.infer<typeof problemSummarySchema>;

/** `GET /problems` → `{ problems, total, page, totalPages }` normalised to `items`. */
export const problemListSchema = z
  .object({
    problems: z.array(problemSummarySchema),
    total: z.number(),
    page: z.number(),
    totalPages: z.number(),
  })
  .transform(({ problems, ...rest }) => ({ items: problems, ...rest }));
export type ProblemList = z.output<typeof problemListSchema>;

export interface ProblemListParams {
  search?: string;
  difficulty?: Difficulty;
  tag?: string;
  company?: string;
  page?: number;
  /** Backend caps this at 50. */
  limit?: number;
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

export function formatTag(tag: string): string {
  return tag
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export const languageSchema = z.enum(["javascript", "python", "java", "cpp"]);
export type Language = z.infer<typeof languageSchema>;

export const LANGUAGES: readonly { value: Language; label: string; monaco: string }[] = [
  { value: "javascript", label: "JavaScript", monaco: "javascript" },
  { value: "python", label: "Python", monaco: "python" },
  { value: "java", label: "Java", monaco: "java" },
  { value: "cpp", label: "C++", monaco: "cpp" },
];

const exampleSchema = z.object({
  input: z.string(),
  output: z.string(),
  explanation: z.string().nullish(),
});

const testCaseSchema = z.object({
  input: z.string(),
  expectedOutput: z.string(),
  isHidden: z.boolean().default(false),
});

/** `GET /problems/:slug`. The server strips hidden test cases and the reference solution. */
export const problemDetailSchema = z
  .object({
    _id: z.string(),
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    difficulty: difficultySchema,
    tags: z.array(z.string()).default([]),
    companies: z.array(z.string()).default([]),
    examples: z.array(exampleSchema).default([]),
    testCases: z.array(testCaseSchema).default([]),
    hiddenTestCount: z.number().default(0),
    hints: z.array(z.string()).default([]),
    starterCode: z.object({
      javascript: z.string().default(""),
      python: z.string().default(""),
      java: z.string().default(""),
      cpp: z.string().default(""),
    }),
    solvedCount: z.number().default(0),
    attemptCount: z.number().default(0),
  })
  .transform(({ _id, ...rest }) => ({ id: _id, ...rest }));
export type ProblemDetail = z.output<typeof problemDetailSchema>;

export const testResultSchema = z.object({
  passed: z.boolean(),
  input: z.string().default(""),
  expected: z.string().default(""),
  actual: z.string().default(""),
  error: z.string().nullish(),
});
export type TestResult = z.infer<typeof testResultSchema>;

export const submissionStatusSchema = z.enum([
  "pending",
  "accepted",
  "wrong-answer",
  "time-limit-exceeded",
  "runtime-error",
  "compilation-error",
]);
export type SubmissionStatus = z.infer<typeof submissionStatusSchema>;

export const SUBMISSION_STATUS_LABEL: Record<SubmissionStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  "wrong-answer": "Wrong answer",
  "time-limit-exceeded": "Time limit exceeded",
  "runtime-error": "Runtime error",
  "compilation-error": "Compilation error",
};

export const aiReviewSchema = z.object({
  score: z.number().default(0),
  timeComplexity: z.string().default(""),
  spaceComplexity: z.string().default(""),
  feedback: z.string().default(""),
  improvements: z.array(z.string()).default([]),
  approach: z.string().default(""),
});
export type AIReview = z.infer<typeof aiReviewSchema>;

/** `POST /submissions` and the rows of `GET /submissions`. */
export const submissionSchema = z
  .object({
    _id: z.string(),
    status: submissionStatusSchema,
    code: z.string().default(""),
    language: languageSchema,
    testResults: z.array(testResultSchema).default([]),
    passedTests: z.number().default(0),
    totalTests: z.number().default(0),
    executionTimeMs: z.number().nullish(),
    memoryUsedMb: z.number().nullish(),
    aiReview: aiReviewSchema.nullish(),
    createdAt: z.string(),
  })
  .transform(({ _id, ...rest }) => ({ id: _id, ...rest }));
export type Submission = z.output<typeof submissionSchema>;

/** `POST /submissions/run`: sample tests only, nothing is saved. */
export const runResultSchema = z.object({
  results: z.array(testResultSchema).default([]),
  passedTests: z.number(),
  totalTests: z.number(),
  executionTimeMs: z.number().nullish(),
  memoryUsedMb: z.number().nullish(),
});
export type RunResult = z.infer<typeof runResultSchema>;

export interface CodeInput {
  problemId: string;
  code: string;
  language: Language;
}
