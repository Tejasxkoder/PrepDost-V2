"use client";

import { ArrowLeft, Lightbulb, Play, RotateCcw, Send } from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { RichText } from "@/components/shared/rich-text";
import { Badge, DIFFICULTY_TONE } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { timeAgo } from "@/lib/format";
import { safeStorage } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { useProblem, useRunCode, useSubmissions, useSubmitCode } from "../hooks";
import {
  DIFFICULTY_LABEL,
  LANGUAGES,
  SUBMISSION_STATUS_LABEL,
  formatTag,
  languageSchema,
  type Language,
  type Submission,
} from "../schemas";
import { CodeEditor } from "./code-editor";
import { ResultsPanel, type PanelResult } from "./results-panel";

type Tab = "description" | "hints" | "submissions";
type Mobile = "problem" | "code";

const LANG_KEY = "pd:language";
const codeKey = (slug: string, language: Language) => `pd:code:${slug}:${language}`;

function readLanguage(): Language {
  const parsed = languageSchema.safeParse(safeStorage.get(LANG_KEY));
  return parsed.success ? parsed.data : "python";
}

function toPanel(submission: Submission): PanelResult {
  return {
    kind: "submit",
    status: submission.status,
    results: submission.testResults,
    passed: submission.passedTests,
    total: submission.totalTests,
    executionTimeMs: submission.executionTimeMs,
    memoryUsedMb: submission.memoryUsedMb,
    review: submission.aiReview,
  };
}

