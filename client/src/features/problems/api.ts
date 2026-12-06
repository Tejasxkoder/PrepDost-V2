import { z } from "zod";
import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { mockProblemsApi } from "@/mocks/problems.mock";
import {
  problemDetailSchema,
  problemListSchema,
  runResultSchema,
  submissionSchema,
  type CodeInput,
  type ProblemDetail,
  type ProblemList,
  type ProblemListParams,
  type RunResult,
  type Submission,
} from "./schemas";

export interface ProblemsApi {
  list(params?: ProblemListParams, signal?: AbortSignal): Promise<ProblemList>;
  detail(slug: string, signal?: AbortSignal): Promise<ProblemDetail>;
  /** Sample tests only, nothing saved. */
  run(input: CodeInput): Promise<RunResult>;
  /** Full judge (hidden tests included), saved to history. */
  submit(input: CodeInput): Promise<Submission>;
  submissions(problemId: string, signal?: AbortSignal): Promise<Submission[]>;
}

// Code execution runs every test against Judge0 one by one, so allow a long wait.
const EXECUTION_TIMEOUT_MS = 90_000;

const httpProblemsApi: ProblemsApi = {
  list: (params, signal) =>
    apiClient.get("/problems", { params: { ...params }, schema: problemListSchema, signal }),
  detail: (slug, signal) =>
    apiClient.get(`/problems/${encodeURIComponent(slug)}`, { schema: problemDetailSchema, signal }),
  run: (input) =>
    apiClient.post("/submissions/run", input, {
      schema: runResultSchema,
      timeoutMs: EXECUTION_TIMEOUT_MS,
    }),
  submit: (input) =>
    apiClient.post("/submissions", input, {
      schema: submissionSchema,
      timeoutMs: EXECUTION_TIMEOUT_MS,
    }),
  submissions: (problemId, signal) =>
    apiClient.get("/submissions", {
      params: { problemId },
      schema: z.array(submissionSchema),
      signal,
    }),
};

export const problemsApi: ProblemsApi = env.NEXT_PUBLIC_USE_MOCKS
  ? mockProblemsApi
  : httpProblemsApi;
