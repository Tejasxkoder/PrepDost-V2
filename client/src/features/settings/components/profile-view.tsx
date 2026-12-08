"use client";

import { Award, Flame, Settings2, Target } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { useSession } from "@/features/auth/hooks";
import { INTERVIEW_TYPE_LABEL, interviewTypeSchema } from "@/features/interviews/schemas";
import { useUserStats } from "@/features/user/hooks";
import { getErrorMessage } from "@/lib/api/errors";

export function ProfileView() {
  const { data: user } = useSession();
  const { data: stats, isPending, error } = useUserStats();

  return (
    <>
      <PageHeader
        title="Profile"
        actions={
          <Button asChild>
            <Link href={ROUTES.settings}>
              <Settings2 className="size-4" />
              Edit in settings
            </Link>
          </Button>
        }
      />

      <section className="mb-5 flex items-center gap-4 rounded-lg border border-border-soft bg-surface p-5">
        <UserAvatar user={user} className="size-[64px] text-[20px]" />
        <div className="min-w-0">
          <p className="truncate text-[18px] font-semibold">{user?.name}</p>
          <p className="truncate text-[13px] text-fg-muted">{user?.email}</p>
          <p className="mt-1.5 flex flex-wrap gap-1.5">
            {user?.githubUsername ? <Badge>GitHub · @{user.githubUsername}</Badge> : null}
            {user?.leetcodeUsername ? <Badge>LeetCode · @{user.leetcodeUsername}</Badge> : null}
          </p>
        </div>
      </section>

      {isPending ? (
        <Skeleton className="h-48 rounded-lg" aria-busy />
      ) : error ? (
        <p role="alert" className="text-[13px] text-fg-muted">
          {getErrorMessage(error, "Couldn’t load your stats.")}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <section className="rounded-lg border border-border-soft bg-surface p-5">
            <h2 className="mb-3 flex items-center gap-2 text-[14px] font-semibold">
              <Award className="size-4 text-accent" />
              Interviews
            </h2>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-fg-muted">Completed</dt>
                <dd className="font-mono">
                  {stats.interviews.completed}/{stats.interviews.total}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Average score</dt>
                <dd className="font-mono">
                  {stats.interviews.completed ? Math.round(stats.interviews.averageScore) : "–"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Best</dt>
                <dd className="font-mono">
                  {stats.interviews.bestScore?.score
                    ? Math.round(stats.interviews.bestScore.score)
                    : "–"}
                </dd>
              </div>
            </dl>
            {Object.keys(stats.interviews.byType).length > 0 ? (
              <p className="mt-3 flex flex-wrap gap-1.5">
                {Object.entries(stats.interviews.byType).map(([type, count]) => {
                  const parsed = interviewTypeSchema.safeParse(type);
                  return (
                    <Badge key={type}>
                      {parsed.success ? INTERVIEW_TYPE_LABEL[parsed.data] : type} · {count}
                    </Badge>
                  );
                })}
              </p>
            ) : null}
          </section>
          <section className="rounded-lg border border-border-soft bg-surface p-5">
            <h2 className="mb-3 flex items-center gap-2 text-[14px] font-semibold">
              <Target className="size-4 text-accent" />
              DSA
            </h2>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-fg-muted">Problems solved</dt>
                <dd className="font-mono">{stats.dsa.uniqueProblemsSolved}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Submissions</dt>
                <dd className="font-mono">{stats.dsa.totalSubmissions}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Acceptance</dt>
                <dd className="font-mono">
                  {stats.dsa.totalSubmissions ? `${Math.round(stats.dsa.acceptanceRate)}%` : "–"}
                </dd>
              </div>
            </dl>
          </section>
          <section className="rounded-lg border border-border-soft bg-surface p-5">
            <h2 className="mb-3 flex items-center gap-2 text-[14px] font-semibold">
              <Flame className="size-4 text-accent" />
              Streak
            </h2>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-fg-muted">Current</dt>
                <dd className="font-mono">{stats.streak.current} days</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Longest</dt>
                <dd className="font-mono">{stats.streak.longest} days</dd>
              </div>
            </dl>
          </section>
        </div>
      )}
    </>
  );
}
