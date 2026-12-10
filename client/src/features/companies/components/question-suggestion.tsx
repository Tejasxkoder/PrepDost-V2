"use client";

import { useMutation } from "@tanstack/react-query";
import { MessageSquarePlus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getErrorMessage } from "@/lib/api/errors";
import { questionSuggestionApi } from "../question-suggestion-api";
import {
  questionSuggestionInputSchema,
  type QuestionSuggestionInput,
} from "../schemas";

const EMPTY_DRAFT: QuestionSuggestionInput = {
  company: "",
  question: "",
  context: "",
};

const fieldClassName =
  "mt-1.5 w-full rounded-sm border border-border bg-surface-strong px-3 py-2 text-[13px] text-fg outline-none placeholder:text-fg-subtle focus:border-accent/60 disabled:opacity-60";

export function QuestionSuggestion() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [errorMessage, setErrorMessage] = useState("");
  const [sent, setSent] = useState(false);
  const submit = useMutation({ mutationFn: questionSuggestionApi.submit });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = questionSuggestionInputSchema.safeParse(draft);
    if (!parsed.success) {
      setErrorMessage("Enter a company and an interview question of at least 10 characters.");
      return;
    }

    setErrorMessage("");
    submit.mutate(parsed.data, {
      onSuccess: () => {
        setDraft(EMPTY_DRAFT);
        setOpen(false);
        setSent(true);
      },
      onError: (error) =>
        setErrorMessage(getErrorMessage(error, "Couldn’t send your suggestion. Please try again.")),
    });
  };

  return (
    <section className="mb-5 flex flex-col gap-3 rounded-lg border border-border-soft bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface-strong text-accent"
        >
          <MessageSquarePlus className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-semibold">Help grow the question bank</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Share a question you were asked in an interview.
          </p>
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (submit.isPending) return;
          setOpen(next);
          setErrorMessage("");
          if (next) setSent(false);
        }}
      >
        <DialogTrigger asChild>
          <Button variant="secondary" size="sm">
            Suggest a question
          </Button>
        </DialogTrigger>
        <DialogContent className="top-[8vh] max-h-[84vh] w-[min(520px,94vw)] overflow-y-auto p-6">
          <DialogTitle className="text-[17px] font-semibold">
            Contribute an interview question
          </DialogTitle>
          <DialogDescription className="mt-1 mb-5 text-[13px] text-fg-muted">
            Your suggestion is sent to the PrepDost team. Please don’t include confidential
            interview details.
          </DialogDescription>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-[12px] font-medium">
              Company
              <input
                autoComplete="organization"
                required
                maxLength={80}
                value={draft.company}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, company: event.target.value }))
                }
                placeholder="e.g. Amazon"
                className={fieldClassName}
                disabled={submit.isPending}
              />
            </label>
            <label className="block text-[12px] font-medium">
              Interview question
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                value={draft.question}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, question: event.target.value }))
                }
                placeholder="What were you asked?"
                className={`${fieldClassName} resize-y`}
                disabled={submit.isPending}
              />
            </label>
            <label className="block text-[12px] font-medium">
              Additional context <span className="font-normal text-fg-subtle">(optional)</span>
              <textarea
                maxLength={1000}
                rows={2}
                value={draft.context}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, context: event.target.value }))
                }
                placeholder="Role, interview round, or topic"
                className={`${fieldClassName} resize-y`}
                disabled={submit.isPending}
              />
            </label>
            {errorMessage ? (
              <p role="alert" className="text-[12px] text-rose">
                {errorMessage}
              </p>
            ) : null}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={submit.isPending}
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={submit.isPending}>
                {submit.isPending ? "Sending…" : "Send suggestion"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      {sent ? (
        <p role="status" className="sr-only">
          Your suggestion was sent to the PrepDost team.
        </p>
      ) : null}
    </section>
  );
}
