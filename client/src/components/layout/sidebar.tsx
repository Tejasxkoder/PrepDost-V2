"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Star } from "lucide-react";
import { useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { UserAvatar } from "@/components/shared/user-avatar";
import { isActivePath, NAV_ITEMS } from "@/config/nav";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { useSession } from "@/features/auth/hooks";
import { cn } from "@/lib/utils";

/**
 * Desktop rail: 72px collapsed, 260px expanded on hover / keyboard focus.
 * Hidden below 861px (the bottom bar takes over).
 */
export function Sidebar() {
  const pathname = usePathname();
  const { data: user } = useSession();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const schedule = (next: boolean, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  };

  const onPointerEnter = (e: PointerEvent) => e.pointerType === "mouse" && schedule(true, 120);
  const onPointerLeave = (e: PointerEvent) => e.pointerType === "mouse" && schedule(false, 180);
  const onFocus = () => schedule(true, 0);
  const onBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) schedule(false, 0);
  };

  const label = cn(
    "whitespace-nowrap opacity-0 transition-opacity duration-150 group-data-[open=true]/side:opacity-100 group-data-[open=true]/side:delay-75 group-data-[open=true]/side:duration-200",
  );

  return (
    <aside
      data-open={open}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      className={cn(
        "group/side sticky top-0 z-30 hidden h-dvh flex-none flex-col gap-6 overflow-x-hidden overflow-y-auto border-r border-border-soft bg-bg-elevated px-3.5 pt-7 pb-[18px] transition-[width] duration-[230ms] shell:flex",
        open ? "w-[260px]" : "w-[72px]",
      )}
    >
      <Link
        href={ROUTES.dashboard}
        className="flex items-center gap-2.5 px-[5px]"
        aria-label={`${SITE.name} home`}
      >
        <span className="flex size-[34px] flex-none items-center justify-center">
          <Image
            src="/logo.png"
            alt=""
            width={34}
            height={34}
            priority
            className="size-full object-contain"
          />
        </span>
        <span className={cn("text-base font-semibold tracking-[-0.01em]", label)}>{SITE.name}</span>
      </Link>

      <nav aria-label="Main" className="flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ href, label: text, icon: Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              title={text}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-accent/10 text-accent"
                  : "text-fg-muted hover:bg-surface hover:text-fg",
              )}
            >
              <Icon className="size-[18px] flex-none" />
              <span className={label}>{text}</span>
            </Link>
          );
        })}
      </nav>

      <a
        href={SITE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={open ? 0 : -1}
        className={cn(
          "mt-auto -mb-3 flex min-w-[232px] flex-none items-center gap-2 rounded-sm border border-border bg-bg-elevated px-3 py-[9px] text-[12.5px] font-medium text-fg-muted opacity-0 transition-colors group-data-[open=true]/side:opacity-100 hover:border-accent hover:bg-accent/8 hover:text-accent",
          !open && "pointer-events-none",
        )}
      >
        <Star className="size-[15px]" />
        <span>Star on GitHub</span>
        <ExternalLink className="ml-auto size-[13px]" />
      </a>

      <Link
        href={ROUTES.profile}
        className="flex items-center gap-2.5 rounded-md border-t border-border-soft px-[7px] pt-4 pb-2.5 transition-colors hover:bg-surface"
      >
        <UserAvatar user={user} className="size-[30px] text-xs" />
        <span className={cn("flex flex-col leading-tight", label)}>
          <span className="max-w-[170px] truncate text-[13px] font-semibold">
            {user?.name ?? "—"}
          </span>
          <span className="text-[11.5px] text-fg-subtle">{user?.email}</span>
        </span>
      </Link>
    </aside>
  );
}
