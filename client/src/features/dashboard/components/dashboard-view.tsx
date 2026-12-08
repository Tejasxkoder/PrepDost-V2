"use client";

import { Code, MessageSquareText, Mic } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/config/routes";
import { useSession } from "@/features/auth/hooks";
import { ConnectedActivity } from "@/features/integrations/components/connected-activity";
import { ActivityFeed } from "./activity-feed";
import { DsaProgress } from "./dsa-progress";
import { RecentInterviews } from "./recent-interviews";
import { StatCards } from "./stat-cards";

export function DashboardView() {
  const { data: user } = useSession();
  const first = user?.name.trim().split(/\s+/)[0];

  return (
    <>
      <PageHeader
        title={first ? `Welcome back, ${first}` : "Dashboard"}
        description="Your interview prep at a glance."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="primary">
              <Link href={ROUTES.interviews}>
                <MessageSquareText className="size-4" />
                New interview
              </Link>
            </Button>
            <Button asChild>
              <Link href={ROUTES.dsa}>
                <Code className="size-4" />
                Solve a problem
              </Link>
            </Button>
            <Button asChild>
              <Link href={ROUTES.voice}>
                <Mic className="size-4" />
                Voice mode
              </Link>
            </Button>
          </div>
        }
      />
      <StatCards />
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <RecentInterviews />
        <DsaProgress />
      </div>
      <div className="mt-4">
        <ActivityFeed />
      </div>
      <ConnectedActivity />
    </>
  );
}
