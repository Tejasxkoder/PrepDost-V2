import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { apiClient } from "./client";
import { ApiError } from "./errors";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

afterEach(() => vi.restoreAllMocks());

describe("apiClient", () => {
  it("unwraps the { success, data } envelope and validates with zod", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ success: true, data: { n: 1 } }));
    await expect(apiClient.get("/x", { schema: z.object({ n: z.number() }) })).resolves.toEqual({
      n: 1,
    });
  });

  it("throws ApiError with the server message on non-2xx", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ success: false, message: "Nope" }, 401));
    const error = await apiClient.get("/x").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 401, message: "Nope", isUnauthorized: true });
  });

  it("rejects responses that break the contract", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ data: { n: "wrong" } }));
    await expect(
      apiClient.get("/x", { schema: z.object({ n: z.number() }) }),
    ).rejects.toMatchObject({ status: 502 });
  });

  it("sends credentials and builds query strings", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(json({}));
    await apiClient.get("/problems", { params: { q: "two", topic: undefined } });
    const [url, init] = spy.mock.calls[0]!;
    expect(url).toBe("/api/v1/problems?q=two");
    expect(init).toMatchObject({ credentials: "include", method: "GET" });
  });

  it("exposes backend field errors from the `errors` map", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      json(
        { success: false, message: "Validation failed", errors: { email: "Invalid email" } },
        400,
      ),
    );
    const error = await apiClient.post("/auth/register", {}).catch((e: unknown) => e);
    expect(error).toMatchObject({ status: 400, fieldErrors: { email: "Invalid email" } });
  });
});