export function Workspace({ slug }: { slug: string }) {
  const { data: problem, isPending, error } = useProblem(slug);
  const run = useRunCode();
  const submit = useSubmitCode(slug);
  const submissions = useSubmissions(problem?.id);

  // The statement only renders after the client-side fetch, so reading localStorage here is hydration-safe.
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [drafts, setDrafts] = useState<Partial<Record<Language, string>>>({});
  const [tab, setTab] = useState<Tab>("description");
  const [mobile, setMobile] = useState<Mobile>("problem");
  const [panel, setPanel] = useState<PanelResult | null>(null);

  const starter = problem?.starterCode[language] ?? "";
  const code = drafts[language] ?? safeStorage.get(codeKey(slug, language)) ?? starter;

  const setCode = useCallback(
    (value: string) => {
      setDrafts((d) => ({ ...d, [language]: value }));
      safeStorage.set(codeKey(slug, language), value);
    },
    [language, slug],
  );

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    safeStorage.set(LANG_KEY, next);
    setPanel(null);
  };

  const reset = () => {
    safeStorage.remove(codeKey(slug, language));
    setDrafts((d) => ({ ...d, [language]: starter }));
    setPanel(null);
  };

  const busy = run.isPending || submit.isPending;

  const onRun = useCallback(() => {
    if (!problem || busy) return;
    setMobile("code");
    run.mutate(
      { problemId: problem.id, code, language },
      {
        onSuccess: (result) =>
          setPanel({
            kind: "run",
            results: result.results,
            passed: result.passedTests,
            total: result.totalTests,
            executionTimeMs: result.executionTimeMs,
            memoryUsedMb: result.memoryUsedMb,
          }),
        onError: (err) => toast.error(getErrorMessage(err, "Couldn’t run your code.")),
      },
    );
  }, [problem, busy, run, code, language]);

  const onSubmit = () => {
    if (!problem || busy) return;
    submit.mutate(
      { problemId: problem.id, code, language },
      {
        onSuccess: (submission) => {
          setPanel(toPanel(submission));
          if (submission.status === "accepted") toast.success("Accepted. Nice work!");
        },
        onError: (err) => toast.error(getErrorMessage(err, "Submission failed. Please try again.")),
      },
    );
  };

  const tabs = useMemo(
    () => [
      { id: "description" as const, label: "Description" },
      {
        id: "hints" as const,
        label: `Hints${problem?.hints.length ? ` (${problem.hints.length})` : ""}`,
      },
      { id: "submissions" as const, label: "Submissions" },
    ],
    [problem?.hints.length],
  );

  if (isPending) {
    return (
      <div className="grid gap-4 lg:grid-cols-2" aria-busy>
        <Skeleton className="h-[70vh] rounded-lg" />
        <Skeleton className="h-[70vh] rounded-lg" />
      </div>
    );
  }

  if (error || !problem) {
    const missing = error instanceof ApiError && error.status === 404;
    return (
      <div role="alert" className="rounded-lg border border-border-soft bg-surface p-8 text-center">
        <p className="font-semibold">
          {missing ? "Problem not found" : "Couldn’t load this problem"}
        </p>
        <p className="mt-1 text-[13px] text-fg-muted">
          {missing ? "It may have been removed." : getErrorMessage(error)}
        </p>
        <Button asChild variant="secondary" className="mt-4">
          <Link href={ROUTES.dsa}>Back to problems</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={ROUTES.dsa} aria-label="Back to problems">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <h1 className="text-[18px] font-semibold">{problem.title}</h1>
        <Badge tone={DIFFICULTY_TONE[problem.difficulty]}>
          {DIFFICULTY_LABEL[problem.difficulty]}
        </Badge>
      </header>

      <div
        role="tablist"
        aria-label="Workspace view"
        className="grid grid-cols-2 gap-1 rounded-md border border-border-soft bg-surface p-1 lg:hidden"
      >
        {(["problem", "code"] as const).map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={mobile === id}
            onClick={() => setMobile(id)}
            className={cn(
              "rounded-sm py-1.5 text-[13px] font-medium capitalize",
              mobile === id ? "bg-accent/12 text-accent" : "text-fg-muted",
            )}
          >
            {id}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:h-[calc(100dvh-210px)] lg:min-h-[560px] lg:grid-cols-2">
        <section
          className={cn(
            "flex min-h-0 flex-col overflow-hidden rounded-lg border border-border-soft bg-surface",
            mobile !== "problem" && "hidden lg:flex",
          )}
        >
          <div
            role="tablist"
            aria-label="Problem sections"
            className="flex gap-1 border-b border-border-soft px-3 pt-2"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "-mb-px border-b-2 px-3 py-2 text-[13px] font-medium",
                  tab === t.id
                    ? "border-accent text-fg"
                    : "border-transparent text-fg-muted hover:text-fg",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5">
            {tab === "description" ? (
              <>
                <RichText text={problem.description} />
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {problem.tags.map((tag) => (
                    <Badge key={tag}>{formatTag(tag)}</Badge>
                  ))}
                </div>
                {problem.examples.map((example, i) => (
                  <div
                    key={i}
                    className="mt-5 rounded-md border border-border-soft bg-surface-strong p-3.5"
                  >
                    <p className="mb-2 text-[12.5px] font-semibold">Example {i + 1}</p>
                    <dl className="grid gap-1 font-mono text-[12px]">
                      <div className="grid grid-cols-[64px_1fr] gap-2">
                        <dt className="text-fg-subtle">Input</dt>
                        <dd>{example.input}</dd>
                      </div>
                      <div className="grid grid-cols-[64px_1fr] gap-2">
                        <dt className="text-fg-subtle">Output</dt>
                        <dd>{example.output}</dd>
                      </div>
                    </dl>
                    {example.explanation ? (
                      <p className="mt-2 text-[12.5px] text-fg-muted">{example.explanation}</p>
                    ) : null}
                  </div>
                ))}
                {problem.hiddenTestCount > 0 ? (
                  <p className="mt-5 text-[12px] text-fg-subtle">
                    Submitting also runs {problem.hiddenTestCount} hidden tests.
                  </p>
                ) : null}
              </>
            ) : null}

            {tab === "hints" ? (
              problem.hints.length === 0 ? (
                <p className="text-[13px] text-fg-muted">
                  No hints for this one. Trust your instincts.
                </p>
              ) : (
                <HintList hints={problem.hints} />
              )
            ) : null}

            {tab === "submissions" ? (
              submissions.isPending ? (
                <Skeleton className="h-24" />
              ) : submissions.data && submissions.data.length > 0 ? (
                <ul className="space-y-2">
                  {submissions.data.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center gap-3 rounded-md border border-border-soft bg-surface-strong p-3"
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-[13px] font-semibold",
                            s.status === "accepted" ? "text-accent" : "text-rose",
                          )}
                        >
                          {SUBMISSION_STATUS_LABEL[s.status]}
                        </span>
                        <span className="text-[11.5px] text-fg-subtle">
                          {LANGUAGES.find((l) => l.value === s.language)?.label} · {s.passedTests}/
                          {s.totalTests} tests · {timeAgo(s.createdAt)}
                        </span>
                      </span>
                      {s.code ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setLanguage(s.language);
                            safeStorage.set(LANG_KEY, s.language);
                            setDrafts((d) => ({ ...d, [s.language]: s.code }));
                            safeStorage.set(codeKey(slug, s.language), s.code);
                            setMobile("code");
                          }}
                        >
                          Load code
                        </Button>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13px] text-fg-muted">
                  No submissions yet. Your attempts will show up here.
                </p>
              )
            ) : null}
          </div>
        </section>

        <section
          className={cn(
            "flex min-h-[70vh] min-w-0 flex-col gap-3 lg:min-h-0",
            mobile !== "code" && "hidden lg:flex",
          )}
        >
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border-soft bg-surface">
            <div className="flex items-center gap-2 border-b border-border-soft px-3 py-2">
              <label htmlFor="language" className="sr-only">
                Language
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => changeLanguage(e.target.value as Language)}
                className="rounded-sm border border-border bg-surface-strong px-2.5 py-1.5 text-[12.5px] text-fg outline-none focus:border-accent/60"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
              <Button
                variant="ghost"
                size="sm"
                onClick={reset}
                disabled={busy || code === starter}
                aria-label="Reset code to the starter template"
              >
                <RotateCcw className="size-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </Button>
              <div className="ml-auto flex items-center gap-2">
                <Button size="sm" onClick={onRun} disabled={busy} title="Ctrl/⌘ + Enter">
                  <Play className="size-3.5" />
                  {run.isPending ? "Running…" : "Run"}
                </Button>
                <Button variant="primary" size="sm" onClick={onSubmit} disabled={busy}>
                  <Send className="size-3.5" />
                  {submit.isPending ? "Judging…" : "Submit"}
                </Button>
              </div>
            </div>
            <div className="min-h-[320px] flex-1">
              <CodeEditor value={code} language={language} onChange={setCode} onRun={onRun} />
            </div>
          </div>

          {panel || busy ? (
            <div className="max-h-[42%] min-h-[120px] overflow-y-auto rounded-lg border border-border-soft bg-surface p-4">
              {busy ? (
                <p role="status" className="text-[13px] text-fg-muted">
                  {submit.isPending
                    ? "Judging against all tests. This can take a few seconds…"
                    : "Running sample tests…"}
                </p>
              ) : panel ? (
                <ResultsPanel panel={panel} />
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

/** Hints are revealed one at a time so you can't spoil yourself by accident. */
function HintList({ hints }: { hints: string[] }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="space-y-3">
      {hints.slice(0, shown).map((hint, i) => (
        <p
          key={i}
          className="rounded-md border border-amber/25 bg-amber/6 p-3.5 text-[13px] leading-relaxed text-fg-muted"
        >
          <span className="mr-1.5 font-semibold text-amber">Hint {i + 1}.</span>
          {hint}
        </p>
      ))}
      {shown < hints.length ? (
        <Button size="sm" variant="secondary" onClick={() => setShown((n) => n + 1)}>
          <Lightbulb className="size-3.5" />
          {shown === 0 ? "Show a hint" : "Show another hint"}
        </Button>
      ) : null}
    </div>
  );
}
