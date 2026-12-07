import { z } from "zod";
import { chatResultSchema, createInterviewResultSchema } from "@/features/interviews/schemas";

const audio = {
  audioBase64: z.string().default(""),
  audioMimeType: z.string().default("audio/wav"),
};

export const startVoiceResultSchema = createInterviewResultSchema.extend(audio);
export type StartVoiceResult = z.infer<typeof startVoiceResultSchema>;

export const voiceTurnSchema = chatResultSchema.extend({
  transcript: z.string().default(""),
  ...audio,
});
export type VoiceTurn = z.infer<typeof voiceTurnSchema>;
