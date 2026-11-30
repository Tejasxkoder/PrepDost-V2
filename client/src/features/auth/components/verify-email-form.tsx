"use client";

import type { Route } from "next";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { getOtpErrorMessage } from "../errors";
import { useResendVerification, useVerifyEmail } from "../hooks";
import { verifyEmailSchema, type VerifyEmailInput } from "../schemas";
import { DemoCodeHint } from "./demo-code-hint";
import { OtpInput } from "./otp-input";
import { ResendCode } from "./resend-code";

interface VerifyEmailFormProps {
  email: string;
  /** Where the user came from: a fresh signup, or a login that was refused as unverified. */
  origin: "signup" | "login";
  redirectTo: Route;
  onChangeEmail: () => void;
}

export function VerifyEmailForm({
  email,
  origin,
  redirectTo,
  onChangeEmail,
}: VerifyEmailFormProps) {
  const verify = useVerifyEmail(redirectTo);
  const resend = useResendVerification();
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<VerifyEmailInput>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { code: "" },
  });

  useEffect(() => setFocus("code"), [setFocus]);

  const busy = verify.isPending || verify.isSuccess;

  return (
    <>
      <p
        role={origin === "login" ? "status" : undefined}
        className="mb-4 text-[13.5px] text-fg-muted"
      >
        {origin === "login"
          ? `Your email isn't verified yet. We sent a new code to ${email}.`
          : `We sent a 6-digit code to ${email}.`}
      </p>

      <form
        onSubmit={handleSubmit(({ code }) =>
          verify.mutate(
            { email, code },
            { onError: () => setFocus("code", { shouldSelect: true }) },
          ),
        )}
        noValidate
      >
        <Field label="Verification code" htmlFor="otp-code" error={errors.code?.message}>
          <Controller
            name="code"
            control={control}
            render={({ field }) => (
              <OtpInput
                id="otp-code"
                name={field.name}
                ref={field.ref}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                invalid={!!errors.code}
              />
            )}
          />
        </Field>

        {verify.isError ? (
          <p role="alert" className="mb-2.5 text-xs text-rose">
            {getOtpErrorMessage(verify.error)}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="auth-submit mt-1 w-full"
          disabled={busy}
        >
          {busy ? "Verifying…" : "Verify email"}
        </Button>
      </form>

      <ResendCode
        email={email}
        mutation={resend}
        sentMessage={`We sent a new code to ${email}.`}
        aside={
          <button
            type="button"
            onClick={onChangeEmail}
            className="font-medium text-accent hover:underline"
          >
            Use a different email
          </button>
        }
      />

      <DemoCodeHint />
    </>
  );
}
