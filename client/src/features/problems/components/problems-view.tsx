"use client";

import { ChevronLeft, ChevronRight, Code2, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge, DIFFICULTY_TONE } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { useProblems } from "../hooks";
import { DIFFICULTY_LABEL, formatTag, type Difficulty } from "../schemas";

type DifficultyFilter = "all" | Difficulty;

const TAGS = [
  "array",
  "string",
  "hashing",
  "two-pointers",
  "sliding-window",
  "binary-search",
  "stack",
  "dynamic-programming",
  "greedy",
  "math",
] as const;
const PAGE_SIZE = 12;

interface ProblemsViewProps {
  /** Pin the list to one company (company-prep pages). */
  company?: string;
}

export function ProblemsView({ company }: ProblemsViewProps) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [tag, setTag] = useState<string>("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search.trim(), 300);

  const { data, isPending, isPlaceholderData, error, refetch } = useProblems(
    {
      search: debouncedSearch || undefined,
      difficulty: difficulty === "all" ? undefined : difficulty,
      tag: tag || undefined,
      company,
      page,
      limit: PAGE_SIZE,
    },
    { keepPrevious: true },
  );

  // any filter change returns to page 1
  const update =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => update(setSearch)(e.target.value)}
            placeholder="Search problems…"
            aria-label="Search problems"
            className="w-full rounded-sm border border-border bg-surface-strong py-[10px] pr-3.5 pl-10 text-sm text-fg transition-colors outline-none placeholder:text-fg-subtle focus:border-accent/60"
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <Segmented
            label="Difficulty"
            value={difficulty}
            onChange={update(setDifficulty)}
            options={[
              { value: "all", label: "All" },
              { value: "easy", label: "Easy" },
              { value: "medium", label: "Medium" },
              { value: "hard", label: "Hard" },
            ]}
          />
          <div>
            <label htmlFor="tag-filter" className="sr-only">
              Topic
            </label>
            <select
              id="tag-filter"
              value={tag}
              onChange={(e) => update(setTag)(e.target.value)}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-fg-muted outline-none focus:border-accent/60"
            >
              <option value="">All topics</option>
              {TAGS.map((t) => (
                <option key={t} value={t}>
                  {formatTag(t)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isPending ? (
        <div className="space-y-2" aria-busy>
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-[62px] rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="rounded-lg border border-rose/25 bg-rose/6 p-5 text-[13px]">
          <p className="mb-3 text-fg-muted">{getErrorMessage(error, "Couldn’t load problems.")}</p>
          <Button size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={<Code2 />}
          title="No problems match"
          description="Try a different search or clear a filter."
        />
      ) : (
        <>
          <ul
            className={`space-y-2 transition-opacity ${isPlaceholderData ? "opacity-60" : ""}`}
            aria-label="Problems"
          >
            {data.items.map((problem) => (
              <li key={problem.slug}>
                <Link
                  href={ROUTES.problem(problem.slug)}
                  className="flex items-center gap-3 rounded-lg border border-border-soft bg-surface p-3.5 transition-colors hover:border-accent/30"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold">
                      {problem.title}
                    </span>
                    <span className="mt-1.5 flex flex-wrap gap-1.5">
                      {problem.tags.slice(0, 3).map((t) => (
                        <Badge key={t}>{formatTag(t)}</Badge>
                      ))}
                    </span>
                  </span>
                  <span className="hidden text-right text-[11.5px] text-fg-subtle sm:block">
                    {problem.attemptCount > 0
                      ? `${Math.round((problem.solvedCount / problem.attemptCount) * 100)}% solved`
                      : "New"}
                  </span>
                  <Badge tone={DIFFICULTY_TONE[problem.difficulty]}>
                    {DIFFICULTY_LABEL[problem.difficulty]}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>

          {data.totalPages > 1 ? (
            <nav aria-label="Pagination" className="mt-5 flex items-center justify-between">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setPage((p) => p - 1)}
                disabled={page <= 1}
              >
                <ChevronLeft className="size-4" /> Previous
              </Button>
              <span className="text-[12.5px] text-fg-subtle">
                Page {data.page} of {data.totalPages} · {data.total} problems
              </span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= data.totalPages}
              >
                Next <ChevronRight className="size-4" />
              </Button>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
