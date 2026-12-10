import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockInterviewsApi, resetMockInterviews } from "@/mocks/interviews.mock";
import { renderApp } from "@/test/render";
import { VoiceSession } from "./voice-session";

vi.mock("./prepdost-voice-orb", () => ({
  VoiceOrb: () => <div role="img" aria-label="Waiting for you" />,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/voice/mock-int-1",
}));

beforeEach(() => {
  localStorage.clear();
  resetMockInterviews();
});

async function openSession() {
  const { interviewId } = await mockInterviewsApi.create({
    type: "technical",
    company: "Razorpay",
  });
  renderApp(<VoiceSession id={interviewId} />);
  await screen.findByRole("heading", { name: "Voice Interview" });
  return interviewId;
}

describe("<VoiceSession />", () => {
  it("is a voice agent: avatar, status, mic and a collapsed transcript, with no typing fallback", async () => {
    await openSession();

    expect(screen.getByRole("img", { name: /waiting for you/i })).toBeInTheDocument();
    expect(screen.getByText(/Alice — AI Interviewer/)).toBeInTheDocument();
    expect(screen.queryByText(/American|British|Australian/)).not.toBeInTheDocument();
    expect(
      screen.getByText(/Explain the difference between a process and a thread/),
    ).toBeInTheDocument();
    expect(screen.getByText("Question 1 / 7")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /start recording your answer/i }),
    ).toBeInTheDocument();

    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByText(/type instead/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Transcript" })).not.toBeInTheDocument();
  });

  it("shows and hides the transcript", async () => {
    const user = userEvent.setup();
    await openSession();

    await user.click(screen.getByRole("button", { name: "Show Transcript" }));
    const transcript = screen.getByRole("region", { name: "Transcript" });
    expect(within(transcript).getByText("AI")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Hide Transcript" }));
    expect(screen.queryByRole("region", { name: "Transcript" })).not.toBeInTheDocument();
  });

  it("tells you when the microphone can't be used instead of offering a typed answer", async () => {
    const user = userEvent.setup();
    await openSession();

    await user.click(screen.getByRole("button", { name: /start recording your answer/i }));
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/isn’t supported in this browser/i);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("mutes and unmutes the interviewer", async () => {
    const user = userEvent.setup();
    await openSession();

    await user.click(screen.getByRole("button", { name: "Mute" }));
    expect(screen.getByRole("button", { name: "Unmute" })).toHaveAttribute("aria-pressed", "true");
  });

  it("keeps the selected interviewer fixed after the voice interview starts", async () => {
    await openSession();

    expect(screen.getByText(/Alice — AI Interviewer/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Alice — AI Interviewer/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Change" })).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("ends the interview after confirmation", async () => {
    const user = userEvent.setup();
    const id = await openSession();

    await user.click(screen.getByRole("button", { name: "End Interview" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "End interview" }));

    await waitFor(async () => expect((await mockInterviewsApi.get(id)).status).toBe("abandoned"));
    expect(await screen.findAllByText("Interview ended")).not.toHaveLength(0);
    expect(screen.queryByRole("button", { name: "End Interview" })).not.toBeInTheDocument();
  });
});
