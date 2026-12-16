import { JUDGE0_STATUS, type TestRunResult } from "./judge.service.js";
import type { SubmissionStatus } from "../models/submission.model.js";

export const failureStatus = (
  results: TestRunResult[],
  totalTests: number
): SubmissionStatus => {
  if (totalTests === 0) return "wrong-answer";
  if (results.length === totalTests && results.every((result) => result.passed)) {
    return "accepted";
  }

  const failed = results.find((result) => !result.passed);
  if (failed?.statusId === JUDGE0_STATUS.TIME_LIMIT) return "time-limit-exceeded";
  if (failed?.statusId === JUDGE0_STATUS.COMPILATION_ERROR) {
    return "compilation-error";
  }
  if (
    failed?.statusId !== undefined &&
    failed.statusId >= JUDGE0_STATUS.RUNTIME_ERROR_SIGSEGV &&
    failed.statusId <= JUDGE0_STATUS.RUNTIME_ERROR_OTHER
  ) {
    return "runtime-error";
  }
  if (failed?.error) return "runtime-error";
  return "wrong-answer";
};
