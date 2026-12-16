import { describe, expect, it } from "vitest";
import { ROUTES, safeRedirect } from "./routes";

describe("safeRedirect", () => {
  it("allows internal paths", () => {
    expect(safeRedirect("/dsa/two-sum")).toBe("/dsa/two-sum");
  });
  it.each([
    "https://evil.com",
    "//evil.com",
    "/\\evil.com",
    "/\t/evil.com",
    "/\n/evil.com",
    "/\r/evil.com",
    "/%09/evil.com",
    "/%0a/evil.com",
    "javascript:alert(1)",
    "",
    null,
    undefined,
  ])("rejects %s", (input) => {
    expect(safeRedirect(input)).toBe(ROUTES.dashboard);
  });
});
