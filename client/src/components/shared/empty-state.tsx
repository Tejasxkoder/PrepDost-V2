import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="grid place-items-center gap-3 rounded-lg border border-dashed border-border-soft bg-surface px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full border border-border bg-surface-strong text-fg-muted [&_svg]:size-5">
        {icon}
      </span>
      <div>
        <p className="text-[15px] font-semibold">{title}</p>
        <p className="mx-auto mt-1 max-w-sm text-[13px] text-fg-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
