// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

// `server-only` throws outside the Next server runtime; this suite runs in Node.
vi.mock("server-only", () => ({}));

const upstreamLogin = () =>
  new Response(
    JSON.stringify({
      success: true,
      data: {
        token: `h.${Buffer.from(JSON.stringify({ exp: 4102444800 })).toString("base64url")}.s`,
        user: { _id: "u1" },
      },
    }),
    {
      status: 200,
      headers: { "content-type": "application/json" },
    },
  );

function login(headers: Record<string, string>, url = "http://0.0.0.0:3000/api/v1/auth/login") {
  return POST(
    new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: "{}",
    }),
    {
      params: Promise.resolve({ path: ["auth", "login"] }),
    },
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("BFF proxy: same-origin guard", () => {
  it("accepts a same-site browser request even when the server is bound to 0.0.0.0 (Docker)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => upstreamLogin()),
    );
    const res = await login({ origin: "https://app.prepdost.com", host: "app.prepdost.com" });
    expect(res.status).toBe(200);
  });

  it("accepts requests behind a reverse proxy (x-forwarded-host wins over host)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => upstreamLogin()),
    );
    const res = await login({
      origin: "https://app.prepdost.com",
      host: "internal:3000",
      "x-forwarded-host": "app.prepdost.com",
    });
    expect(res.status).toBe(200);
  });

  it("accepts non-browser callers that send no Origin", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => upstreamLogin()),
    );
    expect((await login({ host: "app.prepdost.com" })).status).toBe(200);
  });

  it("blocks a cross-site origin and never calls the backend", async () => {
    const upstream = vi.fn(async () => upstreamLogin());
    vi.stubGlobal("fetch", upstream);
    const res = await login({ origin: "https://evil.example", host: "app.prepdost.com" });
    expect(res.status).toBe(403);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("blocks a malformed Origin", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => upstreamLogin()),
    );
    expect((await login({ origin: "not a url", host: "app.prepdost.com" })).status).toBe(403);
  });

  it("keeps the JWT out of the response body and in an httpOnly cookie", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => upstreamLogin()),
    );
    const res = await login({ origin: "https://app.prepdost.com", host: "app.prepdost.com" });
    expect(JSON.stringify(await res.json())).not.toContain("token");
    expect(res.headers.get("set-cookie")).toMatch(/pd_session=.+HttpOnly/i);
  });
});
