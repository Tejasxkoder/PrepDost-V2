"use client";

import { CheckCircle2, Code2, MessageSquareText, Play } from "lucide-react";
import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { INTERVIEW_TYPE_LABEL, interviewTypeSchema } from "@/features/interviews/schemas";
import type { UserStats } from "@/features/user/schemas";
import { useUserStats } from "@/features/user/hooks";
import { timeAgo } from "@/lib/format";

type Activity = UserStats["recentActivity"][number];

function describe(a: Activity): { icon: ReactNode; text: string } {
  const m = a.metadata;
  const type = interviewTypeSchema.safeParse(m.interviewType);
  const label = type.success ? INTERVIEW_TYPE_LABEL[type.data] : "Mock";
  const company = m.company && m.company !== "General" ? ` for ${m.company}` : "";
  switch (a.type) {
    case "interview_completed":
      return {
        icon: <CheckCircle2 className="text-accent" />,
        text: `Finished a ${label} interview${company}${m.score !== undefined ? ` · scored ${Math.round(m.score)}` : ""}`,
      };
    case "interview_started":
      return {
        icon: <MessageSquareText className="text-fg-muted" />,
        text: `Started a ${label} interview${company}`,
      };
    case "problem_solved":
      return {
        icon: <Code2 className="text-accent" />,
        text: `Solved ${m.problemTitle ?? "a problem"}`,
      };
    default:
      return {
        icon: <Play className="text-amber" />,
        text: `Attempted ${m.problemTitle ?? "a problem"}`,
      };
  }
}

export function ActivityFeed() {
  const { data, isPending, error } = useUserStats();
  const items = data?.recentActivity.slice(0, 6) ?? [];

  return (
    <section
      className="rounded-lg border border-border-soft bg-surface p-5"
      aria-labelledby="activity-feed"
    >
      <h2 id="activity-feed" className="mb-3.5 text-[15px] font-semibold">
        Recent activity
      </h2>
      {isPending ? (
        <Skeleton className="h-28" aria-busy />
      ) : error ? (
        <p role="alert" className="text-[13px] text-fg-muted">
          Couldn’t load activity.
        </p>
      ) : items.length === 0 ? (
        <p className="py-4 text-[13px] text-fg-muted">
          Nothing yet. Your interviews and solved problems will show up here.
        </p>
      ) : (
        <ol className="space-y-3">
          {items.map((item) => {
            const { icon, text } = describe(item);
            return (
              <li key={item._id} className="flex items-start gap-3 text-[13px]">
                <span className="mt-0.5 [&_svg]:size-4">{icon}</span>
                <span className="min-w-0 flex-1 text-fg-muted">{text}</span>
                <time dateTime={item.createdAt} className="shrink-0 text-xs text-fg-subtle">
                  {timeAgo(item.createdAt)}
                </time>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
