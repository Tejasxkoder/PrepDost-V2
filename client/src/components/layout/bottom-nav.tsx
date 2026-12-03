"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActivePath, NAV_ITEMS } from "@/config/nav";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-border-soft bg-surface-strong px-2 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] backdrop-blur-[18px] shell:hidden"
    >
      {NAV_ITEMS.filter((item) => item.mobile).map(({ href, label, icon: Icon }) => {
        const active = isActivePath(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 text-[10px]",
              active ? "text-accent" : "text-fg-subtle",
            )}
          >
            <Icon className="size-[19px]" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
