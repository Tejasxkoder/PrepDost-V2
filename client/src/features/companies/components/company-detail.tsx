"use client";

import { ArrowLeft, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { NewInterviewDialog } from "@/features/interviews/components/new-interview-dialog";
import { ProblemsView } from "@/features/problems/components/problems-view";
import { useCompanies } from "../hooks";

export function CompanyDetail({ slug }: { slug: string }) {
  const { data, isPending } = useCompanies();
  const [interviewOpen, setInterviewOpen] = useState(false);
  const company = data?.find((c) => c.slug === slug);

  if (isPending) return <Skeleton className="h-40 rounded-lg" aria-busy />;

  if (!company) {
    return (
      <div role="alert" className="rounded-lg border border-border-soft bg-surface p-8 text-center">
        <p className="font-semibold">Company not found</p>
        <p className="mt-1 text-[13px] text-fg-muted">
          We don’t have problems tagged with this company yet.
        </p>
        <Button asChild variant="secondary" className="mt-4">
          <Link href={ROUTES.companies}>All companies</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
        <Link href={ROUTES.companies}>
          <ArrowLeft className="size-4" /> All companies
        </Link>
      </Button>
      <PageHeader
        title={company.name}
        description={`${company.problemCount} ${company.problemCount === 1 ? "problem" : "problems"} asked at ${company.name}.`}
        actions={
          <Button variant="primary" onClick={() => setInterviewOpen(true)}>
            <MessagesSquare className="size-4" />
            Mock interview for {company.name}
          </Button>
        }
      />
      <ProblemsView company={company.name} />
      <NewInterviewDialog
        open={interviewOpen}
        onOpenChange={setInterviewOpen}
        defaults={{ company: company.name }}
      />
    </>
  );
}
