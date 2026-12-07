import type { Metadata } from "next";
import { VoiceSession } from "@/features/voice/components/voice-session";

export const metadata: Metadata = { title: "Voice interview" };

export default async function VoiceSessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VoiceSession id={id} />;
}
