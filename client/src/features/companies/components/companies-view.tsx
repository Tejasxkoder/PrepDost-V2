"use client";

import { Building2, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { useCompanies } from "../hooks";
import { QuestionSuggestion } from "./question-suggestion";

export function CompaniesView() {
  const { data, isPending, error, refetch } = useCompanies();
  const [query, setQuery] = useState("");
  const visible = (data ?? []).filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title="Company Prep"
        description="Problems asked by specific companies, plus mock interviews tailored to them."
      />

      <div className="relative mb-5 max-w-md">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search companies…"
          aria-label="Search companies"
          className="w-full rounded-sm border border-border bg-surface-strong py-[10px] pr-3.5 pl-10 text-sm text-fg transition-colors outline-none placeholder:text-fg-subtle focus:border-accent/60"
        />
      </div>

      <QuestionSuggestion />

      {isPending ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-busy>
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-[84px] rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="rounded-lg border border-rose/25 bg-rose/6 p-5 text-[13px]">
          <p className="mb-3 text-fg-muted">{getErrorMessage(error, "Couldn’t load companies.")}</p>
          <Button size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<Building2 />}
          title={data.length === 0 ? "No company data yet" : "No company matches"}
          description={
            data.length === 0
              ? "Companies appear here once problems are tagged with them."
              : "Try a different spelling."
          }
        />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((company) => (
            <li key={company.slug}>
              <Link
                href={ROUTES.company(company.slug)}
                className="group flex items-center gap-3.5 rounded-lg border border-border-soft bg-surface p-4 transition-colors hover:border-accent/30"
              >
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-surface-strong text-[17px] font-semibold text-accent"
                >
                  {company.name.charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[14.5px] font-semibold group-hover:text-accent">
                    {company.name}
                  </span>
                  <span className="text-xs text-fg-subtle">
                    {company.problemCount} {company.problemCount === 1 ? "problem" : "problems"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
