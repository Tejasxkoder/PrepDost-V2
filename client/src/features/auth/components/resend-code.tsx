"use client";

import type { UseMutationResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/api/errors";
import { RESEND_COOLDOWN_SECONDS, type CooldownResult } from "../schemas";
import { useCountdown } from "../use-countdown";

interface ResendCodeProps {
  email: string;
  /** Sends the code again; its `cooldownSeconds` restarts the countdown. */
  mutation: UseMutationResult<CooldownResult, Error, string>;
  sentMessage: string;
  /** A code was just sent when this mounts, so the first resend is locked for this long. */
  initialCooldown?: number;
  aside?: ReactNode;
}

export function ResendCode({
  email,
  mutation,
  sentMessage,
  initialCooldown = RESEND_COOLDOWN_SECONDS,
  aside,
}: ResendCodeProps) {
  const { remaining, start } = useCountdown(initialCooldown);
  const waiting = remaining > 0;

  return (
    <div className="mt-4 text-xs text-fg-muted">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="flex items-center gap-1">
          Didn&apos;t get a code?
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-accent"
            disabled={waiting || mutation.isPending}
            onClick={() =>
              mutation.mutate(email, { onSuccess: ({ cooldownSeconds }) => start(cooldownSeconds) })
            }
          >
            {mutation.isPending ? "Sending…" : waiting ? `Resend in ${remaining}s` : "Resend code"}
          </Button>
        </span>
        {aside}
      </div>
      {mutation.isError ? (
        <p role="alert" className="mt-2 text-xs text-rose">
          {getErrorMessage(mutation.error)}
        </p>
      ) : mutation.isSuccess ? (
        <p role="status" className="mt-2 text-xs text-fg-muted">
          {sentMessage}
        </p>
      ) : null}
    </div>
  );
}
