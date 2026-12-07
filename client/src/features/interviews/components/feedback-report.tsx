import { CheckCircle2, Lightbulb, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { ScoreRing, scoreTone } from "@/components/shared/score-ring";
import { cn } from "@/lib/utils";
import type { Feedback } from "../schemas";

const BAR = { accent: "bg-accent", amber: "bg-amber", rose: "bg-rose" } as const;

function SubScore({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-[12.5px]">
        <span className="text-fg-muted">{label}</span>
        <span className="font-mono font-semibold">{Math.round(value)}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-border" role="presentation">
        <div
          className={cn("h-full rounded-full", BAR[scoreTone(value)])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}

function Points({
  title,
  icon,
  items,
  tone,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
  tone: string;
}) {
  if (items.length === 0) return null;
  return (
    <section className="rounded-md border border-border-soft bg-surface p-4">
      <h3
        className={cn(
          "mb-2.5 flex items-center gap-2 text-[13px] font-semibold [&_svg]:size-4",
          tone,
        )}
      >
        {icon}
        {title}
      </h3>
      <ul className="space-y-1.5 text-[13px] leading-relaxed text-fg-muted">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-fg-subtle" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FeedbackReport({ feedback }: { feedback: Feedback }) {
  return (
    <div className="space-y-4" aria-label="Interview feedback">
      <section className="grid gap-6 rounded-lg border border-border-soft bg-surface p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex items-center gap-4">
          <ScoreRing score={feedback.overallScore} size={92} label="Overall score" />
          <div>
            <p className="text-[12.5px] text-fg-subtle">Overall</p>
            <p className="text-[18px] font-semibold">
              {feedback.overallScore >= 75
                ? "Strong session"
                : feedback.overallScore >= 50
                  ? "Good progress"
                  : "Needs practice"}
            </p>
          </div>
        </div>
        <div className="grid gap-3.5">
          <SubScore label="Communication" value={feedback.communicationScore} />
          <SubScore label="Technical depth" value={feedback.technicalScore} />
          <SubScore label="Problem solving" value={feedback.problemSolvingScore} />
        </div>
      </section>

      {feedback.summary ? (
        <p className="rounded-md border border-border-soft bg-surface p-4 text-[13.5px] leading-relaxed text-fg-muted">
          {feedback.summary}
        </p>
      ) : null}

      <div className="grid gap-3 md:grid-cols-3">
        <Points
          title="Strengths"
          icon={<CheckCircle2 />}
          items={feedback.strengths}
          tone="text-accent"
        />
        <Points
          title="To improve"
          icon={<TriangleAlert />}
          items={feedback.weaknesses}
          tone="text-amber"
        />
        <Points
          title="Next steps"
          icon={<Lightbulb />}
          items={feedback.suggestions}
          tone="text-fg"
        />
      </div>
    </div>
  );
}
