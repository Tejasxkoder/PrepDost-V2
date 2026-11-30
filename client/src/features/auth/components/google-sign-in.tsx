"use client";

import type { Route } from "next";
import { useTheme } from "next-themes";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { getErrorMessage } from "@/lib/api/errors";
import { useGoogleLogin } from "../hooks";
import type { AuthMode } from "./auth-card";

interface GoogleIdApi {
  initialize(config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    ux_mode?: "popup";
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
    itp_support?: boolean;
  }): void;
  renderButton(
    parent: HTMLElement,
    options: {
      type: "standard";
      theme: "outline" | "filled_blue" | "filled_black";
      size: "large";
      text: "signin_with" | "signup_with";
      shape: "rectangular" | "pill";
      logo_alignment: "left" | "center";
      width: number;
    },
  ): void;
}

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleIdApi } };
  }
}

const GSI_SRC = "https://accounts.google.com/gsi/client";
let gsiLoading: Promise<void> | undefined;

/** Loads Google Identity Services once per page; a failed load can be retried. */
function loadGsi(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  gsiLoading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = GSI_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gsiLoading = undefined;
      script.remove();
      reject(new Error("Google sign-in script failed to load"));
    };
    document.head.appendChild(script);
  });
  return gsiLoading;
}

interface GoogleSignInProps {
  clientId: string;
  mode: AuthMode;
  redirectTo: Route;
}

/**
 * Google's own "Sign in with Google" button. Google hands back a signed ID token, the server checks it
 * (signature, audience, verified email) and starts the same session a password login would.
 */
export function GoogleSignIn({ clientId, mode, redirectTo }: GoogleSignInProps) {
  const login = useGoogleLogin(redirectTo);
  const { resolvedTheme } = useTheme();
  const slot = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  const buttonTheme = resolvedTheme === "light" ? "outline" : "filled_black";
  const text = mode === "signup" ? "signup_with" : "signin_with";

  // always calls the latest mutation without re-rendering Google's button
  const onCredential = useEffectEvent((credential: string) => login.mutate(credential));

  useEffect(() => {
    let cancelled = false;
    loadGsi()
      .then(() => {
        const api = window.google?.accounts?.id;
        const target = slot.current;
        if (cancelled || !api || !target) return;
        api.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) onCredential(response.credential);
          },
          ux_mode: "popup",
          auto_select: false,
          cancel_on_tap_outside: true,
          itp_support: true,
        });
        target.replaceChildren();
        api.renderButton(target, {
          type: "standard",
          theme: buttonTheme,
          size: "large",
          text,
          shape: "rectangular",
          logo_alignment: "left",
          // Google only accepts 200–400 px
          width: Math.min(400, Math.max(200, Math.floor(target.clientWidth) || 400)),
        });
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [clientId, buttonTheme, text]);

  return (
    <div>
      <div className="relative flex min-h-[44px] justify-center" aria-busy={login.isPending}>
        <div
          ref={slot}
          className={login.isPending ? "pointer-events-none w-full opacity-60" : "w-full"}
          style={{ display: status === "failed" ? "none" : "flex", justifyContent: "center" }}
        />
        {status === "loading" ? (
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 mx-auto h-10 w-full max-w-[400px] animate-pulse rounded-[4px] border border-border-soft bg-surface"
          />
        ) : null}
        {status === "failed" ? (
          <p className="self-center text-center text-xs text-fg-muted">
            Google sign-in couldn&apos;t load. You can still use your email below.
          </p>
        ) : null}
      </div>

      {login.isPending ? (
        <p role="status" className="mt-2.5 text-center text-xs text-fg-muted">
          Signing you in…
        </p>
      ) : null}
      {login.isError ? (
        <p role="alert" className="mt-2.5 text-center text-xs text-rose">
          {getErrorMessage(login.error)}
        </p>
      ) : null}

      <div
        aria-hidden
        className="my-5 flex items-center gap-3 text-[11.5px] tracking-[0.08em] text-fg-subtle uppercase"
      >
        <span className="h-px flex-1 bg-border-soft" />
        or continue with email
        <span className="h-px flex-1 bg-border-soft" />
      </div>
    </div>
  );
}
