"use client";

import { Contrast, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Skeleton } from "@/components/ui/skeleton";
import { useUserStats } from "@/features/user/hooks";
import { useUiStore } from "@/stores/ui-store";
import { NotificationsMenu } from "./notifications-menu";
import { UserMenu } from "./user-menu";

export function Topbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const setPaletteOpen = useUiStore((s) => s.setPaletteOpen);
  const { data: stats, isPending } = useUserStats();

  return (
    <header className="sticky top-0 z-20 border-b border-border-soft bg-bg/90 px-4 pt-[calc(12px+env(safe-area-inset-top,0px))] pb-3 backdrop-blur-[12px] shell:px-10 shell:pt-4">
      <div className="flex flex-wrap items-center gap-2.5 shell:flex-nowrap shell:justify-end">
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="flex min-w-0 flex-[1_1_100%] items-center gap-2 rounded-sm border border-border bg-surface px-3 py-[9px] text-[13px] text-fg-muted shell:min-w-[210px] shell:flex-none"
        >
          <Search className="size-[15px] flex-none text-fg-subtle" />
          <span className="flex-1 truncate text-left">Search problems, companies…</span>
          <Kbd className="max-shell:hidden">Ctrl K</Kbd>
        </button>

        <div className="ml-auto flex items-center gap-2.5 shell:ml-0">
          {isPending ? (
            <Skeleton className="h-[34px] w-[104px] rounded-full" />
          ) : stats ? (
            <div className="flex items-center gap-[7px] rounded-full bg-accent px-4 py-[9px] text-[13px] font-semibold whitespace-nowrap text-on-accent">
              <span aria-hidden>🔥</span>
              <strong className="font-mono font-bold">{stats.streak.current}-day</strong>
              &nbsp;streak
            </div>
          ) : null}

          <NotificationsMenu />

          <Button
            variant="secondary"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Contrast />
          </Button>

          <UserMenu />
        </div>
      </div>
    </header>
  );
}
