import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** `inline code` → <code>. Everything else stays plain text (no HTML is ever injected). */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <code
        key={i}
        className="rounded bg-surface-strong px-1.5 py-0.5 font-mono text-[0.86em] text-accent"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/**
 * Tiny renderer for problem statements: paragraphs, "- " bullet lists and `code`.
 * Written as React nodes (not innerHTML) so server-provided text can never inject markup.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
  return (
    <div className={cn("space-y-3 text-[13.5px] leading-relaxed text-fg-muted", className)}>
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const bullets = lines.filter((line) => line.startsWith("- "));
        const intro = lines.filter((line) => !line.startsWith("- "));
        return (
          <div key={i} className="space-y-1.5">
            {intro.map((line, j) => (
              <p key={j}>{inline(line)}</p>
            ))}
            {bullets.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 marker:text-fg-subtle">
                {bullets.map((line, j) => (
                  <li key={j}>{inline(line.slice(2))}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
