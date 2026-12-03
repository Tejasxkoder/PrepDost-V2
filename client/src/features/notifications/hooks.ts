import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationsApi } from "./api";
import type { AppNotification } from "./schemas";

export const notificationKeys = {
  list: ["notifications"] as const,
};

export function useNotifications() {
  return useQuery({
    queryKey: notificationKeys.list,
    queryFn: ({ signal }) => notificationsApi.list(signal),
    staleTime: 30_000,
  });
}

/** Optimistically flips `read` in the cache, rolls back on error. */
function useOptimisticRead<TVars>(
  mutationFn: (vars: TVars) => Promise<void>,
  patch: (list: AppNotification[], vars: TVars) => AppNotification[],
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onMutate: async (vars) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.list });
      const previous = queryClient.getQueryData<AppNotification[]>(notificationKeys.list);
      if (previous) queryClient.setQueryData(notificationKeys.list, patch(previous, vars));
      return { previous };
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(notificationKeys.list, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationKeys.list }),
  });
}

export function useMarkNotificationRead() {
  return useOptimisticRead<string>(notificationsApi.markRead, (list, id) =>
    list.map((n) => (n.id === id ? { ...n, read: true } : n)),
  );
}

export function useMarkAllNotificationsRead() {
  return useOptimisticRead<void>(notificationsApi.markAllRead, (list) =>
    list.map((n) => ({ ...n, read: true })),
  );
}
