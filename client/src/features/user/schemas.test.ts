import { describe, expect, it } from "vitest";
import { userSchema, userStatsSchema } from "./schemas";

describe("userSchema", () => {
  it("maps the Mongo user JSON to the app User", () => {
    const user = userSchema.parse({
      _id: "665f1c",
      name: "Tejas",
      email: "t@x.dev",
      avatar: null,
      role: "user",
      isActive: true,
      createdAt: "2026-01-01T00:00:00.000Z",
    });
    expect(user).toEqual({
      id: "665f1c",
      name: "Tejas",
      email: "t@x.dev",
      avatarUrl: null,
      role: "user",
      githubUsername: null,
      leetcodeUsername: null,
    });
  });
});

describe("userStatsSchema", () => {
  it("accepts an empty-account response from GET /users/stats", () => {
    const parsed = userStatsSchema.safeParse({
      interviews: { total: 0, completed: 0, averageScore: 0, bestScore: null, byType: {} },
      dsa: {
        totalSubmissions: 0,
        totalAccepted: 0,
        uniqueProblemsSolved: 0,
        acceptanceRate: 0,
        byLanguage: {},
        recentSolved: [],
      },
      streak: { current: 0, longest: 0, lastActive: null },
      recentActivity: [],
    });
    expect(parsed.success).toBe(true);
  });
});
