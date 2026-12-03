import type { AppNotification } from "@/features/notifications/schemas";

const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
const HOUR = 3_600_000;

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    kind: "feature",
    title: "New feature",
    body: "Voice Interview 2.0 is now live",
    createdAt: ago(2 * HOUR),
    read: false,
    href: "/voice",
  },
  {
    id: "n2",
    kind: "dsa",
    title: "New DSA problems",
    body: "5 Google questions added (LRU Cache…)",
    createdAt: ago(5 * HOUR),
    read: false,
    href: "/dsa",
  },
  {
    id: "n3",
    kind: "company",
    title: "Company Prep",
    body: "Razorpay set was updated",
    createdAt: ago(26 * HOUR),
    read: true,
    href: "/companies",
  },
  {
    id: "n4",
    kind: "streak",
    title: "Streak milestone",
    body: "7 day streak achieved",
    createdAt: ago(28 * HOUR),
    read: true,
    href: "/dashboard",
  },
  {
    id: "n5",
    kind: "review",
    title: "Interview reviewed",
    body: "Your Razorpay interview AI feedback is ready",
    createdAt: ago(50 * HOUR),
    read: true,
    href: "/dashboard",
  },
];
