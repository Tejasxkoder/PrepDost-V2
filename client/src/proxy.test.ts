// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { AUTH_COOKIE_NAME } from "@/config/site";
import { proxy } from "./proxy";

function visit(path: string, { loggedIn = false }: { loggedIn?: boolean } = {}) {
  return proxy(
    new NextRequest(`http://localhost:3000${path}`, {
      headers: loggedIn ? { cookie: `${AUTH_COOKIE_NAME}=token` } : {},
    }),
  );
}

function redirectTarget(response: Response) {
  const location = response.headers.get("location");
  return location ? new URL(location) : null;
}

describe("proxy: public landing page", () => {
  it("lets a logged-out visitor see / (the landing page) without redirecting", () => {
    const response = visit("/");
    expect(response.status).toBe(200);
    expect(redirectTarget(response)).toBeNull();
  });

  it("sends a logged-in user from / to the dashboard", () => {
    const target = redirectTarget(visit("/", { loggedIn: true }));
    expect(target?.pathname).toBe("/dashboard");
  });
});

describe("proxy: protected pages and auth pages", () => {
  it("redirects a logged-out visitor on a protected page to /login and remembers where they were going", () => {
    const target = redirectTarget(visit("/interviews?tab=past"));
    expect(target?.pathname).toBe("/login");
    expect(target?.searchParams.get("next")).toBe("/interviews?tab=past");
  });

  it("lets logged-out visitors open /login and /signup", () => {
    expect(redirectTarget(visit("/login"))).toBeNull();
    expect(redirectTarget(visit("/signup"))).toBeNull();
  });

  it("keeps logged-in users out of /login and /signup", () => {
    expect(redirectTarget(visit("/login", { loggedIn: true }))?.pathname).toBe("/dashboard");
    expect(redirectTarget(visit("/signup", { loggedIn: true }))?.pathname).toBe("/dashboard");
  });

  it("lets a logged-in user open a protected page", () => {
    const response = visit("/dashboard", { loggedIn: true });
    expect(response.status).toBe(200);
    expect(redirectTarget(response)).toBeNull();
  });
});
