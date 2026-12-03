"use client";

import type { Route } from "next";
import { Bell, ChartColumn, Code, Building2, Flame, Sparkles, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "@/features/notifications/hooks";
import type { AppNotification, NotificationKind } from "@/features/notifications/schemas";
import { timeAgo } from "@/lib/time";
import { cn } from "@/lib/utils";

const KIND: Record<NotificationKind, { icon: LucideIcon; tone: string }> = {
  feature: {
    icon: Sparkles,
    tone: "text-[rgb(167,139,250)] bg-[rgba(167,139,250,0.14)] border-[rgba(167,139,250,0.28)]",
  },
  dsa: {
    icon: Code,
    tone: "text-[rgb(56,189,248)] bg-[rgba(56,189,248,0.14)] border-[rgba(56,189,248,0.28)]",
  },
  company: {
    icon: Building2,
    tone: "text-[rgb(251,191,36)] bg-[rgba(251,191,36,0.14)] border-[rgba(251,191,36,0.28)]",
  },
  streak: {
    icon: Flame,
    tone: "text-[rgb(251,113,133)] bg-[rgba(251,113,133,0.14)] border-[rgba(251,113,133,0.28)]",
  },
  review: {
    icon: ChartColumn,
    tone: "text-[rgb(74,222,128)] bg-[rgba(74,222,128,0.14)] border-[rgba(74,222,128,0.28)]",
  },
};

export function NotificationsMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: items, isPending } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();
  const unread = items?.some((n) => !n.read) ?? false;

  const openItem = (n: AppNotification) => {
    if (!n.read) markRead.mutate(n.id);
    setOpen(false);
    if (n.href) router.push(n.href as Route);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="secondary" size="icon" className="relative" aria-label="Notifications">
          <Bell />
          {unread ? (
            <span className="absolute top-[7px] right-[7px] size-[7px] rounded-full border-[1.5px] border-bg-elevated bg-rose" />
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex items-center justify-between border-b border-border-soft px-4 py-[13px] text-sm font-semibold">
          Notifications
          <button
            type="button"
            onClick={() => markAll.mutate()}
            disabled={!unread}
            className="text-xs font-medium text-accent disabled:opacity-40"
          >
            Mark all read
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto">
          {isPending ? (
            <div className="space-y-3 p-4">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          ) : items && items.length > 0 ? (
            items.map((n) => {
              const { icon: Icon, tone } = KIND[n.kind];
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => openItem(n)}
                  className="relative flex w-full gap-3 border-b border-border-soft px-4 py-3 text-left transition-colors hover:bg-surface"
                >
                  <span
                    className={cn(
                      "grid size-[34px] flex-none place-items-center rounded-sm border",
                      tone,
                    )}
                  >
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-[13px]">{n.title}</strong>
                    <span className="my-0.5 block text-[12.5px] text-fg-muted">{n.body}</span>
                    <small className="text-[11px] text-fg-subtle">{timeAgo(n.createdAt)}</small>
                  </span>
                  {!n.read ? (
                    <span
                      aria-label="Unread"
                      className="absolute top-4 right-4 size-[7px] rounded-full bg-accent"
                    />
                  ) : null}
                </button>
              );
            })
          ) : (
            <p className="p-6 text-center text-[13px] text-fg-subtle">You&apos;re all caught up.</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
