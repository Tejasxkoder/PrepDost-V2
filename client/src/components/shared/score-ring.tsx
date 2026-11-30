import { clamp } from "@/lib/format";
import { cn } from "@/lib/utils";

export function scoreTone(score: number): "accent" | "amber" | "rose" {
  return score >= 75 ? "accent" : score >= 50 ? "amber" : "rose";
}

const STROKE = { accent: "stroke-accent", amber: "stroke-amber", rose: "stroke-rose" } as const;
const TEXT = { accent: "text-accent", amber: "text-amber", rose: "text-rose" } as const;

interface ScoreRingProps {
  score: number;
  size?: number;
  label?: string;
  className?: string;
}

export function ScoreRing({ score, size = 72, label, className }: ScoreRingProps) {
  const value = clamp(Math.round(score), 0, 100);
  const tone = scoreTone(value);
  const radius = 15.9155; // circumference = 100 → dash length == percent
  return (
    <div
      role="img"
      aria-label={`${label ?? "Score"}: ${value} out of 100`}
      className={cn("relative grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 36 36" className="size-full -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={radius} fill="none" strokeWidth="3" className="stroke-border" />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${value} 100`}
          className={STROKE[tone]}
        />
      </svg>
      <span
        className={cn("absolute font-mono font-semibold", TEXT[tone])}
        style={{ fontSize: size * 0.3 }}
      >
        {value}
      </span>
    </div>
  );
}
