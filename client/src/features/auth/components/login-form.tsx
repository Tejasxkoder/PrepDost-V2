"use client";

import type { Route } from "next";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { env } from "@/config/env";
import { getErrorMessage } from "@/lib/api/errors";
import { MOCK_DEMO_CREDENTIALS } from "@/mocks/auth.mock";
import { AUTH_ERROR_CODE, hasAuthErrorCode } from "../errors";
import { useLogin } from "../hooks";
import { loginSchema, type LoginInput } from "../schemas";
import { PasswordInput } from "./password-input";

interface LoginFormProps {
  redirectTo: Route;
  defaultEmail?: string;
  notice?: string;
  onForgotPassword: (email: string) => void;
  /** The server refused the login because the email was never verified (it already sent a new code). */
  onEmailNotVerified: (email: string) => void;
}

export function LoginForm({
  redirectTo,
  defaultEmail = "",
  notice,
  onForgotPassword,
  onEmailNotVerified,
}: LoginFormProps) {
  const login = useLogin(redirectTo);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: defaultEmail, password: "" },
  });

  // an unverified email moves the card to the code step instead of showing an error
  const showError =
    login.isError && !hasAuthErrorCode(login.error, AUTH_ERROR_CODE.emailNotVerified);

  return (
    <>
      {notice ? (
        <p
          role="status"
          className="mb-4 rounded-sm border border-accent/30 bg-accent/10 p-2.5 text-xs text-accent"
        >
          {notice}
        </p>
      ) : null}

      <form
        onSubmit={handleSubmit((values) =>
          login.mutate(values, {
            onError: (error) => {
              if (hasAuthErrorCode(error, AUTH_ERROR_CODE.emailNotVerified))
                onEmailNotVerified(values.email);
            },
          }),
        )}
        noValidate
      >
        <Field label="Email Address" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            icon={<Mail />}
            invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="password"
          error={errors.password?.message}
          aside={
            <button
              type="button"
              onClick={() => onForgotPassword((getValues("email") ?? "").trim())}
              className="text-[11.5px] font-medium text-accent hover:underline"
            >
              Forgot password?
            </button>
          }
        >
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            invalid={!!errors.password}
            {...register("password")}
          />
        </Field>

        {showError ? (
          <p role="alert" className="mb-2.5 text-xs text-rose">
            {getErrorMessage(login.error)}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="auth-submit mt-1 w-full"
          disabled={login.isPending}
        >
          {login.isPending ? "Logging in…" : "Log In"}
        </Button>
      </form>

      {env.NEXT_PUBLIC_USE_MOCKS ? (
        <p className="mt-4 rounded-sm border border-border-soft bg-surface-strong p-2.5 text-center font-mono text-[11px] text-fg-muted">
          demo: {MOCK_DEMO_CREDENTIALS.email} / {MOCK_DEMO_CREDENTIALS.password}
        </p>
      ) : null}
    </>
  );
}
