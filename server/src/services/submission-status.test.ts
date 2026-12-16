import test from "node:test";
import assert from "node:assert/strict";
import { failureStatus } from "./submission-status.js";
import type { TestRunResult } from "./judge.service.js";

const result = (
  overrides: Partial<TestRunResult> = {}
): TestRunResult => ({
  passed: false,
  input: "",
  expected: "",
  actual: "",
  ...overrides,
});

test("returns accepted when every test passes", () => {
  assert.equal(
    failureStatus([result({ passed: true }), result({ passed: true })], 2),
    "accepted"
  );
});

test("maps Judge0 time limit, compile, and runtime statuses", () => {
  assert.equal(failureStatus([result({ statusId: 5 })], 1), "time-limit-exceeded");
  assert.equal(failureStatus([result({ statusId: 6 })], 1), "compilation-error");
  assert.equal(failureStatus([result({ statusId: 11 })], 1), "runtime-error");
});

test("keeps a normal failed test as wrong answer", () => {
  assert.equal(
    failureStatus([result({ statusId: 4, actual: "2" })], 1),
    "wrong-answer"
  );
});

test("does not accept a problem with no tests", () => {
  assert.equal(failureStatus([], 0), "wrong-answer");
});
