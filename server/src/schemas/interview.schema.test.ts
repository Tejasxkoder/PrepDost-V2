import assert from "node:assert/strict";
import test from "node:test";
import { createInterviewSchema } from "./interview.schema.js";

test("requires and trims a technology stack for Technical interviews", () => {
  assert.equal(
    createInterviewSchema.safeParse({ type: "technical" }).success,
    false,
  );
  assert.deepEqual(
    createInterviewSchema.parse({
      type: "technical",
      techStack: "  React, TypeScript, Node.js  ",
    }),
    {
      type: "technical",
      company: "General",
      difficulty: "medium",
      techStack: "React, TypeScript, Node.js",
    },
  );
});

test("rejects blank and oversized technology stacks", () => {
  assert.equal(
    createInterviewSchema.safeParse({
      type: "technical",
      techStack: "   ",
    }).success,
    false,
  );
  assert.equal(
    createInterviewSchema.safeParse({
      type: "technical",
      techStack: "x".repeat(161),
    }).success,
    false,
  );
});

test("does not require a technology stack for other interview types", () => {
  assert.equal(
    createInterviewSchema.safeParse({ type: "dsa" }).success,
    true,
  );
});
