import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userKeys } from "@/features/user/hooks";
import { interviewsApi } from "./api";
import type { ChatMessage, ChatResult, InterviewDetail } from "./schemas";

export const interviewKeys = {
  all: ["interviews"] as const,
  list: () => [...interviewKeys.all, "list"] as const,
  detail: (id: string) => [...interviewKeys.all, "detail", id] as const,
};

export function useInterviews() {
  return useQuery({
    queryKey: interviewKeys.list(),
    queryFn: ({ signal }) => interviewsApi.list(signal),
  });
}

export function useInterview(id: string) {
  return useQuery({
    queryKey: interviewKeys.detail(id),
    queryFn: ({ signal }) => interviewsApi.get(id, signal),
  });
}

export function useCreateInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: interviewsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: interviewKeys.list() }),
  });
}

/** Applies one chat turn to a cached interview: new messages, and the result if it ended. */
export function applyTurn(
  interview: InterviewDetail,
  turn: {
    user?: ChatMessage;
    assistant: ChatMessage;
    result?: Pick<ChatResult, "isComplete" | "feedback">;
  },
): InterviewDetail {
  const messages = [...interview.messages, ...(turn.user ? [turn.user] : []), turn.assistant];
  return {
    ...interview,
    messages,
    totalMessages: messages.length,
    ...(turn.result?.isComplete
      ? { status: "completed" as const, feedback: turn.result.feedback ?? interview.feedback }
      : {}),
  };
}

export function useSendMessage(id: string) {
  const queryClient = useQueryClient();
  const key = interviewKeys.detail(id);

  return useMutation({
    mutationFn: (message: string) => interviewsApi.chat(id, message),
    // show the user's message instantly; roll back if the request fails
    onMutate: async (message) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<InterviewDetail>(key);
      if (previous) {
        queryClient.setQueryData<InterviewDetail>(key, {
          ...previous,
          messages: [
            ...previous.messages,
            { role: "user", content: message, timestamp: new Date().toISOString() },
          ],
        });
      }
      return { previous };
    },
    onError: (_error, _message, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous);
    },
    onSuccess: (result) => {
      const current = queryClient.getQueryData<InterviewDetail>(key);
      if (current) {
        queryClient.setQueryData(
          key,
          applyTurn(current, {
            assistant: {
              role: "assistant",
              content: result.message,
              timestamp: new Date().toISOString(),
            },
            result,
          }),
        );
      }
      if (result.isComplete) {
        void queryClient.invalidateQueries({ queryKey: interviewKeys.list() });
        void queryClient.invalidateQueries({ queryKey: userKeys.all });
      }
    },
  });
}

export function useAbandonInterview(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => interviewsApi.abandon(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: interviewKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: interviewKeys.list() });
    },
  });
}

export function useDeleteInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: interviewsApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: interviewKeys.all }),
  });
}
