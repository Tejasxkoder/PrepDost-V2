"use client";

import type { Route } from "next";
import {
  Award,
  Bookmark,
  LifeBuoy,
  LogOut,
  MessageCircleHeart,
  Settings,
  TrendingUp,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { UserAvatar } from "@/components/shared/user-avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/config/routes";
import { useLogout, useSession } from "@/features/auth/hooks";

interface MenuLink {
  label: string;
  icon: LucideIcon;
  /** Undefined = page not built yet; rendered disabled. */
  href?: Route;
  tag?: string;
}

const LINKS: MenuLink[] = [
  { label: "Profile", icon: UserIcon, href: ROUTES.profile },
  { label: "Bookmarks", icon: Bookmark, tag: "Soon" },
  { label: "Settings", icon: Settings, href: ROUTES.settings },
  { label: "My Progress", icon: TrendingUp, tag: "Soon" },
  { label: "Ratings", icon: Award, tag: "Soon" },
  { label: "Docs & Help", icon: LifeBuoy, tag: "Soon" },
  { label: "Give Feedback", icon: MessageCircleHeart, tag: "Soon" },
];

export function UserMenu() {
  const { data: user } = useSession();
  const logout = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label="Account menu" className="rounded-full">
          <UserAvatar user={user} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <div className="flex items-center gap-2.5 p-2.5">
          <UserAvatar user={user} />
          <div className="flex min-w-0 flex-col leading-snug">
            <strong className="truncate text-[13.5px]">{user?.name}</strong>
            <span className="truncate text-[11.5px] text-fg-subtle">{user?.email}</span>
          </div>
        </div>
        <DropdownMenuSeparator />
        {LINKS.map(({ label, icon: Icon, href, tag }) =>
          href ? (
            <DropdownMenuItem key={label} asChild>
              <Link href={href}>
                <Icon />
                <span>{label}</span>
              </Link>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem key={label} disabled>
              <Icon />
              <span>{label}</span>
              {tag ? (
                <span className="ml-auto font-mono text-[10.5px] text-accent">{tag}</span>
              ) : null}
            </DropdownMenuItem>
          ),
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => logout.mutate()} className="data-[highlighted]:text-rose">
          <LogOut />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
