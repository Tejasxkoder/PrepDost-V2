"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { useCompanies } from "@/features/companies/hooks";
import { cn } from "@/lib/utils";
import { INTERVIEW_TYPES, interviewSetupSchema, type InterviewSetupValues } from "../schemas";
import { TYPE_ICON } from "../type-icons";

interface SetupFormProps {
  defaults?: Partial<InterviewSetupValues>;
  submitLabel: string;
  pending?: boolean;
  onSubmit: (values: InterviewSetupValues) => void;
  onCancel?: () => void;
}

/** Interview type / company / difficulty. Shared by the text and the voice interview flows. */
export function SetupForm({ defaults, submitLabel, pending, onSubmit, onCancel }: SetupFormProps) {
  const [values, setValues] = useState<InterviewSetupValues>({
    type: defaults?.type ?? "behavioral",
    company: defaults?.company ?? "",
    difficulty: defaults?.difficulty ?? "medium",
    techStack: defaults?.techStack ?? "",
  });
  const [error, setError] = useState<{ field?: string; message: string }>();
  const companies = useCompanies();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = interviewSetupSchema.safeParse(values);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return setError({
        field: issue?.path[0]?.toString(),
        message: issue?.message ?? "Check your details.",
      });
    }
    setError(undefined);
    onSubmit(parsed.data);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-[12.5px] text-fg-subtle">Interview type</legend>
        <div className="grid grid-cols-2 gap-2">
          {INTERVIEW_TYPES.map(({ value, label, hint }) => {
            const Icon = TYPE_ICON[value];
            const active = values.type === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setValues((v) => ({ ...v, type: value }))}
                className={cn(
                  "flex flex-col items-start gap-1.5 rounded-md border p-3 text-left transition-colors",
                  active
                    ? "border-accent/50 bg-accent/10"
                    : "border-border bg-surface hover:border-accent/30",
                )}
              >
                <Icon className={cn("size-[18px]", active ? "text-accent" : "text-fg-muted")} />
                <span className="text-[13px] font-semibold">{label}</span>
                <span className="text-[11.5px] leading-snug text-fg-subtle">{hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="setup-company" className="mb-2 block text-[12.5px] text-fg-subtle">
          Target company <span className="text-fg-subtle/70">(optional)</span>
        </label>
        <input
          id="setup-company"
          list="setup-company-options"
          value={values.company}
          onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
          maxLength={100}
          placeholder="e.g. Google, Razorpay… or leave blank"
          autoComplete="off"
          aria-invalid={error?.field === "company"}
          className="w-full rounded-sm border border-border bg-surface-strong px-3.5 py-[11px] text-sm text-fg transition-colors outline-none placeholder:text-fg-subtle focus:border-accent/60"
        />
        <datalist id="setup-company-options">
          {companies.data?.map((company) => (
            <option key={company.slug} value={company.name} />
          ))}
        </datalist>
        {error?.field === "company" ? (
          <p role="alert" className="mt-1.5 text-xs text-rose">
            {error.message}
          </p>
        ) : null}
      </div>

      {values.type === "technical" ? (
        <div>
          <label htmlFor="setup-tech-stack" className="mb-2 block text-[12.5px] text-fg-subtle">
            Technology stack <span className="text-fg-subtle/70">(required)</span>
          </label>
          <input
            id="setup-tech-stack"
            value={values.techStack ?? ""}
            onChange={(e) => setValues((v) => ({ ...v, techStack: e.target.value }))}
            maxLength={160}
            required
            placeholder="e.g. React, TypeScript, Node.js, PostgreSQL"
            autoComplete="off"
            aria-invalid={error?.field === "techStack"}
            className="w-full rounded-sm border border-border bg-surface-strong px-3.5 py-[11px] text-sm text-fg transition-colors outline-none placeholder:text-fg-subtle focus:border-accent/60"
          />
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-fg-subtle">
            Questions will focus on these technologies and how they work together.
          </p>
          {error?.field === "techStack" ? (
            <p role="alert" className="mt-1.5 text-xs text-rose">
              {error.message}
            </p>
          ) : null}
        </div>
      ) : null}

      {error && error.field !== "company" && error.field !== "techStack" ? (
        <p role="alert" className="text-xs text-rose">
          {error.message}
        </p>
      ) : null}

      <div>
        <p className="mb-2 text-[12.5px] text-fg-subtle">Difficulty</p>
        <Segmented
          label="Difficulty"
          value={values.difficulty}
          onChange={(difficulty) => setValues((v) => ({ ...v, difficulty }))}
          options={[
            { value: "easy", label: "Easy" },
            { value: "medium", label: "Medium" },
            { value: "hard", label: "Hard" },
          ]}
        />
      </div>

      <div className="flex justify-end gap-2 pt-1">
        {onCancel ? (
          <Button variant="ghost" onClick={onCancel} disabled={pending}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? "Starting…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
