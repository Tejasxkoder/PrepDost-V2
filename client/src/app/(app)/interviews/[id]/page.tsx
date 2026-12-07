import type { Metadata } from "next";
import { ChatRoom } from "@/features/interviews/components/chat-room";

export const metadata: Metadata = { title: "Interview" };

export default async function InterviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChatRoom id={id} />;
}
