import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProblemsView } from "@/features/problems/components/problems-view";

export const metadata: Metadata = { title: "DSA Practice" };

export default function DsaPage() {
  return (
    <>
      <PageHeader
        title="DSA Practice"
        description="Solve problems in the browser. Run samples, submit, get an AI review."
      />
      <ProblemsView />
    </>
  );
}
