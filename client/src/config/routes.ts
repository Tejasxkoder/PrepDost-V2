import type { Route } from "next";

const toRoute = (path: string): Route => path as Route;

export const ROUTES = {
  login: toRoute("/login"),
  signup: toRoute("/signup"),
  dashboard: toRoute("/dashboard"),
  interviews: toRoute("/interviews"),
  interview: (id: string) => toRoute(`/interviews/${encodeURIComponent(id)}`),
  dsa: toRoute("/dsa"),
  problem: (slug: string) => toRoute(`/dsa/${encodeURIComponent(slug)}`),
  voice: toRoute("/voice"),
  voiceSession: (id: string) => toRoute(`/voice/${encodeURIComponent(id)}`),
  companies: toRoute("/companies"),
  company: (slug: string) => toRoute(`/companies/${encodeURIComponent(slug)}`),
  settings: toRoute("/settings"),
  profile: toRoute("/profile"),
} as const satisfies Record<string, Route | ((arg: string) => Route)>;

/** Only allow same-origin relative redirects (prevents open-redirect via ?next=). */
export function safeRedirect(
  path: string | null | undefined,
  fallback: Route = ROUTES.dashboard,
): Route {
  if (!path || !path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\"))
    return fallback;
  return path as Route;
}
