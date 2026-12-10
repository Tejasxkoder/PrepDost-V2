import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ACCENT_STORAGE_KEY } from "@/lib/accent";
import { LandingPage } from "./landing-page";

/** jsdom has no matchMedia. Report "reduce motion" so the demos swap instantly (no timers to wait on). */
function stubMatchMedia() {
  vi.stubGlobal(
    "matchMedia",
    (query: string): MediaQueryList =>
      ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  );
}

function renderLanding() {
  return render(
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="prepdost-mode"
    >
      <LandingPage />
    </ThemeProvider>,
  );
}

beforeEach(() => {
  stubMatchMedia();
  localStorage.clear();
  document.documentElement.className = "";
  delete document.documentElement.dataset.accent;
});

describe("landing page: structure", () => {
  it("shows the headline, the primary calls to action and every section the nav links to", () => {
    renderLanding();

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /mock interviews that talk back\./i,
    );
    expect(screen.getAllByRole("link", { name: /get started/i })[0]).toHaveAttribute(
      "href",
      "/signup",
    );
    expect(screen.getByRole("link", { name: "Create your account" })).toHaveAttribute(
      "href",
      "/signup",
    );

    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const link of within(nav).getAllByRole("link")) {
      const id = link.getAttribute("href")!.slice(1);
      expect(document.getElementById(id), `section #${id}`).toBeInTheDocument();
    }
  });

  it("links Log in to the login page", () => {
    renderLanding();
    for (const link of screen.getAllByRole("link", { name: "Log in" })) {
      expect(link).toHaveAttribute("href", "/login");
    }
  });

  it("does not claim a specific number of tests", () => {
    renderLanding();
    const card = screen.getByRole("heading", { name: "Tested and deployable" }).closest("article");
    expect(card).toHaveTextContent(/client and server test suites/i);
    expect(card?.textContent).not.toMatch(/\d/);
  });

  it("lights up the tagline words (reduced motion) and highlights the last line", () => {
    renderLanding();
    const word = screen.getByText("Conversations");
    expect(word).toHaveClass("word", "hl", "on");
  });
});

describe("landing page: header", () => {
  it("opens and closes the mobile menu with the button and Escape", async () => {
    const user = userEvent.setup();
    renderLanding();

    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.body).toHaveClass("pd-menu-open");

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(document.body).not.toHaveClass("pd-menu-open");
  });
});

