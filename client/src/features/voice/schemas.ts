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

export const remoteVoiceSchema = z.object({
  id: z.string(),
  name: z.string(),
  gender: z.enum(["masculine", "feminine"]),
  accent: z.string(),
  role: z.string(),
  trait: z.string().optional(),
  orbStyle: z.string().optional(),
  personality: z.string(),
  previewText: z.string(),
});
export const remoteVoiceListSchema = z.array(remoteVoiceSchema);
export type RemoteVoice = z.infer<typeof remoteVoiceSchema>;
