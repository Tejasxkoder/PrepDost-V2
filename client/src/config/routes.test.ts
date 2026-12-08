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
    "javascript:alert(1)",
    "",
    null,
    undefined,
  ])("rejects %s", (input) => {
    expect(safeRedirect(input)).toBe(ROUTES.dashboard);
  });
});
