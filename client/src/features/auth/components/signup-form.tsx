"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { useRegister } from "../hooks";
import { signupSchema, type SignupInput } from "../schemas";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";

interface SignupFormProps {
  /** The account exists but is unverified; the screen moves on to the email-code step. */
  onRegistered: (email: string) => void;
}

export function SignupForm({ onRegistered }: SignupFormProps) {
  const signup = useRegister();
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { terms: false },
  });

  const password = useWatch({ control, name: "password" }) ?? "";

  return (
    <>
      <form
        onSubmit={handleSubmit(({ terms: _terms, ...values }) =>
          signup.mutate(values, {
            onSuccess: (result) => onRegistered(result.email),
            onError: (error) => {
              if (!(error instanceof ApiError) || !error.fieldErrors) return;
              for (const [field, message] of Object.entries(error.fieldErrors)) {
                if (field === "name" || field === "email" || field === "password")
                  setError(field, { message });
              }
            },
          }),
        )}
        noValidate
      >
        <Field label="Full Name" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Arjun Mehta"
            icon={<User />}
            invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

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

        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="Create a password"
            invalid={!!errors.password}
            {...register("password")}
          />
        </Field>

        <PasswordStrength value={password} />

        <label className="mb-1.5 flex cursor-pointer items-start gap-2 text-xs text-fg-muted">
          <input type="checkbox" className="mt-0.5 accent-[var(--accent)]" {...register("terms")} />
          <span>
            I agree to PrepDost&apos;s <span className="text-accent">Terms of Service</span> and{" "}
            <span className="text-accent">Privacy Policy</span>
          </span>
        </label>
        {errors.terms ? (
          <p role="alert" className="mb-2 text-[11.5px] text-rose">
            {errors.terms.message}
          </p>
        ) : null}

        {signup.isError ? (
          <p role="alert" className="mb-2.5 text-xs text-rose">
            {getErrorMessage(signup.error)}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="auth-submit mt-1 w-full"
          disabled={signup.isPending}
        >
          {signup.isPending ? "Creating account…" : "Create Account"}
        </Button>
      </form>
    </>
  );
}
