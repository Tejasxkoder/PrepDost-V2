"use client";

import { ArrowRight, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { ScoreRing } from "@/components/shared/score-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { useInterviews } from "@/features/interviews/hooks";
import { INTERVIEW_TYPE_LABEL } from "@/features/interviews/schemas";
import { TYPE_ICON } from "@/features/interviews/type-icons";
import { timeAgo } from "@/lib/format";

export function RecentInterviews() {
  const { data, isPending, error } = useInterviews();
  const recent = data?.slice(0, 4) ?? [];

  return (
    <section
      className="rounded-lg border border-border-soft bg-surface p-5"
      aria-labelledby="recent-interviews"
    >
      <div className="mb-3.5 flex items-center justify-between">
        <h2 id="recent-interviews" className="text-[15px] font-semibold">
          Recent interviews
        </h2>
        <Link
          href={ROUTES.interviews}
          className="flex items-center gap-1 text-xs text-fg-muted hover:text-accent"
        >
          View all <ArrowRight className="size-3.5" />
        </Link>
      </div>
      {isPending ? (
        <div className="space-y-2" aria-busy>
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
        </div>
      ) : error ? (
        <p role="alert" className="text-[13px] text-fg-muted">
          Couldn’t load interviews.
        </p>
      ) : recent.length === 0 ? (
        <div className="py-6 text-center">
          <MessagesSquare className="mx-auto mb-2 size-5 text-fg-subtle" />
          <p className="mb-3 text-[13px] text-fg-muted">No interviews yet.</p>
          <Button asChild size="sm" variant="primary">
            <Link href={ROUTES.interviews}>Start your first</Link>
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-border-soft">
          {recent.map((interview) => {
            const Icon = TYPE_ICON[interview.type];
            return (
              <li key={interview.id}>
                <Link
                  href={ROUTES.interview(interview.id)}
                  className="flex items-center gap-3 py-2.5 hover:opacity-90"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-border bg-surface-strong text-fg-muted">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium">
                      {INTERVIEW_TYPE_LABEL[interview.type]}
                      {interview.company !== "General" ? ` · ${interview.company}` : ""}
                    </span>
                    <span className="text-xs text-fg-subtle">{timeAgo(interview.createdAt)}</span>
                  </span>
                  {interview.feedback ? (
                    <ScoreRing score={interview.feedback.overallScore} size={38} label="Score" />
                  ) : (
                    <Badge tone={interview.status === "in-progress" ? "amber" : "neutral"}>
                      {interview.status === "in-progress" ? "In progress" : "Ended"}
                    </Badge>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
