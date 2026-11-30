"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api/errors";
import { useForgotPassword } from "../hooks";
import { forgotPasswordSchema, type ForgotPasswordInput } from "../schemas";

interface ForgotPasswordFormProps {
  initialEmail: string;
  /** Called once the request went through; the answer is the same whether or not the account exists. */
  onCodeSent: (email: string) => void;
}

export function ForgotPasswordForm({ initialEmail, onCodeSent }: ForgotPasswordFormProps) {
  const forgot = useForgotPassword();
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: initialEmail },
  });

  useEffect(() => setFocus("email"), [setFocus]);

  return (
    <>
      <p className="mb-4 text-[13.5px] text-fg-muted">
        Enter the email you signed up with and we&apos;ll send you a 6-digit code to reset your
        password.
      </p>

      <form
        onSubmit={handleSubmit(({ email }) =>
          forgot.mutate(email, { onSuccess: () => onCodeSent(email) }),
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

        {forgot.isError ? (
          <p role="alert" className="mb-2.5 text-xs text-rose">
            {getErrorMessage(forgot.error)}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="auth-submit mt-1 w-full"
          disabled={forgot.isPending}
        >
          {forgot.isPending ? "Sending code…" : "Send reset code"}
        </Button>
      </form>
    </>
  );
}
