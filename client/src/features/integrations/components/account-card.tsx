"use client";

import { ExternalLink, MoreHorizontal, Pencil, Plus, Unlink } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useUpdateProfile } from "@/features/user/hooks";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import { useIntegrationActivity } from "../hooks";
import { PROVIDERS } from "../providers";
import type { GithubActivity, LeetcodeActivity, Provider } from "../schemas";
import { Heatmap, HeatmapLegend, HeatmapPreview } from "./heatmap";
import { LinkAccountDialog } from "./link-account-dialog";

const panel = "rounded-lg border border-border-soft bg-surface px-[22px] pt-5 pb-[22px]";

function CardHead({
  provider,
  subtitle,
  actions,
}: {
  provider: Provider;
  subtitle: string;
  actions?: ReactNode;
}) {
  const { label, Icon, iconTone } = PROVIDERS[provider];
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={cn(
          "grid size-9 flex-none place-items-center rounded-sm border border-border bg-surface-strong text-fg",
          iconTone,
        )}
      >
        <Icon className="size-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <strong className="block text-[14.5px] font-semibold">{label}</strong>
        <span className="block truncate font-mono text-xs text-fg-subtle">{subtitle}</span>
      </div>
      {actions}
    </div>
  );
}

function UnlinkedCard({ provider, onAdd }: { provider: Provider; onAdd: () => void }) {
  const meta = PROVIDERS[provider];
  return (
    <div className={cn(panel, "border-dashed")}>
      <CardHead provider={provider} subtitle="Not connected" />
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Connect ${meta.label}`}
        className="group relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-md px-4 pt-6 pb-5 text-center transition-colors hover:bg-surface-strong"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 flex justify-center mask-[linear-gradient(to_bottom,black_0%,transparent_85%)] opacity-40"
        >
          <HeatmapPreview />
        </div>

        <span className="relative grid size-[52px] place-items-center rounded-full border border-accent/40 bg-accent/12 text-accent transition-transform duration-200 group-hover:scale-110 group-hover:bg-accent group-hover:text-on-accent">
          <Plus className="size-6" strokeWidth={2.2} />
        </span>
        <span className="relative">
          <strong className="block text-[14px] font-semibold">{meta.addTitle}</strong>
          <span className="mx-auto mt-1 block max-w-[300px] text-[12.5px] leading-snug text-fg-muted">
            {meta.highlight}
          </span>
        </span>
      </button>
    </div>
  );
}

function CardMenu({
  profileUrl,
  onChange,
  onDisconnect,
  busy,
}: {
  profileUrl?: string;
  onChange: () => void;
  onDisconnect: () => void;
  busy: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Manage account"
          className="size-8 px-0"
          disabled={busy}
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[210px]">
        {profileUrl ? (
          <DropdownMenuItem asChild>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              <span>View profile</span>
            </a>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem onSelect={onChange}>
          <Pencil />
          <span>Change username</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onDisconnect} className="data-[highlighted]:text-rose">
          <Unlink />
          <span>Disconnect</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Footer({ caption, children }: { caption: ReactNode; children?: ReactNode }) {
  return (
    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
      <p className="text-xs text-fg-subtle [&_strong]:font-mono [&_strong]:font-semibold [&_strong]:text-fg">
        {caption}
      </p>
      {children ?? <HeatmapLegend />}
    </div>
  );
}

function GithubBody({ data }: { data: GithubActivity }) {
  return (
    <>
      <Heatmap
        days={data.days}
        summary={`${data.totalContributions} contributions in the last year`}
      />
      <Footer
        caption={
          <>
            <strong>{data.totalContributions.toLocaleString()}</strong> contributions in the last
            year
          </>
        }
      />
    </>
  );
}

function LeetcodeBody({ data }: { data: LeetcodeActivity }) {
  return (
    <>
      <p className="mb-3.5 flex items-baseline gap-2">
        {data.streak > 0 ? (
          <>
            <span aria-hidden>🔥</span>
            <strong className="font-mono text-[22px] font-semibold">{data.streak}-day</strong>
            <span className="text-[12.5px] text-fg-muted">solving streak</span>
          </>
        ) : (
          <span className="text-[12.5px] text-fg-muted">
            No active streak. Solve one today to start it.
          </span>
        )}
      </p>
      <Heatmap
        days={data.days}
        summary={`${data.solved} problems solved, ${data.streak} day streak`}
      />
      <Footer
        caption={
          <>
            <strong>{data.solved.toLocaleString()}</strong> problems solved
          </>
        }
      />
    </>
  );
}

function LinkedCard({
  provider,
  username,
  onChange,
}: {
  provider: Provider;
  username: string;
  onChange: () => void;
}) {
  const meta = PROVIDERS[provider];
  const update = useUpdateProfile();
  const query = useIntegrationActivity(provider, username);

  const disconnect = () =>
    update.mutate(
      { [meta.userField]: null },
      {
        onSuccess: () => toast.success(`${meta.label} disconnected`),
        onError: (error) => toast.error(getErrorMessage(error)),
      },
    );

  const profileUrl = query.data?.profileUrl;
  const notFound = query.error instanceof ApiError && query.error.status === 404;

  return (
    <div className={panel}>
      <CardHead
        provider={provider}
        subtitle={`@${username}`}
        actions={
          <CardMenu
            profileUrl={profileUrl}
            onChange={onChange}
            onDisconnect={disconnect}
            busy={update.isPending}
          />
        }
      />

      {query.isPending ? (
        <div aria-busy className="space-y-3">
          <Skeleton className="h-[88px]" />
          <Skeleton className="h-3 w-40" />
        </div>
      ) : query.isError ? (
        <div role="alert" className="grid gap-3 rounded-md border border-rose/25 bg-rose/6 p-4">
          <p className="text-[13px] text-fg-muted">
            {notFound
              ? `We couldn’t find “${username}” on ${meta.label}. Check the spelling.`
              : getErrorMessage(query.error, `Couldn’t load your ${meta.label} activity.`)}
          </p>
          <div className="flex gap-2">
            {!notFound ? (
              <Button size="sm" onClick={() => query.refetch()} disabled={query.isFetching}>
                {query.isFetching ? "Retrying…" : "Try again"}
              </Button>
            ) : null}
            <Button size="sm" variant="secondary" onClick={onChange}>
              Change username
            </Button>
          </div>
        </div>
      ) : query.data.provider === "github" ? (
        <GithubBody data={query.data} />
      ) : (
        <LeetcodeBody data={query.data} />
      )}
    </div>
  );
}

interface AccountCardProps {
  provider: Provider;
  username: string | null | undefined;
}

export function AccountCard({ provider, username }: AccountCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      {username ? (
        <LinkedCard provider={provider} username={username} onChange={() => setDialogOpen(true)} />
      ) : (
        <UnlinkedCard provider={provider} onAdd={() => setDialogOpen(true)} />
      )}
      <LinkAccountDialog
        provider={provider}
        currentUsername={username}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
