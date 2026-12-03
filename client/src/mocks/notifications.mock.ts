import type { NotificationsApi } from "@/features/notifications/api";
import type { AppNotification } from "@/features/notifications/schemas";
import { delay } from "./delay";
import { MOCK_NOTIFICATIONS } from "./data/notifications";

// In-memory so mark-as-read survives refetches during a session.
let store: AppNotification[] = MOCK_NOTIFICATIONS.map((n) => ({ ...n }));

export const mockNotificationsApi: NotificationsApi = {
  async list() {
    await delay(200);
    return store.map((n) => ({ ...n }));
  },
  async markRead(id) {
    await delay(120);
    store = store.map((n) => (n.id === id ? { ...n, read: true } : n));
  },
  async markAllRead() {
    await delay(120);
    store = store.map((n) => ({ ...n, read: true }));
  },
};
