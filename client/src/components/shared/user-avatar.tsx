import type { User } from "@/features/user/schemas";
import { cn, getInitials } from "@/lib/utils";

interface UserAvatarProps {
  user?: Pick<User, "name" | "avatarUrl">;
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  return (
    <span
      className={cn(
        "grid size-[38px] shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-surface-strong text-[12.5px] font-semibold text-accent",
        className,
      )}
    >
      {user?.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatar URLs are arbitrary remote hosts
        <img src={user.avatarUrl} alt="" className="size-full object-cover" />
      ) : (
        <span aria-hidden>{user ? getInitials(user.name) : ""}</span>
      )}
    </span>
  );
}
