import type { Metadata } from "next";
import { InterviewsView } from "@/features/interviews/components/interviews-view";

export const metadata: Metadata = { title: "AI Interviews" };

export default function InterviewsPage() {
  return <InterviewsView />;
}
