import { afterEach, describe, expect, it, vi } from "vitest";
import { mockInterviewsApi, mockVoiceChat, resetMockInterviews } from "./interviews.mock";

afterEach(() => {
  vi.useRealTimers();
  resetMockInterviews();
});

describe("mock voice interview", () => {
  it("completes after seven answered questions", async () => {
    vi.useFakeTimers();

    const creation = mockInterviewsApi.create({ type: "behavioral" });
    await vi.advanceTimersByTimeAsync(700);
    const { interviewId } = await creation;

    for (let question = 1; question <= 7; question++) {
      const response = mockVoiceChat(interviewId, `Answer ${question}`);
      await vi.advanceTimersByTimeAsync(900);
      const turn = await response;
      expect(turn.isComplete).toBe(question === 7);
    }

    const interview = mockInterviewsApi.get(interviewId);
    await vi.advanceTimersByTimeAsync(200);
    expect((await interview).status).toBe("completed");
  });
});
