"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import type { KeyboardEvent, ReactNode } from "react";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import "../auth-screen.css";

export type AuthMode = "login" | "signup";

const TABS: { mode: AuthMode; label: string }[] = [
  { mode: "login", label: "Sign in" },
  { mode: "signup", label: "Sign up" },
];

const COPY: Record<AuthMode, { tagline: string; eyebrow: string; title: string }> = {
  login: {
    tagline: "Sign in to continue your AI-powered interview prep.",
    eyebrow: "Secure access",
    title: "Welcome back",
  },
  signup: {
    tagline: "Create an account and start practising today.",
    eyebrow: "Get started",
    title: "Create your account",
  },
};

/** A step that replaces the Sign in / Sign up switch (email code, password reset). */
export interface AuthStep {
  /** Remounts the panel (and replays the slide-in) when it changes. */
  key: string;
  eyebrow: string;
  title: string;
  tagline: string;
  backLabel: string;
  onBack: () => void;
}

interface AuthCardProps {
  mode: AuthMode;
  /** +1 when the new form slides in from the right, -1 from the left. */
  direction: 1 | -1;
  onModeChange: (mode: AuthMode) => void;
  /** While set, the card shows this step instead of the Sign in / Sign up tabs. */
  step?: AuthStep;
  children: ReactNode;
}

export function AuthCard({ mode, direction, onModeChange, step, children }: AuthCardProps) {
  const copy = step ?? COPY[mode];
  const index = TABS.findIndex((tab) => tab.mode === mode);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = TABS[event.key === "ArrowRight" ? 1 : 0]!;
    onModeChange(next.mode);
    document.getElementById(`auth-tab-${next.mode}`)?.focus();
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <header className="flex flex-col items-center gap-3 text-center">
        <span className="auth-logo grid size-[68px] place-items-center rounded-[20px] bg-[#f6f9f7] p-2.5">
          <Image
            src="/logo.png"
            alt=""
            width={52}
            height={52}
            priority
            className="size-full object-contain"
          />
        </span>
        <p className="text-[28px] leading-none font-bold tracking-wide">
          Prep<span className="text-accent">Dost</span>
          <span className="sr-only"> — {SITE.description}</span>
        </p>
        <p className="max-w-sm text-[14px] text-fg-muted">{copy.tagline}</p>
      </header>

      <div className="w-full max-w-[540px] rounded-[26px] border border-border bg-bg-elevated/80 p-5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-7">
        {step ? null : (
          <div
            role="tablist"
            aria-label="Sign in or create an account"
            onKeyDown={onKeyDown}
            className="relative grid grid-cols-2 rounded-[14px] border border-border-soft bg-surface p-1"
          >
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[10px] border border-accent/30 bg-accent/14 transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${index * 100}%)` }}
            />
            {TABS.map((tab) => {
              const active = tab.mode === mode;
              return (
                <button
                  key={tab.mode}
                  id={`auth-tab-${tab.mode}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="auth-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onModeChange(tab.mode)}
                  className={cn(
                    "relative z-10 h-10 rounded-[10px] text-[14px] font-semibold transition-colors",
                    active ? "text-accent" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {step ? (
          <div key={step.key} id="auth-panel" className="auth-slide-right">
            <button
              type="button"
              onClick={step.onBack}
              className="flex items-center gap-1 text-[12.5px] font-medium text-fg-muted hover:text-fg"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {step.backLabel}
            </button>
            <p className="mt-5 text-[11.5px] font-medium tracking-[0.14em] text-fg-subtle uppercase">
              {copy.eyebrow}
            </p>
            <h1 className="mt-1 mb-5 text-[26px] leading-tight font-bold">{copy.title}</h1>
            {children}
          </div>
        ) : (
          <div
            key={mode}
            id="auth-panel"
            role="tabpanel"
            aria-labelledby={`auth-tab-${mode}`}
            className={direction === 1 ? "auth-slide-right" : "auth-slide-left"}
          >
            <p className="mt-6 text-[11.5px] font-medium tracking-[0.14em] text-fg-subtle uppercase">
              {copy.eyebrow}
            </p>
            <h1 className="mt-1 mb-5 text-[26px] leading-tight font-bold">{copy.title}</h1>
            {children}
          </div>
        )}
      </div>

      <p className="text-center text-[11.5px] text-fg-subtle">
        By continuing you agree to {SITE.name}&apos;s Terms &amp; Privacy Policy.
      </p>
    </div>
  );
}
