import { cn } from "@/lib/utils";
import { passwordStrength } from "../schemas";

const BAR_COLORS = ["", "bg-rose", "bg-amber", "bg-accent", "bg-accent"] as const;

export function PasswordStrength({ value }: { value: string }) {
  const strength = passwordStrength(value);
  return (
    <>
      <div aria-hidden className="mb-1.5 flex gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <i
            key={step}
            className={cn(
              "h-[3px] flex-1 rounded-[3px] bg-border transition-colors",
              strength >= step && BAR_COLORS[strength],
            )}
          />
        ))}
      </div>
      <p className="mb-3 text-[11px] text-fg-subtle">
        Use 8+ characters with an uppercase letter and a number
      </p>
    </>
  );
}
