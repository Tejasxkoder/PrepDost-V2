import type { Metadata } from "next";
import { Workspace } from "@/features/problems/components/workspace";

export const metadata: Metadata = { title: "Solve" };

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Workspace slug={slug} />;
}
