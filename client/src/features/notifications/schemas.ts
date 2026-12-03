import { z } from "zod";

export const notificationKindSchema = z.enum(["feature", "dsa", "company", "streak", "review"]);
export type NotificationKind = z.infer<typeof notificationKindSchema>;

export const notificationSchema = z.object({
  id: z.string(),
  kind: notificationKindSchema,
  title: z.string(),
  body: z.string(),
  createdAt: z.string(),
  read: z.boolean(),
  href: z.string().optional(),
});
export type AppNotification = z.infer<typeof notificationSchema>;
