"use client";

import { ArrowRight, MessagesSquare, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { ScoreRing } from "@/components/shared/score-ring";
import { Badge, DIFFICULTY_TONE } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { formatMinutes, timeAgo } from "@/lib/format";
import { useDeleteInterview, useInterviews } from "../hooks";
import { INTERVIEW_TYPE_LABEL, type InterviewStatus, type InterviewSummary } from "../schemas";
import { TYPE_ICON } from "../type-icons";
import { NewInterviewDialog } from "./new-interview-dialog";

type Filter = "all" | InterviewStatus;

const FILTERS = [
  { value: "all", label: "All" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "abandoned", label: "Ended early" },
] as const;

const STATUS_BADGE: Record<
  InterviewStatus,
  { label: string; tone: "accent" | "amber" | "neutral" }
> = {
  "in-progress": { label: "In progress", tone: "amber" },
  completed: { label: "Completed", tone: "accent" },
  abandoned: { label: "Ended early", tone: "neutral" },
};

function Row({ interview, onDelete }: { interview: InterviewSummary; onDelete: () => void }) {
  const Icon = TYPE_ICON[interview.type];
  const status = STATUS_BADGE[interview.status];
  return (
    <li className="group flex items-center gap-3 rounded-lg border border-border-soft bg-surface p-3.5 transition-colors hover:border-accent/30">
      <Link
        href={ROUTES.interview(interview.id)}
        className="flex min-w-0 flex-1 items-center gap-3.5"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-border bg-surface-strong text-fg-muted">
          <Icon className="size-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold">
            {INTERVIEW_TYPE_LABEL[interview.type]}
            {interview.company !== "General" ? (
              <span className="font-normal text-fg-muted"> · {interview.company}</span>
            ) : null}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <Badge tone={DIFFICULTY_TONE[interview.difficulty]}>{interview.difficulty}</Badge>
            <Badge tone={status.tone}>{status.label}</Badge>
            <span className="text-xs text-fg-subtle">
              {timeAgo(interview.createdAt)}
              {interview.durationMinutes ? ` · ${formatMinutes(interview.durationMinutes)}` : ""}
            </span>
          </span>
        </span>
        {interview.feedback ? (
          <ScoreRing score={interview.feedback.overallScore} size={44} label="Score" />
        ) : null}
        <span className="hidden items-center gap-1 text-xs font-medium text-fg-muted group-hover:text-accent sm:flex">
          {interview.status === "in-progress" ? "Continue" : "Open"}
          <ArrowRight className="size-3.5" />
        </span>
      </Link>
      <Button
        variant="ghost"
        size="sm"
        className="size-8 px-0 text-fg-subtle hover:text-rose"
        aria-label={`Delete ${INTERVIEW_TYPE_LABEL[interview.type]} interview`}
        onClick={onDelete}
      >
        <Trash2 className="size-4" />
      </Button>
    </li>
  );
}

export function InterviewsView() {
  const { data, isPending, error, refetch } = useInterviews();
  const remove = useDeleteInterview();
  const [filter, setFilter] = useState<Filter>("all");
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<InterviewSummary | null>(null);

  const visible = (data ?? []).filter((i) => filter === "all" || i.status === filter);

  return (
    <>
      <PageHeader
        title="AI Interviews"
        description="Practice with an AI interviewer and get a scored report."
        actions={
          <Button variant="primary" onClick={() => setCreating(true)}>
            <Plus className="size-4" />
            New interview
          </Button>
        }
      />

      <Segmented
        label="Filter by status"
        value={filter}
        onChange={setFilter}
        options={FILTERS}
        className="mb-4"
      />

      {isPending ? (
        <div className="space-y-3" aria-busy>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-[74px] rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="rounded-lg border border-rose/25 bg-rose/6 p-5 text-[13px]">
          <p className="mb-3 text-fg-muted">
            {getErrorMessage(error, "Couldn’t load your interviews.")}
          </p>
          <Button size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : visible.length === 0 ? (
        data.length === 0 ? (
          <EmptyState
            icon={<MessagesSquare />}
            title="No interviews yet"
            description="Start your first mock interview. It takes about ten minutes and ends with a scored report."
            action={
              <Button variant="primary" onClick={() => setCreating(true)}>
                <Plus className="size-4" />
                Start your first interview
              </Button>
            }
          />
        ) : (
          <p className="rounded-lg border border-dashed border-border-soft py-10 text-center text-[13px] text-fg-muted">
            Nothing here for this filter.
          </p>
        )
      ) : (
        <ul className="space-y-2.5">
          {visible.map((interview) => (
            <Row key={interview.id} interview={interview} onDelete={() => setToDelete(interview)} />
          ))}
        </ul>
      )}

      <NewInterviewDialog open={creating} onOpenChange={setCreating} />
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        title="Delete this interview?"
        description="The transcript and feedback will be permanently removed."
        confirmLabel="Delete"
        pending={remove.isPending}
        onConfirm={() =>
          toDelete &&
          remove.mutate(toDelete.id, {
            onSuccess: () => {
              setToDelete(null);
              toast.success("Interview deleted");
            },
            onError: (err) => toast.error(getErrorMessage(err)),
          })
        }
      />
    </>
  );
}
