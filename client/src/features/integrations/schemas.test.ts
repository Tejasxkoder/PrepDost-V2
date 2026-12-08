import { describe, expect, it } from "vitest";
import {
  githubActivitySchema,
  leetcodeActivitySchema,
  normalizeUsername,
  usernameSchemas,
} from "./schemas";

describe("normalizeUsername", () => {
  it.each([
    ["github", "octocat", "octocat"],
    ["github", "  @octocat  ", "octocat"],
    ["github", "https://github.com/octocat", "octocat"],
    ["github", "github.com/octocat/", "octocat"],
    ["github", "https://www.github.com/octocat?tab=repositories", "octocat"],
    ["leetcode", "https://leetcode.com/u/tejas_x/", "tejas_x"],
    ["leetcode", "leetcode.com/tejas_x", "tejas_x"],
  ] as const)("%s: %s → %s", (provider, input, expected) => {
    expect(normalizeUsername(provider, input)).toBe(expected);
  });

  it("does not strip a URL from the wrong provider (it then fails validation)", () => {
    const value = normalizeUsername("github", "https://leetcode.com/u/someone");
    expect(usernameSchemas.github.safeParse(value).success).toBe(false);
  });
});

describe("usernameSchemas (mirror the server rules)", () => {
  it("github", () => {
    expect(usernameSchemas.github.safeParse("Tejasxkoder").success).toBe(true);
    expect(usernameSchemas.github.safeParse("a--b").success).toBe(false);
    expect(usernameSchemas.github.safeParse("-lead").success).toBe(false);
    expect(usernameSchemas.github.safeParse("has space").success).toBe(false);
  });
  it("leetcode", () => {
    expect(usernameSchemas.leetcode.safeParse("tejas_x-1").success).toBe(true);
    expect(usernameSchemas.leetcode.safeParse("te jas!").success).toBe(false);
  });
});

describe("activity schemas (server response contract)", () => {
  const days = [{ date: "2026-10-01", count: 4, level: 2 }];
  it("github", () => {
    expect(
      githubActivitySchema.safeParse({
        provider: "github",
        username: "a",
        profileUrl: "https://github.com/a",
        totalContributions: 4,
        days,
      }).success,
    ).toBe(true);
  });
  it("leetcode", () => {
    expect(
      leetcodeActivitySchema.safeParse({
        provider: "leetcode",
        username: "a",
        profileUrl: "x",
        streak: 3,
        totalActiveDays: 9,
        solved: 12,
        days,
      }).success,
    ).toBe(true);
  });
  it("rejects out-of-range heatmap levels", () => {
    expect(
      githubActivitySchema.safeParse({
        provider: "github",
        username: "a",
        profileUrl: "x",
        totalContributions: 1,
        days: [{ date: "d", count: 1, level: 7 }],
      }).success,
    ).toBe(false);
  });
});
