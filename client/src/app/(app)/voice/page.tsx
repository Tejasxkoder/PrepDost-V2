import type { Metadata } from "next";
import { VoiceStart } from "@/features/voice/components/voice-start";

export const metadata: Metadata = { title: "Voice Mode" };

export default function VoicePage() {
  return <VoiceStart />;
}
