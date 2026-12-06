import { CheckCircle2, CircleAlert, Sparkles, XCircle } from "lucide-react";
import { ScoreRing } from "@/components/shared/score-ring";
import { cn } from "@/lib/utils";
import {
  SUBMISSION_STATUS_LABEL,
  type AIReview,
  type SubmissionStatus,
  type TestResult,
} from "../schemas";

export interface PanelResult {
  kind: "run" | "submit";
  status?: SubmissionStatus;
  results: TestResult[];
  passed: number;
  total: number;
  executionTimeMs?: number | null;
  memoryUsedMb?: number | null;
  review?: AIReview | null;
}

/** The server blanks input/expected/actual for hidden tests, so a fully empty case is a hidden one. */
const isHidden = (result: TestResult) => !result.input && !result.expected && !result.actual;

function Banner({ ok, title, detail }: { ok: boolean; title: string; detail: string }) {
  const Icon = ok ? CheckCircle2 : XCircle;
  return (
    <div
      role="status"
      className={cn(
        "flex items-center gap-3 rounded-md border p-3.5",
        ok ? "border-accent/30 bg-accent/8" : "border-rose/30 bg-rose/8",
      )}
    >
      <Icon className={cn("size-5 shrink-0", ok ? "text-accent" : "text-rose")} />
      <div>
        <p className={cn("text-[14px] font-semibold", ok ? "text-accent" : "text-rose")}>{title}</p>
        <p className="text-xs text-fg-muted">{detail}</p>
      </div>
    </div>
  );
}

function Case({ index, result }: { index: number; result: TestResult }) {
  const hidden = isHidden(result);
  return (
    <li className="rounded-md border border-border-soft bg-surface-strong">
      <details open={!result.passed && !hidden}>
        <summary className="flex cursor-pointer list-none items-center gap-2.5 px-3.5 py-2.5 text-[13px] [&::-webkit-details-marker]:hidden">
          {result.passed ? (
            <CheckCircle2 className="size-4 text-accent" />
          ) : (
            <XCircle className="size-4 text-rose" />
          )}
          <span className="font-medium">{hidden ? "Hidden test" : `Test ${index + 1}`}</span>
          <span className={cn("ml-auto text-xs", result.passed ? "text-accent" : "text-rose")}>
            {result.passed ? "Passed" : "Failed"}
          </span>
        </summary>
        {hidden ? (
          <p className="border-t border-border-soft px-3.5 py-2.5 text-xs text-fg-subtle">
            Details of hidden tests are never shown.
          </p>
        ) : (
          <dl className="space-y-2 border-t border-border-soft px-3.5 py-3 font-mono text-[12px]">
            {(
              [
                ["Input", result.input],
                ["Expected", result.expected],
                ["Output", result.actual],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt className="mb-0.5 font-sans text-[11px] text-fg-subtle">{label}</dt>
                <dd>
                  <pre className="overflow-x-auto rounded-sm bg-surface px-2.5 py-1.5 whitespace-pre-wrap">
                    {value.trim() || "(empty)"}
                  </pre>
                </dd>
              </div>
            ))}
            {result.error ? (
              <div>
                <dt className="mb-0.5 font-sans text-[11px] text-rose">Error</dt>
                <dd>
                  <pre className="max-h-40 overflow-auto rounded-sm bg-rose/8 px-2.5 py-1.5 whitespace-pre-wrap text-rose">
                    {result.error}
                  </pre>
                </dd>
              </div>
            ) : null}
          </dl>
        )}
      </details>
    </li>
  );
}

function Review({ review }: { review: AIReview }) {
  return (
    <section
      aria-labelledby="ai-review"
      className="rounded-md border border-accent/20 bg-accent/5 p-4"
    >
      <div className="mb-3 flex items-center gap-3">
        <ScoreRing score={review.score} size={48} label="AI review score" />
        <div>
          <h3 id="ai-review" className="flex items-center gap-1.5 text-[13px] font-semibold">
            <Sparkles className="size-3.5 text-accent" /> AI code review
          </h3>
          <p className="font-mono text-xs text-fg-muted">
            Time {review.timeComplexity || "—"} · Space {review.spaceComplexity || "—"}
          </p>
        </div>
      </div>
      {review.approach ? <p className="mb-2 text-[13px] text-fg-muted">{review.approach}</p> : null}
      {review.feedback ? (
        <p className="mb-2 text-[13px] leading-relaxed">{review.feedback}</p>
      ) : null}
      {review.improvements.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-[13px] text-fg-muted marker:text-fg-subtle">
          {review.improvements.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function ResultsPanel({ panel }: { panel: PanelResult }) {
  const ok =
    panel.kind === "run"
      ? panel.total > 0 && panel.passed === panel.total
      : panel.status === "accepted";
  const title =
    panel.kind === "run"
      ? ok
        ? "All sample tests passed"
        : `${panel.passed}/${panel.total} sample tests passed`
      : SUBMISSION_STATUS_LABEL[panel.status ?? "pending"];
  const stats = [
    panel.kind === "run"
      ? "Run only, nothing is saved"
      : `${panel.passed}/${panel.total} tests passed`,
    panel.executionTimeMs ? `${panel.executionTimeMs} ms` : null,
    panel.memoryUsedMb ? `${panel.memoryUsedMb} MB` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-3">
      <Banner ok={ok} title={title} detail={stats} />
      {panel.review ? <Review review={panel.review} /> : null}
      {panel.results.length > 0 ? (
        <ul className="space-y-2">
          {panel.results.map((result, i) => (
            <Case key={i} index={i} result={result} />
          ))}
        </ul>
      ) : (
        <p className="flex items-center gap-2 text-xs text-fg-subtle">
          <CircleAlert className="size-3.5" /> No per-test details were returned.
        </p>
      )}
    </div>
  );
}
