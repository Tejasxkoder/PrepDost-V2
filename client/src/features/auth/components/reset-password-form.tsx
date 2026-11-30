"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { ApiError } from "@/lib/api/errors";
import { getOtpErrorMessage } from "../errors";
import { useForgotPassword, useResetPassword } from "../hooks";
import { resetPasswordSchema, type ResetPasswordInput } from "../schemas";
import { DemoCodeHint } from "./demo-code-hint";
import { OtpInput } from "./otp-input";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";
import { ResendCode } from "./resend-code";

interface ResetPasswordFormProps {
  email: string;
  onDone: (email: string) => void;
  onChangeEmail: () => void;
}

export function ResetPasswordForm({ email, onDone, onChangeEmail }: ResetPasswordFormProps) {
  const reset = useResetPassword();
  const resend = useForgotPassword();
  const {
    control,
    register,
    handleSubmit,
    setFocus,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { code: "", newPassword: "" },
  });

  const newPassword = useWatch({ control, name: "newPassword" }) ?? "";

  useEffect(() => setFocus("code"), [setFocus]);

  const fieldErrors = reset.error instanceof ApiError ? reset.error.fieldErrors : undefined;
  const hasMappedFieldError =
    !!fieldErrors && ("code" in fieldErrors || "newPassword" in fieldErrors);

  return (
    <>
      <p className="mb-4 text-[13.5px] text-fg-muted">
        {`If an account exists for ${email}, we sent a 6-digit code.`}
      </p>

      <form
        onSubmit={handleSubmit(({ code, newPassword: password }) =>
          reset.mutate(
            { email, code, newPassword: password },
            {
              onSuccess: () => onDone(email),
              onError: (error) => {
                if (error instanceof ApiError && error.fieldErrors) {
                  for (const [field, message] of Object.entries(error.fieldErrors)) {
                    if (field === "code" || field === "newPassword") setError(field, { message });
                  }
                }
                setFocus("code", { shouldSelect: true });
              },
            },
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

        <Field label="New Password" htmlFor="new-password" error={errors.newPassword?.message}>
          <PasswordInput
            id="new-password"
            autoComplete="new-password"
            placeholder="Choose a new password"
            invalid={!!errors.newPassword}
            {...register("newPassword")}
          />
        </Field>

        <PasswordStrength value={newPassword} />

        {reset.isError && !hasMappedFieldError ? (
          <p role="alert" className="mb-2.5 text-xs text-rose">
            {getOtpErrorMessage(reset.error)}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="auth-submit mt-1 w-full"
          disabled={reset.isPending || reset.isSuccess}
        >
          {reset.isPending || reset.isSuccess ? "Updating password…" : "Reset password"}
        </Button>
      </form>

      <ResendCode
        email={email}
        mutation={resend}
        sentMessage={`If an account exists for ${email}, we sent a new code.`}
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
