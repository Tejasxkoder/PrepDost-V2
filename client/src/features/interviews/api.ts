import { z } from "zod";
import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { mockInterviewsApi } from "@/mocks/interviews.mock";
import {
  chatResultSchema,
  createInterviewResultSchema,
  interviewDetailSchema,
  interviewSummarySchema,
  type ChatResult,
  type CreateInterviewInput,
  type CreateInterviewResult,
  type InterviewDetail,
  type InterviewSummary,
} from "./schemas";

export interface InterviewsApi {
  list(signal?: AbortSignal): Promise<InterviewSummary[]>;
  get(id: string, signal?: AbortSignal): Promise<InterviewDetail>;
  create(input: CreateInterviewInput): Promise<CreateInterviewResult>;
  chat(id: string, message: string): Promise<ChatResult>;
  abandon(id: string): Promise<void>;
  remove(id: string): Promise<void>;
}

const AI_TIMEOUT_MS = 60_000; // the model (and the final feedback pass) can be slow

const httpInterviewsApi: InterviewsApi = {
  list: (signal) =>
    apiClient.get("/interviews", { schema: z.array(interviewSummarySchema), signal }),
  get: (id, signal) =>
    apiClient.get(`/interviews/${encodeURIComponent(id)}`, {
      schema: interviewDetailSchema,
      signal,
    }),
  create: (input) =>
    apiClient.post("/interviews", input, {
      schema: createInterviewResultSchema,
      timeoutMs: AI_TIMEOUT_MS,
    }),
  chat: (id, message) =>
    apiClient.post(
      `/interviews/${encodeURIComponent(id)}/chat`,
      { message },
      { schema: chatResultSchema, timeoutMs: AI_TIMEOUT_MS },
    ),
  abandon: async (id) => {
    await apiClient.patch(`/interviews/${encodeURIComponent(id)}/abandon`);
  },
  remove: async (id) => {
    await apiClient.delete(`/interviews/${encodeURIComponent(id)}`);
  },
};

export const interviewsApi: InterviewsApi = env.NEXT_PUBLIC_USE_MOCKS
  ? mockInterviewsApi
  : httpInterviewsApi;
