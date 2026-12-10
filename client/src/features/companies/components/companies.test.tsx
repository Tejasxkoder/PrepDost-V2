import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderApp } from "@/test/render";
import { CompaniesView } from "./companies-view";

const postSuggestion = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({
  apiClient: { post: postSuggestion },
}));

beforeEach(() => {
  postSuggestion.mockReset().mockResolvedValue({ received: true });
});

describe("<CompaniesView />", () => {
  it("opens a question contribution form from Company Prep", async () => {
    const user = userEvent.setup();
    renderApp(<CompaniesView />);

    await user.click(await screen.findByRole("button", { name: /suggest a question/i }));

    const dialog = await screen.findByRole("dialog");
    expect(screen.getByLabelText("Company")).toBeInTheDocument();
    expect(screen.getByLabelText("Interview question")).toBeInTheDocument();
    expect(dialog).toHaveTextContent(/sent to the PrepDost team/i);
  });

  it("sends a question suggestion and confirms delivery", async () => {
    const user = userEvent.setup();
    renderApp(<CompaniesView />);

    await user.click(await screen.findByRole("button", { name: /suggest a question/i }));
    await user.type(screen.getByLabelText("Company"), "Amazon");
    await user.type(
      screen.getByLabelText("Interview question"),
      "How would you design a URL shortener?",
    );
    await user.type(screen.getByLabelText(/Additional context/i), "Backend phone screen");
    await user.click(screen.getByRole("button", { name: "Send suggestion" }));

    expect(await screen.findByRole("status")).toHaveTextContent(/suggestion was sent/i);
    expect(postSuggestion).toHaveBeenCalledWith(
      "/question-suggestions",
      {
        company: "Amazon",
        question: "How would you design a URL shortener?",
        context: "Backend phone screen",
      },
      expect.any(Object),
    );
  });
});
