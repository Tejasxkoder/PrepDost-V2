import { z } from "zod";

export const createInterviewSchema = z
  .object({
    type: z.enum(["behavioral", "technical", "dsa", "system-design"], {
      message: "Interview type is required",
    }),
    company: z.string().max(100).optional().default("General"),
    difficulty: z.enum(["easy", "medium", "hard"]).optional().default("medium"),
    voice: z.string().max(64).optional(),
    techStack: z
      .string()
      .trim()
      .min(1, "Technology stack is required")
      .max(160, "Tech stack is too long")
      .optional(),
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
