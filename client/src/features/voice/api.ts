import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import type { CreateInterviewInput } from "@/features/interviews/schemas";
import { mockVoiceApi } from "@/mocks/voice.mock";
import {
  startVoiceResultSchema,
  voiceTurnSchema,
  type StartVoiceResult,
  type VoiceTurn,
} from "./schemas";

export interface VoiceApi {
  start(input: CreateInterviewInput): Promise<StartVoiceResult>;
  sendAnswer(interviewId: string, audio: Blob): Promise<VoiceTurn>;
}

// speech-to-text + the model + text-to-speech in one request
const VOICE_TIMEOUT_MS = 90_000;

const httpVoiceApi: VoiceApi = {
  start: (input) =>
    apiClient.post("/interview-voice/start", input, {
      schema: startVoiceResultSchema,
      timeoutMs: VOICE_TIMEOUT_MS,
    }),
  sendAnswer: (interviewId, audio) => {
    const form = new FormData();
    form.append("audio", audio, `answer.${audio.type.split("/")[1] ?? "webm"}`);
    return apiClient.post(`/interview-voice/${encodeURIComponent(interviewId)}/message`, form, {
      schema: voiceTurnSchema,
      timeoutMs: VOICE_TIMEOUT_MS,
    });
  },
};

export const voiceApi: VoiceApi = env.NEXT_PUBLIC_USE_MOCKS ? mockVoiceApi : httpVoiceApi;
