"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useLogout, useSession } from "@/features/auth/hooks";
import { ACCENTS, setAccent, useAccent } from "@/lib/accent";
import { useChangePassword, useDeleteAccount, useUpdateProfile } from "@/features/user/hooks";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import {
  passwordFormSchema,
  profileFormSchema,
  type PasswordFormValues,
  type ProfileFormValues,
} from "../schemas";

function Section({
  title,
  description,
  children,
  tone,
}: {
  title: string;
  description: string;
  children: ReactNode;
  tone?: "danger";
}) {
  return (
    <section
      className={cn(
        "rounded-lg border bg-surface p-6",
        tone === "danger" ? "border-rose/30" : "border-border-soft",
      )}
    >
      <h2 className={cn("text-[16px] font-semibold", tone === "danger" && "text-rose")}>{title}</h2>
      <p className="mt-1 mb-5 text-[13px] text-fg-muted">{description}</p>
      {children}
    </section>
  );
}

function ProfileForm() {
  const { data: user } = useSession();
  const update = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { name: user?.name ?? "" },
  });

  useEffect(() => {
    if (user) reset({ name: user.name });
  }, [user, reset]);

  const onSubmit = (values: ProfileFormValues) =>
    update.mutate(
      { name: values.name },
      {
        onSuccess: () => toast.success("Profile updated"),
        onError: (error) =>
          setError("name", {
            message:
              (error instanceof ApiError && error.fieldErrors?.name) || getErrorMessage(error),
          }),
      },
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-md">
      <Field label="Full name" htmlFor="settings-name" error={errors.name?.message}>
        <Input
          id="settings-name"
          autoComplete="name"
          invalid={!!errors.name}
          {...register("name")}
        />
      </Field>
      <Field label="Email" htmlFor="settings-email">
        <Input
          id="settings-email"
          value={user?.email ?? ""}
          readOnly
          disabled
          aria-describedby="email-note"
        />
      </Field>
      <p id="email-note" className="mb-4 text-xs text-fg-subtle">
        Your email is your sign-in and can’t be changed here.
      </p>
      <Button type="submit" variant="primary" disabled={!isDirty || update.isPending}>
        {update.isPending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}

function PasswordForm() {
  const change = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onSubmit = ({ currentPassword, newPassword }: PasswordFormValues) =>
    change.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          toast.success("Password changed");
          reset();
        },
        onError: (error) => {
          const message = getErrorMessage(error);
          // the server reports a wrong current password as a plain message
          setError(/current password/i.test(message) ? "currentPassword" : "newPassword", {
            message,
          });
        },
      },
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-md">
      <Field
        label="Current password"
        htmlFor="current-password"
        error={errors.currentPassword?.message}
      >
        <Input
          id="current-password"
          type="password"
          autoComplete="current-password"
          invalid={!!errors.currentPassword}
          {...register("currentPassword")}
        />
      </Field>
      <Field label="New password" htmlFor="new-password" error={errors.newPassword?.message}>
        <Input
          id="new-password"
          type="password"
          autoComplete="new-password"
          invalid={!!errors.newPassword}
          {...register("newPassword")}
        />
      </Field>
      <Field
        label="Confirm new password"
        htmlFor="confirm-password"
        error={errors.confirmPassword?.message}
      >
        <Input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          invalid={!!errors.confirmPassword}
          {...register("confirmPassword")}
        />
      </Field>
      <Button type="submit" variant="primary" disabled={change.isPending}>
        {change.isPending ? "Updating…" : "Change password"}
      </Button>
    </form>
  );
}

const THEMES = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

function ThemePicker() {
  const { theme, setTheme } = useTheme();
  // next-themes only knows the stored theme on the client
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  return (
    <div role="radiogroup" aria-label="Theme" className="flex flex-wrap gap-2">
      {THEMES.map(({ value, label, icon: Icon }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(value)}
            className={cn(
              "flex items-center gap-2 rounded-md border px-4 py-2.5 text-[13px] font-medium transition-colors",
              active
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-border text-fg-muted hover:border-accent/30 hover:text-fg",
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

function AccentPicker() {
  const current = useAccent();
  return (
    <div role="radiogroup" aria-label="Accent colour" className="flex flex-wrap gap-2">
      {ACCENTS.map(({ value, label, from, to }) => {
        const active = current === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setAccent(value)}
            className={cn(
              "flex items-center gap-2.5 rounded-full border py-2 pr-4 pl-2.5 text-[13px] font-medium transition-colors",
              active
                ? "border-accent/60 bg-accent/10 text-fg"
                : "border-border text-fg-muted hover:border-accent/30 hover:text-fg",
            )}
          >
            <span
              aria-hidden
              className="size-5 rounded-full ring-2 ring-white/10"
              style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Appearance() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2.5 text-[12.5px] font-medium text-fg-subtle">Theme</p>
        <ThemePicker />
      </div>
      <div>
        <p className="mb-2.5 text-[12.5px] font-medium text-fg-subtle">Accent colour</p>
        <AccentPicker />
        <div
          aria-hidden
          className="mt-4 flex max-w-md items-center gap-3 rounded-md border border-border-soft bg-surface p-3"
        >
          <span className="rounded-sm border border-accent bg-accent px-3 py-1.5 text-[12px] font-semibold text-on-accent">
            Primary
          </span>
          <span className="h-2 flex-1 rounded-full bg-gradient-to-r from-accent to-accent-dim" />
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
            Accent
          </span>
        </div>
      </div>
    </div>
  );
}

function DangerZone() {
  const [open, setOpen] = useState(false);
  const del = useDeleteAccount();
  const logout = useLogout();

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="border-rose/40 bg-rose/10 text-rose hover:bg-rose/20"
      >
        Delete my account
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete your account?"
        description="This permanently removes your interviews, submissions and activity. You can’t undo it."
        confirmLabel="Delete everything"
        pending={del.isPending}
        onConfirm={() =>
          del.mutate(undefined, {
            onSuccess: () => {
              toast.success("Your account was deleted");
              logout.mutate(); // clears the session cookie and goes to /login
            },
            onError: (error) => toast.error(getErrorMessage(error)),
          })
        }
      />
    </>
  );
}

export function SettingsView() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, security and appearance." />
      <div className="grid max-w-3xl gap-5">
        <Section title="Profile" description="How your name appears across PrepDost.">
          <ProfileForm />
        </Section>
        <Section
          title="Password"
          description="Use at least 8 characters, with an uppercase letter and a number."
        >
          <PasswordForm />
        </Section>
        <Section
          title="Appearance"
          description="Pick a theme and an accent colour. Saved on this device."
        >
          <Appearance />
        </Section>
        <Section
          tone="danger"
          title="Delete account"
          description="Remove your account and all of your data."
        >
          <DangerZone />
        </Section>
      </div>
    </>
  );
}
