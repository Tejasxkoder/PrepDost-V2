import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { CreateInterviewInput } from "@/features/interviews/schemas";
import { mockVoiceApi } from "@/mocks/voice.mock";
import {
  remoteVoiceListSchema,
  startVoiceResultSchema,
  voiceTurnSchema,
  type RemoteVoice,
  type StartVoiceResult,
  type VoiceTurn,
} from "./schemas";

export interface VoiceApi {
  start(input: CreateInterviewInput): Promise<StartVoiceResult>;
  sendAnswer(interviewId: string, audio: Blob, voice?: string): Promise<VoiceTurn>;
  listVoices(signal?: AbortSignal): Promise<RemoteVoice[]>;
  previewVoice(voice: string, text: string, signal?: AbortSignal): Promise<Blob | null>;
}

// speech-to-text + the model + text-to-speech in one request
const VOICE_TIMEOUT_MS = 90_000;

const httpVoiceApi: VoiceApi = {
  start: (input) =>
    apiClient.post("/interview-voice/start", input, {
      schema: startVoiceResultSchema,
      timeoutMs: VOICE_TIMEOUT_MS,
    }),
  sendAnswer: (interviewId, audio, voice) => {
    const form = new FormData();
    form.append("audio", audio, `answer.${audio.type.split("/")[1] ?? "webm"}`);
    if (voice) form.append("voice", voice);
    return apiClient.post(`/interview-voice/${encodeURIComponent(interviewId)}/message`, form, {
      schema: voiceTurnSchema,
      timeoutMs: VOICE_TIMEOUT_MS,
    });
  },
  listVoices: (signal) =>
    apiClient.get("/voice/voices", {
      schema: remoteVoiceListSchema,
      signal,
    }),
  previewVoice: async (voice, text, signal) => {
    const base = env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, "");
    const response = await fetch(`${base}/voice/speak`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voice, text }),
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(20_000)])
        : AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      throw new ApiError(`Couldn't preview voice (${response.status})`, response.status);
    }
    return response.blob();
  },
};

export const voiceApi: VoiceApi = env.NEXT_PUBLIC_USE_MOCKS ? mockVoiceApi : httpVoiceApi;
