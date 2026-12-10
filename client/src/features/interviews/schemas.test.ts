import { describe, expect, it } from "vitest";
import { applyTurn } from "./hooks";
import {
  chatResultSchema,
  interviewDetailSchema,
  interviewSetupSchema,
  interviewSummarySchema,
  toCreateInput,
} from "./schemas";

const raw = {
  _id: "i1",
  type: "technical",
  company: "Razorpay",
  difficulty: "hard",
  status: "in-progress",
  totalMessages: 1,
  createdAt: "2026-10-01T00:00:00Z",
};

describe("interview schemas (backend contract)", () => {
  it("maps _id → id and tolerates a missing feedback/messages", () => {
    const summary = interviewSummarySchema.parse(raw);
    expect(summary.id).toBe("i1");
    expect(summary.feedback ?? null).toBeNull();
    expect(interviewDetailSchema.parse(raw).messages).toEqual([]);
  });

  it("fills feedback defaults so a partial AI report never crashes the UI", () => {
    const detail = interviewDetailSchema.parse({
      ...raw,
      status: "completed",
      feedback: { overallScore: 80, summary: "ok" },
    });
    expect(detail.feedback?.strengths).toEqual([]);
    expect(detail.feedback?.communicationScore).toBe(0);
  });

  it("parses a chat turn that ends the interview", () => {
    const result = chatResultSchema.parse({
      message: "Thanks!",
      isComplete: true,
      feedback: { overallScore: 71 },
    });
    expect(result.isComplete).toBe(true);
    expect(result.feedback?.overallScore).toBe(71);
  });

  it("blank company becomes General, as the server defaults it", () => {
    expect(toCreateInput({ type: "dsa", company: "", difficulty: "easy" })).toEqual({
      type: "dsa",
      company: "General",
      difficulty: "easy",
    });
  });

  it("requires a bounded stack for Technical interviews and forwards it", () => {
    expect(
      interviewSetupSchema.safeParse({
        type: "technical",
        company: "",
        difficulty: "medium",
      }).success,
    ).toBe(false);

    const values = interviewSetupSchema.parse({
      type: "technical",
      company: "",
      difficulty: "medium",
      techStack: "  React, TypeScript, Node.js  ",
    });

    expect(values.techStack).toBe("React, TypeScript, Node.js");
    expect(toCreateInput(values)).toMatchObject({
      type: "technical",
      techStack: "React, TypeScript, Node.js",
    });
    expect(
      interviewSetupSchema.safeParse({
        ...values,
        techStack: "x".repeat(161),
      }).success,
    ).toBe(false);
  });

  it("does not require or send a stack for other interview types", () => {
    const values = interviewSetupSchema.parse({
      type: "dsa",
      company: "",
      difficulty: "easy",
    });

    expect(toCreateInput(values)).toEqual({
      type: "dsa",
      company: "General",
      difficulty: "easy",
    });
  });
});

describe("applyTurn", () => {
  const base = interviewDetailSchema.parse({
    ...raw,
    messages: [{ role: "assistant", content: "Q1" }],
  });
  it("appends both sides of the turn", () => {
    const next = applyTurn(base, {
      user: { role: "user", content: "A1" },
      assistant: { role: "assistant", content: "Q2" },
      result: { isComplete: false },
    });
    expect(next.messages.map((m) => m.content)).toEqual(["Q1", "A1", "Q2"]);
    expect(next.status).toBe("in-progress");
    expect(next.totalMessages).toBe(3);
  });
  it("completes the interview and stores the feedback", () => {
    const feedback = {
      overallScore: 90,
      communicationScore: 1,
      technicalScore: 1,
      problemSolvingScore: 1,
      strengths: [],
      weaknesses: [],
      suggestions: [],
      summary: "",
    };
    const next = applyTurn(base, {
      assistant: { role: "assistant", content: "Done" },
      result: { isComplete: true, feedback },
    });
    expect(next.status).toBe("completed");
    expect(next.feedback?.overallScore).toBe(90);
  });
});
