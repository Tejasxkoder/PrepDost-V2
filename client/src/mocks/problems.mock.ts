import type { ProblemsApi } from "@/features/problems/api";
import type { RunResult, Submission, TestResult } from "@/features/problems/schemas";
import { ApiError } from "@/lib/api/errors";
import { delay } from "./delay";
import { MOCK_PROBLEMS } from "./data/problems";
import { MOCK_PROBLEM_DETAILS } from "./data/problem-details";

const history = new Map<string, Submission[]>();
let counter = 0;

const findDetail = (key: { id?: string; slug?: string }) => {
  const found = MOCK_PROBLEM_DETAILS.find((p) => p._id === key.id || p.slug === key.slug);
  if (!found) throw new ApiError("Problem not found", 404);
  return found;
};

/**
 * There is no code runner in mock mode, so grade by one cheap rule: code that still equals
 * the untouched starter fails every test, anything else "passes". The real backend (Judge0)
 * does the actual execution.
 */
function fakeJudge(
  id: string,
  code: string,
  language: keyof ReturnType<typeof findDetail>["starterCode"],
  onlySamples: boolean,
) {
  const problem = findDetail({ id });
  const edited = code.trim() !== problem.starterCode[language].trim();
  const tests = problem.testCases.map<TestResult>((test) => ({
    passed: edited,
    input: test.input,
    expected: test.expectedOutput,
    actual: edited ? test.expectedOutput : "0",
  }));
  const hidden = onlySamples ? 0 : problem.hiddenTestCount;
  const hiddenResults = Array.from({ length: hidden }, (): TestResult => ({
    passed: edited,
    input: "",
    expected: "",
    actual: "",
  }));
  return { results: [...tests, ...hiddenResults], edited };
}

export const mockProblemsApi: ProblemsApi = {
  async list(params = {}) {
    await delay();
    const q = params.search?.toLowerCase();
    const filtered = MOCK_PROBLEMS.filter(
      (p) =>
        (!q || p.title.toLowerCase().includes(q)) &&
        (!params.difficulty || p.difficulty === params.difficulty) &&
        (!params.tag || p.tags.includes(params.tag)) &&
        (!params.company ||
          p.companies.some((c) => c.toLowerCase().includes(params.company!.toLowerCase()))),
    );
    const limit = params.limit ?? 20;
    const page = params.page ?? 1;
    return {
      items: filtered.slice((page - 1) * limit, page * limit),
      total: filtered.length,
      page,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
    };
  },

  async detail(slug) {
    await delay(300);
    const { _id, ...rest } = findDetail({ slug });
    return { id: _id, ...rest, solvedCount: 120, attemptCount: 340 };
  },

  async run({ problemId, code, language }): Promise<RunResult> {
    await delay(900);
    const { results } = fakeJudge(problemId, code, language, true);
    return {
      results,
      passedTests: results.filter((r) => r.passed).length,
      totalTests: results.length,
      executionTimeMs: 42,
      memoryUsedMb: 9,
    };
  },

  async submit({ problemId, code, language }) {
    await delay(1400);
    const { results, edited } = fakeJudge(problemId, code, language, false);
    const passed = results.filter((r) => r.passed).length;
    const submission: Submission = {
      id: `mock-sub-${++counter}`,
      status: edited ? "accepted" : "wrong-answer",
      code,
      language,
      testResults: results,
      passedTests: passed,
      totalTests: results.length,
      executionTimeMs: 48,
      memoryUsedMb: 10,
      aiReview: edited
        ? {
            score: 86,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            approach: "Single pass using auxiliary state.",
            feedback:
              "Clean and correct. (Mock review — the real backend writes this with the AI.)",
            improvements: [
              "Add a short comment explaining the invariant",
              "Consider an early return for trivial inputs",
            ],
          }
        : null,
      createdAt: new Date().toISOString(),
    };
    history.set(problemId, [submission, ...(history.get(problemId) ?? [])]);
    return submission;
  },

  async submissions(problemId) {
    await delay(250);
    return (history.get(problemId) ?? []).map((s) => ({ ...s, testResults: [], aiReview: null }));
  },
};
