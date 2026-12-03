import { z } from "zod";
import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { mockNotificationsApi } from "@/mocks/notifications.mock";
import { notificationSchema, type AppNotification } from "./schemas";

export interface NotificationsApi {
  list(signal?: AbortSignal): Promise<AppNotification[]>;
  markRead(id: string): Promise<void>;
  markAllRead(): Promise<void>;
}

const httpNotificationsApi: NotificationsApi = {
  list: (signal) =>
    apiClient.get("/notifications", { schema: z.array(notificationSchema), signal }),
  markRead: (id) => apiClient.patch<void>(`/notifications/${encodeURIComponent(id)}/read`),
  markAllRead: () => apiClient.patch<void>("/notifications/read-all"),
};

export const notificationsApi: NotificationsApi = env.NEXT_PUBLIC_USE_MOCKS
  ? mockNotificationsApi
  : httpNotificationsApi;
