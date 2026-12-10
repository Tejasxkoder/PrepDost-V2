import type { VoiceApi } from "@/features/voice/api";
import { VOICE_PERSONAS } from "@/features/voice/personas";
import { delay } from "./delay";
import { mockInterviewsApi, mockVoiceChat } from "./interviews.mock";

/**
 * No speech services in mock mode. The interviewer's "voice" is a silent clip whose length matches
 * the text (so the speaking state, waveform and Replay behave like the real thing), and the answer
 * you record is replaced by a scripted transcript, because there is no speech-to-text to run.
 */
const SCRIPTED_ANSWERS = [
  "I would start by clarifying the requirements and constraints, then walk through a simple approach before refining it.",
  "I'd measure first, fix the biggest bottleneck, and verify the improvement with real numbers.",
  "I keep things simple: small, well-named pieces, tests around the risky parts, and a quick review before shipping.",
  "I'd weigh the trade-offs out loud, pick the option that is easiest to change later, and note what I'd revisit.",
  "I'd explain the idea in plain words first, then show the details and the edge cases I would check.",
];

const SAMPLE_RATE = 8000;

function silentWav(text: string): string {
  const seconds = Math.min(9, Math.max(2.4, text.length / 16));
  const samples = Math.round(seconds * SAMPLE_RATE);
  const bytes = new Uint8Array(44 + samples * 2);
  const view = new DataView(bytes.buffer);
  const ascii = (offset: number, value: string) =>
    [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  ascii(0, "RIFF");
  view.setUint32(4, 36 + samples * 2, true);
  ascii(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  ascii(36, "data");
  view.setUint32(40, samples * 2, true);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

export const mockVoiceApi: VoiceApi = {
  async start(input) {
    const created = await mockInterviewsApi.create(input);
    return { ...created, audioBase64: silentWav(created.message), audioMimeType: "audio/wav" };
  },
  async sendAnswer(interviewId) {
    await delay(700); // "transcribing"
    const detail = await mockInterviewsApi.get(interviewId);
    const answered = detail.messages.filter((m) => m.role === "user").length;
    const transcript = SCRIPTED_ANSWERS[answered % SCRIPTED_ANSWERS.length]!;
    const turn = await mockVoiceChat(interviewId, transcript);
    return {
      ...turn,
      transcript,
      audioBase64: silentWav(turn.message),
      audioMimeType: "audio/wav",
    };
  },
  async listVoices() {
    await delay(120);
    return VOICE_PERSONAS.map((p) => ({
      id: p.id,
      name: p.name,
      gender: p.gender,
      accent: p.accent,
      role: p.role,
      trait: p.trait,
      orbStyle: p.orbStyle,
      personality: p.personality,
      previewText: p.previewText,
    }));
  },
  async previewVoice() {
    await delay(250);
    return null;
  },
};
