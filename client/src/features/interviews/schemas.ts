import { z } from "zod";
import { difficultySchema } from "@/features/problems/schemas";

export const interviewTypeSchema = z.enum(["behavioral", "technical", "dsa", "system-design"]);
export type InterviewType = z.infer<typeof interviewTypeSchema>;

export const INTERVIEW_TYPES: readonly { value: InterviewType; label: string; hint: string }[] = [
  { value: "behavioral", label: "Behavioral", hint: "Teamwork, conflict, leadership" },
  { value: "technical", label: "Technical", hint: "Core concepts and your stack" },
  { value: "dsa", label: "DSA", hint: "Algorithms and problem solving" },
  { value: "system-design", label: "System design", hint: "Architecture and trade-offs" },
];

export const INTERVIEW_TYPE_LABEL: Record<InterviewType, string> = {
  behavioral: "Behavioral",
  technical: "Technical",
  dsa: "DSA",
  "system-design": "System design",
};

/** The server ends an interview after this many messages (both sides) and writes the feedback. */
export const INTERVIEW_MESSAGE_LIMIT = 10;
export const VOICE_INTERVIEW_QUESTION_LIMIT = 7;
export const VOICE_INTERVIEW_MESSAGE_LIMIT = VOICE_INTERVIEW_QUESTION_LIMIT * 2;

export const interviewStatusSchema = z.enum(["in-progress", "completed", "abandoned"]);
export type InterviewStatus = z.infer<typeof interviewStatusSchema>;

export const feedbackSchema = z.object({
  overallScore: z.number().default(0),
  communicationScore: z.number().default(0),
  technicalScore: z.number().default(0),
  problemSolvingScore: z.number().default(0),
  strengths: z.array(z.string()).default([]),
  weaknesses: z.array(z.string()).default([]),
  suggestions: z.array(z.string()).default([]),
  summary: z.string().default(""),
});
export type Feedback = z.infer<typeof feedbackSchema>;

export const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.string().optional(),
});
export type ChatMessage = z.infer<typeof messageSchema>;

const baseFields = {
  _id: z.string(),
  type: interviewTypeSchema,
  company: z.string().default("General"),
  difficulty: difficultySchema,
  status: interviewStatusSchema,
  voice: z.string().optional(),
  techStack: z.string().optional(),
  totalMessages: z.number().default(0),
  durationMinutes: z.number().nullish(),
  feedback: feedbackSchema.nullish(),
  createdAt: z.string(),
};

/** `GET /interviews` rows (messages are omitted by the server). */
export const interviewSummarySchema = z
  .object(baseFields)
  .transform(({ _id, ...rest }) => ({ id: _id, ...rest }));
export type InterviewSummary = z.output<typeof interviewSummarySchema>;

/** `GET /interviews/:id` */
export const interviewDetailSchema = z
  .object({ ...baseFields, messages: z.array(messageSchema).default([]) })
  .transform(({ _id, ...rest }) => ({ id: _id, ...rest }));
export type InterviewDetail = z.output<typeof interviewDetailSchema>;

/** `POST /interviews` and the voice `start` share this core. */
export const createInterviewResultSchema = z.object({
  interviewId: z.string(),
  message: z.string(),
  type: interviewTypeSchema,
  company: z.string(),
  difficulty: difficultySchema,
  voice: z.string().optional(),
});
export type CreateInterviewResult = z.infer<typeof createInterviewResultSchema>;

export const chatResultSchema = z.object({
  message: z.string(),
  isComplete: z.boolean().default(false),
  feedback: feedbackSchema.nullish(),
  voice: z.string().optional(),
});
export type ChatResult = z.infer<typeof chatResultSchema>;

export interface CreateInterviewInput {
  type: InterviewType;
  company?: string;
  difficulty?: z.infer<typeof difficultySchema>;
  voice?: string;
  techStack?: string;
}

/** Everything the setup form edits. */
export const interviewSetupSchema = z
  .object({
    type: interviewTypeSchema,
    company: z.string().trim().max(100, "Company name is too long"),
    difficulty: difficultySchema,
    techStack: z.string().trim().max(160, "Tech stack is too long").optional(),
  })
  .superRefine((values, context) => {
    if (values.type === "technical" && !values.techStack) {
      context.addIssue({
        code: "custom",
        path: ["techStack"],
        message: "Add your tech stack for targeted questions.",
      });
    }
  });
export type InterviewSetupValues = z.infer<typeof interviewSetupSchema>;

/** "" → "General", as the backend defaults it. */
export function toCreateInput(values: InterviewSetupValues): CreateInterviewInput {
  return {
    type: values.type,
    difficulty: values.difficulty,
    company: values.company || "General",
    ...(values.type === "technical" && values.techStack?.trim()
      ? { techStack: values.techStack.trim() }
      : {}),
  };
}
