"use client";

import type { Route } from "next";
import { Command } from "cmdk";
import {
  Building2,
  CornerDownLeft,
  Hash,
  MessageSquareText,
  Mic,
  Settings,
  Shuffle,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { ROUTES } from "@/config/routes";
import { useCompanies } from "@/features/companies/hooks";
import { useProblems } from "@/features/problems/hooks";
import { DIFFICULTY_LABEL, formatTag } from "@/features/problems/schemas";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useUiStore } from "@/stores/ui-store";

interface Action {
  label: string;
  icon: LucideIcon;
  run: () => void;
}

const itemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-[9px] px-3 py-[9px] text-[13.5px] text-fg-muted data-[selected=true]:bg-accent/12 data-[selected=true]:text-fg [&_svg]:size-3.5 [&_svg]:text-accent";
const groupClass =
  "**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:pt-2.5 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:text-[11px] **:[[cmdk-group-heading]]:tracking-[0.06em] **:[[cmdk-group-heading]]:text-fg-subtle **:[[cmdk-group-heading]]:uppercase";

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const open = useUiStore((s) => s.paletteOpen);
  const setOpen = useUiStore((s) => s.setPaletteOpen);
  const togglePalette = useUiStore((s) => s.togglePalette);
  const [query, setQuery] = useState("");

  const term = query.trim();
  const debouncedTerm = useDebouncedValue(term, 250);
  const searching = term.length > 0;

  // Problems are searched server-side (`?search=`); companies are a small list filtered locally.
  const { data: problemResults, isFetching } = useProblems(
    { search: debouncedTerm, limit: 6 },
    { enabled: open && debouncedTerm.length > 0 },
  );
  const { data: allCompanies = [] } = useCompanies({ enabled: open && searching });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePalette]);

  const go = (href: Route) => () => router.push(href);

  const actions: Action[] = [
    { label: "Start AI Interview", icon: MessageSquareText, run: go(ROUTES.interviews) },
    { label: "Random DSA Problem", icon: Shuffle, run: go(ROUTES.dsa) },
    { label: "Start Voice Interview", icon: Mic, run: go(ROUTES.voice) },
    { label: "Open Settings", icon: Settings, run: go(ROUTES.settings) },
    {
      label: "Toggle theme",
      icon: SunMoon,
      run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    },
  ];

  const needle = term.toLowerCase();
  const visibleActions = searching
    ? actions.filter((a) => a.label.toLowerCase().includes(needle))
    : actions;
  const problems = searching && debouncedTerm === term ? (problemResults?.items ?? []) : [];
  const companies = searching
    ? allCompanies.filter((c) => c.name.toLowerCase().includes(needle)).slice(0, 5)
    : [];
  const hasResults = problems.length + companies.length + visibleActions.length > 0;

  const select = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent aria-describedby={undefined}>
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Search problems, companies and quick actions.
        </DialogDescription>
        <Command loop shouldFilter={false} label="Command palette">
          <Command.Input
            value={query}
            onValueChange={setQuery}
            placeholder="Search problems, companies, interviews…"
            className="w-full border-b border-border-soft bg-transparent px-[18px] py-4 text-[15px] text-fg outline-none placeholder:text-fg-subtle"
          />
          <Command.List className="max-h-[340px] overflow-y-auto p-1.5">
            {searching && !hasResults && !isFetching ? (
              <p className="p-[22px] text-center text-[13px] text-fg-subtle">
                No results for “{term}”
              </p>
            ) : null}

            {problems.length > 0 ? (
              <Command.Group heading="Problems" className={groupClass}>
                {problems.map((p) => (
                  <Command.Item
                    key={p.slug}
                    value={`problem-${p.slug}`}
                    onSelect={select(go(ROUTES.problem(p.slug)))}
                    className={itemClass}
                  >
                    <Hash />
                    <span className="truncate">{p.title}</span>
                    <span className="ml-auto shrink-0 text-[11.5px] text-fg-subtle">
                      {DIFFICULTY_LABEL[p.difficulty]}
                      {p.tags[0] ? ` · ${formatTag(p.tags[0])}` : ""}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null}

            {companies.length > 0 ? (
              <Command.Group heading="Companies" className={groupClass}>
                {companies.map((c) => (
                  <Command.Item
                    key={c.slug}
                    value={`company-${c.slug}`}
                    onSelect={select(go(ROUTES.company(c.slug)))}
                    className={itemClass}
                  >
                    <Building2 />
                    <span>{c.name}</span>
                    <span className="ml-auto text-[11.5px] text-fg-subtle">
                      {c.problemCount} problems
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null}

            {visibleActions.length > 0 ? (
              <Command.Group heading="Quick Actions" className={groupClass}>
                {visibleActions.map(({ label, icon: Icon, run }) => (
                  <Command.Item
                    key={label}
                    value={`action-${label}`}
                    onSelect={select(run)}
                    className={itemClass}
                  >
                    <Icon />
                    <span>{label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null}
          </Command.List>

          <div className="flex gap-4 border-t border-border-soft px-4 py-2.5 text-[11.5px] text-fg-subtle">
            <span className="flex items-center gap-1.5">
              <Kbd>↑↓</Kbd> navigate
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>
                <CornerDownLeft className="inline size-2.5" />
              </Kbd>{" "}
              select
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>esc</Kbd> close
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
