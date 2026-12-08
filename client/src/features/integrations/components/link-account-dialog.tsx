"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { useUpdateProfile } from "@/features/user/hooks";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import { PROVIDERS } from "../providers";
import { normalizeUsername, usernameSchemas, type Provider } from "../schemas";

interface LinkAccountDialogProps {
  provider: Provider;
  currentUsername?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface FormValues {
  username: string;
}

export function LinkAccountDialog({
  provider,
  currentUsername,
  open,
  onOpenChange,
}: LinkAccountDialogProps) {
  const meta = PROVIDERS[provider];
  const update = useUpdateProfile();

  const schema = z.object({
    username: z
      .string()
      .transform((value) => normalizeUsername(provider, value))
      .pipe(usernameSchemas[provider]),
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: currentUsername ?? "" },
  });

  // fresh form every time the dialog opens
  useEffect(() => {
    if (open) reset({ username: currentUsername ?? "" });
  }, [open, currentUsername, reset]);

  const onSubmit = ({ username }: FormValues) => {
    update.mutate(
      { [meta.userField]: username },
      {
        onSuccess: () => {
          toast.success(
            currentUsername ? `${meta.label} account updated` : `${meta.label} connected`,
          );
          onOpenChange(false);
        },
        onError: (error) => {
          const message =
            (error instanceof ApiError && error.fieldErrors?.[meta.userField]) ||
            getErrorMessage(error);
          setError("username", { message });
        },
      },
    );
  };

  const Icon = meta.Icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="top-[16vh] w-[min(440px,92vw)] p-6"
        aria-describedby="link-account-desc"
      >
        <div className="mb-4 flex items-center gap-3">
          <span
            className={cn(
              "grid size-10 place-items-center rounded-sm border border-border bg-surface-strong text-fg",
              meta.iconTone,
            )}
          >
            <Icon className="size-5" />
          </span>
          <div>
            <DialogTitle className="text-[16px] font-semibold">
              {currentUsername ? `Change ${meta.label} account` : `Connect ${meta.label}`}
            </DialogTitle>
            <DialogDescription id="link-account-desc" className="text-[12.5px] text-fg-subtle">
              {meta.highlight}
            </DialogDescription>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Field
            label={`${meta.label} username`}
            htmlFor="integration-username"
            error={errors.username?.message}
          >
            <div
              className={cn(
                "flex items-center rounded-sm border border-border bg-surface-strong text-sm transition-colors focus-within:border-accent/60",
                errors.username && "border-rose/60",
              )}
            >
              <span className="pl-3.5 font-mono text-[12.5px] whitespace-nowrap text-fg-subtle select-none">
                {meta.urlPrefix}
              </span>
              <input
                id="integration-username"
                autoFocus
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={meta.placeholder}
                aria-invalid={!!errors.username}
                className="min-w-0 flex-1 bg-transparent py-[11px] pr-3.5 pl-1 text-fg outline-none placeholder:text-fg-subtle"
                {...register("username")}
              />
            </div>
          </Field>

          <p className="mb-4 flex items-start gap-2 text-[11.5px] text-fg-subtle">
            <ShieldCheck className="mt-px size-3.5 flex-none text-accent" />
            We only read your public activity. No password or token is ever needed.
          </p>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={update.isPending}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={update.isPending}>
              {update.isPending ? "Saving…" : currentUsername ? "Save" : "Connect account"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