describe("landing page: feature demos", () => {
  it("switches the sample solution between languages", async () => {
    const user = userEvent.setup();
    renderLanding();

    const code = screen.getByRole("group", { name: "Sample solution" });
    expect(code).toHaveTextContent("function twoSum(nums, target) {");

    await user.click(screen.getByRole("button", { name: "PY" }));
    expect(screen.getByRole("button", { name: "PY" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "JS" })).toHaveAttribute("aria-pressed", "false");
    expect(code).toHaveTextContent("def two_sum(nums, target):");
    expect(code).not.toHaveTextContent("function twoSum");

    await user.click(screen.getByRole("button", { name: "C++" }));
    expect(code).toHaveTextContent("unordered_map<int, int> seen;");
  });

  it("runs the sample tests and reports the result", async () => {
    const user = userEvent.setup();
    renderLanding();

    expect(screen.getByText("2 sample tests · ready")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /run tests/i }));
    await waitFor(() => expect(screen.getByText(/2\/2 sample tests passed/)).toBeInTheDocument());
    expect(screen.getByRole("button", { name: /run tests/i })).not.toHaveAttribute("aria-busy");
  });

  it("shows each company's problems when its tab is picked", async () => {
    const user = userEvent.setup();
    renderLanding();

    expect(screen.getByText("Container With Most Water")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Amazon" }));
    expect(screen.getByRole("button", { name: "Amazon" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("LRU Cache")).toBeInTheDocument();
    expect(screen.queryByText("Container With Most Water")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Meta" }));
    expect(screen.getByText("Serialize and Deserialize Binary Tree")).toBeInTheDocument();
    expect(screen.getByText("3 problems · updated weekly")).toBeInTheDocument();
  });

  it("replays the sample chat", async () => {
    const user = userEvent.setup();
    renderLanding();

    // with reduced motion Replay is a no-op: the conversation must stay intact
    await user.click(screen.getByRole("button", { name: "Replay sample session" }));
    expect(
      screen.getByText("Tell me about a time you tracked down a bug in production."),
    ).toBeInTheDocument();
  });
});

describe("landing page: voice demo", () => {
  it("changes the avatar state, caption and hint when a state is picked", async () => {
    const user = userEvent.setup();
    const { container } = renderLanding();
    const card = within(container.querySelector<HTMLElement>(".voice-card")!);

    expect(card.getByText("The interviewer is speaking")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Thinking" }));
    expect(screen.getByRole("button", { name: "Thinking" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(card.getByText("Thinking about the next question")).toBeInTheDocument();
    expect(container.querySelector(".voice-stage")).toHaveAttribute("data-state", "thinking");
    expect(container.querySelector(".bot-voice")).toHaveAttribute("data-state", "thinking");
    await waitFor(() =>
      expect(screen.getByText(/amber while the AI reads your answer/i)).toBeInTheDocument(),
    );

    await user.click(screen.getByRole("button", { name: "Listening" }));
    expect(card.getByText("Listening to you")).toBeInTheDocument();
    expect(container.querySelector(".voice-card .wave")).toHaveClass("live");
  });

  it("shows and hides the transcript", async () => {
    const user = userEvent.setup();
    const { container } = renderLanding();

    const toggle = screen.getByRole("button", { name: "Show transcript" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#transcript")).toHaveAttribute("aria-hidden", "true");

    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Hide transcript" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(container.querySelector("#transcript")).toHaveClass("open");
    expect(screen.getByText(/What happens if Redis goes down\?/)).toBeInTheDocument();
  });
});

describe("landing page: FAQ", () => {
  it("opens answers independently of each other", async () => {
    const user = userEvent.setup();
    renderLanding();

    const first = screen.getByRole("button", { name: "What can I practise?" });
    const second = screen.getByRole("button", { name: "Which companies are covered?" });
    expect(first).toHaveAttribute("aria-expanded", "false");

    await user.click(first);
    await user.click(second);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Which companies are covered?" })).toHaveTextContent(
      /Google, Amazon, Meta and Microsoft/,
    );

    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps closed answers out of reach of assistive tech and the tab order (inert)", async () => {
    const user = userEvent.setup();
    renderLanding();

    const button = screen.getByRole("button", { name: "What can I practise?" });
    const answer = document.getElementById(button.getAttribute("aria-controls")!)!;
    expect(answer).toHaveAttribute("inert");

    await user.click(button);
    expect(answer).not.toHaveAttribute("inert");
  });
});

describe("landing page: make it yours", () => {
  it("applies and remembers the chosen accent colour", async () => {
    const user = userEvent.setup();
    renderLanding();

    expect(screen.getByRole("button", { name: "Emerald" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Violet" }));
    expect(document.documentElement.dataset.accent).toBe("violet");
    expect(localStorage.getItem(ACCENT_STORAGE_KEY)).toBe("violet");
    expect(screen.getByRole("button", { name: "Violet" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Emerald" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("switches the whole page between dark and light", async () => {
    const user = userEvent.setup();
    renderLanding();

    const group = screen.getByRole("group", { name: "Theme" });
    expect(within(group).getByRole("button", { name: "Dark" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(within(group).getByRole("button", { name: "Light" }));
    await waitFor(() => expect(document.documentElement).toHaveClass("light"));
    expect(within(group).getByRole("button", { name: "Light" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    // the header sun/moon button follows the same theme
    await user.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    await waitFor(() => expect(document.documentElement).toHaveClass("dark"));
  });
});
