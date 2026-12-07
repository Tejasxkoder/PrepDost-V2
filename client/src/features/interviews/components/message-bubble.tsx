import { cn } from "@/lib/utils";
import type { ChatMessage } from "../schemas";

export function Bubble({ message }: { message: ChatMessage }) {
  const mine = message.role === "user";
  return (
    <div className={cn("flex gap-2.5", mine && "flex-row-reverse")}>
      <span
        aria-hidden
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full border text-[11px] font-semibold",
          mine
            ? "border-border bg-surface-strong text-fg-muted"
            : "border-accent/40 bg-accent/12 text-accent",
        )}
      >
        {mine ? "You" : "PD"}
      </span>
      <div
        className={cn(
          "max-w-[min(640px,82%)] rounded-md border px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap",
          mine ? "border-accent/25 bg-accent/8 text-fg" : "border-border-soft bg-surface text-fg",
        )}
      >
        <span className="sr-only">{mine ? "You: " : "Interviewer: "}</span>
        {message.content}
      </div>
    </div>
  );
}

export function Typing() {
  return (
    <div className="flex gap-2.5" role="status" aria-label="Interviewer is typing">
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/12 text-[11px] font-semibold text-accent"
      >
        PD
      </span>
      <div className="flex items-center gap-1 rounded-md border border-border-soft bg-surface px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-bounce rounded-full bg-fg-subtle"
            style={{ animationDelay: `${i * 140}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
