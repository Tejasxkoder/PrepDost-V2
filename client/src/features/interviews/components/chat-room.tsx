"use client";

import { ArrowLeft, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Badge, DIFFICULTY_TONE } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { clamp } from "@/lib/format";
import { useAbandonInterview, useInterview, useSendMessage } from "../hooks";
import { INTERVIEW_MESSAGE_LIMIT, INTERVIEW_TYPE_LABEL } from "../schemas";
import { FeedbackReport } from "./feedback-report";
import { Bubble, Typing } from "./message-bubble";

const MAX_LENGTH = 2000; // server limit

export function ChatRoom({ id }: { id: string }) {
  const { data: interview, isPending, error } = useInterview(id);
  const send = useSendMessage(id);
  const abandon = useAbandonInterview(id);
  const [draft, setDraft] = useState("");
  const [confirmEnd, setConfirmEnd] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const messageCount = interview?.messages.length ?? 0;
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messageCount, send.isPending]);

  if (isPending) {
    return (
      <div className="space-y-4" aria-busy>
        <Skeleton className="h-16" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
    );
  }

  if (error || !interview) {
    const missing = error instanceof ApiError && error.status === 404;
    return (
      <div role="alert" className="rounded-lg border border-border-soft bg-surface p-8 text-center">
        <p className="font-semibold">
          {missing ? "Interview not found" : "Couldn’t load this interview"}
        </p>
        <p className="mt-1 text-[13px] text-fg-muted">
          {missing ? "It may have been deleted." : getErrorMessage(error)}
        </p>
        <Button asChild variant="secondary" className="mt-4">
          <Link href={ROUTES.interviews}>Back to interviews</Link>
        </Button>
      </div>
    );
  }

  const live = interview.status === "in-progress";
  const progress = clamp((interview.messages.length / INTERVIEW_MESSAGE_LIMIT) * 100, 0, 100);

  const submit = () => {
    const text = draft.trim();
    if (!text || send.isPending || !live) return;
    setDraft("");
    send.mutate(text, {
      onError: (err) => {
        setDraft(text); // give the answer back so nothing is lost
        toast.error(getErrorMessage(err, "Couldn’t send that. Please try again."));
      },
    });
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-16rem)] max-w-3xl flex-col gap-5 shell:min-h-[calc(100dvh-11rem)]">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={ROUTES.interviews} aria-label="Back to interviews">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <h1 className="text-[18px] font-semibold">
          {INTERVIEW_TYPE_LABEL[interview.type]} interview
          {interview.company !== "General" ? (
            <span className="text-fg-muted"> · {interview.company}</span>
          ) : null}
        </h1>
        <Badge tone={DIFFICULTY_TONE[interview.difficulty]}>{interview.difficulty}</Badge>
        {interview.status === "abandoned" ? <Badge tone="rose">Ended early</Badge> : null}
        {interview.status === "completed" ? <Badge tone="accent">Completed</Badge> : null}
        {live ? (
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto text-fg-muted"
            onClick={() => setConfirmEnd(true)}
          >
            End interview
          </Button>
        ) : null}
      </header>

      {live ? (
        <div
          className="h-1 overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-label="Interview progress"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-end space-y-4" aria-live="polite">
        {interview.messages.map((message, i) => (
          <Bubble key={`${i}-${message.role}`} message={message} />
        ))}
        {send.isPending ? <Typing /> : null}
        <div ref={endRef} />
      </div>

      {interview.status === "completed" && interview.feedback ? (
        <FeedbackReport feedback={interview.feedback} />
      ) : null}
      {interview.status === "completed" && !interview.feedback ? (
        <p className="rounded-md border border-border-soft bg-surface p-4 text-[13px] text-fg-muted">
          This interview is complete, but no feedback was generated.
        </p>
      ) : null}

      {live ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="sticky bottom-[72px] rounded-lg border border-border bg-bg-elevated p-2.5 shadow-lg md:bottom-4"
        >
          <label htmlFor="answer" className="sr-only">
            Your answer
          </label>
          <textarea
            ref={inputRef}
            id="answer"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            maxLength={MAX_LENGTH}
            rows={3}
            placeholder="Type your answer…  (Enter to send, Shift+Enter for a new line)"
            disabled={send.isPending}
            className="w-full resize-none bg-transparent px-2 py-1.5 text-[13.5px] text-fg outline-none placeholder:text-fg-subtle disabled:opacity-60"
          />
          <div className="flex items-center justify-between px-1 pt-1">
            <span className="font-mono text-[11px] text-fg-subtle">
              {draft.length}/{MAX_LENGTH}
            </span>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!draft.trim() || send.isPending}
            >
              <Send className="size-3.5" />
              Send
            </Button>
          </div>
        </form>
      ) : null}

      <ConfirmDialog
        open={confirmEnd}
        onOpenChange={setConfirmEnd}
        title="End this interview?"
        description="Your answers so far are kept, but you won’t get a scored report for an unfinished interview."
        confirmLabel="End interview"
        pending={abandon.isPending}
        onConfirm={() =>
          abandon.mutate(undefined, {
            onSuccess: () => setConfirmEnd(false),
            onError: (err) => toast.error(getErrorMessage(err)),
          })
        }
      />
    </div>
  );
}
