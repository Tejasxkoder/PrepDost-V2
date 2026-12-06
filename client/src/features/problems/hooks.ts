import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationKeys } from "@/features/notifications/hooks";
import { userKeys } from "@/features/user/hooks";
import { problemsApi } from "./api";
import type { ProblemListParams } from "./schemas";

export const problemKeys = {
  all: ["problems"] as const,
  list: (params: ProblemListParams) => [...problemKeys.all, "list", params] as const,
  detail: (slug: string) => [...problemKeys.all, "detail", slug] as const,
  submissions: (problemId: string) => [...problemKeys.all, "submissions", problemId] as const,
};

export function useProblems(
  params: ProblemListParams = {},
  options: { enabled?: boolean; keepPrevious?: boolean } = {},
) {
  return useQuery({
    queryKey: problemKeys.list(params),
    queryFn: ({ signal }) => problemsApi.list(params, signal),
    enabled: options.enabled,
    placeholderData: options.keepPrevious ? keepPreviousData : undefined,
  });
}

export function useProblem(slug: string) {
  return useQuery({
    queryKey: problemKeys.detail(slug),
    queryFn: ({ signal }) => problemsApi.detail(slug, signal),
    staleTime: 5 * 60_000,
  });
}

export function useRunCode() {
  return useMutation({ mutationFn: problemsApi.run });
}

export function useSubmitCode(slug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: problemsApi.submit,
    onSuccess: (submission, input) => {
      void queryClient.invalidateQueries({ queryKey: problemKeys.submissions(input.problemId) });
      void queryClient.invalidateQueries({ queryKey: problemKeys.detail(slug) });
      // a solved problem changes stats, streak and can raise notifications
      if (submission.status === "accepted") {
        void queryClient.invalidateQueries({ queryKey: userKeys.all });
        void queryClient.invalidateQueries({ queryKey: notificationKeys.list });
      }
    },
  });
}

export function useSubmissions(problemId: string | undefined) {
  return useQuery({
    queryKey: problemKeys.submissions(problemId ?? ""),
    queryFn: ({ signal }) => problemsApi.submissions(problemId!, signal),
    enabled: Boolean(problemId),
  });
}
