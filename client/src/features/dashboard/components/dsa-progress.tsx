"use client";

import { ArrowRight, Code2 } from "lucide-react";
import Link from "next/link";
import { Badge, DIFFICULTY_TONE } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { LANGUAGES, DIFFICULTY_LABEL } from "@/features/problems/schemas";
import { useUserStats } from "@/features/user/hooks";
import { timeAgo } from "@/lib/format";

export function DsaProgress() {
  const { data, isPending, error } = useUserStats();

  return (
    <section
      className="rounded-lg border border-border-soft bg-surface p-5"
      aria-labelledby="dsa-progress"
    >
      <div className="mb-3.5 flex items-center justify-between">
        <h2 id="dsa-progress" className="text-[15px] font-semibold">
          DSA progress
        </h2>
        <Link
          href={ROUTES.dsa}
          className="flex items-center gap-1 text-xs text-fg-muted hover:text-accent"
        >
          Practice <ArrowRight className="size-3.5" />
        </Link>
      </div>
      {isPending ? (
        <Skeleton className="h-28" aria-busy />
      ) : error ? (
        <p role="alert" className="text-[13px] text-fg-muted">
          Couldn’t load progress.
        </p>
      ) : data.dsa.totalSubmissions === 0 ? (
        <div className="py-6 text-center">
          <Code2 className="mx-auto mb-2 size-5 text-fg-subtle" />
          <p className="mb-3 text-[13px] text-fg-muted">
            Solve your first problem to start tracking progress.
          </p>
          <Button asChild size="sm" variant="primary">
            <Link href={ROUTES.dsa}>Browse problems</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="mb-1.5 flex justify-between text-[12.5px]">
              <span className="text-fg-muted">Acceptance rate</span>
              <span className="font-mono font-semibold">
                {Math.round(data.dsa.acceptanceRate)}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-border" role="presentation">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${Math.min(100, data.dsa.acceptanceRate)}%` }}
              />
            </div>
          </div>
          {Object.keys(data.dsa.byLanguage).length > 0 ? (
            <p className="mb-4 flex flex-wrap gap-1.5 text-xs text-fg-subtle">
              {Object.entries(data.dsa.byLanguage).map(([language, count]) => (
                <Badge key={language}>
                  {LANGUAGES.find((l) => l.value === language)?.label ?? language} · {count}
                </Badge>
              ))}
            </p>
          ) : null}
          {data.dsa.recentSolved.length > 0 ? (
            <ul className="divide-y divide-border-soft">
              {data.dsa.recentSolved.slice(0, 4).map((problem) => (
                <li key={`${problem.slug}-${problem.createdAt}`}>
                  <Link
                    href={ROUTES.problem(problem.slug)}
                    className="flex items-center gap-3 py-2 text-[13px] hover:text-accent"
                  >
                    <span className="min-w-0 flex-1 truncate">{problem.title}</span>
                    <span className="text-xs text-fg-subtle">{timeAgo(problem.createdAt)}</span>
                    <Badge tone={DIFFICULTY_TONE[problem.difficulty]}>
                      {DIFFICULTY_LABEL[problem.difficulty]}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </>
      )}
    </section>
  );
}
