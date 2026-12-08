import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/errors";
import { mockAuthApi } from "@/mocks/auth.mock";
import { renderApp } from "@/test/render";
import { AuthScreen } from "./auth-screen";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace }),
  usePathname: () => "/login",
}));

beforeEach(() => {
  localStorage.clear();
  replace.mockClear();
  window.history.replaceState(null, "", "/login");
});

describe("<AuthScreen />", () => {
  it("one card, one switch: toggles between Sign in and Sign up and keeps the URL in step", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" next="/dsa" />);

    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Sign in" })).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByLabelText("Full Name")).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Sign up" }));
    expect(screen.getByRole("heading", { name: "Create your account" })).toBeInTheDocument();
    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/signup");

    await user.click(screen.getByRole("tab", { name: "Sign in" }));
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    expect(window.location.pathname + window.location.search).toBe("/login?next=%2Fdsa");
  });

  it("switches with the arrow keys", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);

    screen.getByRole("tab", { name: "Sign in" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Sign up" })).toHaveAttribute("aria-selected", "true");
  });

  it("logs in with the demo account and goes to the requested page", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" next="/dsa" />);

    await user.type(screen.getByLabelText("Email Address"), "demo@prepdost.dev");
    await user.type(screen.getByLabelText("Password"), "Demo@1234");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    await waitFor(() => expect(replace).toHaveBeenCalledWith("/dsa"));
  });
});

