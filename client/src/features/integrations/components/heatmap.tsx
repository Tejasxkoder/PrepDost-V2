"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { ActivityDay } from "../schemas";

const LEVEL_CLASS = [
  "bg-border-soft",
  "bg-accent/22",
  "bg-accent/42",
  "bg-accent/68",
  "bg-accent shadow-[0_0_4px_rgba(var(--accent-rgb),0.6)]",
] as const;

function Cell({ level, title }: { level: number; title?: string }) {
  return (
    <span
      title={title}
      className={cn("size-[9px] rounded-[2px]", LEVEL_CLASS[level] ?? LEVEL_CLASS[0])}
    />
  );
}

interface HeatmapProps {
  days: readonly ActivityDay[];
  /** Screen-reader summary, e.g. "312 contributions in the last year". */
  summary: string;
  className?: string;
}

export function Heatmap({ days, summary, className }: HeatmapProps) {
  const scroller = useRef<HTMLDivElement>(null);

  // newest week is on the right: start scrolled to it
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  // align the first column to its real weekday (Sunday = row 0)
  const first = days[0];
  const leading = first ? new Date(`${first.date}T00:00:00Z`).getUTCDay() : 0;

  return (
    <div
      ref={scroller}
      role="img"
      aria-label={summary}
      className={cn("overflow-x-auto pb-0.5", className)}
    >
      <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
        {Array.from({ length: leading }, (_, i) => (
          <span key={`pad-${i}`} className="size-[9px]" />
        ))}
        {days.map((day) => (
          <Cell key={day.date} level={day.level} title={`${day.count} on ${day.date}`} />
        ))}
      </div>
    </div>
  );
}

export function HeatmapPreview({ weeks = 26 }: { weeks?: number }) {
  return (
    <div aria-hidden className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
      {Array.from({ length: weeks * 7 }, (_, i) => (
        <Cell key={i} level={0} />
      ))}
    </div>
  );
}

export function HeatmapLegend() {
  return (
    <div aria-hidden className="flex items-center gap-1">
      <span className="text-[10px] text-fg-subtle">Less</span>
      {[0, 1, 2, 3, 4].map((level) => (
        <span key={level} className={cn("size-2 rounded-[2px]", LEVEL_CLASS[level])} />
      ))}
      <span className="text-[10px] text-fg-subtle">More</span>
    </div>
  );
}
