"use client";

import { useEffect, useMemo, useState, type MutableRefObject } from "react";
import { cn } from "@/lib/utils";
import { wordStartFractions } from "../word-timing";

interface SpokenCaptionProps {
  text: string;
  speaking: boolean;
  progressRef: MutableRefObject<number>;
  className?: string;
}

interface Paragraph {
  words: string[];
  start: number;
}

interface Word {
  value: string;
  start: number;
}

/**
 * Karaoke-style question caption: words light up in step with the interviewer's audio.
 * Timing is derived from playback progress weighted by word length, so it stays in sync
 * with the orb's per-word pulse without any extra network or timing data.
 */
export function SpokenCaption({ text, speaking, progressRef, className }: SpokenCaptionProps) {
  const paragraphs = useMemo<Paragraph[]>(() => {
    const parts = text
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
    const result: Paragraph[] = [];
    let cursor = 0;
    for (const part of parts) {
      const words = part.split(/\s+/);
      result.push({ words, start: cursor });
      cursor += words.length;
    }
    return result;
  }, [text]);

  const words = useMemo<Word[]>(() => {
    const flat = paragraphs.flatMap((paragraph) => paragraph.words);
    const starts = wordStartFractions(flat);
    return flat.map((value, i) => ({ value, start: starts[i]! }));
  }, [paragraphs]);

  const [active, setActive] = useState(-1);
  const shownActive = speaking ? active : -1;

  useEffect(() => {
    if (!speaking) return;
    let raf = 0;
    let last = -2;
    const tick = () => {
      const progress = Math.min(1, Math.max(0, progressRef.current));
      let index = -1;
      for (let i = 0; i < words.length; i++) {
        if (progress >= words[i]!.start) index = i;
        else break;
      }
      if (index !== last) {
        last = index;
        setActive(index);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speaking, words, progressRef]);

  return (
    <div className={cn("relative", className)}>
      {/* Full sentence for screen readers; the visible words are decorative karaoke spans. */}
      <span className="sr-only">{text}</span>
      <div aria-hidden className="space-y-1">
        {paragraphs.map((paragraph, p) => (
          <p key={p}>
            {paragraph.words.map((value, i) => {
              const index = paragraph.start + i;
              const done = shownActive >= 0 && index < shownActive;
              const current = index === shownActive;
              return (
                <span
                  key={`${p}-${i}`}
                  className={cn(
                    "transition-colors duration-500 ease-out",
                    current && "text-accent",
                    done && "text-fg-muted",
                  )}
                >
                  {value}
                  {i < paragraph.words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </div>
  );
}