describe("<AuthScreen /> email code and password reset", () => {
  const unverified = {
    id: "u_new",
    name: "Asha Rao",
    email: "asha@example.com",
    password: "Secret123",
    emailVerified: false,
    avatarUrl: null,
    role: "user",
    githubUsername: null,
    leetcodeUsername: null,
  };

  it("sign up creates no session: it asks for the emailed code, then signs in", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="signup" />);

    await user.type(screen.getByLabelText("Full Name"), "Asha Rao");
    await user.type(screen.getByLabelText("Email Address"), "asha@example.com");
    await user.type(screen.getByLabelText("Password"), "Secret123");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(await screen.findByRole("heading", { name: "Verify your email" })).toBeInTheDocument();
    expect(screen.getByText(/We sent a 6-digit code to asha@example\.com/)).toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText("Verification code"), "123456");
    await user.click(screen.getByRole("button", { name: "Verify email" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/dashboard"));
  });

  it("shows the server's message for a wrong code and locks after five tries", async () => {
    localStorage.setItem("pd_mock_users", JSON.stringify([unverified]));
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);

    await user.type(screen.getByLabelText("Email Address"), unverified.email);
    await user.type(screen.getByLabelText("Password"), unverified.password);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByRole("heading", { name: "Verify your email" })).toBeInTheDocument();
    expect(screen.getByText(/isn't verified yet/)).toBeInTheDocument();

    const code = screen.getByLabelText("Verification code");
    for (let attempt = 1; attempt <= 4; attempt++) {
      await user.clear(code);
      await user.type(code, "000000");
      await user.click(screen.getByRole("button", { name: "Verify email" }));
      expect(await screen.findByRole("alert")).toHaveTextContent("Invalid or expired code");
    }
    await user.clear(code);
    await user.type(code, "000000");
    await user.click(screen.getByRole("button", { name: "Verify email" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Too many wrong attempts"),
    );
    expect(replace).not.toHaveBeenCalled();
  });

  it("keeps digits only in the code field, even when a spaced code is pasted", async () => {
    localStorage.setItem("pd_mock_users", JSON.stringify([unverified]));
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);
    await user.type(screen.getByLabelText("Email Address"), unverified.email);
    await user.type(screen.getByLabelText("Password"), unverified.password);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    const code = await screen.findByLabelText("Verification code");
    await user.type(code, "12ab34");
    expect(code).toHaveValue("1234");
    await user.clear(code);
    await user.click(code);
    await user.paste("123 456");
    expect(code).toHaveValue("123456");
  });

  it("counts down before a new code can be requested", async () => {
    localStorage.setItem("pd_mock_users", JSON.stringify([unverified]));
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);
    await user.type(screen.getByLabelText("Email Address"), unverified.email);
    await user.type(screen.getByLabelText("Password"), unverified.password);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    const resend = await screen.findByRole("button", { name: /Resend in \d+s/ });
    expect(resend).toBeDisabled();
  });

  it("resets a forgotten password and returns to log in with a confirmation", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);

    await user.type(screen.getByLabelText("Email Address"), "demo@prepdost.dev");
    await user.click(screen.getByRole("button", { name: "Forgot password?" }));

    expect(
      await screen.findByRole("heading", { name: "Forgot your password?" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email Address")).toHaveValue("demo@prepdost.dev");
    await user.click(screen.getByRole("button", { name: "Send reset code" }));

    expect(await screen.findByRole("heading", { name: "Reset your password" })).toBeInTheDocument();
    await user.type(screen.getByLabelText("Verification code"), "123456");
    await user.type(screen.getByLabelText("New Password"), "Brand9New");
    await user.click(screen.getByRole("button", { name: "Reset password" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Password updated. Log in with your new password.",
    );
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByLabelText("Email Address")).toHaveValue("demo@prepdost.dev");

    await user.type(screen.getByLabelText("Password"), "Brand9New");
    await user.click(screen.getByRole("button", { name: "Log In" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/dashboard"));
  });

  it("rejects a weak new password before asking the server", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);
    await user.click(screen.getByRole("button", { name: "Forgot password?" }));
    await user.type(screen.getByLabelText("Email Address"), "demo@prepdost.dev");
    await user.click(screen.getByRole("button", { name: "Send reset code" }));

    await user.type(await screen.findByLabelText("Verification code"), "123456");
    await user.type(screen.getByLabelText("New Password"), "weak");
    await user.click(screen.getByRole("button", { name: "Reset password" }));

    expect(await screen.findByText("Use at least 8 characters")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Reset your password" })).toBeInTheDocument();
  });

  it("Back returns to the form the step came from", async () => {
    const user = userEvent.setup();
    renderApp(<AuthScreen initialMode="login" />);
    await user.click(screen.getByRole("button", { name: "Forgot password?" }));
    await user.click(await screen.findByRole("button", { name: "Back to log in" }));
    expect(await screen.findByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Sign in" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("<AuthScreen /> Continue with Google", () => {
  /** Stands in for Google Identity Services: remembers the callback so a test can "click" the button. */
  function stubGoogle() {
    let callback: ((response: { credential?: string }) => void) | undefined;
    const renderButton = vi.fn();
    window.google = {
      accounts: {
        id: {
          initialize: (config) => {
            callback = config.callback;
          },
          renderButton,
        },
      },
    };
    return { renderButton, pick: (credential: string) => callback?.({ credential }) };
  }

  /** An unsigned token with the claims the mock reads; the real server verifies the signature. */
  const fakeCredential = (claims: Record<string, string>) =>
    `h.${btoa(JSON.stringify(claims)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}.s`;

  afterEach(() => {
    delete window.google;
  });

  it("shows no Google button or divider without a client id", () => {
    renderApp(<AuthScreen initialMode="login" />);
    expect(screen.queryByText(/or continue with email/i)).not.toBeInTheDocument();
  });

  it("renders Google's button for the current tab and signs in with the credential it returns", async () => {
    const user = userEvent.setup();
    const google = stubGoogle();
    renderApp(
      <AuthScreen
        initialMode="login"
        next="/dsa"
        googleClientId="abc.apps.googleusercontent.com"
      />,
    );

    await waitFor(() =>
      expect(google.renderButton).toHaveBeenLastCalledWith(
        expect.any(HTMLElement),
        expect.objectContaining({ text: "signin_with" }),
      ),
    );
    expect(screen.getByText(/or continue with email/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Email Address")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Sign up" }));
    await waitFor(() =>
      expect(google.renderButton).toHaveBeenLastCalledWith(
        expect.any(HTMLElement),
        expect.objectContaining({ text: "signup_with" }),
      ),
    );

    await user.click(screen.getByRole("tab", { name: "Sign in" }));
    await waitFor(() =>
      expect(google.renderButton).toHaveBeenLastCalledWith(
        expect.any(HTMLElement),
        expect.objectContaining({ text: "signin_with" }),
      ),
    );

    google.pick(fakeCredential({ email: "Priya@Gmail.com", name: "Priya Sharma" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/dsa"));

    const saved = JSON.parse(localStorage.getItem("pd_mock_users") ?? "[]") as {
      email: string;
      name: string;
      emailVerified?: boolean;
    }[];
    expect(saved.find((u) => u.email === "priya@gmail.com")).toEqual(
      expect.objectContaining({ name: "Priya Sharma", emailVerified: true }),
    );
  });

  it("shows the server's message when Google sign-in fails", async () => {
    const google = stubGoogle();
    const failing = vi
      .spyOn(mockAuthApi, "google")
      .mockRejectedValue(new ApiError("Google sign-in failed. Please try again.", 401));
    renderApp(<AuthScreen initialMode="login" googleClientId="abc.apps.googleusercontent.com" />);

    await waitFor(() => expect(google.renderButton).toHaveBeenCalled());
    google.pick(fakeCredential({ email: "x@y.com" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Google sign-in failed. Please try again.",
    );
    expect(replace).not.toHaveBeenCalled();
    failing.mockRestore();
  });

  it("falls back to the email form when Google's script can't load", async () => {
    // no stub: jsdom never loads the remote script, so tell the loader it failed
    const append = vi.spyOn(document.head, "appendChild").mockImplementation((node) => {
      queueMicrotask(() => (node as HTMLScriptElement).onerror?.(new Event("error")));
      return node;
    });
    renderApp(<AuthScreen initialMode="login" googleClientId="abc.apps.googleusercontent.com" />);

    expect(await screen.findByText(/Google sign-in couldn.t load/)).toBeInTheDocument();
    expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
    append.mockRestore();
  });

  it("verifies an unverified sign-up for the same address and drops its password", async () => {
    localStorage.setItem(
      "pd_mock_users",
      JSON.stringify([
        {
          id: "u_squat",
          name: "Someone Else",
          email: "owner@gmail.com",
          password: "Attacker1",
          emailVerified: false,
          avatarUrl: null,
          role: "user",
          githubUsername: null,
          leetcodeUsername: null,
        },
      ]),
    );

    const session = await mockAuthApi.google(fakeCredential({ email: "owner@gmail.com" }));
    expect(session.user.id).toBe("u_squat");
    await expect(
      mockAuthApi.login({ email: "owner@gmail.com", password: "Attacker1" }),
    ).rejects.toThrow("Invalid email or password");
  });
});
