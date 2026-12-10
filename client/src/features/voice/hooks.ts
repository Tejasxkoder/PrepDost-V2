import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applyTurn, interviewKeys } from "@/features/interviews/hooks";
import type { InterviewDetail } from "@/features/interviews/schemas";
import { userKeys } from "@/features/user/hooks";
import { voiceApi } from "./api";

export function useStartVoiceInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: voiceApi.start,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: interviewKeys.list() }),
  });
}

/** Sends a recorded answer; writes what was heard and the interviewer's reply into the interview cache. */
export function useSendVoiceAnswer(id: string) {
  const queryClient = useQueryClient();
  const key = interviewKeys.detail(id);

  return useMutation({
    mutationFn: ({ audio, voice }: { audio: Blob; voice?: string }) =>
      voiceApi.sendAnswer(id, audio, voice),
    onSuccess: (turn) => {
      const current = queryClient.getQueryData<InterviewDetail>(key);
      const now = new Date().toISOString();
      if (current) {
        queryClient.setQueryData(
          key,
          applyTurn(current, {
            user: { role: "user", content: turn.transcript || "(inaudible)", timestamp: now },
            assistant: { role: "assistant", content: turn.message, timestamp: now },
            result: turn,
          }),
        );
      } else {
        void queryClient.invalidateQueries({ queryKey: key });
      }
      if (turn.isComplete) {
        void queryClient.invalidateQueries({ queryKey: interviewKeys.list() });
        void queryClient.invalidateQueries({ queryKey: userKeys.all });
      }
    },
  });
}
