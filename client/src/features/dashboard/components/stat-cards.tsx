"use client";

import { Flame, Gauge, MessageSquareText, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useUserStats } from "@/features/user/hooks";
import { getErrorMessage } from "@/lib/api/errors";
import { Button } from "@/components/ui/button";

function Stat({
  icon,
  label,
  value,
  hint,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  hint?: string;
}) {
  return (
    <div className="rounded-lg border border-border-soft bg-surface p-[18px]">
      <div className="mb-3 flex items-center gap-2 text-[12.5px] text-fg-subtle [&_svg]:size-4 [&_svg]:text-accent">
        {icon}
        {label}
      </div>
      <p className="font-mono text-[28px] leading-none font-semibold tracking-tight">{value}</p>
      {hint ? <p className="mt-2 text-xs text-fg-subtle">{hint}</p> : null}
    </div>
  );
}

export function StatCards() {
  const { data, isPending, error, refetch } = useUserStats();

  if (isPending) {
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-busy>
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-[112px] rounded-lg" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div role="alert" className="rounded-lg border border-rose/25 bg-rose/6 p-4 text-[13px]">
        <p className="mb-2.5 text-fg-muted">
          {getErrorMessage(error, "Couldn’t load your stats.")}
        </p>
        <Button size="sm" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  const { interviews, dsa, streak } = data;
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat
        icon={<MessageSquareText />}
        label="Interviews done"
        value={interviews.completed}
        hint={`${interviews.total} started`}
      />
      <Stat
        icon={<Gauge />}
        label="Average score"
        value={interviews.completed ? Math.round(interviews.averageScore) : "–"}
        hint={
          interviews.bestScore?.score
            ? `Best ${Math.round(interviews.bestScore.score)}`
            : "Finish one to get a score"
        }
      />
      <Stat
        icon={<Trophy />}
        label="Problems solved"
        value={dsa.uniqueProblemsSolved}
        hint={
          dsa.totalSubmissions
            ? `${Math.round(dsa.acceptanceRate)}% acceptance`
            : "No submissions yet"
        }
      />
      <Stat
        icon={<Flame />}
        label="Day streak"
        value={streak.current}
        hint={`Longest ${streak.longest}`}
      />
    </div>
  );
}
