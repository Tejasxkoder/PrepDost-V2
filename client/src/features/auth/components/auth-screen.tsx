"use client";

import { useState } from "react";
import { ROUTES, safeRedirect } from "@/config/routes";
import { AuthCard, type AuthMode, type AuthStep } from "./auth-card";
import { ForgotPasswordForm } from "./forgot-password-form";
import { GoogleSignIn } from "./google-sign-in";
import { LoginForm } from "./login-form";
import { ResetPasswordForm } from "./reset-password-form";
import { SignupForm } from "./signup-form";
import { VerifyEmailForm } from "./verify-email-form";

const TITLE: Record<AuthMode, string> = { login: "Log in", signup: "Sign up" };

type Flow =
  | { kind: "form" }
  | { kind: "verify"; email: string; origin: "signup" | "login" }
  | { kind: "forgot"; email: string }
  | { kind: "reset"; email: string };

interface Notice {
  message: string;
  email: string;
}

/**
 * /login and /signup share this screen. Switching tabs swaps the form without a page load and keeps
 * the address bar in step, so both URLs (and `?next=`) still work as deep links. The email-code and
 * password-reset steps live in the same card, so they need no routes of their own.
 */
export function AuthScreen({
  initialMode,
  next,
  googleClientId,
}: {
  initialMode: AuthMode;
  next?: string;
  /** Web client ID from Google Cloud Console. Without it the "Continue with Google" button is not shown. */
  googleClientId?: string;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [flow, setFlow] = useState<Flow>({ kind: "form" });
  const [notice, setNotice] = useState<Notice | undefined>();
  const redirectTo = safeRedirect(next);

  const showForm = (target: AuthMode, withNotice?: Notice) => {
    setFlow({ kind: "form" });
    setNotice(withNotice);
    setDirection(target === "signup" ? 1 : -1);
    setMode(target);
    const login = next ? `${ROUTES.login}?next=${encodeURIComponent(next)}` : ROUTES.login;
    window.history.replaceState(null, "", target === "signup" ? ROUTES.signup : login);
    document.title = `${TITLE[target]} | PrepDost`;
  };

  const change = (target: AuthMode) => {
    if (target === mode && flow.kind === "form") return;
    showForm(target);
  };

  const step: AuthStep | undefined = (() => {
    switch (flow.kind) {
      case "verify":
        return {
          key: "verify",
          eyebrow: "Check your inbox",
          title: "Verify your email",
          tagline: "One quick step before you start practising.",
          backLabel: flow.origin === "signup" ? "Back to sign up" : "Back to log in",
          onBack: () => showForm(flow.origin),
        };
      case "forgot":
        return {
          key: "forgot",
          eyebrow: "Account recovery",
          title: "Forgot your password?",
          tagline: "We'll email you a code so you can choose a new one.",
          backLabel: "Back to log in",
          onBack: () => showForm("login"),
        };
      case "reset":
        return {
          key: "reset",
          eyebrow: "Account recovery",
          title: "Reset your password",
          tagline: "Enter the code from your email and pick a new password.",
          backLabel: "Back to log in",
          onBack: () => showForm("login"),
        };
      default:
        return undefined;
    }
  })();

  return (
    <AuthCard mode={mode} direction={direction} onModeChange={change} step={step}>
      {flow.kind === "verify" ? (
        <VerifyEmailForm
          email={flow.email}
          origin={flow.origin}
          redirectTo={redirectTo}
          onChangeEmail={() => showForm(flow.origin)}
        />
      ) : flow.kind === "forgot" ? (
        <ForgotPasswordForm
          initialEmail={flow.email}
          onCodeSent={(email) => setFlow({ kind: "reset", email })}
        />
      ) : flow.kind === "reset" ? (
        <ResetPasswordForm
          email={flow.email}
          onChangeEmail={() => setFlow({ kind: "forgot", email: flow.email })}
          onDone={(email) =>
            showForm("login", {
              message: "Password updated. Log in with your new password.",
              email,
            })
          }
        />
      ) : (
        <>
          {googleClientId ? (
            <GoogleSignIn clientId={googleClientId} mode={mode} redirectTo={redirectTo} />
          ) : null}
          {mode === "login" ? (
            <LoginForm
              redirectTo={redirectTo}
              defaultEmail={notice?.email}
              notice={notice?.message}
              onForgotPassword={(email) => setFlow({ kind: "forgot", email })}
              onEmailNotVerified={(email) => setFlow({ kind: "verify", email, origin: "login" })}
            />
          ) : (
            <SignupForm
              onRegistered={(email) => setFlow({ kind: "verify", email, origin: "signup" })}
            />
          )}
        </>
      )}
    </AuthCard>
  );
}
