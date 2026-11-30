import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="mb-1 text-[26px] font-semibold tracking-[-0.015em]">{title}</h1>
        {description ? <p className="text-[14.5px] text-fg-muted">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}
