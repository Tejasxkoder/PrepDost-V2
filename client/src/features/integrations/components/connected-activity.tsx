"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/features/auth/hooks";
import { getLinkedUsername, PROVIDER_ORDER } from "../providers";
import { AccountCard } from "./account-card";

export function ConnectedActivity() {
  const { data: user, isPending } = useSession();

  return (
    <section aria-labelledby="connected-activity-label" className="mt-7">
      <h2 id="connected-activity-label" className="mb-3 text-[12.5px] font-normal text-fg-subtle">
        Connected activity
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {isPending || !user
          ? PROVIDER_ORDER.map((provider) => (
              <Skeleton key={provider} className="h-[212px] rounded-lg" />
            ))
          : PROVIDER_ORDER.map((provider) => (
              <AccountCard
                key={provider}
                provider={provider}
                username={getLinkedUsername(user, provider)}
              />
            ))}
      </div>
    </section>
  );
}
