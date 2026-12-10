import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockInterviewsApi, resetMockInterviews } from "@/mocks/interviews.mock";
import { renderApp } from "@/test/render";
import { ChatRoom } from "./chat-room";
import { InterviewsView } from "./interviews-view";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace: vi.fn() }),
  usePathname: () => "/interviews",
}));

beforeEach(() => {
  localStorage.clear();
  resetMockInterviews();
  push.mockClear();
  Element.prototype.scrollIntoView = vi.fn();
});

describe("<InterviewsView />", () => {
  it("empty state → start dialog → creates the interview and opens it", async () => {
    const user = userEvent.setup();
    renderApp(<InterviewsView />);

    expect(await screen.findByText("No interviews yet")).toBeInTheDocument();
    await user.click(
      screen.getAllByRole("button", { name: /new interview|start your first/i })[0]!,
    );

    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: /Technical/ }));
    await user.type(
      within(dialog).getByLabelText(/Technology stack/i),
      "React, TypeScript, Node.js",
    );
    await user.type(within(dialog).getByLabelText(/Target company/i), "Razorpay");
    await user.click(within(dialog).getByRole("radio", { name: "Hard" }));
    await user.click(within(dialog).getByRole("button", { name: "Start interview" }));

    await waitFor(() =>
      expect(push).toHaveBeenCalledWith(expect.stringMatching(/^\/interviews\/mock-int-1$/)),
    );
    const [created] = await mockInterviewsApi.list();
    expect(created).toMatchObject({
      type: "technical",
      company: "Razorpay",
      difficulty: "hard",
      techStack: "React, TypeScript, Node.js",
    });
    expect((await mockInterviewsApi.get("mock-int-1")).messages[0]?.content).toContain(
      "React, TypeScript, Node.js",
    );
  });

  it("lists existing interviews and filters by status", async () => {
    const user = userEvent.setup();
    const a = await mockInterviewsApi.create({ type: "behavioral" });
    await mockInterviewsApi.create({ type: "dsa" });
    await mockInterviewsApi.abandon(a.interviewId);
    renderApp(<InterviewsView />);

    expect(await screen.findAllByRole("listitem")).toHaveLength(2);
    await user.click(screen.getByRole("radio", { name: "Ended early" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Behavioral")).toBeInTheDocument();
  });
});

describe("<ChatRoom />", () => {
  it("bottom-aligns messages within the available conversation space", async () => {
    const { interviewId } = await mockInterviewsApi.create({ type: "behavioral" });
    const { container } = renderApp(<ChatRoom id={interviewId} />);

    await screen.findByText(/Let's begin/);

    const conversation = container.querySelector('[aria-live="polite"]');
    expect(conversation).toHaveClass("flex", "flex-1", "flex-col", "justify-end");
    expect(conversation?.parentElement).toHaveClass(
      "min-h-[calc(100dvh-16rem)]",
      "shell:min-h-[calc(100dvh-11rem)]",
    );
  });

  it("full interview: answer until the server completes it, then shows the scored report", async () => {
    const user = userEvent.setup();
    const { interviewId } = await mockInterviewsApi.create({ type: "behavioral" });
    renderApp(<ChatRoom id={interviewId} />);

    expect(await screen.findByText(/Let's begin/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();

    for (let turn = 1; turn <= 5; turn++) {
      const box = screen.getByLabelText("Your answer");
      await user.type(
        box,
        `My detailed answer number ${turn}, with enough substance to score well.`,
      );
      await user.click(screen.getByRole("button", { name: "Send" }));
      await waitFor(() =>
        expect(screen.getAllByText(new RegExp(`answer number ${turn}`))).toHaveLength(1),
      );
      if (turn < 5)
        await waitFor(() => expect(screen.getByLabelText("Your answer")).not.toBeDisabled());
    }

    expect(
      await screen.findByLabelText("Interview feedback", undefined, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Overall score: \d+ out of 100/ })).toBeInTheDocument();
    expect(screen.queryByLabelText("Your answer")).not.toBeInTheDocument();
  }, 30_000); // five mock AI round-trips

  it("shows a not-found state for an unknown interview", async () => {
    renderApp(<ChatRoom id="nope" />);
    expect(await screen.findByText("Interview not found")).toBeInTheDocument();
  });

  it("ending early asks for confirmation and locks the interview", async () => {
    const user = userEvent.setup();
    const { interviewId } = await mockInterviewsApi.create({ type: "dsa" });
    renderApp(<ChatRoom id={interviewId} />);

    await user.click(await screen.findByRole("button", { name: "End interview" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "End interview" }));

    expect(await screen.findByText("Ended early")).toBeInTheDocument();
    expect(screen.queryByLabelText("Your answer")).not.toBeInTheDocument();
  });
});
