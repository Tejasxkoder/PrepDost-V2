import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { authKeys } from "@/features/auth/hooks";
import type { User } from "@/features/user/schemas";
import { ConnectedActivity } from "./connected-activity";

const baseUser: User = {
  id: "u_demo",
  name: "Tejas Kumar",
  email: "demo@prepdost.dev",
  avatarUrl: null,
  role: "user",
  githubUsername: null,
  leetcodeUsername: null,
};

function renderWith(user: User) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData(authKeys.session, user);
  return render(
    <QueryClientProvider client={client}>
      <ConnectedActivity />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("pd_mock_session", baseUser.id); // the mock backend's "logged-in" marker
});

describe("<ConnectedActivity /> (mock backend)", () => {
  it("new user: both cards show the + prompt and the feature highlight", () => {
    renderWith(baseUser);

    expect(screen.getByText("Add your GitHub")).toBeInTheDocument();
    expect(screen.getByText(/full year of contributions/i)).toBeInTheDocument();
    expect(screen.getByText("Add your LeetCode")).toBeInTheDocument();
    expect(screen.getByText(/solving streak and problems solved/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Connect GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Connect LeetCode" })).toBeInTheDocument();
    expect(screen.getAllByText("Not connected")).toHaveLength(2);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("connect flow: open dialog → validate → save → card switches to live activity", async () => {
    const user = userEvent.setup();
    renderWith(baseUser);

    await user.click(screen.getByRole("button", { name: "Connect GitHub" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Connect GitHub")).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText("GitHub username"), "not valid!");
    await user.click(within(dialog).getByRole("button", { name: "Connect account" }));
    expect(await within(dialog).findByText("Enter a valid GitHub username")).toBeInTheDocument();

    const input = within(dialog).getByLabelText("GitHub username");
    await user.clear(input);
    await user.type(input, "https://github.com/octocat");
    await user.click(within(dialog).getByRole("button", { name: "Connect account" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(await screen.findByText("@octocat")).toBeInTheDocument();
    expect(
      await screen.findByRole("img", { name: /contributions in the last year/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Add your LeetCode")).toBeInTheDocument();
    expect(screen.queryByText("Add your GitHub")).not.toBeInTheDocument();
  });

  it("linked user: LeetCode card shows streak + solved count from the API", async () => {
    renderWith({ ...baseUser, leetcodeUsername: "tejas_x" });
    // the mock backend reads the linked name from its own store
    localStorage.setItem(
      "pd_mock_users",
      JSON.stringify([{ ...baseUser, password: "x", leetcodeUsername: "tejas_x" }]),
    );

    expect(await screen.findByText("@tejas_x")).toBeInTheDocument();
    expect(await screen.findByText(/problems solved/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /problems solved/i })).toBeInTheDocument();
  });

  it("unknown account: shows a helpful error with a way to fix it", async () => {
    localStorage.setItem(
      "pd_mock_users",
      JSON.stringify([{ ...baseUser, password: "x", githubUsername: "ghost" }]),
    );
    renderWith({ ...baseUser, githubUsername: "ghost" });

    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn.t find “ghost” on GitHub/i);
    expect(screen.getByRole("button", { name: "Change username" })).toBeInTheDocument();
  });
});
