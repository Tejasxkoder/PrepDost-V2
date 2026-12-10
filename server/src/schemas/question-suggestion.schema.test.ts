import assert from "node:assert/strict";
import test from "node:test";
import { questionSuggestionSchema } from "./question-suggestion.schema.js";

test("trims a valid question suggestion", () => {
  assert.deepEqual(
    questionSuggestionSchema.parse({
      company: "  Amazon  ",
      question: "  How would you design a URL shortener?  ",
      context: "  Backend interview  ",
    }),
    {
      company: "Amazon",
      question: "How would you design a URL shortener?",
      context: "Backend interview",
    },
  );
});

test("rejects blank and oversized question suggestions", () => {
  assert.equal(
    questionSuggestionSchema.safeParse({ company: " ", question: "short" }).success,
    false,
  );
  assert.equal(
    questionSuggestionSchema.safeParse({
      company: "Amazon",
      question: "Q".repeat(2001),
    }).success,
    false,
  );
});
